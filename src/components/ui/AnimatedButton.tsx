"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary";
  className?: string;
}

export function AnimatedButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className,
}: AnimatedButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#626D4B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F0E5]";

  const variantStyles =
    variant === "primary"
      ? "bg-[#626D4B] text-[#F4F0E5] hover:-translate-y-0.5 hover:bg-[#4D593D] active:translate-y-0"
      : "border border-[#B68B68]/70 bg-[#F4F0E5] text-[#25251F] hover:-translate-y-0.5 hover:border-[#4D593D] hover:bg-[#ECE6D8]";

  if (href) {
    return (
      <a href={href} className={cn(baseStyles, variantStyles, className)}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(baseStyles, variantStyles, className)}
    >
      {children}
    </button>
  );
}
