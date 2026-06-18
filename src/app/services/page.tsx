import { AnimatedSection } from "@/components/ui/animated-section"
import { Shield, Brain, Network, Cpu, Database, Blocks } from "lucide-react"

export default function ServicesPage() {
  const services = [
    { title: "AI Tailored to You", icon: Brain, desc: "We shape today's best AI around your business so it gives accurate, relevant answers for the work you actually do." },
    { title: "Answers From Your Files", icon: Database, desc: "AI that pulls reliable answers straight from your own documents and data, kept safe and private." },
    { title: "Hands-Free Task Automation", icon: Network, desc: "Smart assistants that complete multi-step tasks for you, start to finish, with little to no manual work." },
    { title: "Safety & Protection", icon: Shield, desc: "We test every system thoroughly and add safeguards so your AI stays secure, reliable, and plays by the rules." },
    { title: "Faster, Lower-Cost Setup", icon: Cpu, desc: "We fine-tune how your AI runs to make it quicker to respond and cut running costs by up to 60%." },
    { title: "Where to Start With AI", icon: Blocks, desc: "Friendly, plain-English advice to spot the best opportunities for AI in your business, plus a clear plan to get there." }
  ]

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <AnimatedSection direction="up" className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Our Services</h1>
        <p className="text-xl text-muted-foreground">Practical AI services that help your business save time, cut costs, and run more smoothly.</p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <div className="border rounded-2xl p-8 bg-card h-full transition-shadow hover:shadow-lg">
              <service.icon className="h-10 w-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  )
}
