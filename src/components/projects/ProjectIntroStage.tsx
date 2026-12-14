"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ProjectIntroStageProps {
  visible: boolean;
  projectName: string;
  location: string;
  introVideo: string;
  onComplete: () => void;
}

export function ProjectIntroStage({
  visible,
  projectName,
  location,
  introVideo,
  onComplete,
}: ProjectIntroStageProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4F0E5] px-6 text-center"
          role="status"
          aria-live="polite"
        >
          <div className="w-full max-w-2xl overflow-hidden border border-[#B68B68]/50 bg-[#FFFFFF] p-2">
            <div className="relative aspect-video w-full overflow-hidden bg-[#ECE6D8]">
              <video
                src={introVideo}
                autoPlay
                muted
                playsInline
                onEnded={onComplete}
                onError={onComplete}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#4D593D]">
            {location}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#25251F] sm:text-4xl">
            {projectName}
          </h2>

          <button
            type="button"
            onClick={onComplete}
            className="mt-5 font-sans text-xs font-medium tracking-widest text-[#4D593D] underline underline-offset-4 transition-colors hover:text-[#25251F]"
          >
            Enter Walkthrough
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
