"use client";

import React from "react";
import { FadeIn, SectionHeader } from "./MotionWrapper";

const STEPS = [
  {
    step: "01",
    title: "Tap or Scan",
    description:
      "The customer taps their smartphone near the curved upper NFC zone of your TAPORA card or standee, or scans the backup QR code.",
  },
  {
    step: "02",
    title: "Open Digital Profile",
    description:
      "Your branded TAPORA profile opens instantly in the mobile browser with your logo, Google Review button, WhatsApp, Instagram, and call link.",
  },
  {
    step: "03",
    title: "Improve Your Review with AI",
    description:
      "If the customer chooses, the AI Review Assistant refines their own rough notes for grammar and clarity without inventing details.",
  },
  {
    step: "04",
    title: "Continue to Google Reviews",
    description:
      "The customer copies or edits their wording and posts their genuine review directly on Google.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="04 — The Journey"
          title="How it works."
          description="From physical tap to published Google Review in four effortless steps."
        />

        <div className="relative mt-14">
          {/* Connected horizontal hairline on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-[#C9A96E]/40 via-[#C9A96E]/20 to-transparent lg:block"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item, idx) => (
              <FadeIn key={item.step} delay={idx * 0.08} className="relative">
                <div className="flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A96E]/45 bg-[#0D0F13] font-mono-tech text-xs font-semibold tracking-wider text-[#E5CFA0] shadow-[0_0_24px_rgba(201,169,110,0.12)]">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-[#F7F6F2]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9A9FA8]">
                  {item.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
