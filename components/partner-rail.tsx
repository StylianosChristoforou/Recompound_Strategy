const partners = [
  { label: "BANKING", name: "JP Morgan" },
  { label: "LEGAL", name: "White & Case" },
  { label: "INSURANCE", name: "Marsh McLennan" },
  { label: "AUDIT", name: "Deloitte" },
]

export function PartnerRail() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        {/* Section Label */}
        <div className="mb-10 text-center">
          <span className="font-mono text-xs tracking-[0.3em] text-muted">
            [ INSTITUTIONAL PARTNERS ]
          </span>
        </div>

        {/* Partner Grid */}
        <div className="grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-4">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className="group relative bg-background p-8 transition-colors hover:bg-white/[0.02]"
            >
              {/* Index Number */}
              <span className="absolute right-4 top-4 font-mono text-[10px] text-muted/40">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Partner Info */}
              <span className="block font-mono text-[10px] tracking-[0.2em] text-muted">
                {partner.label}
              </span>
              <span className="mt-2 block font-mono text-sm font-bold tracking-tight text-foreground">
                {partner.name}
              </span>

              {/* Hover Line */}
              <div className="absolute bottom-0 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
