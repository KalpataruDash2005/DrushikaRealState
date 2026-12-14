"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <span className="inline-block font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#6B7058]">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.015em] text-[#2F2F2F] sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 font-sans text-sm leading-[1.65] text-[#2F2F2F]/80 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
