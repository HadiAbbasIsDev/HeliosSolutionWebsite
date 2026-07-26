import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { PageHero } from "@/components/layout/PageHero"
import { Reveal } from "@/components/motion/reveal"
import { ContactForm } from "@/components/contact-form"
import { Star } from "@/components/motion/star"
import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/content"

export const metadata: Metadata = {
  title: { absolute: "Book a Free 1-Hour AI Consultation on Zoom" },
  description:
    "The first hour is free: 60 minutes on Zoom with an AI specialist. We map one process, give an honest verdict, and send you a written plan. No obligation.",
  alternates: {
    canonical: "/contact",
  },
}

const FREE_HOUR_CHECKLIST = [
  "One full hour on Zoom with an AI specialist",
  "We map one process in your business, end to end",
  "An honest verdict on whether AI can fix it",
  "A written plan either way — yours to keep",
  "Zero obligation, no tech knowledge needed",
]

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Free consultation"
        title="Your first hour is *free*."
        description="One hour on Zoom with an AI specialist. We map one process in your business, tell you honestly whether AI can fix it, and send you a written plan either way. Zero obligation."
      />

      <section className="container mx-auto px-4 md:px-6 pb-14 md:pb-20">
        <Reveal>
          <Button asChild variant="premium" size="xl">
            <a href="#book">
              Book now <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </Reveal>
      </section>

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

          {/* Free hour checklist + form */}
          <div id="book" className="scroll-mt-28 space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border bg-card p-8">
                <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
                  Your free hour, exactly
                </h2>
                <ul className="space-y-3">
                  {FREE_HOUR_CHECKLIST.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Star className="h-4 w-4 text-ember shrink-0 mt-1" />
                      <span className="text-sm text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-2xl border bg-card p-8 md:p-10">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
