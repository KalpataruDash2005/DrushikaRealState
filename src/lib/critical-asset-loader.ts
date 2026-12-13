export type LoaderState =
  | "INITIALIZING"
  | "LOADING_CRITICAL_ASSETS"
  | "DECODING_CRITICAL_ASSETS"
  | "READY"
  | "REVEALING_HOMEPAGE"
  | "ERROR_RECOVERY";

export interface TrackedAssetSpec {
  id: string;
  url: string;
  kind: "image" | "fonts";
  critical: boolean;
  timeoutMs?: number;
}

export interface LoaderSnapshot {
  state: LoaderState;
  progress: number;
  failedAssets: string[];
  retries: number;
  elapsedMs: number;
}

/**
 * Centralized critical-asset loading tracker with real load + decode progress,
 * per-asset timeouts, single-retry recovery, and guaranteed completion.
 */
export function runCriticalAssetLoader(
  assets: TrackedAssetSpec[],
  onUpdate: (snap: LoaderSnapshot) => void,
  maxTotalMs = 5500
): () => void {
  let cancelled = false;
  const startTime = performance.now();
  const weights = new Map<string, number>();
  const failed = new Set<string>();
  let retries = 0;
  let lastPct = 0;
  let currentState: LoaderState = "INITIALIZING";
  let settled = false;

  for (const a of assets) {
    weights.set(a.id, 0);
  }

  const emit = (nextState?: LoaderState) => {
    if (cancelled) return;
    if (nextState) currentState = nextState;

    const totalWeight = Math.max(assets.length, 1);
    let sum = 0;
    for (const v of weights.values()) sum += v;

    const rawPct = Math.round((sum / totalWeight) * 100);
    // Guarantee monotonic progress, never backwards
    lastPct = Math.max(lastPct, Math.min(100, rawPct));

    onUpdate({
      state: currentState,
      progress: lastPct,
      failedAssets: Array.from(failed),
      retries,
      elapsedMs: Math.round(performance.now() - startTime),
    });
  };

  const finishAll = (finalState: LoaderState) => {
    if (cancelled || settled) return;
    settled = true;
    for (const a of assets) {
      weights.set(a.id, 1);
    }
    lastPct = 100;
    emit(finalState);
  };

  const loadImageWithRetry = (spec: TrackedAssetSpec, attempt = 0): Promise<void> => {
    return new Promise((resolve) => {
      if (cancelled) {
        resolve();
        return;
      }

      const img = new window.Image();
      img.decoding = "async";
      let done = false;
      const timeoutMs = spec.timeoutMs ?? 4000;

      const timer = window.setTimeout(() => {
        if (done) return;
        done = true;
        img.onload = null;
        img.onerror = null;
        failed.add(spec.id);
        weights.set(spec.id, 1);
        emit(spec.critical ? "ERROR_RECOVERY" : undefined);
        resolve();
      }, timeoutMs);

      const completeDecode = () => {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        weights.set(spec.id, 1);
        emit();
        resolve();
      };

      img.onload = () => {
        if (done || cancelled) return;
        weights.set(spec.id, 0.72);
        emit("DECODING_CRITICAL_ASSETS");

        if (typeof img.decode === "function") {
          img.decode().then(completeDecode, completeDecode);
        } else {
          completeDecode();
        }
      };

      img.onerror = () => {
        if (done) return;
        window.clearTimeout(timer);
        if (attempt === 0 && spec.critical && !cancelled) {
          done = true;
          retries += 1;
          void loadImageWithRetry(spec, 1).then(resolve);
          return;
        }
        done = true;
        failed.add(spec.id);
        weights.set(spec.id, 1);
        emit(spec.critical ? "ERROR_RECOVERY" : undefined);
        resolve();
      };

      img.src = spec.url;

      // Handle already-cached images immediately
      if (img.complete && img.naturalWidth > 0) {
        weights.set(spec.id, 0.72);
        emit("DECODING_CRITICAL_ASSETS");
        if (typeof img.decode === "function") {
          img.decode().then(completeDecode, completeDecode);
        } else {
          completeDecode();
        }
      }
    });
  };

  const loadFonts = (spec: TrackedAssetSpec): Promise<void> => {
    return new Promise((resolve) => {
      if (cancelled) {
        resolve();
        return;
      }
      const timer = window.setTimeout(() => {
        weights.set(spec.id, 1);
        emit();
        resolve();
      }, spec.timeoutMs ?? 2000);

      if ("fonts" in document && document.fonts?.ready) {
        document.fonts.ready.then(
          () => {
            window.clearTimeout(timer);
            weights.set(spec.id, 1);
            emit();
            resolve();
          },
          () => {
            window.clearTimeout(timer);
            weights.set(spec.id, 1);
            emit();
            resolve();
          }
        );
      } else {
        window.clearTimeout(timer);
        weights.set(spec.id, 1);
        emit();
        resolve();
      }
    });
  };

  // Start loading critical assets
  emit("LOADING_CRITICAL_ASSETS");

  const maxTimer = window.setTimeout(() => {
    finishAll(failed.size > 0 ? "ERROR_RECOVERY" : "READY");
  }, maxTotalMs);

  Promise.all(
    assets.map((spec) =>
      spec.kind === "fonts" ? loadFonts(spec) : loadImageWithRetry(spec, 0)
    )
  ).then(() => {
    window.clearTimeout(maxTimer);
    finishAll(failed.size > 0 ? "ERROR_RECOVERY" : "READY");
  });

  return () => {
    cancelled = true;
    window.clearTimeout(maxTimer);
  };
}
