import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card">
      {/* Top Section */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.25em] text-muted">
                [ RS ]
              </span>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                RECOMPOUND STRATEGY
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted/70">
              Private investment firm focused on acquiring cash-flowing real
              estate through strategic leverage and disciplined reinvestment.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                [ NAVIGATION ]
              </span>
              <ul className="mt-4 space-y-2">
                {["About", "Strategy", "Focus", "Contact"].map((item) => (
                  <li key={item}>
                    <Link
                      href={`#${item.toLowerCase()}`}
                      className="text-xs text-muted transition-colors hover:text-foreground"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                [ LEGAL ]
              </span>
              <ul className="mt-4 space-y-2">
                {["Privacy Policy", "Terms of Use", "Disclaimer"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        href="#"
                        className="text-xs text-muted transition-colors hover:text-foreground"
                      >
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Status */}
          <div className="border border-border bg-background p-6">
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
              [ SYSTEM STATUS ]
            </span>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse bg-foreground" />
              <span className="font-mono text-xs text-foreground">
                ALL SYSTEMS OPERATIONAL
              </span>
            </div>
            <p className="mt-2 font-mono text-[10px] text-muted/50">
              Last updated: {new Date().toISOString().split("T")[0]}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
          <span className="font-mono text-[10px] text-muted/50">
            {currentYear} RECOMPOUND STRATEGY. ALL RIGHTS RESERVED.
          </span>
          <span className="font-mono text-[10px] text-muted/30">
            [ BUILD: v1.0.0 ]
          </span>
        </div>
      </div>
    </footer>
  )
}
