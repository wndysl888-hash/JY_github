import FromnuHero from "@/components/fromnu-hero"
import FromnuPromptDemo from "@/components/fromnu-prompt-demo"
import FromnuThreadPrompts from "@/components/fromnu-thread-prompts"
import FromnuOverview from "@/components/fromnu-overview"
import FromnuDemo from "@/components/fromnu-demo"
import FromnuFeatures from "@/components/fromnu-features"
import FromnuCTA from "@/components/fromnu-cta"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <FromnuHero />
      <FromnuPromptDemo />
      <FromnuThreadPrompts />
      <FromnuOverview />
      <FromnuDemo />
      <FromnuFeatures />
      <FromnuCTA />
    </main>
  )
}
