"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { Download, ExternalLink, FileText, X } from "lucide-react"
import { personalInfo } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

interface CvViewerTriggerProps {
  variant?: "default" | "compact"
  className?: string
}

export function CvViewerTrigger({ variant = "default", className = "" }: CvViewerTriggerProps) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pdfUrl = withBasePath(personalInfo.cvPath)
  const embedUrl = `${pdfUrl}#toolbar=1&navpanes=0`

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          variant === "compact"
            ? `inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border border-border bg-card text-foreground hover:bg-secondary transition-colors ${className}`
            : `inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-sm border border-border bg-card text-foreground hover:bg-secondary transition-colors ${className}`
        }
      >
        <FileText className={variant === "compact" ? "h-3.5 w-3.5" : "h-4 w-4"} />
        View CV
      </button>

      {open &&
        mounted &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Curriculum Vitae PDF Preview"
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overscroll-contain"
            onClick={() => setOpen(false)}
          >
          <div
            className="bg-card border border-border rounded-sm w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-4 py-3 border-b border-border bg-secondary/40 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Curriculum Vitae
                </p>
                <p className="font-serif text-base sm:text-lg font-semibold text-foreground">
                  {personalInfo.name} — {personalInfo.role}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border border-border bg-background text-foreground hover:bg-secondary transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open PDF in new tab
                </a>
                <a
                  href={pdfUrl}
                  download="TranThiThanhThao_CV.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close CV preview"
                  className="p-1.5 rounded-sm border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Inline PDF Embed + Fallback */}
            <div className="flex-1 bg-secondary/20 relative overflow-hidden">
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

            {/* Mobile Fallback Footer */}
            <div className="px-4 py-2.5 border-t border-border bg-secondary/30 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>If your mobile browser does not display inline PDFs, use the button to open or download directly.</span>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-accent hover:underline"
              >
                Open PDF in new tab →
              </a>
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  )
}
