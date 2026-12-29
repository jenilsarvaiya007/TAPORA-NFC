"use client";

import React from "react";
import { FadeIn, SectionHeader } from "./MotionWrapper";
import {
  IconNfc,
  IconSmartphone,
  IconSparkles,
  IconStar,
  IconMessage,
  IconQrCode,
} from "./Icons";

const FEATURES = [
  {
    title: "NFC Business Card",
    description: "One tap opens the business profile directly in the customer's browser — no app required.",
    icon: IconNfc,
  },
  {
    title: "Digital Business Profile",
    description: "All important business links, contact details, and branding in one place, updated any time.",
    icon: IconSmartphone,
  },
  {
    title: "AI Review Assistant",
    description: "Helps customers express their real experiences clearly in their preferred language without fabricating facts.",
    icon: IconSparkles,
  },
  {
    title: "Google Review Integration",
    description: "Direct access to the business's Google Review page so customers stay in complete control.",
    icon: IconStar,
  },
  {
    title: "WhatsApp & Instagram",
    description: "Connect customers to your primary messaging and social channels in a single tap.",
    icon: IconMessage,
  },
  {
    title: "QR Code Access",
    description: "A built-in QR alternative for phones without NFC or for countertop standee displays.",
    icon: IconQrCode,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="03 — Capabilities"
          title="What TAPORA gives you."
          description="Every physical touchpoint paired with a fast, controllable digital identity."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <FadeIn key={feature.title} delay={index * 0.05}>
                <div className="group surface-card h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A96E]/45">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A96E]/25 bg-[#C9A96E]/10 text-[#C9A96E] transition-colors duration-300 group-hover:border-[#C9A96E]/60 group-hover:bg-[#C9A96E]/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-[#F7F6F2]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9A9FA8]">
                    {feature.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
