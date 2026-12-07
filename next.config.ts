import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  images: {
    formats: ["image/avif", "image/webp"],
    // No image in public/ is wider than 1679px, so the default 2048 and 3840 widths only
    // re-encode the same full-size image on the server. Add them back for wider images.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  experimental: {
    // Warn in dev/build when the installed Next.js has a known security advisory.
    agentUpgrade: "security",
    // One static-generation worker instead of one per CPU core: the ~20 static pages
    // build just as fast, with far fewer Node processes and less memory during deploys.
    cpus: 1,
    // Lower webpack's peak memory during builds, at the cost of slightly slower compiles.
    webpackMemoryOptimizations: true,
  },
  // Retired course URLs (from the first site and the October 2026 catalog) → their current pages.
  // Other retired course URLs have no replacement course and stay 404.
  async redirects() {
    return [
      ["mobile-app-development", "/courses"],
      ["social-media-marketing", "/courses/content-creation-and-reels-production"],
      ["google-meta-ads", "/courses/google-ads"],
      ["web-development", "/courses/web-and-software-development"],
      ["complete-digital-marketing", "/courses/digital-marketing"],
      ["digital-marketing-fundamentals", "/courses/digital-marketing"],
      ["search-engine-optimization-seo", "/courses/seo"],
      ["youtube-automation-fundamentals", "/courses/youtube-automation"],
      ["video-editing-fundamentals", "/courses/video-editing"],
    ].map(([from, to]) => ({ source: `/courses/${from}`, destination: to, permanent: true }));
  },
};

export default nextConfig;
