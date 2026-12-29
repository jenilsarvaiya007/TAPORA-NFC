import React from "react";
import Link from "next/link";
import { company } from "@/lib/company";
import { TaporaLogo } from "./TaporaLogo";

const FOOTER_LINKS = [
  { label: "NFC", href: "/nfc" },
  { label: "AI Reviews", href: "/ai-reviews" },
  { label: "About", href: "/about" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#060709] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link href="/" aria-label="TAPORA home">
              <TaporaLogo size="md" tone="gold" />
            </Link>
            <p className="mt-3 text-xs text-[#9A9FA8]">
              Smart NFC business cards &amp; genuine AI review assistance.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#9A9FA8]" aria-label="Footer navigation">
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#F7F6F2]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#9A9FA8] sm:flex-row sm:items-center">
          <p>{company.name}</p>
          <p>{company.email}</p>
        </div>
      </div>
    </footer>
  );
}
