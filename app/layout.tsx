import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Alex Morgan - Full Stack Developer",
  description: "Portfolio website of Alex Morgan, a passionate full stack developer specializing in modern web technologies including React, Next.js, TypeScript, and Node.js.",
  keywords: ["Alex Morgan", "Full Stack Developer", "React", "Next.js", "TypeScript", "Web Development", "Portfolio"],
  authors: [{ name: "Alex Morgan" }],
  creator: "Alex Morgan",
  publisher: "Alex Morgan",
  openGraph: {
    title: "Alex Morgan - Full Stack Developer",
    description: "Portfolio website showcasing modern web development projects and skills",
    url: "https://alexmorgan.dev",
    siteName: "Alex Morgan Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Morgan - Full Stack Developer",
    description: "Portfolio website showcasing modern web development projects and skills",
    creator: "@alexmorgan",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
