import type { NextConfig } from "next";
import { contentSecurityPolicy } from "./src/lib/content-policy.ts";
import { retiredPageRedirects } from "./src/lib/retired-pages.ts";
import { isFullSite } from "./src/lib/site-mode.ts";

const nextConfig: NextConfig = {
  agentRules: false,
  // Hide the dev-only on-screen route indicator (Next 16: single boolean).
  devIndicators: false,
  poweredByHeader: false,
  // 90 keeps small text readable in the full-width product screenshot.
  images: { qualities: [75, 90] },
  async redirects() {
    return [
      { source: '/:path*', has: [{ type: 'host' as const, value: 'amaeaai.vercel.app' }], destination: 'https://amaea.co.uk/:path*', permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.amaea.co.uk" }],
        destination: "https://amaea.co.uk/:path*",
        permanent: true,
      },
      { source: "/signin", destination: "https://app.amaea.co.uk/login", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index", destination: "/", permanent: true },
      // Before the general .html rule, which would send these to unpublished pages.
      ...(isFullSite() ? [] : retiredPageRedirects()),
      { source: "/:page.html", destination: "/:page", permanent: true },
      { source: "/founders", destination: "/register-interest", permanent: false },
      // The address as Hasna wrote it in the plan for this page.
      { source: "/compare/amaea-vs-intellifloIQ", destination: "/compare/amaea-vs-intelliflo-iq", permanent: true },
      { source: "/waitlist", destination: "/register-interest", permanent: false },
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        {
          key: "Content-Security-Policy",
          // Next hydration and the existing theme bootstrap use inline scripts.
          // Development additionally needs eval for its debugging runtime.
          value: contentSecurityPolicy(),
        },
      ],
    }];
  },
};

export default nextConfig;
