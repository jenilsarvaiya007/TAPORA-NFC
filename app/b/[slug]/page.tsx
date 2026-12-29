import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import BusinessProfile from "@/components/profile/BusinessProfile";

export const dynamic = "force-dynamic";
type Profile = { available: boolean; name: string; accent: string } & Partial<Record<
  "cover" | "theme" | "category" | "description" | "logo" | "whatsapp" | "instagram" | "phone" | "website" | "address" | "maps" | "review", string>>;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return {};
  const { data } = await createClient(url, key).rpc("public_profile", { p_slug: (await params).slug });
  if (!data?.available) return {};
  return { title: data.name, description: data.description, openGraph: { title: data.name, description: data.description, images: data.cover || data.logo || undefined } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase is not configured. See .env.example.");
  const client = createClient(url, key);
  const { data, error } = await client.rpc("public_profile", { p_slug: slug });
  if (error) throw new Error("Could not load profile");
  if (!data) notFound();
  const profile = data as Profile;
  if (!profile.available) return <main className="p-10 text-center">This profile is currently unavailable.</main>;

  const { data: ai } = await client.rpc("ai_review_context", { p_slug: slug });
  const links = [
    ["WhatsApp", profile.whatsapp && `https://wa.me/${profile.whatsapp}`, "whatsapp_click"],
    ["Instagram", profile.instagram, "instagram_click"],
    ["Call", profile.phone && `tel:${profile.phone}`, "phone_click"],
    ["Website", profile.website, "website_click"],
    ["Location", profile.maps, undefined],
  ].filter((item): item is [string, string, string | undefined] => Boolean(item[1]))
    .map(([label, href, event]) => ({ label, href, event }));

  return <BusinessProfile
    name={profile.name}
    slug={slug}
    accent={profile.accent || "#D4AF37"}
    theme={profile.theme}
    category={profile.category}
    description={profile.description}
    cover={profile.cover}
    logo={profile.logo}
    review={profile.review}
    phone={profile.phone}
    whatsapp={profile.whatsapp}
    website={profile.website}
    address={profile.address}
    maps={profile.maps}
    languages={ai?.languages ?? ["English"]}
    aiAvailable={Boolean(ai)}
    links={links}
  />;
}