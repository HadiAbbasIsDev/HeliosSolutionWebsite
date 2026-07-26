import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"

type Faq = {
  question: string
  answer: string
}

const faqs: Faq[] = [
  {
    question: "How much does it cost to build a custom AI system?",
    answer:
      "Less than you think, and far less than hiring your own team. Most systems we build pay for themselves in around eight weeks. You get an exact quote in the free one-hour consultation, so there are no surprises later.",
  },
  {
    question: "Where can I hire AI developers without paying agency prices?",
    answer:
      "Right here. Heliox is a studio of 40+ AI specialists, so you pay for outcomes, not headcount. That means senior-level quality at startup-friendly pricing — no recruiters, no long hiring cycle, no bloated retainers.",
  },
  {
    question: "How fast can AI go live in my business?",
    answer:
      "Weeks, not quarters. You see a working prototype within days of the first conversation. From there we test it hard, launch it, and keep improving it while it runs.",
  },
  {
    question: "Is my company data safe with an AI vendor?",
    answer:
      "With us, yes — your data stays yours, always. Every system is private by design: your information trains your AI and nobody else's. We attack our own builds before launch and keep monitoring them after.",
  },
  {
    question: "Do I need a technical team to work with Heliox?",
    answer:
      "No. We work with non-technical teams every day, and we speak plain English, not jargon. You describe the work in your own words; we handle everything technical from first sketch to live system.",
  },
  {
    question: "What if AI does not work for my use case?",
    answer:
      "Then we tell you, plainly, before you spend anything. Not every process is a fit for AI, and pretending otherwise wastes your money. If a simpler fix would serve you better, that is exactly what we recommend.",
  },
  {
    question: "What happens in the free one-hour consultation?",
    answer:
      "One hour on Zoom, free, no obligation. We map one process in your business and tell you honestly whether AI can fix it. You leave with a plan either way — use it with us, or take it anywhere.",
  },
]

type FaqPageSchema = {
  "@context": "https://schema.org"
  "@type": "FAQPage"
  mainEntity: {
    "@type": "Question"
    name: string
    acceptedAnswer: {
      "@type": "Answer"
      text: string
    }
  }[]
}

const faqSchema: FaqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

/** Answer-first FAQ with zero-JS disclosures and FAQPage structured data. */
export function FaqSection() {
  return (
    <section className="border-t py-24 md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16 items-start">
          <div>
            <Eyebrow className="mb-6">Questions people ask us</Eyebrow>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Straight answers.
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Still wondering about something? Book a free one-hour consultation
              on Zoom — no obligation — and we&apos;ll answer it in person.
            </p>
          </div>

          <div>
            <div className="flex flex-col gap-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border bg-card"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {faq.question}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-xl leading-none text-ember"
                    >
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">&minus;</span>
                    </span>
                  </summary>
                  <p className="px-6 pb-6 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-10">
              <Button asChild variant="premium" size="lg">
                <Link href="/contact">Book your free hour</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
