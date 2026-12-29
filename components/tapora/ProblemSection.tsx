"use client";

import React from "react";
import { FadeIn, SectionHeader } from "./MotionWrapper";

const PROBLEMS = [
  {
    num: "01",
    title: "Details get lost",
    description:
      "Paper cards end up in pockets or drawers. When customers actually need your phone number or address, it is nowhere to be found.",
  },
  {
    num: "02",
    title: "Too many separate links",
    description:
      "Sharing your Google Review page, WhatsApp, Instagram, and location one by one creates friction at the exact moment a customer is ready to connect.",
  },
  {
    num: "03",
    title: "Reviews are hard to start",
    description:
      "Even satisfied customers hesitate when staring at an empty review box, unsure how to put their experience into words.",
  },
  {
    num: "04",
    title: "Printed cards become outdated",
    description:
      "Change a phone number, add a branch, or update your hours, and every printed card in circulation is instantly obsolete.",
  },
];

export function ProblemSection() {
  return (
    <section className="border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="02 — The Problem"
          title="Why traditional cards fall short."
          description="First impressions deserve better than static paper that gets misplaced or goes out of date."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[#232730] bg-[#232730] sm:grid-cols-2">
          {PROBLEMS.map((item, index) => (
            <FadeIn
              key={item.num}
              delay={index * 0.06}
              className="bg-[#090B0E] p-7 sm:p-9 transition-colors duration-300 hover:bg-[#0E1015]"
            >
              <span className="font-mono-tech text-xs tracking-[0.22em] text-[#C9A96E]">
                {item.num}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#F7F6F2]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9A9FA8] sm:text-base">
                {item.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
