import type { Metadata } from "next"
import { Eye, Fingerprint, Lock, ShieldAlert } from "lucide-react"
import { PageHero } from "@/components/layout/PageHero"
import { CtaBand } from "@/components/layout/CtaBand"
import { Reveal } from "@/components/motion/reveal"
import { Marquee } from "@/components/motion/marquee"

export const metadata: Metadata = {
  title: "AI Data Privacy & Security",
  description:
    "Your data privacy comes first: your information trains your AI and nobody else's, red-team tested before launch, SOC 2 and HIPAA compliant, monitored 24/7.",
  alternates: { canonical: "/security" },
}

const protections = [
  {
    icon: ShieldAlert,
    title: "Tested against the worst",
    description:
      "Before anything goes live, we deliberately try to break it and trick it — the same way an attacker would. If it survives us, it's ready for the world.",
  },
  {
    icon: Fingerprint,
    title: "Trusted security standards",
    description:
      "We meet strict global standards for security and privacy — including SOC 2 and HIPAA — so even your most sensitive information stays protected.",
  },
  {
    icon: Lock,
    title: "Your data stays yours",
    description:
      "Your private information trains your AI and nobody else's. We never use it to train other systems — that's not a promise, it's the architecture.",
  },
  {
    icon: Eye,
    title: "Watched around the clock",
    description:
      "Launch day isn't the finish line. Every system we run is monitored continuously, with clear rules for what it may and may not do.",
  },
]

export default function SecurityPage() {
  return (
    <div>
      <PageHero
        eyebrow="Security"
        title="Private by *design*."
        description="Keeping your information safe isn't an add-on — it's the foundation of everything we build. Here's what that means in practice."
        center
      />

      <section className="border-y py-5 md:py-6">
        <Marquee
          speed={30}
          items={[
            "SOC 2",
            "HIPAA",
            "Red-Team Tested",
            "24/7 Monitoring",
            "Zero Data Sharing",
            "Encrypted Everywhere",
          ]}
          itemClassName="text-xl md:text-2xl text-foreground/70"
        />
      </section>

      <section className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {protections.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.1}>
              <div className="h-full rounded-2xl border bg-card p-8 md:p-10 transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-xl">
                <item.icon className="h-9 w-9 text-ember mb-8" />
                <h2 className="font-display text-2xl font-semibold tracking-tight mb-3">
                  {item.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Ask us the *hard questions*."
        subtitle="Bring your security team, your compliance checklist, and your worst-case scenarios. We like those calls."
      />
    </div>
  )
}
