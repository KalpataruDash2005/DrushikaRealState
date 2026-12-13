import { clamp } from "@/lib/utils";
import { ChapterKeyframe } from "@/data/chapters-manifest";

/**
 * Bounded, concurrency-limited per-chapter keyframe loader.
 * Loads only a tight radial window around the active scroll position
 * (never saturating main-thread decode or network) and disposes cleanly.
 */
export class ChapterFramePool {
  private cache = new Map<number, HTMLImageElement>();
  private inFlight = new Map<number, Promise<HTMLImageElement | null>>();
  private queue: number[] = [];
  private activeLoads = 0;
  private readonly maxConcurrent = 3;
  private isDisposed = false;
  private readonly keyframes: ChapterKeyframe[];
  private onFrameReady?: () => void;

  constructor(keyframes: ChapterKeyframe[], onFrameReady?: () => void) {
    this.keyframes = keyframes;
    this.onFrameReady = onFrameReady;
  }

  public get length(): number {
    return this.keyframes.length;
  }

  public preloadWindow(centerIdx: number, radius = 5): void {
    if (this.isDisposed || this.keyframes.length === 0) return;
    const center = clamp(Math.round(centerIdx), 0, this.keyframes.length - 1);
    const start = clamp(center - Math.floor(radius / 2), 0, this.keyframes.length - 1);
    const end = clamp(center + radius, 0, this.keyframes.length - 1);

    const radial: number[] = [center];
    const maxOff = Math.max(center - start, end - center);
    for (let off = 1; off <= maxOff; off++) {
      if (center + off <= end) radial.push(center + off);
      if (center - off >= start) radial.push(center - off);
    }

    const pending = radial.filter(
      (idx) => !this.cache.has(idx) && !this.inFlight.has(idx)
    );
    if (pending.length === 0) return;

    const pendingSet = new Set(pending);
    this.queue = [
      ...pending,
      ...this.queue.filter((idx) => !pendingSet.has(idx)),
    ].slice(0, this.keyframes.length);

    this.pumpQueue();
  }

  public preloadInitial(): void {
    if (this.isDisposed) return;
    // Prioritize frame 0 and immediate neighbors first
    this.preloadWindow(0, 6);
  }

  public getBestFrame(targetIdx: number): HTMLImageElement | null {
    if (this.keyframes.length === 0) return null;
    const target = clamp(Math.round(targetIdx), 0, this.keyframes.length - 1);
    const exact = this.cache.get(target);
    if (exact && exact.complete && exact.naturalWidth > 0) {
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
      void this.loadIndex(next).finally(() => {
        this.activeLoads -= 1;
        this.pumpQueue();
      });
    }
  }

  private loadIndex(index: number): Promise<HTMLImageElement | null> {
    if (this.isDisposed) return Promise.resolve(null);
    const kf = this.keyframes[index];
    if (!kf) return Promise.resolve(null);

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
        this.cache.set(index, img);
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

      img.src = kf.src;
    });

    this.inFlight.set(index, promise);
    return promise;
  }

  public dispose(): void {
    this.isDisposed = true;
    this.queue = [];
    for (const img of this.cache.values()) {
      img.onload = null;
      img.onerror = null;
      img.src = "";
    }
    this.cache.clear();
    this.inFlight.clear();
  }
}
