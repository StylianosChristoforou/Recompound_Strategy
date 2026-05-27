"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "#about", label: "ABOUT" },
  { href: "#strategy", label: "STRATEGY" },
  { href: "#focus", label: "FOCUS" },
  { href: "#contact", label: "CONTACT" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Logo / Wordmark */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="font-mono text-xs tracking-[0.25em] text-muted transition-colors group-hover:text-foreground">
            [ RS ]
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            RECOMPOUND STRATEGY
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-mono text-xs tracking-[0.15em] text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center border border-border text-foreground md:hidden rounded-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link, index) => (
              <li key={link.href} className="border-b border-border">
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-6 py-4 font-mono text-xs tracking-[0.15em] text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  <span>{link.label}</span>
                  <span className="text-muted/50">[ 0{index + 1} ]</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
