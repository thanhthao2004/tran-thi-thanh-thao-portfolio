"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Download } from "lucide-react"
import { navLinks, personalInfo } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"
import { ThemeToggle } from "@/components/theme-toggle"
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
    if (!isHome) return
    const ids = navLinks.map((l) => l.href.replace("#", ""))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [isHome])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200 no-print",
        isScrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-border"
          : "bg-background/85 backdrop-blur-sm border-b border-transparent"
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
              {personalInfo.name}
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-wider text-muted-foreground border-l border-border pl-2.5">
              Technical BA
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
            <a
              href={withBasePath(personalInfo.cvPath)}
              download="Tran-Thi-Thanh-Thao-Technical-BA-CV.pdf"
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
                download="Tran-Thi-Thanh-Thao-Technical-BA-CV.pdf"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm bg-primary text-primary-foreground"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV (PDF)
              </a>
              <Link
                href="/cv"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 text-xs font-medium rounded-sm border border-border text-foreground hover:bg-secondary"
              >
                Print View
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
