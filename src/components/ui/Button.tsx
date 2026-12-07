import type { ButtonHTMLAttributes, Ref } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "hero";
export type ButtonSize = "sm" | "md";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  ref?: Ref<HTMLButtonElement>;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-on-brand hover:bg-brand-hover active:scale-[0.99] border border-transparent",
  secondary:
    "bg-surface text-ink border border-control-line hover:border-control-line-hover hover:bg-surface-subtle active:scale-[0.99]",
  ghost:
    "bg-transparent text-muted hover:text-ink hover:bg-surface-subtle border border-transparent",
  hero:
    "bg-hero-surface text-hero-ink border border-hero-control-line hover:bg-hero-surface-hover focus-visible:outline-[var(--color-hero-focus-ring)] active:scale-[0.99]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-3.5 py-2 text-sm",
  md: "min-h-11 px-4 py-2.5 text-sm sm:text-[15px]",
};

export function Button({
  variant = "secondary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-150 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
