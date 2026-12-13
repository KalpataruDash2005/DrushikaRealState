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
    "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-sans text-sm font-medium tracking-wide transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526B4F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EC]";

  const variantStyles =
    variant === "primary"
      ? "bg-[#526B4F] text-[#FFFFFF] shadow-sm hover:-translate-y-0.5 hover:bg-[#394C37] hover:shadow-md active:translate-y-0"
      : "border border-[#D8C4A5] bg-[#FFFFFF]/80 text-[#34352F] hover:-translate-y-0.5 hover:border-[#526B4F] hover:bg-[#F3EBDD]";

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
