"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectVideoSource } from "@/data/project-videos";

interface NativeVideoStageProps {
  video: ProjectVideoSource;
  ariaLabel: string;
  isPriority?: boolean;
  startOffsetSec?: number;
  objectPosition?: string;
  className?: string;
}

export function NativeVideoStage({
  video,
  ariaLabel,
  isPriority = false,
  startOffsetSec,
  objectPosition = "center center",
  className = "",
}: NativeVideoStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const appliedOffsetRef = useRef(false);
  const stallRetriesRef = useRef(0);
  const [hasFrame, setHasFrame] = useState(false);

  const initialOffset = startOffsetSec ?? 0;

  useEffect(() => {
    const container = containerRef.current;
    const vid = videoRef.current;
    if (!container || !vid) return;

    let isVisible = false;
    vid.muted = true;
    vid.playsInline = true;
    vid.loop = true;

    const tryPlay = () => {
      if (!isVisible) return;
      vid.preload = "auto";
      if (vid.paused) {
        const promise = vid.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {
            // Autoplay blocked fallback: poster remains visible gracefully
          });
        }
      }
    };

    const handleLoadedMetadata = () => {
      if (
        initialOffset > 0 &&
        !appliedOffsetRef.current &&
        vid.currentTime < initialOffset - 0.1
      ) {
        appliedOffsetRef.current = true;
        vid.currentTime = Math.min(
          initialOffset,
          Math.max(0, (vid.duration || initialOffset) - 1)
        );
      }
      if (isVisible) tryPlay();
    };

    const handleCanPlay = () => {
      if (initialOffset === 0 || vid.currentTime >= initialOffset - 0.15) {
        setHasFrame(true);
      }
      if (isVisible) tryPlay();
    };

    const handleStalled = () => {
      if (isVisible && stallRetriesRef.current < 2) {
        stallRetriesRef.current += 1;
        tryPlay();
      }
    };

    const handleEnded = () => {
      if (initialOffset > 0) {
        vid.currentTime = 0;
        if (isVisible) tryPlay();
      }
    };

    const handleError = () => {
      setHasFrame(false);
    };

    vid.addEventListener("loadedmetadata", handleLoadedMetadata);
    vid.addEventListener("canplay", handleCanPlay);
    vid.addEventListener("stalled", handleStalled);
    vid.addEventListener("ended", handleEnded);
    vid.addEventListener("error", handleError);

    if (vid.readyState >= 1) {
      handleLoadedMetadata();
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            tryPlay();
          } else if (!vid.paused) {
            vid.pause();
          }
        }
      },
      { rootMargin: "35% 0px 35% 0px" }
    );

    io.observe(container);

    return () => {
      vid.removeEventListener("loadedmetadata", handleLoadedMetadata);
      vid.removeEventListener("canplay", handleCanPlay);
      vid.removeEventListener("stalled", handleStalled);
      vid.removeEventListener("ended", handleEnded);
      vid.removeEventListener("error", handleError);
      io.disconnect();
      if (!vid.paused) {
        vid.pause();
      }
    };
  }, [isPriority, initialOffset, video.src]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#25251F] ${className}`}
    >
      {/* Poster fallback visible until video has a non-black decoded frame */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={video.poster}
        alt={ariaLabel}
        decoding="async"
        loading={isPriority ? "eager" : "lazy"}
        style={{ objectPosition }}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          hasFrame ? "opacity-0" : "opacity-100"
        }`}
      />
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        aria-label={ariaLabel}
        data-video-slug={video.slug}
        data-video-ready={hasFrame ? "true" : "false"}
        muted
        playsInline
        loop
        preload={isPriority ? "metadata" : "none"}
        onLoadedData={(e) => {
          if (initialOffset === 0 || e.currentTarget.currentTime >= initialOffset - 0.15) {
            setHasFrame(true);
          }
        }}
        onSeeked={(e) => {
          if (e.currentTarget.currentTime >= initialOffset - 0.15) {
            setHasFrame(true);
          }
        }}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (!hasFrame && (initialOffset === 0 || el.currentTime >= initialOffset - 0.15)) {
            setHasFrame(true);
          }
        }}
        onPlaying={(e) => {
          if (initialOffset === 0 || e.currentTarget.currentTime >= initialOffset - 0.15) {
            setHasFrame(true);
          }
        }}
        style={{ objectPosition }}
        className={`relative z-10 block h-full w-full object-cover transition-opacity duration-300 ${
          hasFrame ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
