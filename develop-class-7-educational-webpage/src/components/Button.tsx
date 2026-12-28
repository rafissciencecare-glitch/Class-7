import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "orange" | "copper" | "cream" | "outline" | "outlineDark" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-bn font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper/60 focus-visible:ring-offset-2 focus-visible:ring-offset-petrol disabled:pointer-events-none disabled:opacity-60 cursor-pointer select-none";

const variants: Record<Variant, string> = {
  orange:
    "bg-gradient-to-b from-poster-orange-light to-poster-orange text-[#171009] shadow-copper-glow hover:brightness-105 active:translate-y-px",
  copper:
    "bg-gradient-to-b from-copper-light to-copper text-inkdark shadow-[0_14px_30px_-14px_rgba(217,148,113,0.6)] hover:brightness-105 active:translate-y-px",
  cream:
    "bg-cream text-inkdark shadow-soft hover:bg-white active:translate-y-px",
  outline:
    "border border-copper/45 bg-white/[0.03] text-cream hover:border-copper hover:bg-copper/10",
  outlineDark:
    "border border-inkdark/20 bg-white/40 text-inkdark hover:border-inkdark/45 hover:bg-white/80",
  ghost:
    "text-cream/85 hover:bg-white/5 hover:text-cream",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-3.5 text-[14px]",
  md: "h-12 px-5 text-[15px]",
  lg: "h-14 px-6 text-[16px] sm:text-[17px]",
};

export function btn(variant: Variant = "orange", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function Button({ variant = "orange", size = "md", className, children, ...rest }: ButtonProps) {
  return (
    <button type="button" className={btn(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function ButtonLink({
  variant = "orange",
  size = "md",
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={btn(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
