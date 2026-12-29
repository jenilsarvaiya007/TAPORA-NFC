"use server";
import { createClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase";
import { fields, toggles, HTTPS_LINKS } from "./fields";

export type State = {
  error?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
};

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PHONE_RE = /^\+[0-9]{8,15}$/;
const WA_RE = /^[0-9]{8,15}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizePhone(raw: string): string {
  const cleaned = raw.replace(/[\s()-]/g, "");
  if (/^[0-9]{10}$/.test(cleaned)) return `+91${cleaned}`;
  if (/^91[0-9]{10}$/.test(cleaned)) return `+${cleaned}`;
  return cleaned;
}

function normalizeWhatsApp(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (/^[0-9]{10}$/.test(digits)) return `91${digits}`;
  return digits;
}

function normalizeUrl(raw: string, requireHttps: boolean): string | null {
  let s = raw.trim();
  if (!s) return null;
  if (/^http:\/\//i.test(s) && requireHttps) {
    s = `https://${s.slice(7)}`;
  } else if (!/^https?:\/\//i.test(s)) {
    s = `https://${s}`;
  }
  try {
    const parsed = new URL(s);
    if (!parsed.hostname.includes(".")) return null;
    if (requireHttps && parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function login(_: State, form: FormData): Promise<State> {
  const sb = await db();
  const { error } = await sb.auth.signInWithPassword({
    email: String(form.get("email")).trim(),
    password: String(form.get("password")),
  });
  if (error) {
    return { error: `Could not sign in: ${error.message}` };
  }
  redirect("/admin/businesses");
}

export async function logout() {
  await (await db()).auth.signOut();
  redirect("/admin/login");
}

export async function save(id: string | null, _: State, form: FormData): Promise<State> {
  const values: Record<string, string> = {};
  for (const [k, v] of form.entries()) {
    if (typeof v === "string") values[k] = v.trim();
  }

  const fieldErrors: Record<string, string> = {};
  const row: Record<string, string | null> = {};
  for (const [name] of fields) row[name] = values[name] || null;

  if (!row.business_name) {
    fieldErrors.business_name = "Business name is required.";
  }

  if (!row.slug && row.business_name) {
    row.slug = slugify(row.business_name) || `business-${Date.now().toString(36)}`;
    values.slug = row.slug;
  } else if (row.slug) {
    row.slug = row.slug.toLowerCase();
    values.slug = row.slug;
    if (!SLUG_RE.test(row.slug)) {
      fieldErrors.slug = "Use lowercase letters, numbers, and hyphens only.";
    }
  }

  if (row.phone) {
    row.phone = normalizePhone(row.phone);
    values.phone = row.phone;
    if (!PHONE_RE.test(row.phone)) {
      fieldErrors.phone = "Enter a 10-digit Indian number or +country code (8-15 digits).";
    }
  }

  if (row.whatsapp_number) {
    row.whatsapp_number = normalizeWhatsApp(row.whatsapp_number);
    values.whatsapp_number = row.whatsapp_number;
    if (!WA_RE.test(row.whatsapp_number)) {
      fieldErrors.whatsapp_number = "Enter a 10-digit Indian number or WhatsApp number with country code.";
    }
  }

  if (row.email && !EMAIL_RE.test(row.email)) {
    fieldErrors.email = "Enter a valid email address.";
  }

  if (row.website_url) {
    const normalized = normalizeUrl(row.website_url, false);
    if (!normalized) {
      fieldErrors.website_url = "Enter a valid website URL (e.g. https://example.com).";
    } else {
      row.website_url = normalized;
      values.website_url = normalized;
    }
  }

  for (const key of HTTPS_LINKS) {
    if (row[key]) {
      const normalized = normalizeUrl(row[key]!, true);
      if (!normalized) {
        fieldErrors[key] = "Enter a valid https:// link.";
      } else {
        row[key] = normalized;
        values[key] = normalized;
      }
    }
  }

  for (const [input, column] of [["logo_file", "logo_url"], ["cover_file", "cover_image_url"]] as const) {
    const file = form.get(input);
    if (!(file instanceof File) || !file.size) continue;
    if (file.size > 2097152 || !["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      fieldErrors[input] = "Images must be PNG, JPG or WebP, up to 2 MB.";
    }
    void column;
  }

  const languages = ["English", "Gujarati", "Hindi"].filter(l => form.has(`lang_${l}`));
  if (!languages.length) {
    fieldErrors.languages = "Choose at least one review language.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { values, fieldErrors, error: "Please fix the highlighted fields." };
  }

  row.country = row.country ?? "India";
  row.status = values.status || "active";
  row.updated_at = new Date().toISOString();

  const sb = await db();
  const { data: authData } = await sb.auth.getUser();
  if (!authData.user) {
    return { values, error: "Your admin session expired. Please sign in again." };
  }

  for (const [input, column] of [["logo_file", "logo_url"], ["cover_file", "cover_image_url"]] as const) {
    const file = form.get(input);
    if (!(file instanceof File) || !file.size) continue;
    const ext = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
    const path = `${crypto.randomUUID()}.${ext}`;
    const up = await sb.storage.from("media").upload(path, file);
    if (up.error) {
      return { values, fieldErrors: { [input]: "Image upload failed. Try again." }, error: "Image upload failed." };
    }
    row[column] = sb.storage.from("media").getPublicUrl(path).data.publicUrl;
  }

  const { data: isAdmin } = await sb.rpc("is_admin");
  if (!isAdmin) {
    return { values, error: "This account does not have admin access in public.admins." };
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let client = sb;
  let { data, error } = await (id ? client.from("businesses").update(row).eq("id", id) : client.from("businesses").insert(row)).select("id, slug").single();
  if (error?.code === "42501" && url && serviceKey) {
    client = createClient(url, serviceKey, { auth: { persistSession: false } });
    const retry = await (id ? client.from("businesses").update(row).eq("id", id) : client.from("businesses").insert(row)).select("id, slug").single();
    data = retry.data;
    error = retry.error;
  }
  if (error || !data) {
    if (error?.code === "23505") {
      return { values, fieldErrors: { slug: "That URL slug is already taken." }, error: "That URL slug is already taken." };
    }
    if (error?.code === "23514") {
      return { values, error: "Check the slug, phone numbers and links. Links must start with https://." };
    }
    return { values, error: `Could not save (${error?.code ?? "error"}): ${error?.message ?? "No data returned"}` };
  }

  const show = Object.fromEntries(toggles.map(t => [t, form.has(t)]));
  const res = await client.from("business_profiles").upsert(
    {
      business_id: data.id,
      ...show,
      languages,
      template: values.template || "general",
      theme: values.theme === "light" ? "light" : "dark",
      accent_color: values.accent_color || "#C9A96E",
    },
    { onConflict: "business_id" }
  );
  if (res.error) {
    return { values, error: "Business saved, but design/visibility settings failed. Open it from the list and save again." };
  }

  const intent = values.intent || "save";
  if (intent === "save_preview") redirect(`/b/${data.slug}`);
  if (intent === "save_nfc") redirect(`/admin/cards?businessId=${data.id}`);
  redirect("/admin/businesses?saved=1");
}
