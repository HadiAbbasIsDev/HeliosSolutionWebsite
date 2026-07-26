import type { Metadata } from "next"
import { Blocks, Brain, Cpu, Database, Network, Shield } from "lucide-react"
import { PageHero } from "@/components/layout/PageHero"
import { CtaBand } from "@/components/layout/CtaBand"
import { Reveal } from "@/components/motion/reveal"
import { JsonLd } from "@/components/seo/json-ld"
import { SITE_URL, SITE_NAME } from "@/lib/site"

export const metadata: Metadata = {
  title: "AI Development Services & Automation",
  description:
    "Hire AI developers without the enterprise price tag. Affordable, high-quality custom AI, automation, and assistants — start with a free 1-hour consultation.",
  alternates: { canonical: "/services" },
}

const services = [
  {
    number: "01",
    icon: Brain,
    title: "AI Tailored to You",
    description:
      "We shape today's best AI around your business so it gives accurate, relevant answers for the work you actually do.",
  },
  {
    number: "02",
    icon: Database,
    title: "Answers From Your Files",
    description:
      "AI that pulls reliable answers straight from your own documents and data — kept safe, private, and cited.",
  },
  {
    number: "03",
    icon: Network,
    title: "Hands-Free Task Automation",
    description:
      "Smart assistants that complete multi-step tasks for you, start to finish, with little to no manual work.",
  },
  {
    number: "04",
    icon: Shield,
    title: "Safety & Protection",
    description:
      "We attack every system before launch and add safeguards so your AI stays secure, reliable, and plays by the rules.",
  },
  {
    number: "05",
    icon: Cpu,
    title: "Faster, Lower-Cost Setup",
    description:
      "We fine-tune how your AI runs to make it quicker to respond and cut running costs by up to 60%.",
  },
  {
    number: "06",
    icon: Blocks,
    title: "Where to Start With AI",
    description:
      "Friendly, plain-English advice to spot the best opportunities for AI in your business — plus a clear plan to get there.",
  },
]

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": services.map((service) => ({
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: "Worldwide",
  })),
}

export default function ServicesPage() {
  return (
    <div>
      <JsonLd data={servicesJsonLd} />
      <PageHero
        eyebrow="Services"
        title="Practical AI. *Real returns*."
        description="Six ways we help your business save time, cut costs, and run smoother — each one measured, none of them fluff."
      />

      <section className="container mx-auto px-4 md:px-6 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <Reveal key={service.number} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-2xl border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-xl">
                <div className="flex items-center justify-between mb-10">
                  <service.icon className="h-8 w-8 text-ember" />
                  <span className="font-mono text-sm text-muted-foreground">
                    {service.number}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not sure *where to start*?"
        subtitle="That's what the free call is for. Bring your messiest process — we'll tell you if AI can fix it."
      />
    </div>
  )
}
