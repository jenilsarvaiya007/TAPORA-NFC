import React from "react";

type TaporaLogoProps = {
  variant?: "full" | "compact" | "mark";
  tone?: "gold" | "ivory";
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function TaporaLogo({
  variant = "full",
  tone = "gold",
  size = "md",
  className = "",
}: TaporaLogoProps) {
  const primary = tone === "gold" ? "#C9A96E" : "#F7F6F2";
  const accent = tone === "gold" ? "#E5CFA0" : "#C9A96E";

  const iconSizes = {
    sm: "h-6 w-6",
    md: "h-7 w-7",
    lg: "h-9 w-9",
  };

  const textSizes = {
    sm: "text-xs tracking-[0.22em]",
    md: "text-sm tracking-[0.24em]",
    lg: "text-base tracking-[0.26em]",
  };

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className={iconSizes[size]}
      >
        <circle
          cx="18"
          cy="18"
          r="16.5"
          stroke={primary}
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <circle cx="18" cy="21.5" r="2.2" fill={accent} />
        <path
          d="M12.6 16.5C15.6 13.5 20.4 13.5 23.4 16.5"
          stroke={primary}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M9.2 12.8C14.1 7.9 21.9 7.9 26.8 12.8"
          stroke={accent}
          strokeOpacity="0.75"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      {variant !== "mark" && (
        <span
          className={`font-display font-semibold uppercase ${textSizes[size]}`}
          style={{ color: tone === "gold" ? "#F7F6F2" : "#F7F6F2" }}
        >
          {variant === "compact" ? "TAPORA" : "TAPORA"}
        </span>
      )}
    </span>
  );
}
