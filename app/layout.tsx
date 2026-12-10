import type { Metadata, Viewport } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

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
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:wght@400;500;600;700&display=swap"
        />
      </head>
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
