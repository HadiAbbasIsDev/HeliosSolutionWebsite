import { AnimatedSection } from "@/components/ui/animated-section"
import { BrainCircuit } from "lucide-react"

export default function CustomModelsPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
       <AnimatedSection direction="up" className="max-w-4xl mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-muted border rounded-full mb-8">
           <BrainCircuit className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Custom Model Development</h1>
        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
          Off-the-shelf APIs fail at edge cases. We fine-tune and distill open-weights models specifically on your operational data to achieve superhuman accuracy on domain-specific tasks.
        </p>
      </AnimatedSection>
    </div>
  )
}
