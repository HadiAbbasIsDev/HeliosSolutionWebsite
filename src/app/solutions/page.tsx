import { AnimatedSection } from "@/components/ui/animated-section"
import { ArrowRight } from "lucide-react"

export default function SolutionsPage() {
  const solutions = [
    { title: "Financial Services", desc: "Automated compliance, risk modeling, and algorithmic wealth management strategies powered by custom LLMs." },
    { title: "Healthcare & Life Sciences", desc: "Accelerated drug discovery analysis, automated clinical document processing, and HIPAA-compliant patient data querying." },
    { title: "Supply Chain & Logistics", desc: "Predictive routing, dynamic inventory optimization, and autonomous vendor negotiation agents." },
    { title: "Legal Operations", desc: "High-accuracy contract analysis, case law retrieval systems, and automated due diligence." }
  ]

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <AnimatedSection direction="up" className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Industry Solutions</h1>
        <p className="text-xl text-muted-foreground">Domain-specific AI architectures built to solve the most complex challenges across key enterprise verticals.</p>
      </AnimatedSection>

      <div className="space-y-12">
        {solutions.map((solution, i) => (
          <AnimatedSection key={i} delay={i * 0.1} direction="up">
            <div className="flex flex-col md:flex-row gap-8 items-start border-b pb-12 last:border-0 border-foreground/10">
              <div className="md:w-1/3">
                <h3 className="text-3xl font-bold">{solution.title}</h3>
              </div>
              <div className="md:w-2/3">
                <p className="text-xl text-muted-foreground mb-6">{solution.desc}</p>
                <button className="inline-flex items-center text-sm font-bold tracking-wide uppercase hover:text-primary transition-colors">
                  Explore Architecture <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  )
}
