import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TAPORA — One Tap. A Better Business Experience.",
  description:
    "Premium NFC digital business cards and AI Google Review assistant. Connect with customers, share your business identity, and simplify genuine Google Reviews.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#060709] text-[#F7F6F2] antialiased selection:bg-[#C9A96E]/30 selection:text-[#F7F6F2]">
        {children}
      </body>
    </html>
  );
}
