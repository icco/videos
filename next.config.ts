import type { NextConfig } from "next"

import { site } from "./src/lib/site"

const nextConfig: NextConfig = {
  output: "standalone",
  // Keep the GCS authentication stack unbundled on Node 26, as in photos.
  serverExternalPackages: [
    "@google-cloud/storage",
    "@google/genai",
    "postgres",
  ],
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/about",
        destination: "https://natwelch.com/wiki/about",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "https://natwelch.com/wiki/privacy-policy",
        permanent: true,
      },
      {
        source: "/feed.rss",
        destination: site.feedUrl,
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ]
  },
}

export default nextConfig
