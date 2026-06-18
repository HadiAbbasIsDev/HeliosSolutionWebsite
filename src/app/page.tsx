import Link from "next/link"
import { ArrowRight, Brain, Shield, Zap, Database, Network, LineChart, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32 lg:pt-52 lg:pb-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <AnimatedSection className="max-w-4xl mx-auto text-center" direction="up">
       
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
              AI that helps your business do more, safely.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              We build easy-to-use AI tools that fit right into the way you already work. Saving your team time and helping you serve your customers better.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" variant="premium" className="w-full sm:w-auto text-base">
                  Get a Free Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/solutions">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base">
                  See How We Can Help
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* LOGO GRID */}
      <section className="py-12 border-y bg-muted/30">
       
      </section>

      {/* CORE CAPABILITIES BENTO */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection direction="up" className="mb-16 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">What We Can Do For You</h2>
            <p className="text-xl text-muted-foreground">Practical AI tools built to grow with your business and keep your information safe.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatedSection delay={0.1} className="col-span-1 md:col-span-2 group">
              <div className="relative h-full rounded-2xl border bg-card p-8 md:p-12 overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-foreground/20">
                <div className="absolute top-0 right-0 p-8 opacity-10 transition-opacity group-hover:opacity-20">
                  <Brain size={120} />
                </div>
                <Brain className="h-10 w-10 mb-6 text-primary" />
                <h3 className="text-2xl font-bold mb-3">AI Built Around Your Business</h3>
                <p className="text-muted-foreground max-w-md mb-8">
                  We create AI tools tailored to your business and trained on your own information, so they understand your work and give you accurate, helpful answers.
                </p>
                <Link href="/services" className="inline-flex items-center text-sm font-medium hover:underline underline-offset-4">
                  Learn more <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="col-span-1 group">
              <div className="relative h-full rounded-2xl border bg-card p-8 md:p-12 transition-all duration-500 hover:shadow-xl hover:border-foreground/20">
                <Shield className="h-10 w-10 mb-6 text-primary" />
                <h3 className="text-2xl font-bold mb-3">Safe & Private by Design</h3>
                <p className="text-muted-foreground mb-8">
                  Strong protections, round-the-clock monitoring, and clear rules keep your data private and your AI trustworthy.
                </p>
                <Link href="/security" className="inline-flex items-center text-sm font-medium hover:underline underline-offset-4">
                  View protocol <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3} className="col-span-1 border rounded-2xl p-8 bg-primary text-primary-foreground group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent transition-opacity group-hover:opacity-50" />
              <Zap className="h-10 w-10 mb-6 text-primary-foreground/80" />
              <h3 className="text-2xl font-bold mb-3 relative z-10">AI That Gets Work Done</h3>
              <p className="text-primary-foreground/80 relative z-10">
                Smart assistants that handle time-consuming, repetitive tasks from start to finish — so your team can focus on what matters.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.4} className="col-span-1 md:col-span-2 group">
              <div className="relative h-full border rounded-2xl p-8 md:p-12 bg-card transition-all duration-500 hover:shadow-xl hover:border-foreground/20 overflow-hidden">
                 <div className="absolute inset-y-0 right-0 w-1/2 bg-muted/50 mask-image-linear-to-l" />
                 <Network className="h-10 w-10 mb-6 text-primary relative z-10" />
                 <h3 className="text-2xl font-bold mb-3 relative z-10">Answers From Your Own Information</h3>
                 <p className="text-muted-foreground max-w-md relative z-10">
                   AI that searches through your documents, files, and databases to give reliable answers you can trust — no guessing.
                 </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* METRICS SECTION */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-background/20">
            {[
              { label: "Tasks Handled", value: "10K+" },
              { label: "Average Cost Savings", value: "43%" },
              { label: "Accuracy", value: "80% >" },
              { label: "Typical Setup Time", value: "< 2wks" }
            ].map((metric, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="py-6 md:py-0 md:px-8 text-center md:text-left">
                <div className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">{metric.value}</div>
                <div className="text-background/70 font-medium tracking-wide text-sm uppercase">{metric.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10" />
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <AnimatedSection direction="up" className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">Ready to bring AI to your business?</h2>
            <p className="text-xl text-muted-foreground mb-10">
              Book a free, no-pressure chat with our team to talk through your goals and how we can help.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="premium" className="h-14 px-8 text-lg">
                Book a Free Consultation
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
