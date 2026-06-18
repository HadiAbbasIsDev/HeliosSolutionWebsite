import Image from "next/image"
import { AnimatedSection } from "@/components/ui/animated-section"
import { PlayableImage } from "@/components/PlayableImage"
import founder1 from "@/lib/founder1.png"
import founder2 from "@/lib/founder2.png"
import helioxFullLogo from "@/app/helioimg2.png"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <AnimatedSection direction="up" className="max-w-4xl mx-auto text-center mb-24">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">About Heliox</h1>
        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
          We're a team that helps businesses put AI to work — turning powerful technology into simple, dependable tools you can actually use day to day.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto mb-32">
        <AnimatedSection delay={0.1}>
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg text-muted-foreground mb-6">
            We believe AI should make work easier for everyone — not just for tech experts.
            Our goal is to give businesses smart tools that handle the busywork, so your team can spend time on what really matters.
          </p>
          <p className="text-lg text-muted-foreground">
            Instead of one-size-fits-all software, we build AI that's tailored to your business and connected safely to your own information — kept private and secure at every step.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
           <div className="aspect-square relative rounded-2xl overflow-hidden bg-white flex items-center justify-center border border-foreground/10">
              <Image
                src={helioxFullLogo}
                alt="Heliox logo"
                fill
                priority
                className="object-contain p-10 md:p-14"
              />
           </div>
        </AnimatedSection>
      </div>

      {/* LEADERSHIP SECTION */}
      <div className="max-w-5xl mx-auto pt-16 border-t border-foreground/10">
        <AnimatedSection direction="up" className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Meet the Team</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">The people behind Heliox.</p>
        </AnimatedSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <AnimatedSection delay={0.1} className="flex flex-col items-center text-center group">
             <PlayableImage src={founder1} alt="Ashar Tanveer" />
             <h3 className="text-2xl font-bold mb-2">Ashar Tanveer</h3>
             <p className="text-primary font-semibold tracking-widest uppercase text-xs mb-4">Co-Founder</p>
             <p className="text-muted-foreground max-w-md">Over 5 years of experience building safe, reliable AI tools that help businesses find answers in their own information.</p>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="flex flex-col items-center text-center group">
             <PlayableImage src={founder2} alt="Hadi Abbas" />
             <h3 className="text-2xl font-bold mb-2">Hadi Abbas</h3>
             <p className="text-primary font-semibold tracking-widest uppercase text-xs mb-4">Co-Founder</p>
             <p className="text-muted-foreground max-w-md">Over 5 years of experience creating custom AI tools that take care of everyday tasks and help businesses run more smoothly.</p>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
