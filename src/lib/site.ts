// The public address of the site. It's used for social previews, the sitemap and robots.txt.
// NEXT_PUBLIC_SITE_URL wins if you set it (for example when you add a custom domain).
// On Vercel, VERCEL_PROJECT_PRODUCTION_URL is filled in automatically.
// On your computer, we fall back to localhost.
export const siteUrl: string =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");