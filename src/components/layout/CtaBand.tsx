import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, TextReveal } from "@/components/motion/reveal"
import { Star } from "@/components/motion/star"
import { CONTACT } from "@/lib/content"

interface CtaBandProps {
  title?: string
  subtitle?: string
}

/** Closing call-to-action shared by inner pages. */
export function CtaBand({
  title = "Ready when *you* are.",
  subtitle = "One free call. Zero pressure. We'll tell you honestly whether AI can pay for itself in your business.",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t py-24 md:py-32 mt-24 md:mt-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_100%,var(--tw-gradient-stops))] from-ember/10 via-transparent to-transparent" />
      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
        <Reveal>
          <Star className="h-7 w-7 text-ember animate-spin-star mx-auto mb-8" />
        </Reveal>
        <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-6">
          <TextReveal text={title} />
        </h2>
        <Reveal delay={0.25}>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">{subtitle}</p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild variant="premium" size="xl">
              <Link href="/contact">
                Book a free call <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <a
              href={`mailto:${CONTACT.mainEmail}`}
              className="font-mono text-sm text-muted-foreground hover:text-foreground underline-offset-4 hover:underline transition-colors"
            >
              {CONTACT.mainEmail}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
