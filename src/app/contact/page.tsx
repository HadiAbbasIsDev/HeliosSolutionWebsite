import type { Metadata } from "next"
import { PageHero } from "@/components/layout/PageHero"
import { Reveal } from "@/components/motion/reveal"
import { ContactForm } from "@/components/contact-form"
import { Star } from "@/components/motion/star"
import { CONTACT } from "@/lib/content"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Heliox Solutions. One free call, zero pressure — reach us at HelioxSolutions@protonmail.com.",
}

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Let's *talk*."
        description="Tell us about your business and what you're hoping to achieve. We'll set up a free, friendly call — no tech knowledge needed, no pressure applied."
      />

      <section className="container mx-auto px-4 md:px-6 pb-24 md:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Contact details */}
          <div className="space-y-10">
            <Reveal>
              <div>
                <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Main inbox
                </h2>
                <a
                  href={`mailto:${CONTACT.mainEmail}`}
                  className="font-display text-2xl md:text-3xl font-semibold tracking-tight hover:text-ember transition-colors break-all"
                >
                  {CONTACT.mainEmail}
                </a>
                <p className="text-muted-foreground mt-3">
                  The fastest way to reach us — we reply within one business day.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Reach the team directly
                </h2>
                <ul className="space-y-2">
                  {CONTACT.teamEmails.map((email) => (
                    <li key={email}>
                      <a
                        href={`mailto:${email}`}
                        className="text-lg text-foreground/80 hover:text-ember transition-colors break-all"
                      >
                        {email}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div>
                <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Phone
                </h2>
                <p className="text-lg text-foreground/80">{CONTACT.phone}</p>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex items-center gap-3 rounded-2xl border bg-card p-6">
                <Star className="h-5 w-5 text-ember animate-spin-star shrink-0" />
                <p className="text-sm text-muted-foreground">
                  40+ AI specialists behind every reply — whatever you&apos;re building,
                  someone here has shipped it before.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.15}>
            <div className="rounded-2xl border bg-card p-8 md:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
