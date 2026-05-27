import type { Metadata } from "next"
import { Inter, Space_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Recompound Strategy",
  description:
    "Private investment firm focused on acquiring cash-flowing real estate and other income producing assets, using leverage strategically and reinvesting profits to compound long-term ownership.",
  openGraph: {
    title: "Recompound Strategy",
    description:
      "Acquiring cash-flowing assets and compounding ownership through strategic leverage and reinvestment.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Recompound Strategy",
    description:
      "Acquiring cash-flowing assets and compounding ownership through strategic leverage and reinvestment.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceMono.variable} bg-background`}>
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
