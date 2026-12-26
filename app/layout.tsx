import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "KilashBeauty Concept Demo - Premium Eyelash Extensions",
  description:
    "Portfolio concept demo of a lash studio website. The booking form does not send messages, and the address, phone number, and testimonials are sample content.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <div role="note" style={{ background: "#111827", color: "#fff", padding: "10px 16px", textAlign: "center", fontSize: 14, lineHeight: 1.5, position: "relative", zIndex: 9999 }}>Portfolio concept demo — the booking form does not send messages, and the address, phone number, and testimonials are sample content.</div>
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
