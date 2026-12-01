import Link from "next/link"
import { Mail, Linkedin, Github, Download, FileText, ArrowUpRight } from "lucide-react"
import { personalInfo } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

export function ContactSection() {
  return (
    <section id="contact" className="editorial-section scroll-mt-16">
      <div className="editorial-container">
        <div className="bg-card border border-border rounded-sm p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="editorial-eyebrow">09 / Contact</p>
            <h2 className="editorial-h2">Get in Touch</h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg">
              Open to Technical Business Analyst roles and product-focused opportunities in Ho Chi
              Minh City. Reach out via email or LinkedIn to request additional context or discuss a
              position.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={withBasePath(personalInfo.cvPath)}
                download="Tran-Thi-Thanh-Thao-Technical-BA-CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Download className="h-4 w-4" />
                Download CV (PDF)
              </a>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-sm border border-border bg-background text-foreground hover:bg-secondary transition-colors"
              >
                <FileText className="h-4 w-4" />
                Printable CV View
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 divide-y divide-border border border-border rounded-sm bg-secondary/25">
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-secondary/60 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Email
                  </p>
                  <p className="text-sm font-medium text-foreground truncate">
                    {personalInfo.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground shrink-0" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-secondary/60 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Linkedin className="h-4 w-4 text-accent shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-foreground truncate">
                    linkedin.com/in/tran-thi-thanh-thao-98b4812a8
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground shrink-0" />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-secondary/60 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Github className="h-4 w-4 text-accent shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-foreground truncate">
                    github.com/thanhthao2004
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
