import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Download, ExternalLink } from "lucide-react"
import { personalInfo } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Curriculum Vitae | Tran Thi Thanh Thao — Technical Business Analyst",
  description:
    "Curriculum Vitae PDF for Tran Thi Thanh Thao, Technical Business Analyst based in Ho Chi Minh City, Vietnam.",
}

export default function CvPage() {
  const pdfUrl = withBasePath(personalInfo.cvPath)
  const embedUrl = `${pdfUrl}#toolbar=1&navpanes=0`

  return (
    <>
      <Header />
      <main className="py-8 sm:py-12">
        <div className="editorial-container max-w-5xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-sm border border-border bg-card text-foreground hover:bg-secondary transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open PDF in new tab
              </a>
              <a
                href={pdfUrl}
                download="TranThiThanhThao_CV.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
            </div>
          </div>

          <div className="bg-card border border-border rounded-sm overflow-hidden h-[80vh]">
            <object
              data={embedUrl}
              type="application/pdf"
              className="w-full h-full"
              aria-label="Tran Thi Thanh Thao CV PDF"
            >
              <iframe
                src={embedUrl}
                title="Tran Thi Thanh Thao CV PDF"
                className="w-full h-full border-0"
              />
            </object>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
