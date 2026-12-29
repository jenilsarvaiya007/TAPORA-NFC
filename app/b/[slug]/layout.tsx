"use client";
import { useEffect } from "react";
import { useParams, usePathname } from "next/navigation";
function send(slug: string, type: string) {
  let session: string = crypto.randomUUID(), source = new URLSearchParams(location.search).get("source");
  try {
    session = sessionStorage.getItem("sid") ?? session; sessionStorage.setItem("sid", session);
    if (source) sessionStorage.setItem(`src:${slug}`, source); else source = sessionStorage.getItem(`src:${slug}`);
  } catch {}
  navigator.sendBeacon("/api/analytics/event", JSON.stringify({ slug, type, session, source }));
}
export default function Track({ children }: { children: React.ReactNode }) {
  const { slug } = useParams<{ slug: string }>(), path = usePathname();
  useEffect(() => { send(slug, path.endsWith("/review") ? "ai_review_open" : "profile_view"); }, [slug, path]);
  return <div onClick={e => { const t = (e.target as HTMLElement).closest<HTMLElement>("[data-event]")?.dataset.event; if (t) send(slug, t); }}>{children}</div>;
}
