"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Download } from "lucide-react"
import { navLinks, personalInfo } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"
import { ThemeToggle } from "@/components/theme-toggle"
import { CvViewerTrigger } from "@/components/cv-viewer-modal"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()
  const isHome = pathname === "/" || pathname === ""
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!isHome) {
      setActiveSection("")
      return
    }

    const ids = navLinks.map((l) => l.href.replace("#", ""))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const updateActiveSection = () => {
      const scrollBottom = window.innerHeight + window.scrollY
      const docHeight = document.documentElement.scrollHeight
      if (scrollBottom >= docHeight - 24) {
        setActiveSection(`#${sections[sections.length - 1].id}`)
        return
      }

      const triggerY = 120
      let current = ""
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= triggerY) {
          current = `#${sec.id}`
        }
      }
      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener("scroll", updateActiveSection, { passive: true })
    window.addEventListener("hashchange", updateActiveSection)
    return () => {
      window.removeEventListener("scroll", updateActiveSection)
      window.removeEventListener("hashchange", updateActiveSection)
    }
  }, [isHome])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 w-full transition-colors duration-200 no-print",
          isScrolled
            ? "bg-background/95 backdrop-blur-sm border-b border-border shadow-xs"
            : "bg-background/90 backdrop-blur-sm border-b border-border/50"
        )}
      >
      <div className="editorial-container">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Identity */}
          <Link
            href="/"
            className="flex items-baseline gap-2.5 text-foreground hover:text-accent transition-colors shrink-0"
          >
            <span className="font-serif text-lg font-semibold tracking-tight">
              Thao&apos;s Portfolio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const targetHref = isHome ? link.href : `/${link.href}`
              const isActive = isHome && activeSection === link.href
              return (
                <Link
                  key={link.href}
                  href={targetHref}
                  className={cn(
                    "px-2.5 py-1.5 text-sm transition-colors rounded-sm",
                    isActive
                      ? "text-foreground font-medium bg-secondary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <CvViewerTrigger variant="compact" />
            <a
              href={withBasePath(personalInfo.cvPath)}
              download="TranThiThanhThao_CV.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="p-2 rounded-sm border border-border text-foreground hover:bg-secondary transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden py-4 border-t border-border bg-background"
          >
            <div className="grid grid-cols-2 gap-1.5 pb-3">
              {navLinks.map((link) => {
                const targetHref = isHome ? link.href : `/${link.href}`
                return (
                  <Link
                    key={link.href}
                    href={targetHref}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2 text-sm text-foreground hover:bg-secondary rounded-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>
            <div className="flex items-center gap-2 pt-3 border-t border-border">
              <a
                href={withBasePath(personalInfo.cvPath)}
                download="TranThiThanhThao_CV.pdf"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm bg-primary text-primary-foreground"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV (PDF)
              </a>
              <CvViewerTrigger variant="compact" />
            </div>
          </nav>
        )}
      </div>
    </header>
    <div className="h-16 no-print" aria-hidden="true" />
    </>
  )
}
