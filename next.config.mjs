import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    compress: true,
    poweredByHeader: false,
    images: {
      unoptimized: true,
    },
    async redirects() {
      return [
        {
          source: "/wardrobes.html",
          has: [
            {
              type: "host",
              value: "(?:www\\.)?insignialiving\\.in",
            },
          ],
          destination: "https://insignialiving.in/wardrobes-bangalore",
          permanent: true,
        },
        {
          source: "/wardrobes.html",
          destination: "/wardrobes-bangalore",
          permanent: true,
        },
        {
          source: "/:path*",
          has: [
            {
              type: "host",
              value: "www\\.insignialiving\\.in",
            },
          ],
          destination: "https://insignialiving.in/:path*",
          permanent: true,
        },
        {
          source: "/:path*",
          has: [
            {
              type: "header",
              key: "x-forwarded-proto",
              value: "http",
            },
            {
              type: "host",
              value: "insignialiving\\.in",
            },
          ],
          destination: "https://insignialiving.in/:path*",
          permanent: true,
        },
      ];
    },
    async headers() {
      return [
        {
          source: "/(.*)",
          headers: [
            {
              key: "Strict-Transport-Security",
              value: "max-age=63072000; includeSubDomains; preload",
            },
            {
              key: "X-Content-Type-Options",
              value: "nosniff",
            },
            {
              key: "X-Frame-Options",
              value: "SAMEORIGIN",
            },
            {
              key: "Referrer-Policy",
              value: "strict-origin-when-cross-origin",
            },
            {
              key: "Permissions-Policy",
              value: "camera=(), microphone=(), geolocation=()",
            },
          ],
        },
        {
          source: "/:path*",
          has: [
            {
              type: "host",
              value: ".*\\.vercel\\.app",
            },
          ],
          headers: [
            {
              key: "X-Robots-Tag",
              value: "noindex, nofollow",
            },
          ],
        },
        {
          source: "/(hero|images|portfolio-galleries|potfilio|newimages|ourprocess|servies|review|fonts)/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/:file(styles\\.css|blog\\.css|fa-subset\\.css|site\\.webmanifest)",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=604800, stale-while-revalidate=86400",
            },
          ],
        },
      ];
    },
    webpack: (config) => {
      config.cache = false;
      return config;
    },
  };
}
