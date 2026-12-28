import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Kept for call-site compatibility; content is never hidden on scroll. */
  delay?: number;
};

/**
 * Simple wrapper — content is rendered and visible immediately.
 * Avoids `opacity: 0` scroll animations that cause dark blank areas on mobile fling-scrolls.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
