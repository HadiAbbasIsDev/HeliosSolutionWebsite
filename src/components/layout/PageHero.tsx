import { Eyebrow } from "@/components/ui/eyebrow"
import { Reveal, TextReveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

interface PageHeroProps {
  eyebrow: string
  title: string
  description?: string
  center?: boolean
}

/** Standard inner-page opener: eyebrow, staggered headline, lede. */
export function PageHero({ eyebrow, title, description, center = false }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-36 md:pt-44 pb-14 md:pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,var(--tw-gradient-stops))] from-ember/8 via-transparent to-transparent" />
      <div
        className={cn(
          "container relative z-10 mx-auto px-4 md:px-6",
          center && "text-center"
        )}
      >
        <Reveal>
          <Eyebrow className={cn("mb-8", center && "justify-center")}>{eyebrow}</Eyebrow>
        </Reveal>
        <h1
          className={cn(
            "font-display text-5xl md:text-7xl font-bold tracking-tighter leading-[0.95] max-w-4xl mb-8",
            center && "mx-auto"
          )}
        >
          <TextReveal text={title} />
        </h1>
        {description && (
          <Reveal delay={0.3}>
            <p
              className={cn(
                "text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl",
                center && "mx-auto"
              )}
            >
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
