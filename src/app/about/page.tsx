import { AnimatedSection } from "@/components/ui/animated-section"
import { PlayableImage } from "@/components/PlayableImage"
import founder1 from "@/lib/founder1.png"
import founder2 from "@/lib/founder2.png"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <AnimatedSection direction="up" className="max-w-4xl mx-auto text-center mb-24">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Engineering Intelligence</h1>
        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
          Heliox was founded by former researchers and engineers dedicated to translating breakthrough AI capabilities into reliable, safe, and scaleable enterprise architectures.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto mb-32">
        <AnimatedSection delay={0.1}>
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg text-muted-foreground mb-6">
            We believe that the next decade of economic value will be driven by operational intelligence. 
            Our mission is to equip the world's most critical organizations with the autonomous systems necessary to drastically outpace their previous limitations.
          </p>
          <p className="text-lg text-muted-foreground">
            We accomplish this not just by providing generic APIs, but by engineering deep, private, and secure model integrations directly onto the data layer of our clients.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
           <div className="aspect-square relative rounded-2xl overflow-hidden bg-muted flex items-center justify-center border border-foreground/10">
              {/* Optional sophisticated imagery */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
              <div className="z-10 text-4xl font-bold tracking-tighter text-foreground/30">H</div>
           </div>
        </AnimatedSection>
      </div>

      {/* LEADERSHIP SECTION */}
      <div className="max-w-5xl mx-auto pt-16 border-t border-foreground/10">
        <AnimatedSection direction="up" className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Leadership Team</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">The architects behind the Heliox Core Engine.</p>
        </AnimatedSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <AnimatedSection delay={0.1} className="flex flex-col items-center text-center group">
             <PlayableImage src={founder1} alt="Ashar Tanveer" audioSrc="/asharsong.mp3" />
             <h3 className="text-2xl font-bold mb-2">Ashar Tanveer</h3>
             <p className="text-primary font-semibold tracking-widest uppercase text-xs mb-4">Co-Founder & Senior AI Architect Engineer</p>
             <p className="text-muted-foreground max-w-md">With over 5 years of experience engineering secure, scalable enterprise AI infrastructures and orchestrating complex RAG pipelines.</p>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="flex flex-col items-center text-center group">
             <PlayableImage src={founder2} alt="Hadi Abbas" />
             <h3 className="text-2xl font-bold mb-2">Hadi Abbas</h3>
             <p className="text-primary font-semibold tracking-widest uppercase text-xs mb-4">Co-Founder & Senior AI Architect Engineer</p>
             <p className="text-muted-foreground max-w-md">With over 5 years of experience deploying custom Large Language Models and engineering production-grade operational intelligence.</p>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
