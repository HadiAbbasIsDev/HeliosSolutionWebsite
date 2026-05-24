import { AnimatedSection } from "@/components/ui/animated-section"
import { ShieldAlert, Fingerprint, Lock } from "lucide-react"

export default function SecurityPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
       <AnimatedSection direction="up" className="max-w-4xl mx-auto text-center mb-24">
        <div className="inline-flex items-center justify-center p-4 bg-muted border rounded-full mb-8">
           <Lock className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Governance-First AI</h1>
        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
          Security is not an afterthought. It is the foundation upon which resilient enterprise automation is built. Our models never train on your private data.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
         <AnimatedSection delay={0.1} className="p-8 border rounded-2xl bg-card">
            <ShieldAlert className="w-10 h-10 mb-6 text-destructive" />
            <h3 className="text-2xl font-bold mb-4">Adversarial Red-Teaming</h3>
            <p className="text-muted-foreground">Every model undergoes rigorous proprietary jailbreak simulations to ensure behavioral compliance prior to deployment.</p>
         </AnimatedSection>

         <AnimatedSection delay={0.2} className="p-8 border rounded-2xl bg-card">
            <Fingerprint className="w-10 h-10 mb-6 text-primary" />
            <h3 className="text-2xl font-bold mb-4">SOC2 & HIPAA Compliant</h3>
            <p className="text-muted-foreground">Our infrastructure meets strict global compliance standards, allowing processing of the most sensitive operational data.</p>
         </AnimatedSection>
      </div>
    </div>
  )
}
