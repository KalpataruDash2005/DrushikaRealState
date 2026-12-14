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
    "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4F3E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6EDE2]";

  const variantStyles =
    variant === "primary"
      ? "bg-[#6B4F3E] text-[#F6EDE2] hover:-translate-y-0.5 hover:bg-[#2F2F2F] active:translate-y-0"
      : "border border-[#D1B89F] bg-[#F6EDE2] text-[#2F2F2F] hover:-translate-y-0.5 hover:border-[#6B4F3E] hover:bg-[#D1B89F]/30";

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
