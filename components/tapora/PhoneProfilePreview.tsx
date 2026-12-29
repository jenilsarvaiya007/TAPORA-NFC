"use client";

import React, { useState } from "react";
import { TaporaLogo } from "./TaporaLogo";
import {
  IconStar,
  IconMessage,
  IconInstagram,
  IconPhone,
  IconSparkles,
  IconCheckCircle,
  IconRotateCcw,
} from "./Icons";

type DemoActionKey = "google" | "whatsapp" | "instagram" | "call" | null;

const DEMO_RESPONSES: Record<Exclude<DemoActionKey, null>, { title: string; detail: string }> = {
  google: {
    title: "Demo: Google Review Link",
    detail: "Opens Example Salon's Google Review page (or AI Review Assistant). No real review is submitted in this preview.",
  },
  whatsapp: {
    title: "Demo: WhatsApp Direct Chat",
    detail: "Opens a pre-addressed WhatsApp conversation with Example Salon in one tap.",
  },
  instagram: {
    title: "Demo: Instagram Profile",
    detail: "Opens @examplesalon on Instagram so customers can follow and browse recent work.",
  },
  call: {
    title: "Demo: Instant Phone Call",
    detail: "Dials Example Salon directly from the customer's mobile phone.",
  },
};

export function PhoneProfilePreview({
  connected = true,
  scanning = false,
  onReset,
  className = "",
}: {
  connected?: boolean;
  scanning?: boolean;
  onReset?: () => void;
  className?: string;
}) {
  const [activeDemo, setActiveDemo] = useState<DemoActionKey>(null);

  const buttons: {
    key: Exclude<DemoActionKey, null>;
    label: string;
    icon: React.ReactNode;
    primary?: boolean;
  }[] = [
    {
      key: "google",
      label: "Google Review",
      icon: <IconStar className="h-3.5 w-3.5" />,
      primary: true,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      icon: <IconMessage className="h-3.5 w-3.5" />,
    },
    {
      key: "instagram",
      label: "Instagram",
      icon: <IconInstagram className="h-3.5 w-3.5" />,
    },
    {
      key: "call",
      label: "Call",
      icon: <IconPhone className="h-3.5 w-3.5" />,
    },
  ];

  return (
    <div className={`relative mx-auto w-[256px] sm:w-[272px] ${className}`}>
      {/* Phone outer titanium frame */}
      <div className="relative overflow-hidden rounded-[38px] border-[3px] border-[#2A2E39] bg-[#090A0D] p-2.5 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.06)_inset]">
        {/* Dynamic Island / Speaker */}
        <div className="mx-auto mb-2.5 flex h-4 w-20 items-center justify-center rounded-full bg-black">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1C2029]" />
        </div>

        {/* Screen */}
        <div className="relative min-h-[386px] overflow-hidden rounded-[28px] border border-white/[0.06] bg-gradient-to-b from-[#13151B] via-[#0C0E12] to-[#08090C] p-4">
          {!connected ? (
            <div className="flex h-[354px] flex-col items-center justify-between py-6 text-center transition-opacity duration-300">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#9A9FA8]">
                {scanning ? "Reading NFC Tag..." : "NFC Ready"}
              </span>

              <div className="relative flex flex-col items-center">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full border transition-all duration-500 ${
                    scanning
                      ? "border-[#C9A96E] bg-[#C9A96E]/15 shadow-[0_0_30px_rgba(201,169,110,0.35)]"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <TaporaLogo variant="mark" size="md" />
                </div>
                <p className="mt-4 text-xs font-medium text-[#F7F6F2]">
                  {scanning ? "Opening Example Salon" : "Hold near TAPORA card"}
                </p>
                <p className="mt-1 text-[11px] text-[#9A9FA8]">
                  {scanning ? "Connecting..." : "Tap the card to preview"}
                </p>
              </div>

              <div className="h-1 w-20 rounded-full bg-white/10" />
            </div>
          ) : (
            <div className="flex min-h-[354px] flex-col justify-between transition-all duration-500">
              <div>
                {/* Top demo badge + reset */}
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/10 px-2 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#E5CFA0]">
                    <IconCheckCircle className="h-2.5 w-2.5" />
                    Demo Profile
                  </span>
                  {onReset && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveDemo(null);
                        onReset();
                      }}
                      className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] text-[#9A9FA8] transition-colors hover:text-[#F7F6F2]"
                      aria-label="Reset card and phone animation"
                    >
                      <IconRotateCcw className="h-2.5 w-2.5" />
                      Reset
                    </button>
                  )}
                </div>

                {/* Business Logo & Header */}
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C9A96E]/40 bg-gradient-to-br from-[#1E2129] to-[#111318] font-display text-sm font-semibold tracking-wider text-[#E5CFA0] shadow-inner">
                    ES
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-semibold text-[#F7F6F2]">
                    Example Salon
                  </h3>
                  <p className="text-[11px] text-[#9A9FA8]">
                    Premium Hair &amp; Beauty Studio
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 space-y-2">
                  {buttons.map((btn) => {
                    const isSelected = activeDemo === btn.key;
                    return (
                      <button
                        key={btn.key}
                        type="button"
                        onClick={() => setActiveDemo(isSelected ? null : btn.key)}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all ${
                          btn.primary
                            ? "bg-gradient-to-r from-[#D7B97F] to-[#C9A96E] text-[#090A0C] shadow-[0_6px_18px_-6px_rgba(201,169,110,0.6)] hover:brightness-105"
                            : isSelected
                            ? "border border-[#C9A96E]/60 bg-[#C9A96E]/10 text-[#F7F6F2]"
                            : "border border-[#232730] bg-[#14171D]/90 text-[#F7F6F2] hover:border-[#C9A96E]/40 hover:bg-[#191D25]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {btn.icon}
                          {btn.label}
                        </span>
                        <span className="font-mono-tech text-[9px] uppercase tracking-wider opacity-65">
                          {isSelected ? "Active" : "Tap"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Demo Preview Callout */}
                {activeDemo && (
                  <div className="mt-3 rounded-xl border border-[#C9A96E]/35 bg-[#C9A96E]/10 p-2.5 text-left">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold text-[#E5CFA0]">
                      <IconSparkles className="h-3 w-3 shrink-0" />
                      {DEMO_RESPONSES[activeDemo].title}
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-[#D8D6D0]">
                      {DEMO_RESPONSES[activeDemo].detail}
                    </p>
                  </div>
                )}
              </div>

              {/* Footer inside phone */}
              <div className="mt-3 flex items-center justify-center border-t border-white/[0.06] pt-2.5 opacity-75">
                <TaporaLogo size="sm" tone="gold" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
