import type { NextConfig } from "next"
import path from "path"

// This app is deployed as two standalone Netlify sites off one repo, each
// proxied under dubcee.com by the root site's redirect rules:
//
//   dubcee.com/southernbbqboys1  ->  concept 1, Midnight Pit
//   dubcee.com/southernbbqboys2  ->  concept 2, Stamp & Stencil
//
// basePath makes Next.js prefix its own routing (next/link, next/image, the
// App Router, /_next/*) with that path automatically, which is what lets the
// proxy work at all. It is set per-site in the Netlify UI, NOT hardcoded --
// leaving it empty is what local dev uses.
//
// It does NOT prefix raw fetch() calls written by hand; those would need to
// read NEXT_PUBLIC_BASE_PATH themselves. There are none in this app today.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig
