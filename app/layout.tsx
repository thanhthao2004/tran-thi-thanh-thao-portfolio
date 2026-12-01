import type { Metadata, Viewport } from "next"
import { Source_Serif_4, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"
import { cn } from "@/lib/utils"
import "./globals.css"

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-display",
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-ui",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-code",
})

export const metadata: Metadata = {
  title: "Tran Thi Thanh Thao | Technical Business Analyst",
  description:
    "Portfolio of Tran Thi Thanh Thao — Technical Business Analyst with a foundation in Information Systems. Featuring an end-to-end thesis case study on a Multi-tenant Lakehouse Platform for CDC-based ingestion and analytics.",
  keywords: [
    "Technical Business Analyst",
    "Junior Business Analyst",
    "Requirements Engineering",
    "PRD",
    "SRS",
    "Use Cases",
    "BPMN",
    "ERD",
    "Multi-tenant Lakehouse",
    "Ho Chi Minh City",
  ],
  authors: [{ name: "Tran Thi Thanh Thao" }],
  openGraph: {
    title: "Tran Thi Thanh Thao — Technical Business Analyst",
    description:
      "Technical Business Analyst portfolio featuring the Multi-tenant Lakehouse Platform thesis case study, system analysis diagrams, and BA deliverables.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(sourceSerif.variable, plusJakarta.variable, jetbrainsMono.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          {process.env.NODE_ENV === "production" && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
