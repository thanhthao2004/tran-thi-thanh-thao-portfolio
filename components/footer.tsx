import Link from "next/link"
import { personalInfo, caseStudies } from "@/lib/portfolio-data"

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

        <nav aria-label="Case studies quick links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="hover:text-foreground transition-colors"
            >
              {cs.code}: {cs.title}
            </Link>
          ))}
        </nav>

        <p className="font-mono text-[11px]">© 2026 {personalInfo.name}</p>
      </div>
    </footer>
  )
}
