"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type LinkAction = { label: string; href: string; event?: string };
type ProfileProps = {
  name: string;
  slug: string;
  accent: string;
  theme?: string;
  category?: string;
  description?: string;
  cover?: string;
  logo?: string;
  review?: string;
  phone?: string;
  whatsapp?: string;
  website?: string;
  address?: string;
  maps?: string;
  languages: string[];
  aiAvailable: boolean;
  links: LinkAction[];
};

const iconPaths: Record<string, string> = {
  WhatsApp: "M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z M8 9c1 3 3 5 6 6l1.2-1.2 2.2 1.1-.2 2c-4.6.4-9.5-4.5-9.1-9.1l2-.2 1.1 2.2Z",
  Instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM17 7h.01",
  Call: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  Website: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18Z",
  Location: "M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Zm0-13.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
};

function ActionGrid({ links, accent }: { links: LinkAction[]; accent: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.ul className="grid grid-cols-2 gap-3 px-1" initial={reduceMotion ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}>
      {links.map((link) => (
        <motion.li key={link.label} className={link.label === "Location" ? "col-span-2" : ""} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.32 } } }}>
          <a data-event={link.event} href={link.href} className="profile-action-card group flex min-h-24 items-center gap-3 rounded-2xl px-4 py-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ color: accent, background: `${accent}18` }}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={iconPaths[link.label] ?? iconPaths.Website} /></svg>
            </span>
            <span className="min-w-0"><span className="block text-sm font-semibold">{link.label}</span>{link.label === "Location" && <span className="mt-0.5 block truncate text-xs text-white/45">Open directions</span>}</span>
            <span className="ml-auto text-white/30 transition group-hover:translate-x-0.5 group-hover:text-white/70" aria-hidden>↗</span>
          </a>
        </motion.li>
      ))}
    </motion.ul>
  );
}

