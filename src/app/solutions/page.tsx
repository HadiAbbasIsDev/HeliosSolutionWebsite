import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/layout/PageHero"
import { CtaBand } from "@/components/layout/CtaBand"
import { Reveal } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Custom AI & Automation Solutions by Industry",
  description:
    "Custom AI and automation for small business and industry teams — banking, healthcare, logistics, and legal. See what fits, then book a free 1-hour Zoom call.",
  alternates: { canonical: "/solutions" },
}

const solutions = [
  {
    number: "01",
    title: "Banking & Finance",
    description:
      "Automatic checks for rules and risk, smarter ways to manage money, and tools that handle the paperwork — built for finance.",
  },
  {
    number: "02",
    title: "Healthcare",
    description:
      "Faster research, automatic sorting of medical paperwork, and safe, private ways to find the patient information you need.",
  },
  {
    number: "03",
    title: "Shipping & Logistics",
    description:
      "Smarter delivery routes, the right stock at the right time, and assistants that help manage suppliers automatically.",
  },
  {
    number: "04",
    title: "Legal",
    description:
      "Accurate contract reviews, fast searches through past cases, and automatic background checks — saving your team hours.",
  },
]

export default function SolutionsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Solutions"
        title="Built for *your industry*."
        description="AI tuned to the real, everyday problems of your field — not a generic tool with your logo on it."
      />

      <section className="container mx-auto px-4 md:px-6 pb-8">
        <div className="border-t">
          {solutions.map((solution, i) => (
            <Reveal key={solution.number} delay={i * 0.06}>
              <Link
                href="/contact"
                className="group grid md:grid-cols-[80px_1fr_auto] items-start md:items-center gap-4 md:gap-8 border-b py-10 md:py-14 transition-colors hover:bg-card/60 -mx-4 px-4 md:-mx-6 md:px-6"
              >
                <span className="font-mono text-sm text-ember">{solution.number}</span>
                <div className="transition-transform duration-500 group-hover:translate-x-2">
                  <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight mb-3">
                    {solution.title}
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl">
                    {solution.description}
                  </p>
                </div>
                <ArrowUpRight className="hidden md:block h-9 w-9 text-foreground/30 transition-all duration-500 group-hover:text-ember group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="pt-10 text-muted-foreground">
            Different industry?{" "}
            <Link href="/contact" className="text-foreground underline underline-offset-4 hover:text-ember transition-colors">
              Talk to us anyway
            </Link>{" "}
            — the approach travels.
          </p>
        </Reveal>
      </section>

      <CtaBand
        title="Your industry has *busywork*. We end it."
        subtitle="Tell us where the hours go, and we'll show you what an AI system built for your field looks like."
      />
    </div>
  )
}
