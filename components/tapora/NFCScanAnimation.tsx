"use client";

import React from "react";

export function NFCScanAnimation({
  active = false,
  className = "",
}: {
  active?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none relative flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Expanding pulse rings when active */}
      {active && (
        <>
          <span className="absolute h-12 w-12 rounded-full border border-[#C9A96E]/65 motion-safe:animate-ping" />
          <span
            className="absolute h-16 w-16 rounded-full border border-[#E5CFA0]/35 motion-safe:animate-ping"
            style={{ animationDelay: "300ms" }}
          />
        </>
      )}

      {/* Concentric curved NFC wave arcs */}
      <svg
        viewBox="0 0 80 56"
        fill="none"
        className="h-12 w-16 transition-all duration-500"
      >
        <circle
          cx="40"
          cy="44"
          r="3.2"
          fill={active ? "#E5CFA0" : "#C9A96E"}
          className="transition-colors duration-300"
        />
        <path
          d="M30 35C35.5 29.5 44.5 29.5 50 35"
          stroke={active ? "#E5CFA0" : "#C9A96E"}
          strokeOpacity={active ? 1 : 0.55}
          strokeWidth={active ? "2.1" : "1.7"}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
        <path
          d="M22 27C31.9 17.1 48.1 17.1 58 27"
          stroke={active ? "#E5CFA0" : "#C9A96E"}
          strokeOpacity={active ? 0.9 : 0.4}
          strokeWidth={active ? "2.1" : "1.7"}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
        <path
          d="M14 19C28.4 4.6 51.6 4.6 66 19"
          stroke={active ? "#E5CFA0" : "#C9A96E"}
          strokeOpacity={active ? 0.78 : 0.25}
          strokeWidth={active ? "2.1" : "1.7"}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
      </svg>
    </div>
  );
}
