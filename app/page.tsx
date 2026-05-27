import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { PartnerRail } from "@/components/partner-rail"
import { StrategySection } from "@/components/strategy-section"
import { FocusSection } from "@/components/focus-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PartnerRail />
      <StrategySection />
      <FocusSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
