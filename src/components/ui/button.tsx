import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-ink-950 text-white hover:bg-brand-dark",
  secondary: "border border-border bg-white text-ink-800 hover:bg-mist",
  light: "bg-white text-ink-950 hover:bg-mist",
  ghost: "text-ink-700 hover:bg-mist hover:text-ink-950",
};

const sizes = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-base",
};

type ButtonStyleOptions = {
  className?: string;
  size?: keyof typeof sizes;
  variant?: keyof typeof variants;
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleOptions;

export function buttonStyles({
  className,
  size = "md",
  variant = "primary",
}: ButtonStyleOptions = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-md font-medium transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({
  className,
  size = "md",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonStyles({ className, size, variant })}
      {...props}
    />
  );
}
