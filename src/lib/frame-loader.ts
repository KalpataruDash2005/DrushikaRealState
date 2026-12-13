import { clamp } from "./utils";

/**
 * Isolated per-project bounded LRU frame loader.
 * Instantiated per project route and disposed cleanly on unmount so
 * projects never share or preload another project's frame sequence.
 */
export class ProjectFrameLoader {
  private cache = new Map<number, HTMLImageElement>();
  private inFlight = new Map<number, Promise<HTMLImageElement | null>>();
  private queue: number[] = [];
  private activeLoads = 0;
  private readonly maxConcurrent = 4;
  private readonly maxCacheSize: number;
  private readonly totalFrames: number;
  private readonly slug: string;
  private isDisposed = false;
  private onFrameReady?: () => void;

  constructor(
    slug: string,
    totalFrames: number,
    maxCacheSize = 64,
    onFrameReady?: () => void
  ) {
    this.slug = slug;
    this.totalFrames = totalFrames;
    this.maxCacheSize = maxCacheSize;
    this.onFrameReady = onFrameReady;
  }

  public setOnFrameReady(cb?: () => void): void {
    this.onFrameReady = cb;
  }

  public getFrameUrl(index: number): string {
    const safe = clamp(Math.round(index), 0, this.totalFrames - 1);
    return `/media/projects/${this.slug}/frames/frame_${String(safe).padStart(4, "0")}.webp`;
  }

  public async preloadInitial(
    onProgress?: (loaded: number, total: number) => void
  ): Promise<void> {
    const targets: number[] = [];
    const seen = new Set<number>();

    const initialCount = Math.min(16, this.totalFrames);
    for (let i = 0; i < initialCount; i++) {
      if (!seen.has(i)) {
        seen.add(i);
        targets.push(i);
      }
    }
    for (let i = 0; i < this.totalFrames; i += 18) {
      if (!seen.has(i)) {
        seen.add(i);
        targets.push(i);
      }
    }
    if (this.totalFrames > 0 && !seen.has(this.totalFrames - 1)) {
      targets.push(this.totalFrames - 1);
    }

    let completed = 0;
    let cursor = 0;
    onProgress?.(0, targets.length);

    // Strictly respect maxConcurrent = 4 during initial preload
    const workerCount = Math.min(this.maxConcurrent, targets.length);
    await Promise.all(
      Array.from({ length: workerCount }, async () => {
        while (cursor < targets.length && !this.isDisposed) {
          const idx = targets[cursor++];
          await this.loadFrame(idx);
          completed += 1;
          onProgress?.(completed, targets.length);
        }
      })
    );
  }

  public ensureWindow(centerFrame: number): void {
    if (this.isDisposed || this.totalFrames === 0) return;

    const center = clamp(Math.round(centerFrame), 0, this.totalFrames - 1);
    const start = clamp(center - 8, 0, this.totalFrames - 1);
    const end = clamp(center + 16, 0, this.totalFrames - 1);

    const radial: number[] = [center];
    const maxOffset = Math.max(center - start, end - center);
    for (let offset = 1; offset <= maxOffset; offset++) {
      if (center + offset <= end) radial.push(center + offset);
      if (center - offset >= start) radial.push(center - offset);
    }

    const pending = radial.filter(
      (idx) => !this.cache.has(idx) && !this.inFlight.has(idx)
    );

    if (pending.length > 0) {
      const pendingSet = new Set(pending);
      this.queue = [
        ...pending,
        ...this.queue.filter((idx) => !pendingSet.has(idx)),
      ].slice(0, 36);
      this.pumpQueue();
    }
  }

  public getBestAvailableFrame(targetFrame: number): HTMLImageElement | null {
    if (this.totalFrames === 0) return null;
    const target = clamp(Math.round(targetFrame), 0, this.totalFrames - 1);
    const exact = this.cache.get(target);
    if (exact && exact.complete && exact.naturalWidth > 0) {
      this.cache.delete(target);
      this.cache.set(target, exact);
      return exact;
    }

    let bestDist = Infinity;
    let bestImg: HTMLImageElement | null = null;
    for (const [idx, img] of this.cache.entries()) {
      if (!img.complete || img.naturalWidth === 0) continue;
      const dist = Math.abs(idx - target);
      if (dist < bestDist) {
        bestDist = dist;
        bestImg = img;
        if (dist === 1) break;
      }
    }
    return bestImg;
  }

  private pumpQueue(): void {
    if (this.isDisposed) return;
    while (this.activeLoads < this.maxConcurrent && this.queue.length > 0) {
      const next = this.queue.shift();
      if (next === undefined) break;
      if (this.cache.has(next) || this.inFlight.has(next)) continue;

      this.activeLoads += 1;
      void this.loadFrame(next).finally(() => {
        this.activeLoads -= 1;
        this.pumpQueue();
      });
    }
  }

  private loadFrame(index: number): Promise<HTMLImageElement | null> {
    if (this.isDisposed) return Promise.resolve(null);
    const cached = this.cache.get(index);
    if (cached) return Promise.resolve(cached);

    const existing = this.inFlight.get(index);
    if (existing) return existing;

    const promise = new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image();
      img.decoding = "async";

      const finalize = () => {
        this.inFlight.delete(index);
        if (this.isDisposed) {
          img.src = "";
          resolve(null);
          return;
        }
        this.insertIntoCache(index, img);
        this.onFrameReady?.();
        resolve(img);
      };

      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(finalize, finalize);
        } else {
          finalize();
        }
      };

      img.onerror = () => {
        this.inFlight.delete(index);
        resolve(null);
      };

      img.src = this.getFrameUrl(index);
    });

    this.inFlight.set(index, promise);
    return promise;
  }

  private insertIntoCache(index: number, img: HTMLImageElement): void {
    if (this.cache.has(index)) this.cache.delete(index);
    this.cache.set(index, img);

    if (this.cache.size > this.maxCacheSize) {
      for (const [key, oldImg] of this.cache.entries()) {
        if (this.cache.size <= this.maxCacheSize) break;
        if (key === 0 || key % 24 === 0) continue;
        this.cache.delete(key);
        oldImg.onload = null;
        oldImg.onerror = null;
        oldImg.src = "";
      }
    }
  }

  public dispose(): void {
    this.isDisposed = true;
    this.onFrameReady = undefined;
    this.queue = [];
    this.inFlight.clear();
    for (const img of this.cache.values()) {
      img.onload = null;
      img.onerror = null;
      img.src = "";
    }
    this.cache.clear();
  }
}
