import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Reveal, TextReveal } from "@/components/motion/reveal"
import { Marquee } from "@/components/motion/marquee"
import { Counter } from "@/components/motion/counter"
import { Star } from "@/components/motion/star"
import { TiltCard } from "@/components/motion/tilt-card"
import { Hero3D } from "@/components/three/hero-3d"
import { DemoDocs } from "@/components/demos/demo-docs"
import { DemoRoutes } from "@/components/demos/demo-routes"
import { DemoResearch } from "@/components/demos/demo-research"
import { FaqSection } from "@/components/layout/FaqSection"
import { caseStudies, stats, CONTACT } from "@/lib/content"
import { blogPosts } from "@/lib/blog"
import { cn } from "@/lib/utils"

const offers = [
  {
    number: "01",
    title: "Custom AI, built around you",
    description:
      "Models shaped to your business and trained on your own information. Your tone, your rules, your edge.",
    href: "/custom-models",
  },
  {
    number: "02",
    title: "Automation that finishes the job",
    description:
      "Assistants that take repetitive work from start to done — no babysitting, no dropped steps.",
    href: "/services",
  },
  {
    number: "03",
    title: "Answers from your own data",
    description:
      "Ask a question, get the right answer from your documents, files, and databases. No guessing.",
    href: "/services",
  },
  {
    number: "04",
    title: "Security that never sleeps",
    description:
      "Attacked by us before launch, monitored by us after it. Your data stays yours — always.",
    href: "/security",
  },
]

const workDemos = [DemoDocs, DemoRoutes, DemoResearch]

