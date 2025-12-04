import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  weight: ['400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: "Cineplanet",
  description: "Descubre todos los servicios que Cineplanet ofrece: Core, Corporativos y Tecnológicos",
  icons: {
    icon: [
      {
        url: "/Cineplanet_logo_actual.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/Cineplanet_logo_actual.svg",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/Cineplanet_logo_actual.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
