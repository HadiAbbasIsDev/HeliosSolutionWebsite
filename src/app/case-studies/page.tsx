import type { Metadata } from "next"
import { PageHero } from "@/components/layout/PageHero"
import { CtaBand } from "@/components/layout/CtaBand"
import { Reveal } from "@/components/motion/reveal"
import { Counter } from "@/components/motion/counter"
import { TiltCard } from "@/components/motion/tilt-card"
import { DemoDocs } from "@/components/demos/demo-docs"
import { DemoRoutes } from "@/components/demos/demo-routes"
import { DemoResearch } from "@/components/demos/demo-research"
import { caseStudies } from "@/lib/content"

const workDemos = [DemoDocs, DemoRoutes, DemoResearch]

export const metadata: Metadata = {
  title: "AI Case Studies With Measured Results",
  description:
    "Proof that quality AI work doesn't need a big-agency price: real case studies with hours saved and costs cut, measured and reported for every project.",
  alternates: { canonical: "/case-studies" },
}

export default function CaseStudiesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Selected work"
        title="Proof, not *promises*."
        description="Real results from real businesses. Every project ships with numbers attached — here are a few of them."
      />

      <section className="container mx-auto px-4 md:px-6 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study, i) => {
            const Demo = workDemos[i]
            return (
              <Reveal key={study.title} delay={i * 0.1}>
                <TiltCard className="h-full rounded-2xl">
                  <div className="group flex flex-col h-full rounded-2xl border bg-card p-8 md:p-10 transition-colors duration-500 hover:border-foreground/30">
                    {Demo && (
                      <div className="mb-8 overflow-hidden rounded-xl border bg-background/70">
                        <Demo />
                      </div>
                    )}
                    <span className="font-mono text-xs uppercase tracking-widest text-ember mb-8">
                      {study.type}
                    </span>
                    <h2 className="font-display text-2xl font-semibold tracking-tight mb-8">
                      {study.title}
                    </h2>
                    <Counter
                      value={study.metric.value}
                      suffix={study.metric.suffix}
                      className="font-display text-7xl font-bold tracking-tighter"
                    />
                    <p className="text-muted-foreground mt-3 mb-8">{study.impact}</p>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed mt-auto pt-6 border-t">
                      {study.description}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </section>

      <CtaBand
        title="Your name could be *up there*."
        subtitle="Every one of these projects started with a single free call. Yours can too."
      />
    </div>
  )
}