function SaveContactButton({ name, phone, website, address }: { name: string; phone?: string; website?: string; address?: string }) {
  const [saved, setSaved] = useState(false);
  if (!phone) return null;
  const escape = (value: string) => value.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  function saveContact() {
    const rows = ["BEGIN:VCARD", "VERSION:3.0", `FN:${escape(name)}`, `TEL;TYPE=WORK,VOICE:${escape(phone!)}`];
    if (website) rows.push(`URL:${escape(website)}`);
    if (address) rows.push(`ADR;TYPE=WORK:;;${escape(address)};;;;`);
    rows.push("END:VCARD");
    const url = URL.createObjectURL(new Blob([rows.join("\r\n")], { type: "text/vcard;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.vcf`; anchor.click(); URL.revokeObjectURL(url);
    setSaved(true); window.setTimeout(() => setSaved(false), 2400);
  }
  return <button type="button" onClick={saveContact} className="profile-hero-pill">{saved ? "Contact ready" : "Save contact"}</button>;
}

function HeroHeader({ profile, onShare, shareNote }: { profile: ProfileProps; onShare: () => void; shareNote: string }) {
  const reduceMotion = useReducedMotion();
  return <>
    <motion.div className="relative overflow-hidden rounded-b-[28px] border-b border-white/10 bg-[#111216]" initial={reduceMotion ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
      {profile.cover ? <img src={profile.cover} alt="" className="block h-auto max-h-[25rem] w-full object-contain" /> : <div className="h-56" style={{ background: `radial-gradient(120% 140% at 80% 0%, ${profile.accent}88, transparent 70%), linear-gradient(140deg,#242329,#0a0b0e 75%)` }} />}
      <div className="absolute right-3 top-3 flex gap-2"><button type="button" className="profile-hero-pill" onClick={onShare}>{shareNote || "Share card"}</button><SaveContactButton name={profile.name} phone={profile.phone} website={profile.website} address={profile.address} /></div>
    </motion.div>
    <motion.header className="relative z-10 -mt-14 px-5 text-center" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.42 }}>
      <motion.div className="profile-avatar-ring mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-full p-[3px]" initial={reduceMotion ? false : { scale: 0.82 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}>
        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#101114] text-4xl font-semibold text-[#E8D39B]">{profile.logo ? <img src={profile.logo} alt={`${profile.name} logo`} className="h-full w-full object-cover" /> : profile.name.charAt(0)}</div>
      </motion.div>
      <h1 className="mt-5 font-display text-[1.8rem] font-semibold uppercase leading-tight tracking-[0.045em] text-[#F8F6F0]">{profile.name}</h1>
      {profile.category && <p className="mt-2 text-sm tracking-wide text-[#D0C2A1]">{profile.category}</p>}
      {profile.description && <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/55">{profile.description}</p>}
    </motion.header>
  </>;
}

function AiReviewModal({ open, onClose, profile }: { open: boolean; onClose: () => void; profile: ProfileProps }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);
  const [language, setLanguage] = useState(profile.languages[0] || "English");
  const [style, setStyle] = useState("Natural & Friendly");
  const [feedback, setFeedback] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const tags = ["Great service", "Friendly staff", "Clean space", "Quick visit"];

  async function generate() {
    const text = [feedback.trim(), ...selectedTags].filter(Boolean).join(". ");
    setBusy(true); setNote("");
    try {
      const res = await fetch("/api/ai/generate-review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug: profile.slug, language, style, feedback: text }) });
      const data = await res.json();
      if (res.ok) setDraft(data.draft); else setNote(data.error || "Could not create a draft.");
    } catch { setNote("Could not connect to the writing assistant. You can still review on Google."); }
    finally { setBusy(false); }
  }
  async function copyDraft() {
    try { await navigator.clipboard.writeText(draft); setNote("Draft copied. You can edit it before posting."); }
    catch { setNote("Select the draft and copy it to continue."); }
  }
  async function copyAndOpen() {
    if (profile.review) window.open(profile.review, "_blank", "noopener,noreferrer");
    try { await navigator.clipboard.writeText(draft); setNote("Draft copied. Finish your review in Google."); }
    catch { setNote("Google opened. Copy your draft before posting."); }

  }

  if (!mounted) return null;
  return createPortal(<AnimatePresence>{open && <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm sm:p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.section role="dialog" aria-modal="true" aria-labelledby="ai-modal-title" className="profile-sheet h-[calc(100dvh-16px)] max-h-[860px] w-full max-w-lg overflow-y-auto overflow-x-hidden overscroll-contain rounded-[28px] border border-white/10 p-5 pb-[calc(24px+env(safe-area-inset-bottom))] sm:p-6" initial={{ y: 42, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 42, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
      <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20 sm:hidden" />
      <div className="profile-sheet-header sticky top-0 z-10 -mx-5 mb-3 flex items-start justify-between gap-4 px-5 pb-3 pt-1 sm:-mx-6 sm:px-6 sm:pt-0"><div><p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Your words, polished</p><h2 id="ai-modal-title" className="mt-1 text-xl font-semibold">Write a review with AI</h2></div><button type="button" onClick={onClose} aria-label="Close review writer" className="rounded-full border border-white/10 px-3 py-1 text-xl text-white/65">×</button></div>
      <p className="mt-2 text-sm leading-relaxed text-white/55">Choose details you personally experienced, then review and edit the draft before posting.</p>
      <div className="mt-5 flex flex-wrap gap-2">{tags.map(tag => { const active = selectedTags.includes(tag); return <button key={tag} type="button" onClick={() => setSelectedTags(current => active ? current.filter(item => item !== tag) : [...current, tag])} aria-pressed={active} className={`rounded-full border px-3 py-2 text-xs transition ${active ? "border-[#D4AF37]/70 bg-[#D4AF37]/15 text-[#F3E5AB]" : "border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25"}`}>{tag}</button>; })}</div>
      <label className="mt-4 block text-sm text-white/75">Your experience<textarea value={feedback} onChange={event => setFeedback(event.target.value)} rows={4} maxLength={1500} className="profile-input mt-2" placeholder="What happened during your visit? Include anything you want the draft to say." /></label>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <label className="text-sm text-white/75">Language<select value={language} onChange={event => setLanguage(event.target.value)} className="profile-input mt-2">{(profile.languages.length ? profile.languages : ["English"]).map(item => <option key={item}>{item}</option>)}</select></label>
        <label className="text-sm text-white/75">Style<select value={style} onChange={event => setStyle(event.target.value)} className="profile-input mt-2">{["Short & Simple", "Natural & Friendly", "Detailed", "Professional"].map(item => <option key={item}>{item}</option>)}</select></label>
      </div>
      <button type="button" onClick={generate} disabled={busy || (feedback.trim().length < 10 && selectedTags.length === 0)} className="profile-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-50">{busy ? "Writing your draft..." : draft ? "Write it again" : "Create my draft"}</button>
      {draft && <div className="mt-4 space-y-3"><label className="block text-sm text-white/75">Your draft (edit freely)<textarea value={draft} onChange={event => setDraft(event.target.value)} rows={5} className="profile-input mt-2" /></label><div className="grid grid-cols-2 gap-3"><button type="button" data-event="ai_review_copy" onClick={copyDraft} className="profile-secondary">Copy draft</button>{profile.review && <button type="button" onClick={copyAndOpen} className="profile-primary">Submit review on Google</button>}</div></div>}
      <p role="status" className="mt-3 min-h-5 text-sm text-white/60">{note}</p>
      {profile.review && <a data-event="google_review_click" href={profile.review} target="_blank" rel="noopener noreferrer" className="profile-secondary mt-2 w-full">Open Google to submit review</a>}
    </motion.section>
  </motion.div>}</AnimatePresence>, document.body);
}

function ReviewCard({ profile }: { profile: ProfileProps }) {
  const [rating, setRating] = useState(0);
  const [aiOpen, setAiOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const privateLink = profile.whatsapp ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`Hi ${profile.name}, I wanted to share some private feedback about my visit.`)}` : null;
  return <motion.section className="profile-glass relative overflow-hidden rounded-[26px] p-5 sm:p-6" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.42 }}>
    <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/65 to-transparent" />
    <div className="text-center"><p className="text-[10px] uppercase tracking-[0.22em] text-[#D7BE82]">Your experience matters</p><h2 className="mt-2 text-xl font-semibold">How was your visit?</h2></div>
    <div className="mt-4 flex justify-center gap-1" role="radiogroup" aria-label="Optional visit rating">{[1, 2, 3, 4, 5].map(value => <motion.button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={`${value} star${value === 1 ? "" : "s"}`} onClick={() => setRating(value)} whileTap={reduceMotion ? undefined : { scale: 0.86 }} animate={rating === value && !reduceMotion ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={{ duration: 0.3 }} className="min-h-11 min-w-11 text-3xl leading-none" style={{ color: value <= rating ? "#E8C96E" : "rgba(255,255,255,.22)" }}>★</motion.button>)}</div>
    {rating > 0 && <p className="mt-1 text-center text-xs text-white/50">Thanks for sharing. Your Google review is always welcome and can reflect your honest experience.</p>}
    {rating > 0 && rating <= 3 && privateLink && <p className="mt-2 text-center text-xs text-white/55">You can also <a className="text-[#F3E5AB] underline underline-offset-4" href={privateLink} target="_blank" rel="noopener noreferrer">message the business privately</a>.</p>}
    <div className="mt-5 grid gap-3">{profile.review && <a data-event="google_review_click" href={profile.review} target="_blank" rel="noopener noreferrer" className="profile-primary profile-sheen relative overflow-hidden"><span className="relative z-10">Write a Google review</span><span className="relative z-10 text-lg" aria-hidden>↗</span></a>}{profile.aiAvailable && <button type="button" onClick={() => setAiOpen(true)} className="profile-secondary"><span aria-hidden className="text-[#E8C96E]">✦</span> Write a review with AI</button>}</div>
    <AiReviewModal open={aiOpen} onClose={() => setAiOpen(false)} profile={profile} />
  </motion.section>;
}

function AddressCard({ address, accent }: { address: string; accent: string }) {
  const [copied, setCopied] = useState(false);
  async function copyAddress() { try { await navigator.clipboard.writeText(address); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); } }
  return <section className="profile-glass mt-4 flex items-center gap-3 rounded-2xl p-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ color: accent, background: `${accent}18` }} aria-hidden>⌖</span><p className="flex-1 text-sm leading-relaxed text-white/75">{address}</p><button type="button" onClick={copyAddress} className="min-h-11 shrink-0 rounded-xl px-2 py-2 text-xs text-[#F3E5AB]" aria-label="Copy address">{copied ? "Copied" : "Copy"}</button></section>;
}

export default function BusinessProfile(profile: ProfileProps) {
  const [shareNote, setShareNote] = useState("");
  const reduceMotion = useReducedMotion();
  const links = useMemo(() => profile.links, [profile.links]);
  async function shareCard() {
    const url = window.location.href;
    try { if (navigator.share) await navigator.share({ title: profile.name, text: `Connect with ${profile.name}`, url }); else { await navigator.clipboard.writeText(url); setShareNote("Link copied"); window.setTimeout(() => setShareNote(""), 2200); } }
    catch { try { await navigator.clipboard.writeText(url); setShareNote("Link copied"); window.setTimeout(() => setShareNote(""), 2200); } catch { setShareNote("Share unavailable"); } }
  }
  return <div className={`profile-shell ${profile.theme === "light" ? "profile-shell-light" : ""}`} style={{ "--profile-accent": profile.accent } as CSSProperties}>
    <div className="profile-grain pointer-events-none absolute inset-0" aria-hidden />
    <motion.main className="relative mx-auto flex min-h-screen w-full max-w-[440px] flex-col gap-7 px-4 pb-10" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      <HeroHeader profile={profile} onShare={shareCard} shareNote={shareNote} />
      {(profile.review || profile.aiAvailable) && <ReviewCard profile={profile} />}
      {links.length > 0 && <ActionGrid links={links} accent={profile.accent} />}
      {profile.address && <AddressCard address={profile.address} accent={profile.accent} />}
      <footer className="mt-auto flex items-center justify-center gap-2 pt-3 text-xs text-white/40"><span>Powered by</span><Link href="/" className="font-display text-sm font-semibold tracking-[0.2em] text-[#D8BD7C]">TAPORA</Link><span aria-hidden className="text-[#D4AF37]">&#8226;</span></footer>
    </motion.main>
  </div>;
}