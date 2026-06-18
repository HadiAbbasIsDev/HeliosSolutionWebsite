import { AnimatedSection } from "@/components/ui/animated-section"
import { ArrowRight } from "lucide-react"

export default function CaseStudiesPage() {
  const studies = [
    { title: "National Bank Corp", metric: "43%", impact: "Less time spent handling paperwork", type: "Smarter Document Handling" },
    { title: "Global Logistics Ltd", metric: "12x", impact: "Return on smarter delivery route planning", type: "Smarter Delivery Planning" },
    { title: "Healix Pharmaceuticals", metric: "60%", impact: "Lower cost of organizing research data", type: "Custom-Built AI" }
  ]

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <AnimatedSection direction="up" className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Case Studies</h1>
        <p className="text-xl text-muted-foreground">Real results from real businesses we've helped with AI.</p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {studies.map((study, i) => (
           <AnimatedSection key={i} delay={i * 0.1}>
             <div className="flex flex-col h-full border rounded-2xl p-8 bg-card transition-shadow hover:shadow-xl">
               <div className="text-sm font-bold tracking-widest text-primary uppercase mb-8">{study.type}</div>
               <h3 className="text-2xl font-bold mb-4">{study.title}</h3>
               <div className="my-8 flex-grow">
                 <div className="text-5xl font-bold tracking-tighter mb-2">{study.metric}</div>
                 <p className="text-muted-foreground">{study.impact}</p>
               </div>
               <button className="flex items-center text-sm font-medium hover:underline underline-offset-4 mt-auto">
                 Read the Full Story <ArrowRight className="ml-2 h-4 w-4" />
               </button>
             </div>
           </AnimatedSection>
         ))}
      </div>
    </div>
  )
}
