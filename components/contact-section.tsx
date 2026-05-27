"use client"

import { useState } from "react"
import { Send, ChevronDown } from "lucide-react"

const subjectOptions = [
  { value: "", label: "Select..." },
  { value: "deal", label: "Asset / Deal Introduction" },
  { value: "partnership", label: "Partnership Inquiry" },
  { value: "general", label: "General" },
]

export function ContactSection() {
  const [subject, setSubject] = useState("")
  const [isSelectOpen, setIsSelectOpen] = useState(false)

  return (
    <section id="contact" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left Column - Info */}
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-muted">
              [ CONTACT / 04 ]
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tighter text-foreground md:text-5xl">
              Get In Touch
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
              For asset introductions, deal flow, or general correspondence.
              We review all inquiries and respond to qualified opportunities.
            </p>

            {/* Contact Info Grid */}
            <div className="mt-12 grid gap-px border border-border bg-border">
              <div className="bg-background p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                  [ EMAIL ]
                </span>
                <p className="mt-2 font-mono text-sm text-foreground">
                  info@recompoundstrategy.com
                </p>
              </div>
              <div className="bg-background p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                  [ RESPONSE TIME ]
                </span>
                <p className="mt-2 font-mono text-sm text-foreground">
                  2-3 BUSINESS DAYS
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="border border-border bg-card p-8">
            <form
              action="mailto:info@recompoundstrategy.com"
              method="post"
              encType="text/plain"
              className="space-y-6"
            >
              {/* Name Field */}
              <div className="space-y-2">
                <label className="block font-mono text-[10px] tracking-[0.2em] text-muted">
                  01 / NAME
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full border border-border bg-background px-4 py-3 font-mono text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-foreground rounded-none"
                  placeholder="Your name"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="block font-mono text-[10px] tracking-[0.2em] text-muted">
                  02 / EMAIL
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full border border-border bg-background px-4 py-3 font-mono text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-foreground rounded-none"
                  placeholder="your@email.com"
                />
              </div>

              {/* Subject Field */}
              <div className="space-y-2">
                <label className="block font-mono text-[10px] tracking-[0.2em] text-muted">
                  03 / SUBJECT
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsSelectOpen(!isSelectOpen)}
                    className="flex w-full items-center justify-between border border-border bg-background px-4 py-3 font-mono text-sm text-foreground outline-none transition-colors focus:border-foreground rounded-none"
                  >
                    <span className={subject ? "text-foreground" : "text-muted/50"}>
                      {subject
                        ? subjectOptions.find((opt) => opt.value === subject)?.label
                        : "Select..."}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted transition-transform ${
                        isSelectOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isSelectOpen && (
                    <div className="absolute left-0 right-0 top-full z-10 mt-px border border-border bg-card">
                      {subjectOptions
                        .filter((opt) => opt.value !== "")
                        .map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                              setSubject(option.value)
                              setIsSelectOpen(false)
                            }}
                            className="w-full px-4 py-3 text-left font-mono text-sm text-muted transition-colors hover:bg-white/[0.02] hover:text-foreground"
                          >
                            {option.label}
                          </button>
                        ))}
                    </div>
                  )}
                  <input type="hidden" name="reason" value={subject} required />
                </div>
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label className="block font-mono text-[10px] tracking-[0.2em] text-muted">
                  04 / MESSAGE
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none border border-border bg-background px-4 py-3 font-mono text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-foreground rounded-none"
                  placeholder="Your message..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 border border-foreground bg-foreground px-8 py-4 font-mono text-xs tracking-[0.15em] text-background transition-all hover:bg-transparent hover:text-foreground rounded-none"
              >
                SEND MESSAGE
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
