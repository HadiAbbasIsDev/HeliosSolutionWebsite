import type { Metadata } from "next"
import { PageHero } from "@/components/layout/PageHero"
import { CtaBand } from "@/components/layout/CtaBand"
import { Reveal, TextReveal } from "@/components/motion/reveal"
import { Marquee } from "@/components/motion/marquee"
import { Counter } from "@/components/motion/counter"
import { Eyebrow } from "@/components/ui/eyebrow"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Affordable AI Development Team of 40+ Specialists",
  description:
    "Heliox is an affordable AI development team of 40+ specialists who make AI boringly reliable for real businesses. Meet us on a free 1-hour Zoom consultation.",
  alternates: { canonical: "/about" },
}

const values = [
  {
    title: "Plain language",
    description: "If we can't explain it to you simply, we don't understand it well enough to build it.",
  },
  {
    title: "Private by default",
    description: "Your data trains your AI — never anyone else's. That's not a feature, it's the floor.",
  },
  {
    title: "Ship in weeks",
    description: "A working system in your hands beats a roadmap on a slide. We ship early and improve fast.",
  },
  {
    title: "Prove it",
    description: "Every project has a number attached — hours saved, costs cut. If we can't measure it, we don't sell it.",
  },
]

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About us"
        title="We make AI *boringly reliable*."
        description="Heliox Solutions is an applied AI studio. We turn powerful technology into simple, dependable tools that real teams actually use — every day, without thinking about it."
      />

      {/* Mission */}
      <section className="container mx-auto px-4 md:px-6 py-10 md:py-16">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          <Reveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tighter leading-tight">
              <TextReveal text="AI should work for everyone — not just *tech experts*." />
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Our goal is simple: give businesses smart tools that handle the busywork, so
                your team can spend time on what actually matters.
              </p>
              <p>
                Instead of one-size-fits-all software, we build AI that&apos;s tailored to
                your business and connected safely to your own information — kept private
                and secure at every step.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Disciplines ticker */}
      <section className="border-y py-5 md:py-6">
        <Marquee
          speed={30}
          items={[
            "Machine Learning Engineers",
            "AI Researchers",
            "Product Designers",
            "Security Specialists",
            "Data Engineers",
            "Automation Architects",
          ]}
          itemClassName="text-xl md:text-2xl text-foreground/70"
        />
      </section>

      {/* Team */}
      <section className="container mx-auto px-4 md:px-6 py-24 md:py-32">
        <Reveal>
          <Eyebrow className="mb-6">The team</Eyebrow>
        </Reveal>
        <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter max-w-3xl mb-16">
          <TextReveal text="The team behind *Heliox*." />
        </h2>

        {/* 40+ specialists band */}
        <Reveal delay={0.15}>
          <div className="rounded-2xl border bg-foreground text-background p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <Counter
                value={40}
                suffix="+"
                className="font-display block text-7xl md:text-8xl font-bold tracking-tighter mb-4"
              />
              <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mb-3">
                AI specialists behind every project
              </h3>
              <p className="text-background/70 leading-relaxed max-w-md">
                Engineers, researchers, security specialists, and designers — assembled
                around your project and tailored to your needs. Whatever you&apos;re
                building, the right specialists are already on the team.
              </p>
            </div>
            <div className="grid grid-cols-10 gap-2.5">
              {Array.from({ length: 40 }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "aspect-square rounded-full transition-colors",
                    i % 7 === 0 ? "bg-ember" : "bg-background/25"
                  )}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="bg-card/50 border-y py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <Eyebrow className="mb-6">How we think</Eyebrow>
          </Reveal>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter max-w-3xl mb-16">
            <TextReveal text="Four rules we *never* break." />
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border bg-background p-8">
                  <span className="font-mono text-sm text-ember block mb-8">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Come say *hello*."
        subtitle="Whether you have a project in mind or just a hunch that AI could help — we'd love to hear about it."
      />
    </div>
  )
}
