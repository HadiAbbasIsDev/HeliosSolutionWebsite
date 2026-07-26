import type { Metadata } from "next"
import { BookOpenCheck, BrainCircuit, MessageSquareQuote, RefreshCcw } from "lucide-react"
import { PageHero } from "@/components/layout/PageHero"
import { CtaBand } from "@/components/layout/CtaBand"
import { Reveal } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Build a Private AI Model on Your Data",
  description:
    "Build a private AI model on your own data — accurate answers in your voice, sources cited, live in weeks. Start with a free 1-hour Zoom consultation.",
  alternates: { canonical: "/custom-models" },
}

const features = [
  {
    icon: BrainCircuit,
    title: "Trained on your information",
    description:
      "Your documents, your data, your history — so the AI understands your work instead of guessing at it.",
  },
  {
    icon: MessageSquareQuote,
    title: "Your tone, your rules",
    description:
      "It writes like your team and follows your policies. Customers can't tell where your people end and the AI begins.",
  },
  {
    icon: BookOpenCheck,
    title: "Answers with receipts",
    description:
      "Every answer cites where it came from in your own files — so you can trust it, and check it.",
  },
  {
    icon: RefreshCcw,
    title: "Keeps getting better",
    description:
      "Your business changes; your AI keeps up. We retrain and refine it continuously as your information grows.",
  },
]

export default function CustomModelsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Custom AI"
        title="Generic AI gets *your business* wrong."
        description="Off-the-shelf tools miss the details that make you, you. We build AI around your business — trained on your own information — so it gives accurate, dependable answers every time."
      />

      <section className="container mx-auto px-4 md:px-6 pb-8">
        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 2) * 0.1}>
              <div className="h-full rounded-2xl border bg-card p-8 md:p-10 transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-xl">
                <feature.icon className="h-9 w-9 text-ember mb-8" />
                <h2 className="font-display text-2xl font-semibold tracking-tight mb-3">
                  {feature.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Your data is an *unfair advantage*."
        subtitle="Let's turn it into an AI your competitors can't copy — because they don't have what you have."
      />
    </div>
  )
}
