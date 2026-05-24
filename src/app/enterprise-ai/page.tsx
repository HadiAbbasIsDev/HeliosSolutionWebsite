import { AnimatedSection } from "@/components/ui/animated-section"

export default function EnterpriseAIPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
       <AnimatedSection direction="up" className="max-w-4xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Enterprise AI Solutions</h1>
        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
          Designed for complex multi-tenant environments, legacy system integrations, and global deployments that demand rigorous SLA requirements.
        </p>
      </AnimatedSection>
      <div className="h-[40vh] w-full bg-muted rounded-2xl border flex items-center justify-center">
         <p className="text-muted-foreground text-sm tracking-widest uppercase font-semibold">Diagram: Enterprise Architecture Mockup</p>
      </div>
    </div>
  )
}
