"use client";

import React from "react";
import Link from "next/link";
import { FadeIn } from "./MotionWrapper";
import { IconArrowRight } from "./Icons";

export function CTASection() {
  return (
    <section className="border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-[#C9A96E]/35 bg-gradient-to-b from-[#13151B] to-[#090A0D] px-6 py-16 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-[#C9A96E]/10 blur-[100px]"
            />
            <p className="relative font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#C9A96E]">
              Ready for your business
            </p>
            <h2 className="relative mt-4 font-display text-3xl font-semibold uppercase tracking-tight text-[#F7F6F2] sm:text-5xl">
              MAKE EVERY TAP COUNT.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-base text-[#9A9FA8] sm:text-lg">
              Launch your TAPORA NFC card, digital business profile, and AI Google Review workflow in minutes.
            </p>
            <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="btn text-sm sm:text-base">
                GET YOUR TAPORA CARD
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="btn-secondary text-sm sm:text-base">
                View Pricing
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
