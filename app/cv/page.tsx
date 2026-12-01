import type { Metadata } from "next"
import {
  personalInfo,
  experience,
  lakehouseCaseStudy,
  technicalToolkit,
  education,
  awards,
} from "@/lib/portfolio-data"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CvPrintActions } from "@/components/cv-print-actions"

export const metadata: Metadata = {
  title: "Curriculum Vitae | Tran Thi Thanh Thao — Technical Business Analyst",
  description:
    "Structured CV summary for Tran Thi Thanh Thao, Technical Business Analyst based in Ho Chi Minh City, Vietnam.",
}

export default function CvPage() {
  return (
    <>
      <Header />
      <main className="py-10 sm:py-14">
        <div className="editorial-container max-w-4xl">
          <CvPrintActions />

          <div className="bg-card border border-border rounded-sm p-6 sm:p-10 space-y-8">
            {/* CV Header */}
            <header className="border-b border-border pb-6">
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
                {personalInfo.name}
              </h1>
              <p className="text-base font-medium text-accent mt-1">{personalInfo.role}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-muted-foreground mt-3">
                <span>{personalInfo.location}</span>
                <span>·</span>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-foreground">
                  {personalInfo.email}
                </a>
                <span>·</span>
                <span>{personalInfo.phone}</span>
                <span>·</span>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  LinkedIn
                </a>
                <span>·</span>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  GitHub
                </a>
              </div>
            </header>

            {/* Summary */}
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent mb-2">
                Profile
              </h2>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {personalInfo.positioning}
              </p>
            </section>

            {/* Experience */}
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent mb-4">
                Experience
              </h2>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={`${exp.company}-${exp.role}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-foreground">
                        {exp.company} — {exp.role}{" "}
                        <span className="font-normal text-muted-foreground">({exp.type})</span>
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {exp.duration}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                      {exp.contributions.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <span className="font-mono text-accent mt-0.5">—</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Academic Thesis Case Study */}
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent mb-4">
                Academic Team Thesis Project
              </h2>
              <div className="border-l-2 border-border pl-4 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {lakehouseCaseStudy.title}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {lakehouseCaseStudy.duration} · {lakehouseCaseStudy.teamSize}
                  </span>
                </div>
                <p className="text-xs font-mono text-accent">{lakehouseCaseStudy.myRole}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lakehouseCaseStudy.summary}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground font-medium">My Contributions:</strong>{" "}
                  {lakehouseCaseStudy.myRoleSummary}
                </p>
              </div>
            </section>

            {/* Toolkit */}
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent mb-3">
                Technical Toolkit
              </h2>
              <div className="space-y-2 text-sm">
                {technicalToolkit.map((group) => (
                  <p key={group.title} className="text-muted-foreground leading-relaxed">
                    <strong className="font-semibold text-foreground">{group.title}:</strong>{" "}
                    {group.items.join(", ")}
                  </p>
                ))}
              </div>
            </section>

            {/* Education & Recognition */}
            <section className="pt-2 border-t border-border space-y-2 text-sm">
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent mb-2">
                Education, Languages &amp; Recognition
              </h2>
              <p className="text-foreground font-medium">
                {education.university} — {education.degree} (GPA: {education.gpa}, Expected{" "}
                {education.expectedGraduation})
              </p>
              <p className="text-muted-foreground">English Proficiency: {education.english}</p>
              <p className="text-muted-foreground">
                Recognition: {awards[0].title} — {awards[0].venue} ({awards[0].date})
              </p>
              <p className="text-muted-foreground">
                Certifications: Google Agile Essentials and verified technical courses in SQL,
                Python, Data Analytics, and AWS.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
