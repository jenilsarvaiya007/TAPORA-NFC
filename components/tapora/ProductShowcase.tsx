"use client";

import React from "react";
import { FadeIn, SectionHeader } from "./MotionWrapper";
import { TaporaLogo } from "./TaporaLogo";
import { NFCScanAnimation } from "./NFCScanAnimation";

export function ProductShowcase() {
  return (
    <section className="border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="06 — Hardware & Software"
          title="Designed for every counter, pocket, and screen."
          description="One unified identity system across physical NFC cards, reception standees, mobile profiles, and QR backups."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* 1. Physical TAPORA NFC Card */}
          <FadeIn delay={0}>
            <div className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:border-[#C9A96E]/45">
              <div className="flex h-44 items-center justify-center rounded-xl bg-[#07080A] p-4">
                <div className="relative flex aspect-[1.58/1] w-full max-w-[200px] flex-col justify-between rounded-xl border border-[#C9A96E]/40 bg-[#0D0E12] p-3.5 shadow-xl transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <TaporaLogo size="sm" tone="gold" />
                  </div>
                  <div className="flex justify-center">
                    <NFCScanAnimation active={false} className="scale-75" />
                  </div>
                  <div className="border-t border-white/[0.06] pt-1.5 font-mono-tech text-[8px] uppercase tracking-[0.2em] text-[#9A9FA8]">
                    Matte Black NFC
                  </div>
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-display text-base font-semibold text-[#F7F6F2]">
                  Physical NFC Card
                </h3>
                <p className="mt-1.5 text-sm text-[#9A9FA8]">
                  Matte black pocket card with champagne-gold detailing and a curved upper scan zone.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 2. NFC Standee */}
          <FadeIn delay={0.06}>
            <div className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:border-[#C9A96E]/45">
              <div className="flex h-44 items-center justify-center rounded-xl bg-[#07080A] p-4">
                <div className="relative flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="flex h-28 w-24 flex-col items-center justify-between rounded-t-xl rounded-b-sm border border-[#C9A96E]/40 bg-gradient-to-b from-[#13151B] to-[#0A0B0E] p-3 shadow-xl">
                    <TaporaLogo variant="mark" size="sm" />
                    <span className="font-mono-tech text-[7px] uppercase tracking-[0.2em] text-[#E5CFA0]">
                      TAP OR SCAN
                    </span>
                    <div className="h-7 w-7 rounded border border-[#C9A96E]/30 bg-white/[0.04]" />
                  </div>
                  <div className="h-2.5 w-28 rounded-b-md border border-t-0 border-[#C9A96E]/40 bg-[#1B1D24]" />
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-display text-base font-semibold text-[#F7F6F2]">
                  Countertop NFC Standee
                </h3>
                <p className="mt-1.5 text-sm text-[#9A9FA8]">
                  Built for reception desks, checkout counters, and salon stations.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 3. Smartphone Digital Profile */}
          <FadeIn delay={0.12}>
            <div className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:border-[#C9A96E]/45">
              <div className="flex h-44 items-center justify-center rounded-xl bg-[#07080A] p-4">
                <div className="flex h-32 w-20 flex-col justify-between rounded-2xl border-2 border-[#2B303B] bg-[#0D0F14] p-2.5 shadow-xl transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="mx-auto h-1 w-6 rounded-full bg-white/15" />
                  <div className="space-y-1.5 text-center">
                    <div className="mx-auto h-5 w-5 rounded-md bg-[#C9A96E]/25" />
                    <div className="h-1.5 w-12 mx-auto rounded bg-white/30" />
                    <div className="h-3.5 w-full rounded bg-[#C9A96E]" />
                    <div className="h-2.5 w-full rounded border border-white/10" />
                    <div className="h-2.5 w-full rounded border border-white/10" />
                  </div>
                  <div className="mx-auto h-0.5 w-5 rounded-full bg-white/20" />
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-display text-base font-semibold text-[#F7F6F2]">
                  Smartphone Digital Profile
                </h3>
                <p className="mt-1.5 text-sm text-[#9A9FA8]">
                  Instant mobile web profile with Google Review, WhatsApp, Instagram, and Call buttons.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 4. QR Code Backup */}
          <FadeIn delay={0.18}>
            <div className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:border-[#C9A96E]/45">
              <div className="flex h-44 items-center justify-center rounded-xl bg-[#07080A] p-4">
                <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-[#C9A96E]/35 bg-[#F7F6F2] p-3 shadow-xl transition-transform duration-300 group-hover:-translate-y-1">
                  {/* Crisp geometric QR representation */}
                  <svg viewBox="0 0 36 36" className="h-full w-full text-[#090A0C]" fill="currentColor" aria-hidden="true">
                    <rect x="2" y="2" width="10" height="10" rx="1.5" />
                    <rect x="4" y="4" width="6" height="6" fill="#F7F6F2" />
                    <rect x="5.5" y="5.5" width="3" height="3" />
                    <rect x="24" y="2" width="10" height="10" rx="1.5" />
                    <rect x="26" y="4" width="6" height="6" fill="#F7F6F2" />
                    <rect x="27.5" y="5.5" width="3" height="3" />
                    <rect x="2" y="24" width="10" height="10" rx="1.5" />
                    <rect x="4" y="26" width="6" height="6" fill="#F7F6F2" />
                    <rect x="5.5" y="27.5" width="3" height="3" />
                    <rect x="15" y="4" width="3" height="3" />
                    <rect x="15" y="10" width="3" height="6" />
                    <rect x="4" y="15" width="6" height="3" />
                    <rect x="15" y="19" width="6" height="3" />
                    <rect x="24" y="15" width="4" height="4" />
                    <rect x="30" y="16" width="4" height="8" />
                    <rect x="16" y="26" width="5" height="8" />
                    <rect x="24" y="26" width="4" height="4" />
                    <rect x="30" y="29" width="4" height="5" />
                  </svg>
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-display text-base font-semibold text-[#F7F6F2]">
                  Dynamic QR Code
                </h3>
                <p className="mt-1.5 text-sm text-[#9A9FA8]">
                  Generated per business so every camera-equipped phone can connect even without NFC.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
