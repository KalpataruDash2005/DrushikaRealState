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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F5EC] px-6 text-center"
          role="status"
          aria-live="polite"
        >
          <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#D8C4A5]/80 bg-[#FFFFFF] p-2.5 shadow-sm">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#F3EBDD]">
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

          <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#657451]">
            {location}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#34352F] sm:text-4xl">
            {projectName}
          </h2>

          <button
            type="button"
            onClick={onComplete}
            className="mt-5 font-sans text-xs font-medium tracking-widest text-[#394C37]/85 underline underline-offset-4 transition-colors hover:text-[#34352F]"
          >
            Enter Walkthrough
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
