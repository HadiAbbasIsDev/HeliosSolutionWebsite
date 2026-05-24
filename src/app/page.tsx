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
            <div className="inline-flex items-center rounded-full border px-4 py-1.5 mb-8 bg-background/50 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2" />
              <span className="text-sm font-medium tracking-tight">Heliox Core Engine v2.0 Available</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
              Secure AI transformation for the modern enterprise.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              We deploy sophisticated, governance-first AI systems that integrate seamlessly with your existing infrastructure to drive operational excellence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" variant="premium" className="w-full sm:w-auto text-base">
                  Start Your Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/solutions">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base">
                  Explore Solutions
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* LOGO GRID */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection delay={0.2} direction="none">
            <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-widest mb-8">
              Trusted by industry leaders
            </p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale transition-all hover:grayscale-0">
              {/* Replace with actual SVG logos in production */}
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-foreground/90" />
                  <span className="font-bold text-xl tracking-tighter text-foreground/90">ApexCorp</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CORE CAPABILITIES BENTO */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection direction="up" className="mb-16 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Core Capabilities</h2>
            <p className="text-xl text-muted-foreground">Architected for scale, designed for security. Our comprehensive suite of AI solutions.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatedSection delay={0.1} className="col-span-1 md:col-span-2 group">
              <div className="relative h-full rounded-2xl border bg-card p-8 md:p-12 overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-foreground/20">
                <div className="absolute top-0 right-0 p-8 opacity-10 transition-opacity group-hover:opacity-20">
                  <Brain size={120} />
                </div>
                <Brain className="h-10 w-10 mb-6 text-primary" />
                <h3 className="text-2xl font-bold mb-3">Custom Model Development</h3>
                <p className="text-muted-foreground max-w-md mb-8">
                  We build, fine-tune, and deploy proprietary LLMs trained specifically on your enterprise data to solve unique operational challenges.
                </p>
                <Link href="/services" className="inline-flex items-center text-sm font-medium hover:underline underline-offset-4">
                  Learn more <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="col-span-1 group">
              <div className="relative h-full rounded-2xl border bg-card p-8 md:p-12 transition-all duration-500 hover:shadow-xl hover:border-foreground/20">
                <Shield className="h-10 w-10 mb-6 text-primary" />
                <h3 className="text-2xl font-bold mb-3">AI Security & Governance</h3>
                <p className="text-muted-foreground mb-8">
                  Enterprise-grade guardrails, continuous monitoring, and compliance frameworks for secure AI deployments.
                </p>
                <Link href="/security" className="inline-flex items-center text-sm font-medium hover:underline underline-offset-4">
                  View protocol <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3} className="col-span-1 border rounded-2xl p-8 bg-primary text-primary-foreground group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent transition-opacity group-hover:opacity-50" />
              <Zap className="h-10 w-10 mb-6 text-primary-foreground/80" />
              <h3 className="text-2xl font-bold mb-3 relative z-10">Agentic Workflows</h3>
              <p className="text-primary-foreground/80 relative z-10">
                Autonomous agent networks capable of executing complex business processes end-to-end.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.4} className="col-span-1 md:col-span-2 group">
              <div className="relative h-full border rounded-2xl p-8 md:p-12 bg-card transition-all duration-500 hover:shadow-xl hover:border-foreground/20 overflow-hidden">
                 <div className="absolute inset-y-0 right-0 w-1/2 bg-muted/50 mask-image-linear-to-l" />
                 <Network className="h-10 w-10 mb-6 text-primary relative z-10" />
                 <h3 className="text-2xl font-bold mb-3 relative z-10">RAG Infrastructure</h3>
                 <p className="text-muted-foreground max-w-md relative z-10">
                   Highly scalable Retrieval-Augmented Generation pipelines integrating your vector stores, databases, and APIs for hallucination-free reasoning.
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
              { label: "Queries Processed", value: "10B+" },
              { label: "Cost Reduction", value: "43%" },
              { label: "Accuracy Rate", value: "99.9%" },
              { label: "Deployment Time", value: "< 2wks" }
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
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">Ready to transform your enterprise?</h2>
            <p className="text-xl text-muted-foreground mb-10">
              Book a consultation with our architecture team to discuss your specific requirements and operational goals.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="premium" className="h-14 px-8 text-lg">
                Schedule a Strategy Session
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
