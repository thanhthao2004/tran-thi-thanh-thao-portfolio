import type { Metadata, Viewport } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Tran Thi Thanh Thao | Business Analyst | Business Data Analyst | Product Management",
  description:
    "Business Analyst and Data Analytics professional with experience in enterprise software projects at TMA Solutions and NAB Innovation Centre Vietnam. Skilled in requirements analysis, product delivery, SQL and Power BI.",
  keywords: [
    "Business Analyst",
    "Business Data Analyst",
    "Product Management",
    "Requirements Engineering",
    "BRD",
    "SRS",
    "SQL",
    "Power BI",
    "Multi-tenant Lakehouse",
    "Home Credit",
    "HCM City",
  ],
  authors: [{ name: "Tran Thi Thanh Thao" }],
  openGraph: {
    title: "Tran Thi Thanh Thao — Business Analyst | Business Data Analyst | Product Management",
    description:
      "Business Analyst and Data Analytics professional with experience at TMA Solutions and NAB Innovation Centre Vietnam, featuring Home Credit and Multi-tenant Lakehouse case studies.",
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
