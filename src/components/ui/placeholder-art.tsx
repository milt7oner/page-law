import { cn } from "@/lib/utils";

/**
 * Composición arquitectónica abstracta (columnas, arco y luz) usada mientras
 * no existan fotografías institucionales. Es SVG puro: sin peso de imagen ni CLS.
 */
export function PlaceholderArt({ className, variant = "arch" }: { className?: string; variant?: "arch" | "columns" | "portrait" }) {
  return (
    <svg
      aria-hidden
      className={cn("absolute inset-0 size-full", className)}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <radialGradient id={`light-${variant}`} cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f8f7f4" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#f8f7f4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#light-${variant})`} />
      {variant === "arch" && (
        <g stroke="#b99a5b" strokeOpacity="0.45" strokeWidth="0.75">
          <path d="M120 500V210a80 80 0 0 1 160 0v290" />
          <path d="M140 500V214a60 60 0 0 1 120 0v286" strokeOpacity="0.25" />
          <path d="M40 500V120M360 500V120M20 120h360" strokeOpacity="0.2" />
        </g>
      )}
      {variant === "columns" && (
        <g stroke="#b99a5b" strokeOpacity="0.35" strokeWidth="0.75">
          {[60, 130, 200, 270, 340].map((x) => (
            <path key={x} d={`M${x} 470V110M${x - 14} 110h28M${x - 14} 470h28`} />
          ))}
          <path d="M30 110h340M30 96h340M200 40 30 96M200 40l170 56" strokeOpacity="0.25" />
        </g>
      )}
      {variant === "portrait" && (
        <g stroke="#b99a5b" strokeOpacity="0.35" strokeWidth="0.75">
          <circle cx="200" cy="200" r="62" />
          <path d="M90 500c0-90 50-160 110-160s110 70 110 160" />
        </g>
      )}
    </svg>
  );
}
