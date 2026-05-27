const focusAreas = [
  {
    tier: "PRIMARY",
    states: ["Texas", "North Carolina"],
    description: "Growth markets with strong residential demand and landlord-friendly environment.",
    status: "ACTIVE",
  },
  {
    tier: "YIELD",
    states: ["Ohio", "Indiana", "Georgia", "Nevada"],
    description: "Cash-flow focused screening with emphasis on yield metrics.",
    status: "MONITORING",
  },
  {
    tier: "SELECTIVE",
    states: ["Florida", "Arizona", "Utah", "Idaho", "Colorado"],
    description: "Markets under review for specific opportunities despite higher friction.",
    status: "REVIEW",
  },
  {
    tier: "HIGH FRICTION",
    states: ["New York", "Illinois", "Washington", "Pennsylvania", "Virginia"],
    description: "Avoided unless exceptional circumstances due to regulatory or tax burden.",
    status: "AVOIDED",
  },
]

export function FocusSection() {
  return (
    <section id="focus" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-mono text-xs tracking-[0.3em] text-muted">
            [ STATE SCREENING / 03 ]
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tighter text-foreground md:text-5xl">
            Where We Focus
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            U.S. residential markets screened by yield, growth, regulation, and operating risk.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-8">
          {/* Map Visualization Placeholder */}
          <div className="relative lg:col-span-3">
            <div className="relative aspect-[4/3] border border-border bg-card">
              {/* Grid Matrix Background */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, rgba(138,138,138,0.08) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(138,138,138,0.08) 1px, transparent 1px)
                  `,
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Abstract State Representation */}
              <svg
                className="absolute inset-0 h-full w-full p-8"
                viewBox="0 0 400 300"
                fill="none"
              >
                {/* Primary States - Bright */}
                <rect x="120" y="180" width="60" height="50" className="fill-foreground/20 stroke-foreground" strokeWidth="1" />
                <rect x="280" y="140" width="40" height="40" className="fill-foreground/20 stroke-foreground" strokeWidth="1" />
                
                {/* Yield States */}
                <rect x="220" y="120" width="35" height="35" className="fill-muted/15 stroke-muted/50" strokeWidth="1" />
                <rect x="200" y="130" width="30" height="30" className="fill-muted/15 stroke-muted/50" strokeWidth="1" />
                <rect x="260" y="160" width="35" height="40" className="fill-muted/15 stroke-muted/50" strokeWidth="1" />
                <rect x="80" y="140" width="35" height="35" className="fill-muted/15 stroke-muted/50" strokeWidth="1" />
                
                {/* Selective Review */}
                <rect x="300" y="180" width="40" height="45" className="fill-muted/8 stroke-muted/30" strokeWidth="0.5" />
                <rect x="100" y="160" width="30" height="30" className="fill-muted/8 stroke-muted/30" strokeWidth="0.5" />
                <rect x="90" y="120" width="25" height="30" className="fill-muted/8 stroke-muted/30" strokeWidth="0.5" />
                <rect x="70" y="100" width="30" height="25" className="fill-muted/8 stroke-muted/30" strokeWidth="0.5" />
                <rect x="130" y="130" width="30" height="35" className="fill-muted/8 stroke-muted/30" strokeWidth="0.5" />
                
                {/* High Friction - Dim */}
                <rect x="310" y="90" width="35" height="45" className="fill-transparent stroke-muted/20" strokeWidth="0.5" />
                <rect x="190" y="100" width="30" height="25" className="fill-transparent stroke-muted/20" strokeWidth="0.5" />
                <rect x="60" y="60" width="30" height="35" className="fill-transparent stroke-muted/20" strokeWidth="0.5" />
                <rect x="280" y="100" width="25" height="30" className="fill-transparent stroke-muted/20" strokeWidth="0.5" />
                <rect x="300" y="130" width="28" height="30" className="fill-transparent stroke-muted/20" strokeWidth="0.5" />

                {/* Connection Lines */}
                <line x1="150" y1="205" x2="280" y2="160" className="stroke-muted/20" strokeWidth="0.5" strokeDasharray="4 4" />
              </svg>

              {/* Corner Labels */}
              <div className="absolute left-4 top-4">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                  [ U.S. CONTINENTAL ]
                </span>
              </div>
              <div className="absolute bottom-4 right-4">
                <span className="font-mono text-[10px] text-muted/50">
                  MATRIX v2.1
                </span>
              </div>
            </div>
          </div>

          {/* Focus Cards */}
          <div className="flex flex-col gap-px border border-border bg-border lg:col-span-2">
            {focusAreas.map((area, index) => (
              <div
                key={area.tier}
                className="group relative bg-background p-5 transition-colors hover:bg-white/[0.02]"
              >
                {/* Status Indicator */}
                <div className="absolute right-5 top-5 flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-none ${
                      area.status === "ACTIVE"
                        ? "bg-foreground"
                        : area.status === "MONITORING"
                        ? "bg-muted"
                        : area.status === "REVIEW"
                        ? "bg-muted/50"
                        : "bg-muted/20"
                    }`}
                  />
                </div>

                {/* Content */}
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                  0{index + 1} / {area.tier}
                </span>
                <h4 className="mt-2 font-mono text-xs text-foreground">
                  {area.states.join(" · ")}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted/70">
                  {area.description}
                </p>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-foreground/50 transition-all duration-300 group-hover:w-full" />
              </div>
            ))}

            {/* Disclaimer */}
            <div className="border-t border-border bg-background p-4">
              <p className="font-mono text-[9px] leading-relaxed text-muted/40">
                Market focus does not imply ownership, active acquisition, or public asset disclosure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
