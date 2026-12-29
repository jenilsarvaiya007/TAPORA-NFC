import { notFound } from "next/navigation";
import { company } from "@/lib/company";
type Doc = { title: string; items: [string, string][] };
const draft: [string, string] = ["Draft notice", "This text is a draft and needs legal review before launch."];
const docs: Record<string, Doc> = {
  features: { title: "Features", items: [["Digital profile", "Logo, description, WhatsApp, Instagram, call, website and map links."], ["NFC and QR", "A card to tap, and a QR code as backup."], ["AI review drafts", "English, Gujarati and Hindi, in four writing styles."], ["Activity reporting", "Visits and button clicks for each business."]] },
  "how-it-works": { title: "How it works", items: [["1. Tap", "Tap the NFC card or scan the QR code."], ["2. Open", "The business profile opens in your browser."], ["3. Choose", "Call, message, follow or write a review."], ["4. Draft", "If you like, AI helps word your real experience."], ["5. Submit", "You post the review on Google yourself."]] },
  nfc: { title: "NFC technology", items: [["How it works", "The card stores a web link. A compatible phone reads it when held close."], ["Compatibility", "Some phones lack NFC or have it switched off. The QR code works with a phone camera."]] },
  "ai-reviews": { title: "AI Google reviews", items: [["Your experience, your words", "The assistant works from what you type and is told not to add facts or change your opinion."], ["You stay in control", "Edit or ignore the draft. Nothing is posted automatically."], ["Open to everyone", "Happy or not, every customer gets the same Google review button."]] },
  about: { title: "About us", items: [["What we do", "TAPORA gives businesses a digital identity customers can open with one tap."]] },
  contact: { title: "Contact us", items: [["Email", company.email], ["Phone", company.phone], ["Address", company.address]] },
  faq: { title: "Questions", items: [["Do customers need an app?", "No, and no account either."], ["What if a phone has no NFC?", "Scan the QR code."], ["How is a card activated?", "We register it, link it to your business and write your profile link to it."], ["Does AI post reviews?", "No. Customers post their own."], ["What does it cost?", "See the Pricing page."], ["What is collected?", "See the Privacy page."]] },
  privacy: { title: "Privacy policy", items: [draft, ["Who we are", `${company.name}, ${company.address}.`], ["Profile activity", "We record page visits and button clicks with a random session identifier and whether the link came from NFC or QR."], ["AI assistant", "Feedback you type is sent to OpenAI to create a draft. We do not save the feedback or draft in our database. We keep usage records and a scrambled form of your IP address to limit misuse."], ["Retention", "[Retention period]"], ["Your requests", `Contact ${company.email} to ask about or delete data.`]] },
  terms: { title: "Terms and conditions", items: [draft, ["Service", `TAPORA is provided by ${company.name}.`], ["Reviews", "Reviews must reflect a real experience. The person posting is responsible for the content."], ["Business information", "Businesses must supply accurate details they have the right to use."], ["Payments and refunds", "[Payment and refund terms]"], ["Governing law", "[Jurisdiction]"]] },
};
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(docs).map(page => ({ page }));
export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  return { title: `${docs[(await params).page]?.title} | TAPORA` };
}
export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const doc = docs[(await params).page];
  if (!doc) notFound();
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <article className="max-w-2xl">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#C9A96E]">TAPORA</p>
        <h1 className="mt-3 mb-10 font-display text-3xl font-semibold tracking-tight text-[#F7F6F2] sm:text-4xl">{doc.title}</h1>
        {doc.items.map(([h, t]) => (
          <section key={h} className="border-t border-[#232730] py-5">
            <h2 className="font-display text-base font-semibold text-[#F7F6F2]">{h}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#9A9FA8] sm:text-base">{t}</p>
          </section>
        ))}
      </article>
    </div>
  );
}
