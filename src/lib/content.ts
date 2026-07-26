export const CONTACT = {
  mainEmail: "HelioxSolutions@protonmail.com",
  teamEmails: ["hadiabbas.tech@gmail.com", "ashartanveercs@gmail.com"],
  phone: "+92 (33) 62615506",
}

export const posts = [
  {
    category: "Security",
    date: "May 12, 2026",
    readTime: "6 min",
    title: "How We Keep Your AI Safe and Secure",
    excerpt:
      "Before anything we build goes live, we try to break it. Here's what that looks like — and why it matters more than any certification.",
  },
  {
    category: "Strategy",
    date: "April 28, 2026",
    readTime: "5 min",
    title: "How AI Assistants Save Your Business Time and Money",
    excerpt:
      "The math behind task automation: where the hours actually go, and how an assistant that finishes the job changes the numbers.",
  },
  {
    category: "Behind the Scenes",
    date: "April 15, 2026",
    readTime: "7 min",
    title: "Finding the Right Answer in Millions of Documents",
    excerpt:
      "How we teach AI to search your own files and cite its sources — so you get the right answer instead of a confident guess.",
  },
  {
    category: "Strategy",
    date: "March 30, 2026",
    readTime: "4 min",
    title: "Where to Start With AI (When Everyone Is Shouting At You)",
    excerpt:
      "Ignore the hype cycle. Three questions that tell you exactly which part of your business AI should touch first.",
  },
  {
    category: "Behind the Scenes",
    date: "March 11, 2026",
    readTime: "5 min",
    title: "Why We Train AI on Your Data — Not the Internet's",
    excerpt:
      "Generic models get the details wrong. A look at how a model tuned to your business stops hallucinating and starts helping.",
  },
]

export const caseStudies = [
  {
    type: "Smarter Document Handling",
    title: "National Bank Corp",
    metric: { value: 43, suffix: "%" },
    impact: "Less time spent handling paperwork",
    description:
      "A document AI that reads, sorts, and files compliance paperwork before anyone on the team touches it.",
  },
  {
    type: "Smarter Delivery Planning",
    title: "Global Logistics Ltd",
    metric: { value: 12, suffix: "x" },
    impact: "Return on smarter delivery route planning",
    description:
      "Route planning that reacts to traffic, weather, and demand — so trucks stopped driving empty miles.",
  },
  {
    type: "Custom-Built AI",
    title: "Healix Pharmaceuticals",
    metric: { value: 60, suffix: "%" },
    impact: "Lower cost of organizing research data",
    description:
      "A private model trained on years of research notes, making a decade of work searchable in seconds.",
  },
]

export const stats: {
  value: number
  prefix?: string
  suffix: string
  label: string
}[] = [
  { value: 40, suffix: "+", label: "AI specialists on the team" },
  { value: 10, suffix: "K+", label: "Tasks automated for clients" },
  { value: 43, suffix: "%", label: "Average cost savings" },
  { value: 2, prefix: "<", suffix: " wks", label: "From kickoff to launch" },
]
