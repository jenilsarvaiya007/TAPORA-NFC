"use client";

import React, { useRef, useState } from "react";
import { TaporaLogo } from "./TaporaLogo";
import { NFCScanAnimation } from "./NFCScanAnimation";
import { usePrefersReducedMotion } from "./MotionWrapper";

type NFCProductCardProps = {
  scanning?: boolean;
  connected?: boolean;
  onTap?: () => void;
  className?: string;
};

export function NFCProductCard({
  scanning = false,
  connected = false,
  onTap,
  className = "",
}: NFCProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === "touch") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 12;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, hovered: true });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35, hovered: false });
  };

  const isWaveActive = scanning || connected || tilt.hovered;

  return (
    <div
      className={`[perspective:1200px] ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label="Interactive TAPORA NFC card. Press Enter or tap to preview digital profile."
        onClick={onTap}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onTap?.();
          }
        }}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.hovered
            ? "transform 120ms ease-out"
            : "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="group relative aspect-[1.586/1] w-full max-w-[380px] cursor-pointer select-none overflow-hidden rounded-[22px] border border-[#C9A96E]/35 bg-[#0C0D10] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.04)_inset] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
      >
        {/* Brushed matte micro-texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)",
            backgroundSize: "14px 14px",
          }}
        />

        {/* Pointer-following specular reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.hovered || scanning ? 1 : 0.45,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(229, 207, 160, 0.16), transparent 55%)`,
          }}
        />

        {/* Soft ambient light sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5CFA0]/[0.06] to-transparent animate-sheen"
        />

        {/* Metallic inner hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[1px] rounded-[21px] border border-white/[0.05]"
        />

        {/* Curved upper NFC scanning zone */}
        <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="relative flex flex-col items-center pt-1">
            {/* Curved scan arc divider */}
            <svg
              viewBox="0 0 340 68"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 w-[112%] -translate-x-1/2"
            >
              <path
                d="M12 62C90 12 250 12 328 62"
                stroke="url(#scanArc)"
                strokeWidth="1.15"
              />
              <defs>
                <linearGradient id="scanArc" x1="12" y1="36" x2="328" y2="36" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C9A96E" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#C9A96E" stopOpacity={isWaveActive ? "0.75" : "0.35"} />
                  <stop offset="1" stopColor="#C9A96E" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative z-10 flex w-full items-center justify-between">
              <TaporaLogo size="sm" tone="gold" />
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isWaveActive
                    ? "border-[#C9A96E]/60 bg-[#C9A96E]/15 text-[#E5CFA0]"
                    : "border-white/10 bg-white/[0.03] text-[#9A9FA8]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    connected
                      ? "bg-emerald-400"
                      : isWaveActive
                      ? "bg-[#E5CFA0]"
                      : "bg-[#C9A96E]/60"
                  }`}
                />
                {connected ? "Connected" : scanning ? "Scanning" : "NFC"}
              </span>
            </div>

            <div className="mt-2 flex flex-col items-center">
              <NFCScanAnimation active={isWaveActive} />
              <span
                className={`mt-0.5 font-mono-tech text-[9px] uppercase tracking-[0.28em] transition-colors duration-300 ${
                  isWaveActive ? "text-[#E5CFA0]" : "text-[#9A9FA8]/80"
                }`}
              >
                TAP TO CONNECT
              </span>
            </div>
          </div>

          {/* Card bottom metadata */}
          <div className="relative z-10 flex items-end justify-between border-t border-white/[0.06] pt-3">
            <div>
              <p className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-[#9A9FA8]">
                Business Identity
              </p>
              <p className="mt-0.5 text-xs font-medium tracking-wide text-[#F7F6F2]">
                Smart NFC + AI Review
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#C9A96E]/80">
                13.56 MHz
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
