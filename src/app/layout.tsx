import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Safionix — Design & Development Agency",
    template: "%s | Safionix",
  },
  description:
    "Premium design and development for startups, scale-ups, and enterprises. From concept to code — shipped on time, built to last.",
  metadataBase: new URL("https://safionix.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://safionix.com",
    siteName: "Safionix",
  },
  twitter: {
    card: "summary_large_image",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  )
}
