import { AnimatedSection } from "@/components/ui/animated-section"

export default function EnterpriseAIPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
       <AnimatedSection direction="up" className="max-w-4xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">AI for Larger Organizations</h1>
        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
          Built for bigger, more complex businesses — working smoothly with the older systems you already rely on, across many teams and locations, with the dependability you can count on.
        </p>
      </AnimatedSection>
      <div className="h-[40vh] w-full bg-muted rounded-2xl border flex items-center justify-center">
         <p className="text-muted-foreground text-sm tracking-widest uppercase font-semibold">Diagram: How it all connects</p>
      </div>
    </div>
  )
}
