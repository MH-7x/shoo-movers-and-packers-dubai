import type { NextConfig } from "next";

/**
 * Security headers. The only third party is Google Tag Manager (with Google
 * Analytics 4), so the CSP stays tight. A tag added in GTM that talks to any
 * other host (Google Ads, Meta Pixel, ...) needs that host added here, or the
 * browser blocks it. 'unsafe-inline' is required for style-src because
 * next/image emits inline styles, and for script-src because Next inlines its
 * bootstrap script; both are unavoidable without nonce-based middleware.
 */
const gtm = "https://*.googletagmanager.com";
const ga = "https://*.google-analytics.com https://*.analytics.google.com";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline' ${gtm}`,
      "style-src 'self' 'unsafe-inline'",
      `img-src 'self' data: blob: ${gtm} ${ga}`,
      "font-src 'self'",
      `connect-src 'self' ${gtm} ${ga}`,
      // The <noscript> fallback in app/layout.tsx is a GTM iframe.
      `frame-src ${gtm}`,
      "form-action 'self'",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Don't advertise the framework and version to scanners.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
