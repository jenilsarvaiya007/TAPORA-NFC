export const fields = [
  ["business_name", "Business name"],
  ["slug", "URL slug"],
  ["category", "Category"],
  ["description", "Description"],
  ["phone", "Phone"],
  ["whatsapp_number", "WhatsApp"],
  ["email", "Email"],
  ["website_url", "Website"],
  ["address", "Address"],
  ["city", "City"],
  ["state", "State"],
  ["country", "Country"],
  ["instagram_url", "Instagram"],
  ["facebook_url", "Facebook"],
  ["google_review_url", "Google Review"],
  ["google_maps_url", "Google Maps"],
] as const;

export const CATEGORIES = [
  "Hair & Beauty Studio",
  "Cafe & Restaurant",
  "Clinic & Healthcare",
  "Retail & Boutique",
  "Fitness & Wellness",
  "Real Estate & Architecture",
  "Automotive & Detailing",
  "Hospitality & Hotel",
  "Professional Services",
  "Other",
] as const;

export const TEMPLATES = [
  ["general", "Signature Matte"],
  ["salon", "Studio Editorial"],
  ["restaurant", "Hospitality & Dining"],
  ["clinic", "Clinical Clean"],
  ["retail", "Modern Retail"],
] as const;

export const toggles = [
  "show_whatsapp",
  "show_instagram",
  "show_phone",
  "show_website",
  "show_address",
  "show_ai_review",
] as const;

export const HTTPS_LINKS = [
  "instagram_url",
  "facebook_url",
  "google_review_url",
  "google_maps_url",
] as const;
