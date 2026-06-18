import { AnimatedSection } from "@/components/ui/animated-section"
import { ArrowRight } from "lucide-react"

export default function SolutionsPage() {
  const solutions = [
    { title: "Banking & Finance", desc: "Automatic checks for rules and risk, smarter ways to manage money, and tools that handle the paperwork — built for finance." },
    { title: "Healthcare", desc: "Faster research, automatic sorting of medical paperwork, and safe, private ways to find the patient information you need." },
    { title: "Shipping & Logistics", desc: "Smarter delivery routes, the right stock at the right time, and assistants that help manage suppliers automatically." },
    { title: "Legal", desc: "Accurate contract reviews, fast searches through past cases, and automatic background checks — saving your team hours." }
  ]

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <AnimatedSection direction="up" className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Solutions for Your Industry</h1>
        <p className="text-xl text-muted-foreground">AI built for the real, everyday challenges of your field — whatever business you're in.</p>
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
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  )
}
