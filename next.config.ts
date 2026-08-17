import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local placeholder art uses SVG until real photography is supplied.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // AVIF first (~20-30% smaller than WebP); Next falls back to WebP, then
    // the original, based on the browser's Accept header.
    formats: ["image/avif", "image/webp"],
    // Cache optimised variants for a year. Source images are content-named,
    // so a changed photo means a changed path — no stale-cache risk.
    minimumCacheTTL: 31_536_000,
  },
  // Strip the `x-powered-by: Next.js` response header — a few bytes on every
  // response, and needless version disclosure.
  poweredByHeader: false,
  // Emit gzip/brotli-friendly output when self-hosting behind a proxy that
  // does not compress. Harmless when the platform already compresses.
  compress: true,
  async headers() {
    return [
      {
        // Static art under /public is not content-hashed, so it gets a
        // moderate TTL with revalidation rather than immutable caching.
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Fonts are hashed by next/font and safe to cache indefinitely.
        source: "/_next/static/media/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
