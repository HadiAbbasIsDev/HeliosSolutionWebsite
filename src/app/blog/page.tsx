import { AnimatedSection } from "@/components/ui/animated-section"
import { ArrowRight } from "lucide-react"

export default function BlogPage() {
  const posts = [
    { title: "Securing LLMs in Zero-Trust Environments", date: "May 12, 2026", category: "Security" },
    { title: "The Economic Impact of Agentic Middle-management", date: "April 28, 2026", category: "Strategy" },
    { title: "Optimizing Vector Retrieves for 1B+ Document DBs", date: "April 15, 2026", category: "Engineering" }
  ]

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <AnimatedSection direction="up" className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Research & Intelligence</h1>
        <p className="text-xl text-muted-foreground">Technical deep-dives, strategic insights, and engineering updates from the Heliox team.</p>
      </AnimatedSection>

      <div className="divide-y divide-foreground/10 border-t border-foreground/10">
         {posts.map((post, i) => (
           <AnimatedSection key={i} delay={i * 0.1}>
             <div className="group py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-muted/30 -mx-4 px-4 rounded-xl cursor-pointer">
               <div>
                 <div className="flex gap-4 items-center mb-4 text-sm font-medium text-muted-foreground">
                    <span className="uppercase tracking-widest text-primary">{post.category}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                 </div>
                 <h2 className="text-2xl md:text-3xl font-bold group-hover:underline underline-offset-4">{post.title}</h2>
               </div>
               <div className="hidden md:block opacity-0 translate-x-4 transition-all group-hover:opacity-100 group-hover:translate-x-0">
                 <div className="h-12 w-12 rounded-full border flex items-center justify-center bg-card">
                   <ArrowRight className="h-5 w-5" />
                 </div>
               </div>
             </div>
           </AnimatedSection>
         ))}
      </div>
    </div>
  )
}
