"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { NFCProductCard } from "./NFCProductCard";
import { PhoneProfilePreview } from "./PhoneProfilePreview";
import { IconArrowRight, IconNfc } from "./Icons";
import { usePrefersReducedMotion } from "./MotionWrapper";

type StageState = "idle" | "scanning" | "connected";

export function HeroSection() {
  const reduced = usePrefersReducedMotion();
  const [stage, setStage] = useState<StageState>("idle");

  // Run one refined intro sequence on mount so visitors immediately see the tap -> profile flow
  useEffect(() => {
    if (reduced) {
      setStage("connected");
      return;
    }
    const t1 = window.setTimeout(() => setStage("scanning"), 900);
    const t2 = window.setTimeout(() => setStage("connected"), 2150);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reduced]);

  const triggerTapSequence = () => {
    if (reduced) {
      setStage("connected");
      return;
    }
    setStage("scanning");
    window.setTimeout(() => {
      setStage("connected");
    }, 1050);
  };

  const resetSequence = () => {
    setStage("idle");
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-32">
      {/* Subtle ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#C9A96E]/[0.07] blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Copy & CTAs */}
        <div className="lg:col-span-6">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#C9A96E]">
            THE SMARTER WAY TO CONNECT.
          </p>

          <h1 className="mt-4 font-display text-4xl font-semibold uppercase tracking-[-0.02em] text-[#F7F6F2] sm:text-5xl lg:text-[56px] lg:leading-[1.04]">
            ONE TAP.{" "}
            <span className="bg-gradient-to-r from-[#F7F6F2] via-[#E5CFA0] to-[#C9A96E] bg-clip-text text-transparent">
              A BETTER BUSINESS EXPERIENCE.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9A9FA8] sm:text-lg">
            Connect with customers, share your complete business identity in a single tap, and help genuine experiences turn into clear Google Reviews with TAPORA.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn text-sm sm:text-base">
              Get Your TAPORA Card
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/#features" className="btn-secondary text-sm sm:text-base">
              Explore Features
            </Link>
          </div>

          {/* Interactive stage control */}
          <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-6">
            <button
              type="button"
              onClick={stage === "connected" ? resetSequence : triggerTapSequence}
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A96E]/35 bg-[#C9A96E]/10 px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E5CFA0] transition-colors hover:bg-[#C9A96E]/20"
            >
              <IconNfc className="h-3.5 w-3.5" />
              {stage === "connected"
                ? "Replay Tap Demo"
                : stage === "scanning"
                ? "Connecting..."
                : "Simulate NFC Tap"}
            </button>
            <span className="text-xs text-[#9A9FA8]">
              Interactive website demonstration — tap the card or phone buttons.
            </span>
          </div>
        </div>

        {/* Right: 3D Physical NFC Card + Phone Profile Stage */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto flex max-w-[540px] flex-col items-center justify-center gap-6 sm:flex-row sm:items-center sm:justify-between">
            {/* Physical NFC Card */}
            <div
              className={`relative z-20 w-full max-w-[320px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[300px] ${
                stage === "scanning" ? "sm:translate-x-4" : ""
              }`}
            >
              <NFCProductCard
                scanning={stage === "scanning"}
                connected={stage === "connected"}
                onTap={triggerTapSequence}
              />
            </div>

            {/* Smartphone Digital Profile */}
            <div
              className={`relative z-10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                stage === "scanning"
                  ? "sm:-translate-x-10 sm:scale-[1.02]"
                  : stage === "connected"
                  ? "sm:-translate-x-4"
                  : "sm:translate-x-0"
              }`}
            >
              <PhoneProfilePreview
                connected={stage === "connected"}
                scanning={stage === "scanning"}
                onReset={resetSequence}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
