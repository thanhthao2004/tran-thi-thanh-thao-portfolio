import Link from "next/link"
import { ArrowRight, Download, Mail, MapPin, GraduationCap, Linkedin, Github, FileText } from "lucide-react"
import { personalInfo } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

export function Hero() {
  return (
    <section id="hero" className="pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Positioning & Primary Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono uppercase tracking-[0.14em] text-accent">
              <span>{personalInfo.role}</span>
              <span className="text-border">/</span>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {personalInfo.location}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-foreground leading-[1.08]">
              {personalInfo.name}
            </h1>

            <p className="text-lg sm:text-xl text-foreground/90 leading-relaxed max-w-2xl">
              {personalInfo.supportingStatement}
            </p>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl border-l-2 border-accent/50 pl-4">
              {personalInfo.positioning}
            </p>

            {/* Institutional Anchor */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2 text-foreground font-medium">
                <GraduationCap className="h-4 w-4 text-accent" />
                {personalInfo.university}
              </span>
              <span className="text-border hidden sm:inline">|</span>
              <span>{personalInfo.degree}</span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#case-study"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Explore Case Study
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={withBasePath(personalInfo.cvPath)}
                download="Tran-Thi-Thanh-Thao-Technical-BA-CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-sm border border-border bg-card text-foreground hover:bg-secondary transition-colors"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>

              <Link
                href="/cv"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <FileText className="h-4 w-4" />
                View CV
              </Link>
            </div>

            {/* Contact Shortcut Row */}
            <div className="pt-4 border-t border-border flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-4 w-4 text-accent" />
                <span>{personalInfo.email}</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="h-4 w-4 text-accent" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4 text-accent" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait & Credential Summary */}
          <div className="lg:col-span-5">
            <div className="bg-card border border-border rounded-sm p-4 sm:p-5">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-sm bg-secondary border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(personalInfo.avatar)}
                  alt="Portrait of Tran Thi Thanh Thao, Technical Business Analyst"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <dl className="mt-4 pt-4 border-t border-border space-y-2.5 text-xs">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                    Primary Focus
                  </dt>
                  <dd className="text-right font-medium text-foreground">
                    Technical Business Analysis
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                    Competencies
                  </dt>
                  <dd className="text-right text-foreground">
                    Requirements · Data Systems · API &amp; UAT
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                    English
                  </dt>
                  <dd className="text-right text-foreground">
                    TOEIC 765/990 (B2 equivalent)
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
