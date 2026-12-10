import { professionalSnapshot } from "@/lib/portfolio-data"

export function SnapshotSection() {
  return (
    <section id="snapshot" className="editorial-section scroll-mt-16">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="editorial-eyebrow mb-2">02 / Professional Snapshot</p>
            <h2 className="editorial-h2">Background at a Glance</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Business analysis sits at the center of my work, supported by practical training in
            software engineering and data analytics.
          </p>
        </div>

        {/* 4-column editorial brief */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-border bg-card rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-border">
          {professionalSnapshot.map((item, idx) => (
            <div
              key={item.index}
              className={`p-5 sm:p-6 flex flex-col justify-between ${
                idx >= 2 ? "sm:border-t lg:border-t-0 border-border" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-accent">{item.index}</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground leading-snug mb-1">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-accent mb-1">{item.organization}</p>
                <p className="font-mono text-xs text-muted-foreground mb-3">{item.period}</p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.summary}</p>
            </div>
          ))}
        </div>

        {/* Positioning clarification strip */}
        <div className="mt-6 px-5 py-4 bg-secondary/70 border border-border rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-3 text-sm">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs uppercase tracking-wider text-accent shrink-0">
              Positioning
            </span>
            <p className="text-foreground/90">
              <strong className="font-semibold">
                Business Analyst | Business Data Analyst | Product Management
              </strong>{" "}
              — combining requirements engineering, Agile product delivery, SQL/Power BI analytics,
              and hands-on enterprise software collaboration.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
