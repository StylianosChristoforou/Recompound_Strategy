"use client"

import { ArrowDownRight } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen border-b border-border pt-16"
    >
      {/* Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Geometric Wireframe Decoration */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 opacity-20">
        <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="0.5">
          <rect x="50" y="50" width="300" height="300" className="text-muted" />
          <rect x="100" y="100" width="200" height="200" className="text-muted" />
          <rect x="150" y="150" width="100" height="100" className="text-muted" />
          <line x1="50" y1="50" x2="350" y2="350" className="text-muted" />
          <line x1="350" y1="50" x2="50" y2="350" className="text-muted" />
        </svg>
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 lg:px-12">
        {/* Technical Label */}
        <div className="mb-8">
          <span className="font-mono text-xs tracking-[0.3em] text-muted">
            [ PRIVATE ASSET / 01 ]
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="max-w-4xl text-balance text-5xl font-bold tracking-tighter text-foreground md:text-7xl lg:text-8xl">
          Cash Flow
          <br />
          <span className="text-muted">Becomes</span>
          <br />
          Ownership
        </h1>

        {/* Subtitle */}
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          Private investment firm focused on acquiring cash-flowing real estate
          and other income producing assets, using leverage strategically and
          reinvesting profits to compound long-term ownership.
        </p>

        {/* CTA Row */}
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <a
            href="#contact"
            className="group flex items-center gap-3 border border-foreground bg-foreground px-8 py-4 font-mono text-xs tracking-[0.15em] text-background transition-all hover:bg-transparent hover:text-foreground rounded-none"
          >
            GET IN TOUCH
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
          </a>
          <a
            href="#strategy"
            className="border border-border px-8 py-4 font-mono text-xs tracking-[0.15em] text-muted transition-all hover:border-foreground hover:text-foreground rounded-none"
          >
            VIEW STRATEGY
          </a>
        </div>

        {/* Bottom Stats Row */}
        <div className="mt-24 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
          <div className="bg-background p-6">
            <span className="font-mono text-xs tracking-[0.2em] text-muted">
              [ APPROACH ]
            </span>
            <p className="mt-2 text-sm text-muted">
              Strategic leverage with disciplined reinvestment
            </p>
          </div>
          <div className="bg-background p-6">
            <span className="font-mono text-xs tracking-[0.2em] text-muted">
              [ FOCUS ]
            </span>
            <p className="mt-2 text-sm text-muted">
              U.S. residential markets with yield and growth
            </p>
          </div>
          <div className="bg-background p-6">
            <span className="font-mono text-xs tracking-[0.2em] text-muted">
              [ OBJECTIVE ]
            </span>
            <p className="mt-2 text-sm text-muted">
              Long-term compounding through asset ownership
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
