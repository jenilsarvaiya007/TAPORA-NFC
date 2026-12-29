"use client";

import React, { useActionState, useEffect, useState } from "react";
import { save, type State } from "./actions";
import { CATEGORIES, TEMPLATES, toggles, HTTPS_LINKS } from "./fields";

const STEPS = [
  { id: 0, label: "Basics" },
  { id: 1, label: "Contact" },
  { id: 2, label: "Links" },
  { id: 3, label: "Design" },
  { id: 4, label: "Options" },
  { id: 5, label: "Review" },
] as const;

const FIELD_STEP: Record<string, number> = {
  business_name: 0,
  slug: 0,
  category: 0,
  description: 0,
  logo_file: 0,
  cover_file: 0,
  phone: 1,
  whatsapp_number: 1,
  email: 1,
  website_url: 1,
  address: 1,
  city: 1,
  state: 1,
  country: 1,
  instagram_url: 2,
  facebook_url: 2,
  google_review_url: 2,
  google_maps_url: 2,
  template: 3,
  accent_color: 3,
  theme: 3,
  languages: 4,
  status: 4,
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeLinkForInput(raw: string) {
  const s = raw.trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return `https://${s}`;
}

export default function BusinessForm({
  id,
  initial = {},
  show = {},
}: {
  id: string | null;
  initial?: Record<string, string | null>;
  show?: Record<string, unknown>;
}) {
  const [state, action, busy] = useActionState(save.bind(null, id), {} as State);
  const v = state.values ?? initial;

  const [step, setStep] = useState(0);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  // Controlled state for live preview, slug check, and review summary
  const [businessName, setBusinessName] = useState(v.business_name ?? "");
  const [slug, setSlug] = useState(v.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(id || v.slug));
  const [slugStatus, setSlugStatus] = useState<{
    checking: boolean;
    available?: boolean;
    reason?: string;
  }>({ checking: false });

  const [category, setCategory] = useState(v.category ?? "");
  const [description, setDescription] = useState(v.description ?? "");

  const [phone, setPhone] = useState(v.phone ?? "");
  const [whatsapp, setWhatsapp] = useState(v.whatsapp_number ?? "");
  const [email, setEmail] = useState(v.email ?? "");
  const [website, setWebsite] = useState(v.website_url ?? "");
  const [address, setAddress] = useState(v.address ?? "");
  const [city, setCity] = useState(v.city ?? "");
  const [stateName, setStateName] = useState(v.state ?? "");
  const [country, setCountry] = useState(v.country ?? "India");

  const [links, setLinks] = useState<Record<string, string>>({
    instagram_url: v.instagram_url ?? "",
    facebook_url: v.facebook_url ?? "",
    google_review_url: v.google_review_url ?? "",
    google_maps_url: v.google_maps_url ?? "",
  });

  const [template, setTemplate] = useState(v.template ?? String(show.template ?? "general"));
  const [accentColor, setAccentColor] = useState(
    v.accent_color ?? String(show.accent_color ?? "#C9A96E")
  );
  const [theme, setTheme] = useState(v.theme ?? String(show.theme ?? "dark"));
  const [status, setStatus] = useState(v.status ?? "active");

  const [logoPreview, setLogoPreview] = useState<string | null>(initial.logo_url ?? null);
  const [coverPreview, setCoverPreview] = useState<string | null>(initial.cover_image_url ?? null);

  const errors: Record<string, string> = { ...(state.fieldErrors ?? {}), ...clientErrors };

  // Jump to first step with server error after submit
  useEffect(() => {
    if (!state.fieldErrors) return;
    const firstKey = Object.keys(state.fieldErrors)[0];
    if (firstKey && firstKey in FIELD_STEP) {
      setStep(FIELD_STEP[firstKey]);
    }
  }, [state.fieldErrors]);

  // Live slug availability check
  useEffect(() => {
    const trimmed = slug.trim().toLowerCase();
    if (!trimmed) {
      setSlugStatus({ checking: false });
      return;
    }
    const timer = window.setTimeout(async () => {
      setSlugStatus({ checking: true });
      try {
        const params = new URLSearchParams({ slug: trimmed });
        if (id) params.set("excludeId", id);
        const res = await fetch(`/api/admin/slug-check?${params.toString()}`);
        if (!res.ok) {
          setSlugStatus({ checking: false });
          return;
        }
        const data = await res.json();
        setSlugStatus({
          checking: false,
          available: Boolean(data.available),
          reason: data.reason,
        });
      } catch {
        setSlugStatus({ checking: false });
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [slug, id]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "logo_file" | "cover_file",
    setPreview: (url: string | null) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2097152 || !["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setClientErrors((prev) => ({
        ...prev,
        [field]: "Images must be PNG, JPG or WebP, maximum 2 MB.",
      }));
      e.target.value = "";
      return;
    }
    setClientErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setPreview(URL.createObjectURL(file));
  };

  const handlePhoneBlur = () => {
    const cleaned = phone.replace(/[\s()-]/g, "");
    if (/^[0-9]{10}$/.test(cleaned)) setPhone(`+91${cleaned}`);
    else if (/^91[0-9]{10}$/.test(cleaned)) setPhone(`+${cleaned}`);
  };

  const handleWhatsAppBlur = () => {
    const digits = whatsapp.replace(/\D/g, "");
    if (/^[0-9]{10}$/.test(digits)) setWhatsapp(`91${digits}`);
    else if (digits) setWhatsapp(digits);
  };

  const validateCurrentStep = (targetStep: number): boolean => {
    if (targetStep <= step) return true;
    const nextErrors: Record<string, string> = {};
    if (step === 0) {
      if (!businessName.trim()) nextErrors.business_name = "Business name is required.";
      if (slug.trim() && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.trim().toLowerCase())) {
        nextErrors.slug = "Use lowercase letters, numbers, and hyphens only.";
      }
      if (slugStatus.available === false && slugStatus.reason) {
        nextErrors.slug = slugStatus.reason;
      }
    }
    if (Object.keys(nextErrors).length > 0) {
      setClientErrors((prev) => ({ ...prev, ...nextErrors }));
      return false;
    }
    return true;
  };

  const goToStep = (target: number) => {
    if (!validateCurrentStep(target)) return;
    setStep(Math.max(0, Math.min(STEPS.length - 1, target)));
  };

  const FieldError = ({ name }: { name: string }) =>
    errors[name] ? (
      <p id={`err-${name}`} role="alert" className="mt-1 text-xs text-[#E45B63]">
        {errors[name]}
      </p>
    ) : null;

  const progressPct = Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <form
      action={action}
      encType="multipart/form-data"
      onKeyDown={(e) => {
        if (e.key === "Enter" && step < STEPS.length - 1 && (e.target as HTMLElement).tagName !== "TEXTAREA") {
          e.preventDefault();
          goToStep(step + 1);
        }
      }}
      className="space-y-6"
    >
      {/* Header & Progress */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[#F7F6F2]">
              {id ? "Edit business" : "Add business"}
            </h1>
            <p className="mt-0.5 text-sm text-[#9A9FA8]">
              Step {step + 1} of {STEPS.length} — {STEPS[step].label}
            </p>
          </div>
          <span className="font-mono-tech text-xs text-[#C9A96E]">{progressPct}%</span>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#171A20]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#D7B97F] to-[#C9A96E] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Step Tabs */}
        <nav aria-label="Business wizard steps" className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {STEPS.map((s) => {
            const active = step === s.id;
            const done = s.id < step;
            return (
              <button
                key={s.id}
                type="button"
                aria-current={active ? "step" : undefined}
                onClick={() => goToStep(s.id)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  active
                    ? "border-[#C9A96E] bg-[#C9A96E]/15 text-[#E5CFA0]"
                    : done
                    ? "border-[#2A2E39] bg-[#14171D] text-[#F7F6F2] hover:border-[#C9A96E]/45"
                    : "border-[#232730] bg-[#0D0F13] text-[#9A9FA8] hover:text-[#F7F6F2]"
                }`}
              >
                <span className="font-mono-tech text-[10px] opacity-70">0{s.id + 1}</span>{" "}
                {s.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* STEP 1: BASICS */}
      <section className={step === 0 ? "surface-card grid gap-5 rounded-2xl p-6 sm:grid-cols-2" : "hidden"}>
        <label className="text-sm text-[#9A9FA8]">
          Business name <span className="text-[#C9A96E]">*</span>
          <input
            name="business_name"
            value={businessName}
            onChange={(e) => {
              const val = e.target.value;
              setBusinessName(val);
              if (!slugEdited) setSlug(slugify(val));
              if (clientErrors.business_name) {
                setClientErrors((p) => { const n = { ...p }; delete n.business_name; return n; });
              }
            }}
            required
            aria-invalid={Boolean(errors.business_name)}
            aria-describedby={errors.business_name ? "err-business_name" : undefined}
            placeholder="e.g. Example Salon"
            className="field mt-1"
          />
          <FieldError name="business_name" />
        </label>

        <label className="text-sm text-[#9A9FA8]">
          <span className="flex items-center justify-between">
            <span>URL slug</span>
            {slug.trim() && (
              <span
                className={`font-mono-tech text-[10px] ${
                  slugStatus.checking
                    ? "text-[#9A9FA8]"
                    : slugStatus.available
                    ? "text-[#36B37E]"
                    : "text-[#E45B63]"
                }`}
              >
                {slugStatus.checking
                  ? "Checking..."
                  : slugStatus.available
                  ? "Available"
                  : slugStatus.reason ?? "Unavailable"}
              </span>
            )}
          </span>
          <input
            name="slug"
            value={slug}
            onChange={(e) => {
              setSlugEdited(true);
              setSlug(e.target.value.toLowerCase());
              if (clientErrors.slug) {
                setClientErrors((p) => { const n = { ...p }; delete n.slug; return n; });
              }
            }}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            placeholder="auto-generated-from-name"
            aria-invalid={Boolean(errors.slug)}
            aria-describedby={errors.slug ? "err-slug" : undefined}
            className="field mt-1"
          />
          <FieldError name="slug" />
        </label>

        <label className="text-sm text-[#9A9FA8]">
          Category
          <select
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="field mt-1"
          >
            <option value="">Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
            {category && !CATEGORIES.includes(category as (typeof CATEGORIES)[number]) && (
              <option value={category}>{category}</option>
            )}
          </select>
        </label>

        <label className="text-sm text-[#9A9FA8] sm:col-span-2">
          Description
          <textarea
            name="description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short summary of what your business offers"
            className="field mt-1"
          />
        </label>

        <div className="text-sm text-[#9A9FA8]">
          <label className="block">
            Logo (PNG, JPG or WebP, max 2 MB)
            <input
              type="file"
              name="logo_file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => handleFileChange(e, "logo_file", setLogoPreview)}
              className="field mt-1"
            />
          </label>
          <FieldError name="logo_file" />
          {logoPreview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoPreview} alt="Logo preview" className="mt-3 h-16 w-16 rounded-xl border border-[#232730] object-cover" />
          )}
        </div>

        <div className="text-sm text-[#9A9FA8]">
          <label className="block">
            Cover image (PNG, JPG or WebP, max 2 MB)
            <input
              type="file"
              name="cover_file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => handleFileChange(e, "cover_file", setCoverPreview)}
              className="field mt-1"
            />
          </label>
          <FieldError name="cover_file" />
          {coverPreview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={coverPreview} alt="Cover preview" className="mt-3 h-20 w-full rounded-xl border border-[#232730] object-cover" />
          )}
        </div>
      </section>

      {/* STEP 2: CONTACT */}
      <section className={step === 1 ? "surface-card grid gap-5 rounded-2xl p-6 sm:grid-cols-2" : "hidden"}>
        <label className="text-sm text-[#9A9FA8]">
          Phone (10-digit Indian adds +91)
          <input
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={handlePhoneBlur}
            placeholder="9876543210 or +919876543210"
            className="field mt-1"
          />
          <FieldError name="phone" />
        </label>

        <label className="text-sm text-[#9A9FA8]">
          WhatsApp (10-digit Indian adds 91)
          <input
            name="whatsapp_number"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            onBlur={handleWhatsAppBlur}
            placeholder="9876543210 or 919876543210"
            className="field mt-1"
          />
          <FieldError name="whatsapp_number" />
        </label>

        <label className="text-sm text-[#9A9FA8]">
          Email
          <input
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="hello@business.com"
            className="field mt-1"
          />
          <FieldError name="email" />
        </label>

        <label className="text-sm text-[#9A9FA8]">
          Website
          <input
            name="website_url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            onBlur={() => setWebsite(normalizeLinkForInput(website))}
            placeholder="https://business.com"
            className="field mt-1"
          />
          <FieldError name="website_url" />
        </label>

        <label className="text-sm text-[#9A9FA8] sm:col-span-2">
          Address
          <input
            name="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Street, area, landmark"
            className="field mt-1"
          />
        </label>

        <label className="text-sm text-[#9A9FA8]">
          City
          <input name="city" value={city} onChange={(e) => setCity(e.target.value)} className="field mt-1" />
        </label>

        <label className="text-sm text-[#9A9FA8]">
          State
          <input name="state" value={stateName} onChange={(e) => setStateName(e.target.value)} className="field mt-1" />
        </label>

        <label className="text-sm text-[#9A9FA8] sm:col-span-2">
          Country
          <input name="country" value={country} onChange={(e) => setCountry(e.target.value)} className="field mt-1" />
        </label>
      </section>

      {/* STEP 3: LINKS */}
      <section className={step === 2 ? "surface-card space-y-4 rounded-2xl p-6" : "hidden"}>
        {(
          [
            ["instagram_url", "Instagram", "https://instagram.com/yourhandle"],
            ["facebook_url", "Facebook", "https://facebook.com/yourpage"],
            ["google_review_url", "Google Review", "https://g.page/r/.../review"],
            ["google_maps_url", "Google Maps", "https://maps.google.com/?q=..."],
          ] as const satisfies readonly [typeof HTTPS_LINKS[number], string, string][]
        ).map(([key, label, placeholder]) => {
          const val = links[key] ?? "";
          return (
            <div key={key}>
              <label className="block text-sm text-[#9A9FA8]">{label}</label>
              <div className="mt-1 flex gap-2">
                <input
                  name={key}
                  value={val}
                  onChange={(e) => setLinks((p) => ({ ...p, [key]: e.target.value }))}
                  onBlur={() => setLinks((p) => ({ ...p, [key]: normalizeLinkForInput(p[key] ?? "") }))}
                  placeholder={placeholder}
                  className="field flex-1"
                />
                <button
                  type="button"
                  disabled={!val.trim()}
                  onClick={() => {
                    const url = normalizeLinkForInput(val);
                    setLinks((p) => ({ ...p, [key]: url }));
                    if (url) window.open(url, "_blank", "noopener,noreferrer");
                  }}
                  className="btn-secondary shrink-0 rounded-xl px-4 py-2 text-xs disabled:opacity-40"
                >
                  Test link
                </button>
              </div>
              <FieldError name={key} />
            </div>
          );
        })}
      </section>

      {/* STEP 4: DESIGN */}
      <section className={step === 3 ? "grid gap-6 lg:grid-cols-12" : "hidden"}>
        <div className="surface-card space-y-5 rounded-2xl p-6 lg:col-span-6">
          <label className="block text-sm text-[#9A9FA8]">
            Template
            <select
              name="template"
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="field mt-1"
            >
              {TEMPLATES.map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </label>

          <label className="block text-sm text-[#9A9FA8]">
            Profile theme
            <select
              name="theme"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="field mt-1"
            >
              <option value="dark">Dark (Matte Black)</option>
              <option value="light">Light (Warm Ivory)</option>
            </select>
          </label>

          <div>
            <label className="block text-sm text-[#9A9FA8]">
              Button colour
              <div className="mt-1 flex items-center gap-3">
                <input
                  type="color"
                  name="accent_color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="h-11 w-16 cursor-pointer rounded-lg border border-[#262a34] bg-[#14171d] p-1"
                />
                <div className="flex gap-2">
                  {["#C9A96E", "#E5CFA0", "#36B37E", "#F7F6F2"].map((swatch) => (
                    <button
                      key={swatch}
                      type="button"
                      onClick={() => setAccentColor(swatch)}
                      aria-label={`Select colour ${swatch}`}
                      className="h-7 w-7 rounded-full border border-white/20"
                      style={{ backgroundColor: swatch }}
                    />
                  ))}
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Live Mobile Preview */}
        <div className="surface-card flex flex-col items-center justify-center rounded-2xl p-6 lg:col-span-6">
          <p className="mb-3 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9A9FA8]">
            Live Mobile Preview
          </p>
          <div
            className="w-[260px] rounded-[32px] border-4 border-[#2A2E39] p-4 shadow-2xl transition-colors"
            style={{
              background: theme === "light" ? "#F7F7F5" : "#090A0C",
              color: theme === "light" ? "#111318" : "#F7F6F2",
            }}
          >
            {coverPreview && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={coverPreview} alt="" className="mb-3 h-20 w-full rounded-xl object-cover" />
            )}
            <div className="flex items-center gap-3">
              {logoPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logoPreview} alt="" className="h-11 w-11 rounded-xl object-cover" />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A96E]/40 font-display text-xs font-semibold text-[#C9A96E]">
                  {(businessName || "TP").slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold">
                  {businessName || "Your Business Name"}
                </p>
                <p className="truncate text-[11px] opacity-70">{category || "Business Category"}</p>
              </div>
            </div>
            {description && <p className="mt-2.5 line-clamp-2 text-[11px] opacity-80">{description}</p>}
            <div
              className="mt-4 rounded-lg py-2.5 text-center text-xs font-semibold text-[#090A0C]"
              style={{ backgroundColor: accentColor }}
            >
              Write a Google review
            </div>
            <div className="mt-2 space-y-1.5 text-center text-[11px]">
              <div className="rounded-lg border border-current/15 py-2">WhatsApp</div>
              <div className="rounded-lg border border-current/15 py-2">Instagram</div>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 5: OPTIONS */}
      <section className={step === 4 ? "surface-card space-y-6 rounded-2xl p-6" : "hidden"}>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-[#F7F6F2]">AI Review Languages</legend>
          <div className="flex flex-wrap gap-5 pt-1 text-sm text-[#D2D4D9]">
            {["English", "Gujarati", "Hindi"].map((l) => (
              <label key={l} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  name={`lang_${l}`}
                  defaultChecked={
                    state.values
                      ? `lang_${l}` in state.values
                      : (show.languages as string[] | undefined)?.includes(l) ?? true
                  }
                />
                {l}
              </label>
            ))}
          </div>
          <FieldError name="languages" />
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-[#F7F6F2]">Visibility switches</legend>
          <div className="grid gap-3 pt-1 text-sm text-[#D2D4D9] sm:grid-cols-2">
            {toggles.map((t) => (
              <label key={t} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  name={t}
                  defaultChecked={
                    state.values ? t in state.values : (show[t] as boolean | undefined) ?? true
                  }
                />
                Show {t.slice(5).replaceAll("_", " ").replace("ai", "AI")}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block max-w-xs text-sm text-[#9A9FA8]">
          Status
          <select
            name="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="field mt-1"
          >
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            {id && <option value="archived">Archived</option>}
          </select>
        </label>
      </section>

      {/* STEP 6: REVIEW */}
      <section className={step === 5 ? "surface-card space-y-5 rounded-2xl p-6" : "hidden"}>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[#F7F6F2]">Review summary</h2>
          <span className="font-mono-tech text-xs text-[#C9A96E]">Ready to save</span>
        </div>

        <dl className="grid gap-4 border-t border-[#232730] pt-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[#9A9FA8]">Business &amp; Slug</dt>
            <dd className="mt-1 font-medium text-[#F7F6F2]">
              {businessName || "—"} <span className="text-[#9A9FA8]">(/b/{slug || "auto"})</span>
            </dd>
            <button type="button" onClick={() => setStep(0)} className="mt-1 text-xs text-[#C9A96E] underline">
              Edit basics
            </button>
          </div>

          <div>
            <dt className="text-[#9A9FA8]">Contact</dt>
            <dd className="mt-1 text-[#F7F6F2]">
              {[phone, whatsapp && `WA: ${whatsapp}`, email].filter(Boolean).join(" · ") || "Optional — none set"}
            </dd>
            <button type="button" onClick={() => setStep(1)} className="mt-1 text-xs text-[#C9A96E] underline">
              Edit contact
            </button>
          </div>

          <div>
            <dt className="text-[#9A9FA8]">Links</dt>
            <dd className="mt-1 text-[#F7F6F2]">
              {Object.values(links).filter(Boolean).length} link(s) added
            </dd>
            <button type="button" onClick={() => setStep(2)} className="mt-1 text-xs text-[#C9A96E] underline">
              Edit links
            </button>
          </div>

          <div>
            <dt className="text-[#9A9FA8]">Design &amp; Status</dt>
            <dd className="mt-1 text-[#F7F6F2]">
              {theme} theme · {accentColor} · {status}
            </dd>
            <button type="button" onClick={() => setStep(3)} className="mt-1 text-xs text-[#C9A96E] underline">
              Edit design
            </button>
          </div>
        </dl>
      </section>

      {state.error && (
        <p role="alert" className="rounded-xl border border-[#E45B63]/40 bg-[#E45B63]/10 px-4 py-3 text-sm text-[#E45B63]">
          {state.error}
        </p>
      )}

      {/* Navigation & Submit Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#232730] pt-5">
        <button
          type="button"
          onClick={() => goToStep(step - 1)}
          disabled={step === 0 || busy}
          className="btn-secondary text-sm disabled:opacity-40"
        >
          Back
        </button>

        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => goToStep(step + 1)}
            className="btn text-sm"
          >
            Next: {STEPS[step + 1].label}
          </button>
        ) : (
          <div className="flex flex-wrap gap-3">
            <button type="submit" name="intent" value="save" disabled={busy} className="btn-secondary text-sm">
              {busy ? "Saving..." : "Save"}
            </button>
            <button type="submit" name="intent" value="save_preview" disabled={busy} className="btn-secondary text-sm">
              Save and preview
            </button>
            <button type="submit" name="intent" value="save_nfc" disabled={busy} className="btn text-sm">
              Save and create NFC card
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
