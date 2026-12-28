import emblemUrl from "@/assets/rafi-emblem.webp";

type Props = {
  size?: number;
  className?: string;
};

/**
 * The official shield badge from the poster:
 * warm ivory shield with rose-gold border and the Rafi's Science Care emblem.
 */
export function ShieldLogo({ size = 48, className = "" }: Props) {
  const width = Math.round(size * (186 / 256));
  const height = size;
  return (
    <span
      className={`relative inline-flex shrink-0 select-none items-center justify-center drop-shadow-[0_6px_16px_rgba(0,0,0,0.35)] ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 186 256"
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="shieldCopperBorder" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f1c3a8" />
            <stop offset="0.5" stopColor="#cc835e" />
            <stop offset="1" stopColor="#9b553a" />
          </linearGradient>
          <linearGradient id="shieldCreamFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fcf5ea" />
            <stop offset="1" stopColor="#efe3cd" />
          </linearGradient>
        </defs>
        <path d="M3 0 H183 V184 L93 255 L3 184 Z" fill="url(#shieldCopperBorder)" />
        <path d="M10 0 H176 V180 L93 244 L10 180 Z" fill="url(#shieldCreamFill)" />
      </svg>
      <img
        src={emblemUrl}
        alt=""
        loading="eager"
        decoding="async"
        className="relative z-10 block object-contain"
        style={{ width: "74%", height: "68%", marginTop: "-8%" }}
      />
    </span>
  );
}
