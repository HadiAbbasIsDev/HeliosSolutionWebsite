import { AnimatedSection } from "@/components/ui/animated-section"
import { Shield, Brain, Network, Cpu, Database, Blocks } from "lucide-react"

export default function ServicesPage() {
  const services = [
    { title: "Custom Model Fine-Tuning", icon: Brain, desc: "Adapt state-of-the-art foundation models to your proprietary data for unmatched domain-specific performance." },
    { title: "RAG Architecture", icon: Database, desc: "Design and deploy scalable Retrieval-Augmented Generation systems integrating securely with enterprise data." },
    { title: "Agentic Automation", icon: Network, desc: "Multi-agent systems capable of executing complex multi-step operational workflows autonomously." },
    { title: "AI Security Protocol", icon: Shield, desc: "Implement robust red-teaming, guardrails, and continuous monitoring to ensure compliant AI deployments." },
    { title: "Infrastructure Optimization", icon: Cpu, desc: "Cloud or on-premise inference optimization to reduce latency and infrastructure costs by up to 60%." },
    { title: "AI Transformation Strategy", icon: Blocks, desc: "Executive consultation to identify high-ROI automation opportunities and design technical roadmaps." }
  ]

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <AnimatedSection direction="up" className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Enterprise Services</h1>
        <p className="text-xl text-muted-foreground">Comprehensive AI engineering and strategy solutions designed for scale, security, and operational impact.</p>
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
