export default function robots() {
  return { rules: { userAgent: "*", disallow: ["/admin", "/api", "/c/"] }, sitemap: `${process.env.NEXT_PUBLIC_APP_URL ?? ""}/sitemap.xml` };
}
