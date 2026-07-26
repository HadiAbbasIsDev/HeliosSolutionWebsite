import type { Metadata } from "next"
import { Building2, Globe2, ScrollText, Workflow } from "lucide-react"
import { PageHero } from "@/components/layout/PageHero"
import { CtaBand } from "@/components/layout/CtaBand"
import { Reveal } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Enterprise AI That Works With Legacy Systems",
  description:
    "Enterprise AI built for scale: it connects to your legacy systems, works across teams and locations, and comes with governance and audit trails included.",
  alternates: { canonical: "/enterprise-ai" },
}

const capabilities = [
  {
    icon: Workflow,
    title: "Plays nicely with legacy systems",
    description:
      "Your twenty-year-old ERP isn't going anywhere — and it doesn't have to. Our AI connects to the systems you already rely on.",
  },
  {
    icon: Globe2,
    title: "Many teams, many locations",
    description:
      "Built to work across departments, time zones, and offices — with the right people seeing the right things.",
  },
  {
    icon: ScrollText,
    title: "Governance and audit trails",
    description:
      "Every action logged, every permission explicit. Your compliance team gets answers, not surprises.",
  },
  {
    icon: Building2,
    title: "Dependability you can count on",
    description:
      "Monitored around the clock and engineered for uptime — because at your scale, downtime has a price tag.",
  },
]

export default function EnterpriseAIPage() {
  return (
    <div>
      <PageHero
        eyebrow="Enterprise"
        title="Big company? *Bigger* payoff."
        description="Built for larger, more complex organizations — working smoothly with the systems you already rely on, across many teams and locations, with the dependability you can count on."
      />

      <section className="container mx-auto px-4 md:px-6 pb-8">
        <div className="grid sm:grid-cols-2 gap-6">
          {capabilities.map((capability, i) => (
            <Reveal key={capability.title} delay={(i % 2) * 0.1}>
              <div className="h-full rounded-2xl border bg-card p-8 md:p-10 transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-xl">
                <capability.icon className="h-9 w-9 text-ember mb-8" />
                <h2 className="font-display text-2xl font-semibold tracking-tight mb-3">
                  {capability.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {capability.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Enterprise-grade, *without* the enterprise pace."
        subtitle="Weeks to launch, not fiscal years. Bring your procurement checklist — we've seen longer."
      />
    </div>
  )
}
