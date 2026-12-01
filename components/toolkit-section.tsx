import { technicalToolkit } from "@/lib/portfolio-data"

export function ToolkitSection() {
  return (
    <section id="toolkit" className="editorial-section scroll-mt-16">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="editorial-eyebrow mb-2">07 / Technical Toolkit</p>
            <h2 className="editorial-h2">Competencies &amp; Working Tools</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Organized by professional competency — combining core Business Analysis methods with
            product validation, analytics, and engineering literacy.
          </p>
        </div>

        <div className="border border-border rounded-sm bg-card divide-y divide-border">
          {technicalToolkit.map((group) => (
            <div
              key={group.title}
              className="p-5 sm:p-6 grid md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4">
                <h3 className="font-serif text-lg font-semibold text-foreground">{group.title}</h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {group.description}
                </p>
              </div>
              <div className="md:col-span-8 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-xs sm:text-sm bg-secondary/70 border border-border rounded-sm text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
