import { AnimatedSection } from "@/components/ui/animated-section"
import { ShieldAlert, Fingerprint, Lock } from "lucide-react"

export default function SecurityPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
       <AnimatedSection direction="up" className="max-w-4xl mx-auto text-center mb-24">
        <div className="inline-flex items-center justify-center p-4 bg-muted border rounded-full mb-8">
           <Lock className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Safety & Privacy First</h1>
        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
          Keeping your information safe isn't an add-on — it's the foundation of everything we build. Your private data stays yours, and we never use it to train other systems.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
         <AnimatedSection delay={0.1} className="p-8 border rounded-2xl bg-card">
            <ShieldAlert className="w-10 h-10 mb-6 text-destructive" />
            <h3 className="text-2xl font-bold mb-4">Tested Against the Worst</h3>
            <p className="text-muted-foreground">Before anything goes live, we deliberately try to break it and trick it — so you can be confident it behaves safely.</p>
         </AnimatedSection>

         <AnimatedSection delay={0.2} className="p-8 border rounded-2xl bg-card">
            <Fingerprint className="w-10 h-10 mb-6 text-primary" />
            <h3 className="text-2xl font-bold mb-4">Trusted Security Standards</h3>
            <p className="text-muted-foreground">We meet strict global standards for security and privacy — including SOC 2 and HIPAA — so even your most sensitive information stays protected.</p>
         </AnimatedSection>
      </div>
    </div>
  )
}
