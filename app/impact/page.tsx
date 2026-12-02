import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { pageMetadata } from "@/lib/seo"
import { ImpactHero } from "@/components/impact/hero"
import { ImpactSections } from "@/components/impact/sections"
import { StatsSection } from "@/components/home/stats-section"
import { PageReferences } from "@/components/page-references"
import { IMPACT_KEYS } from "@/components/sources"

export const metadata = pageMetadata({
  title: "Impact | Prof. Toyin Tofade",
  description:
    "The mark of a leader is what she leaves behind. Discover Prof. Tofade's lasting impact on students, the pharmacy profession, and health equity.",
  path: "/impact",
})

export default function ImpactPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navigation />
      <ImpactHero />
      <ImpactSections />
      <StatsSection />
      <PageReferences keys={IMPACT_KEYS} />
      <Footer />
    </main>
  )
}
