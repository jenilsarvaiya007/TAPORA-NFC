export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || "http://localhost:3000";
  return ["", "features", "how-it-works", "nfc", "ai-reviews", "pricing", "about", "contact", "faq", "privacy", "terms"].map(p => ({ url: `${base}/${p}` }));
}
