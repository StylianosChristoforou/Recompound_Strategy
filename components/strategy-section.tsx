import { TrendingUp, Shield, Repeat, Target } from "lucide-react"

const strategies = [
  {
    icon: TrendingUp,
    title: "ACQUISITION",
    description:
      "We identify and acquire cash-flowing residential real estate in high-growth U.S. markets with favorable landlord regulations.",
  },
  {
    icon: Shield,
    title: "LEVERAGE",
    description:
      "Strategic use of debt to amplify returns while maintaining conservative loan-to-value ratios and cash reserves.",
  },
  {
    icon: Repeat,
    title: "REINVESTMENT",
    description:
      "Profits are systematically reinvested to acquire additional assets, creating a compounding ownership cycle.",
  },
  {
    icon: Target,
    title: "OPTIMIZATION",
    description:
      "Continuous operational improvements to maximize NOI through efficient property management and cost control.",
  },
]

export function StrategySection() {
  return (
    <section id="strategy" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        {/* Section Header */}
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-muted">
              [ STRATEGY / 02 ]
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tighter text-foreground md:text-5xl">
              What We Do
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-right">
            A systematic approach to building long-term wealth through
            disciplined real estate investment.
          </p>
        </div>

        {/* Strategy Grid */}
        <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {strategies.map((strategy, index) => {
            const Icon = strategy.icon
            return (
              <div
                key={strategy.title}
                className="group relative bg-background p-8 transition-colors hover:bg-white/[0.02]"
              >
                {/* Geometric Background */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                  <svg
                    className="h-full w-full"
                    viewBox="0 0 200 200"
                    fill="none"
                  >
                    <line
                      x1="0"
                      y1="200"
                      x2="200"
                      y2="0"
                      stroke="currentColor"
                      strokeWidth="0.5"
                      className="text-border"
                    />
                  </svg>
                </div>

                {/* Index */}
                <span className="absolute right-6 top-6 font-mono text-[10px] text-muted/40">
                  0{index + 1}
                </span>

                {/* Icon Container */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center border border-border">
                  <Icon className="h-5 w-5 text-foreground" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <h3 className="mb-3 font-mono text-xs tracking-[0.2em] text-foreground">
                  {strategy.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {strategy.description}
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-foreground transition-all duration-500 group-hover:w-full" />
              </div>
            )
          })}
        </div>

        {/* Bottom Metrics Row */}
        <div className="mt-px grid grid-cols-2 gap-px border border-t-0 border-border bg-border md:grid-cols-4">
          {[
            { label: "ASSET CLASS", value: "RESIDENTIAL" },
            { label: "GEOGRAPHY", value: "U.S. MARKETS" },
            { label: "STRUCTURE", value: "DIRECT OWNERSHIP" },
            { label: "HORIZON", value: "LONG-TERM" },
          ].map((metric) => (
            <div key={metric.label} className="bg-background p-6">
              <span className="block font-mono text-[10px] tracking-[0.2em] text-muted">
                {metric.label}
              </span>
              <span className="mt-1 block font-mono text-lg font-bold tracking-tight text-foreground">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
