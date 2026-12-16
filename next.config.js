/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content-Security-Policy without nonces, so every page stays prerendered (a
 * nonce would force a render per request). `'unsafe-inline'` on scripts is the
 * price of that: Next.js inlines its bootstrap scripts.
 *
 * Third parties: Cloudflare Turnstile (script + iframe) and YouTube (thumbnail
 * + iframe, only after a click). Vercel Analytics and Speed Insights load from
 * `/_vercel/*`, which is same-origin. `upgrade-insecure-requests` only on
 * Vercel: the local production build is served over plain HTTP.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://img.youtube.com",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "frame-src https://challenges.cloudflare.com https://www.youtube.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // No `preload`: leaving the browsers' preload list takes months.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Older browsers that ignore `frame-ancestors`.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

/** @type {import("next").NextConfig} */
const config = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Caching is explicit: `"use cache"` + `cacheLife` where content may change
  // after the build (scheduled blog posts), everything else prerenders.
  cacheComponents: true,
  // A <Link> prefetches the destination's static shell; links into the
  // editorial pages opt into prefetching the whole (static) page as well.
  partialPrefetching: true,
  experimental: {
    // src/app/global-not-found.tsx renders the 404 for every URL without a
    // route, with its own metadata (title, noindex, no canonical).
    globalNotFound: true,
  },
  // Ensure drizzle migrations are included in production builds
  outputFileTracingIncludes: {
    "/api/**/*": ["./drizzle/**/*"],
    "/*": ["./drizzle/**/*"],
  },
  async redirects() {
    return [
      // `/agents.txt` is an alias for crawlers that look for that name —
      // forward it to the canonical full file at `/llms.txt`.
      { source: "/agents.txt", destination: "/llms.txt", permanent: true },
      // The previous headingfwd.com served a language prefix per locale. Search
      // Console still reports `/nl/` and `/en/` as 404s, so send those two roots
      // to the homepage they stand for. Only the roots: an unknown page under a
      // dead prefix has no equivalent here, and redirecting it to `/` anyway
      // would turn a clear 404 into a soft one.
      { source: "/nl", destination: "/", permanent: true },
      { source: "/en", destination: "/", permanent: true },
    ];
  },
};

export default config;
