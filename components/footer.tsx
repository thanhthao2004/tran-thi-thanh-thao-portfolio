import Link from "next/link"
import { personalInfo, lakehouseCaseStudy } from "@/lib/portfolio-data"
import { HOME_CREDIT_SLUG } from "@/lib/home-credit-data"

export function Footer() {
  return (
    <footer className="border-t border-border py-10 bg-secondary/20 no-print">
      <div className="editorial-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-muted-foreground">
        <div>
          <p className="font-serif text-sm font-semibold text-foreground">{personalInfo.name}</p>
          <p className="mt-0.5">
            {personalInfo.role} · {personalInfo.location}
          </p>
        </div>

        <nav aria-label="Footer quick links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href={`/case-studies/${HOME_CREDIT_SLUG}`}
            className="hover:text-foreground transition-colors"
          >
            Home Credit Analytics Case Study
          </Link>
          <Link
            href={`/case-studies/${lakehouseCaseStudy.slug}`}
            className="hover:text-foreground transition-colors"
          >
            Multi-tenant Lakehouse Thesis
          </Link>
          <Link href="/cv" className="hover:text-foreground transition-colors">
            Curriculum Vitae
          </Link>
        </nav>

        <p className="font-mono text-[11px]">© 2026 {personalInfo.name}</p>
      </div>
    </footer>
  )
}
