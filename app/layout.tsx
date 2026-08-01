import type { Metadata } from "next"
import {
  Antonio,
  Archivo,
  IBM_Plex_Mono,
  Spectral,
  Ultra,
} from "next/font/google"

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
    <html lang="en">
      <body
        className={`${antonio.variable} ${spectral.variable} ${ultra.variable} ${archivo.variable} ${plexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
