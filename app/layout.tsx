import type { Metadata } from "next"
import {
  Antonio,
  Archivo,
  IBM_Plex_Mono,
  Spectral,
  Ultra,
  Yellowtail,
} from "next/font/google"

import { DEFAULT_PIT, pitInitScript } from "@/lib/pit-concept"
import { business } from "@/lib/site-config"
import "./globals.css"

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-antonio",
  display: "swap",
})

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
  display: "swap",
})

const ultra = Ultra({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ultra",
  display: "swap",
})

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
})

/* The Plate Sale masthead's script line. Only that concept uses it, but
   next/font hoists every declaration in this file either way — one 400
   weight of a display face, latin subset, so it costs a single woff2. */
const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yellowtail",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: `${business.name} — Barbecue Catering, Broward County`,
    template: `%s — ${business.name}`,
  },
  description: business.tagline,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /* `data-pit` records which of site 1's two concepts is mounted. It
       ships as the default and the inline script rewrites it from
       localStorage before first paint, which is also what PitSwitch reads
       during hydration. suppressHydrationWarning covers exactly that
       rewrite — React would otherwise flag an attribute it did not
       render. */
    <html lang="en" data-pit={DEFAULT_PIT} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pitInitScript }} />
      </head>
      <body
        className={`${antonio.variable} ${spectral.variable} ${ultra.variable} ${archivo.variable} ${plexMono.variable} ${yellowtail.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
