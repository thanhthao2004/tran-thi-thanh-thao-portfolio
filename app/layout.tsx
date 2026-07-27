import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from '@vercel/analytics/next'
import { cn } from "@/lib/utils"
import './globals.css'

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: 'Tran Thi Thanh Thao | Technical Business Analyst',
  description: 'Portfolio of Tran Thi Thanh Thao — Technical Business Analyst open to new opportunities. Experienced in BRDs, BPMN, SRS, FRS, Agile, AI automation and Healcare SaaS domain.',
  keywords: ['Technical Business Analyst', 'Business Analyst', 'Requirements Engineering', 'BPMN', 'SaaS', 'Finance', 'Data Analyst', 'Agile', 'Ho Chi Minh City'],
  authors: [{ name: 'Tran Thi Thanh Thao' }],
  icons: {
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Tran Thi Thanh Thao — Technical Business Analyst',
    description: 'Technical Business Analyst open to new opportunities in AI automation, Finance and SaaS domain.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1f36',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn("scroll-smooth", geist.variable, geistMono.variable)} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
