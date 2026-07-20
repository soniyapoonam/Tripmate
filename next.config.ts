import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Add CDN / storage hostnames in later phases (Spaces, R2, Cloudflare).
    remotePatterns: [],
  },
  async redirects() {
    return [
      {
        source: "/blog/:slug",
        destination: "/:slug",
        permanent: true,
      },
      {
        source: "/booking",
        destination: "/book-now",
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
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
