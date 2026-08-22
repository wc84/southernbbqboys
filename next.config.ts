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
// It does NOT prefix raw fetch() calls written by hand; those have to apply
// the prefix themselves. One does: the order POST in
// components/plate-sale/ps-form.tsx, which reads `basePath` from
// lib/site-config before hitting /api/plate-sale. Any new fetch() must do
// the same or it 404s behind the proxy.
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
    // Netlify's Next.js plugin does not register the /_next/image route when
    // basePath is set, so the optimizer 404s at /southernbbqboys{1,2}/_next/image.
    // The raw files under public/ serve fine through the proxy, so skip the
    // optimizer. Only the logo PNGs use next/image; the gallery uses plain <img>.
    unoptimized: true,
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