const process = [
  {
    step: "01",
    title: "Listen",
    description:
      "Every project starts with a real conversation — what you're building, where the hours are bleeding, what's worth automating. No sales pitch.",
  },
  {
    step: "02",
    title: "Build",
    description:
      "A small senior team designs your system and puts a working prototype in your hands within days — trained on your data, tested hard.",
  },
  {
    step: "03",
    title: "Run",
    description:
      "We launch it, watch it, and keep making it better. You get numbers that prove it's working — not promises.",
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden min-h-[92svh] flex items-center pt-28 pb-16 md:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_20%,var(--tw-gradient-stops))] from-ember/10 via-transparent to-transparent" />
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 lg:gap-8 items-center">
            <div>
              <Reveal delay={0.05}>
                <Eyebrow className="mb-8">Heliox Solutions — Applied AI Studio</Eyebrow>
              </Reveal>
              <h1 className="font-display text-5xl md:text-7xl xl:text-8xl font-bold tracking-tighter leading-[0.95] mb-8">
                <TextReveal text="We build AI that gets *real work* done." />
              </h1>
              <Reveal delay={0.35}>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mb-10">
                  Custom AI systems, automations, and assistants — designed around your
                  business, trained on your data, private by default. Live in weeks, not
                  quarters.
                </p>
              </Reveal>
              <Reveal delay={0.5}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <Button asChild variant="premium" size="xl">
                    <Link href="/contact">
                      Book a free call <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="xl">
                    <Link href="/case-studies">See the work</Link>
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={0.65}>
                <p className="mt-10 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  40+ AI specialists · tailored to your needs
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.3} y={0} className="hidden lg:block">
              <Hero3D className="w-full max-w-lg mx-auto" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ TICKER ============ */}
      <section className="border-y py-6 md:py-8">
        <Marquee
          speed={35}
          items={[
            "Custom AI Systems",
            "Task Automation",
            "Private by Design",
            "Answers From Your Data",
            "40+ AI Specialists",
            "Live in Weeks",
          ]}
          itemClassName="text-2xl md:text-4xl text-foreground/80"
        />
      </section>

      {/* ============ STATS ============ */}
      <section className="bg-foreground text-background py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 lg:divide-x lg:divide-background/15">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08} className="lg:px-8 first:lg:pl-0">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="font-display block text-5xl md:text-6xl font-bold tracking-tighter mb-3"
                />
                <span className="font-mono text-xs uppercase tracking-widest text-background/60">
                  {stat.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHAT WE DO ============ */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <Reveal>
                <Eyebrow className="mb-6">What we do</Eyebrow>
              </Reveal>
              <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter max-w-2xl">
                <TextReveal text="Four ways we make AI *pay off*." />
              </h2>
            </div>
            <Reveal delay={0.2} className="md:w-auto w-full">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest hover:text-ember transition-colors"
              >
                All services <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="border-t">
            {offers.map((offer, i) => (
              <Reveal key={offer.number} delay={i * 0.06}>
                <Link
                  href={offer.href}
                  className="group grid md:grid-cols-[80px_1fr_auto] items-start md:items-center gap-4 md:gap-8 border-b py-8 md:py-10 transition-colors hover:bg-card/60 -mx-4 px-4 md:-mx-6 md:px-6"
                >
                  <span className="font-mono text-sm text-ember">{offer.number}</span>
                  <div className="transition-transform duration-500 group-hover:translate-x-2">
                    <h3 className="font-display text-2xl md:text-4xl font-semibold tracking-tight mb-2">
                      {offer.title}
                    </h3>
                    <p className="text-muted-foreground max-w-xl">{offer.description}</p>
                  </div>
                  <ArrowUpRight className="hidden md:block h-8 w-8 text-foreground/30 transition-all duration-500 group-hover:text-ember group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="bg-card/50 border-y py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <Eyebrow className="mb-6">How we work</Eyebrow>
          </Reveal>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter max-w-3xl mb-16">
            <TextReveal text="No decks. No jargon. *Just shipping.*" />
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {process.map((item, i) => (
              <Reveal key={item.step} delay={i * 0.12}>
                <TiltCard className="h-full rounded-2xl">
                  <div className="h-full rounded-2xl border bg-background p-8 md:p-10">
                    <div className="flex items-center justify-between mb-10">
                      <span className="font-mono text-sm text-muted-foreground">{item.step}</span>
                      <Star className="h-5 w-5 text-ember animate-spin-star" />
                    </div>
                    <h3 className="font-display text-3xl font-semibold tracking-tight mb-4">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SELECTED WORK ============ */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <Reveal>
                <Eyebrow className="mb-6">Selected work</Eyebrow>
              </Reveal>
              <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter">
                <TextReveal text="Proof, not *promises*." />
              </h2>
            </div>
            <Reveal delay={0.2}>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest hover:text-ember transition-colors"
              >
                All case studies <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, i) => {
              const Demo = workDemos[i]
              return (
                <Reveal key={study.title} delay={i * 0.1}>
                  <TiltCard className="h-full rounded-2xl">
                    <div className="group flex flex-col h-full rounded-2xl border bg-card p-8 transition-colors duration-500 hover:border-foreground/30">
                      {Demo && (
                        <div className="mb-6 overflow-hidden rounded-xl border bg-background/70">
                          <Demo />
                        </div>
                      )}
                      <span className="font-mono text-xs uppercase tracking-widest text-ember mb-8">
                        {study.type}
                      </span>
                      <h3 className="font-display text-2xl font-semibold tracking-tight mb-6">
                        {study.title}
                      </h3>
                      <Counter
                        value={study.metric.value}
                        suffix={study.metric.suffix}
                        className="font-display text-6xl md:text-7xl font-bold tracking-tighter"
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
        </div>
      </section>

      {/* ============ TEAM ============ */}
      <section className="bg-card/50 border-y py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <Eyebrow className="mb-6">The team</Eyebrow>
          </Reveal>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter max-w-3xl mb-16">
            <TextReveal text="The team behind *Heliox*." />
          </h2>

          <Reveal delay={0.1}>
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
                <p className="text-background/70 leading-relaxed max-w-md mb-8">
                  Engineers, researchers, security specialists, and designers — assembled
                  around your project and tailored to your needs.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-background hover:text-ember transition-colors"
                >
                  Meet the team <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-10 gap-2.5">
                {Array.from({ length: 40 }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "aspect-square rounded-full",
                      i % 7 === 0 ? "bg-ember" : "bg-background/25"
                    )}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ BLOG ============ */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Reveal>
                <Eyebrow className="mb-6">From the blog</Eyebrow>
              </Reveal>
              <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter">
                <TextReveal text="Notes in *plain English*." />
              </h2>
            </div>
            <Reveal delay={0.2}>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest hover:text-ember transition-colors"
              >
                All posts <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="border-t">
            {blogPosts.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col md:flex-row md:items-center justify-between gap-4 border-b py-8 md:py-10"
                >
                  <div>
                    <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
                      <span className="text-ember">{post.category}</span>
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                      {post.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="hidden md:block h-7 w-7 shrink-0 text-foreground/30 transition-all duration-500 group-hover:text-ember group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <FaqSection />

      {/* ============ FINAL CTA ============ */}
      <section className="relative overflow-hidden border-t py-28 md:py-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_100%,var(--tw-gradient-stops))] from-ember/10 via-transparent to-transparent" />
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <Reveal>
            <Star className="h-8 w-8 text-ember animate-spin-star mx-auto mb-10" />
          </Reveal>
          <h2 className="font-display text-5xl md:text-7xl xl:text-8xl font-bold tracking-tighter mb-8">
            <TextReveal text="Ready when *you* are." />
          </h2>
          <Reveal delay={0.3}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              One free call. Zero pressure. We&apos;ll tell you honestly whether AI can pay
              for itself in your business — and exactly how.
            </p>
          </Reveal>
          <Reveal delay={0.45}>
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
    </div>
  )
}
