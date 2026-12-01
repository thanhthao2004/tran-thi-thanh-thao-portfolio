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
    "Portfolio of Tran Thi Thanh Thao — Technical Business Analyst with a foundation in Information Systems. Case studies in Risk & Compliance, Healthcare Multi-Tenant SaaS, and Multi-Tenant Lakehouse platforms.",
  keywords: [
    "Technical Business Analyst",
    "Business Analyst",
    "Requirements Engineering",
    "BRD",
    "PRD",
    "User Stories",
    "Acceptance Criteria",
    "BPMN",
    "UAT",
    "API Testing",
    "Ho Chi Minh City",
  ],
  authors: [{ name: "Tran Thi Thanh Thao" }],
  openGraph: {
    title: "Tran Thi Thanh Thao — Technical Business Analyst",
    description:
      "Case studies and Business Analysis deliverables across Risk & Compliance, Healthcare SaaS, and Multi-Tenant Data Platforms.",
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
