"use client";
import { useState } from "react";
export default function Assistant({ slug, name, review, languages }: { slug: string; name: string; review: string | null; languages: string[] }) {
  const [language, setLanguage] = useState(languages[0]);
  const [style, setStyle] = useState("Natural & Friendly");
  const [feedback, setFeedback] = useState("");
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [googleOpened, setGoogleOpened] = useState(false);
  const [submissionConfirmed, setSubmissionConfirmed] = useState(false);

  async function generate() {
    setBusy(true); setNote("");
    try {
      const res = await fetch("/api/ai/generate-review", { method: "POST", body: JSON.stringify({ slug, language, style, feedback }) });
      const data = await res.json();
      if (res.ok) setDraft(data.draft); else setNote(data.error);
    } catch { setNote("Could not connect. Check your internet and try again."); }
    setBusy(false);
  }
  async function copy() {
    try { await navigator.clipboard.writeText(draft); setNote("Copied. Paste it into your Google review."); }
    catch { setNote("Could not copy. Select the text and copy it yourself."); }
  }
  const select = (label: string, value: string, set: (v: string) => void, options: string[]) =>
    <label className="block">{label}<select value={value} onChange={e => set(e.target.value)} className="field">{options.map(o => <option key={o}>{o}</option>)}</select></label>;

  return (
    <main className="mx-auto max-w-md space-y-4 px-5 py-10">
      <h1 className="text-3xl font-semibold">Share your experience</h1>
      <p className="text-[#A2A5AC]">Tell us about your real visit to {name}. AI can help turn your words into a clear review. You are responsible for what you post.</p>
      {select("Language", language, setLanguage, languages)}
      {select("Writing style", style, setStyle, ["Short & Simple", "Natural & Friendly", "Detailed", "Professional"])}
      <label className="block">Your experience
        <textarea value={feedback} onChange={e => setFeedback(e.target.value)} maxLength={1500} rows={5} className="field" placeholder="What service did you use? What did you like or not like? How was the staff?" /></label>
      <button onClick={generate} disabled={busy || feedback.trim().length < 10} className="btn w-full">{busy ? "Writing" : draft ? "Write it again" : "Write my draft"}</button>
      {draft && <>
        <label className="block">Your draft (edit it freely)<textarea value={draft} onChange={e => setDraft(e.target.value)} rows={6} className="field" /></label>
        <div className="flex gap-6 underline"><button data-event="ai_review_copy" onClick={copy}>Copy</button><button onClick={() => { setDraft(""); setNote(""); }}>Clear</button></div>
      </>}
      <p role="status">{note}</p>
      {review && <a data-event="google_review_click" href={review} target="_blank" rel="noopener" onClick={() => setGoogleOpened(true)} className="block rounded-lg border border-[#C9A96E] py-3 text-center">Confirm & continue to Google</a>}
      {googleOpened && !submissionConfirmed && <button onClick={() => setSubmissionConfirmed(true)} className="btn w-full">I submitted my review</button>}
      {submissionConfirmed && <p role="status" className="text-center text-[#A2A5AC]">Thanks for confirming. Google does not send this app a submission receipt.</p>}
    </main>
  );
}