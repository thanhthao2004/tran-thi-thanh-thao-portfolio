"use client"

import Link from "next/link"
import { ArrowLeft, Download, Printer } from "lucide-react"
import { personalInfo } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

export function CvPrintActions() {
  return (
    <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-border">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Portfolio
      </Link>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-sm border border-border bg-card text-foreground hover:bg-secondary transition-colors"
        >
          <Printer className="h-3.5 w-3.5" />
          Print / Save as PDF
        </button>
        <a
          href={withBasePath(personalInfo.cvPath)}
          download="Tran-Thi-Thanh-Thao-Technical-BA-CV.pdf"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <Download className="h-3.5 w-3.5" />
          Download PDF
        </a>
      </div>
    </div>
  )
}
