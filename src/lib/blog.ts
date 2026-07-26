export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "stats"; items: { value: number; suffix: string; label: string }[] }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; text: string }

export type BlogAuthor = {
  name: string
  role: string
  handle: "wahaj" | "anonymous" | "media-team"
}

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  /** ISO 8601 date used for structured data and the sitemap */
  dateISO: string
  readTime: string
  author: BlogAuthor
  image: string
  imageAlt: string
  body: BlogBlock[]
}

const wahaj: BlogAuthor = { name: "Wahaj", role: "Founding team", handle: "wahaj" }
const mediaTeam: BlogAuthor = { name: "Media Team", role: "Heliox Solutions", handle: "media-team" }
const anonymous: BlogAuthor = { name: "Anonymous", role: "Security & research", handle: "anonymous" }

export const blogPosts: BlogPost[] = [
  {
    slug: "bank-paperwork",
    title: "The Day a Bank Stopped Drowning in Paperwork",
    excerpt:
      "National Bank Corp was spending thousands of hours a year reading compliance documents by hand. Here is the story of the six weeks that changed that.",
    category: "Case Story",
    date: "July 14, 2026",
    dateISO: "2026-07-14",
    readTime: "6 min",
    author: mediaTeam,
    image: "/blog/bank-paperwork.jpg",
    imageAlt: "Abstract illustration of stacked documents with an ember stamp",
    body: [
      {
        type: "p",
        text: "When the operations team at National Bank Corp first called us, they described their week like this: documents come in, people read them, people sort them, people file them, and then more documents come in. Compliance paperwork never stops. Some weeks the backlog grew faster than the team could shrink it.",
      },
      {
        type: "p",
        text: "Nobody at the bank was doing anything wrong. The process was just built for a smaller world. Every loan application, every audit request, every regulatory update landed as a PDF in a shared inbox, and a human had to open each one to find out what it was.",
      },
      { type: "h2", text: "What we actually built" },
      {
        type: "p",
        text: "We built a document AI that does the first read so people do not have to. It opens each file, works out what kind of document it is, pulls out the details that matter, checks them against the bank's own rules, and files the document where it belongs. Anything unusual gets flagged for a human. Nothing gets approved by the machine alone.",
      },
      {
        type: "p",
        text: "That last part mattered a lot to the bank, and honestly it matters a lot to us too. The AI does the reading and the sorting. People keep the judgment calls.",
      },
      {
        type: "stats",
        items: [
          { value: 43, suffix: "%", label: "Less time spent on paperwork" },
          { value: 6, suffix: " weeks", label: "From first call to live system" },
          { value: 9, suffix: "/10", label: "Documents filed with no human touch" },
        ],
      },
      { type: "h2", text: "The moment it clicked" },
      {
        type: "p",
        text: "About three weeks into the pilot, the head of operations told us she had opened the queue on a Monday morning and, for the first time in years, it was empty. She assumed the system was broken. It was not. The weekend's documents had already been read, sorted, and filed before she finished her coffee.",
      },
      {
        type: "quote",
        text: "I kept refreshing the page because I did not believe it. The backlog was just gone.",
        attribution: "Head of Operations, National Bank Corp",
      },
      { type: "h2", text: "What this means if you run a paperwork-heavy team" },
      {
        type: "p",
        text: "The bank did not need a research lab or a two-year transformation program. They needed one painful, repetitive process taken off their plate. That is usually how the best AI projects start: small, specific, and measurable.",
      },
      {
        type: "callout",
        title: "The honest math",
        text: "The team got back about 43 percent of the time they used to spend on documents. They did not cut a single job. They redirected those hours into the customer work that had been waiting for months.",
      },
      {
        type: "p",
        text: "If your team spends its days reading documents a machine could read first, we would love to show you what this looks like on your own files. Bring a messy folder. We like messy folders.",
      },
    ],
  },
  {
    slug: "delivery-routes",
    title: "How Smarter Routes Paid for Themselves 12 Times Over",
    excerpt:
      "Global Logistics Ltd had trucks driving empty miles every single day. A route AI that reacts to traffic, weather, and demand changed the economics of their whole fleet.",
    category: "Case Story",
    date: "June 22, 2026",
    dateISO: "2026-06-22",
    readTime: "5 min",
    author: mediaTeam,
    image: "/blog/delivery-routes.jpg",
    imageAlt: "A glowing route line crossing a dark map of dots",
    body: [
      {
        type: "p",
        text: "Here is a number that surprised us. Before we started, roughly one in three miles driven by Global Logistics trucks was an empty mile. No cargo, no revenue, just fuel and driver hours spent getting a truck back to where it needed to be.",
      },
      {
        type: "p",
        text: "Their planners were good. The problem was scale. A human can plan a great route for ten trucks. Nobody can re-plan four hundred routes at 6 am because it snowed overnight in one region and a warehouse called in short-staffed in another.",
      },
      { type: "h2", text: "A planner that never sleeps" },
      {
        type: "p",
        text: "The system we built watches everything that affects a route: live traffic, weather, loading dock queues, driver hours, and incoming orders. When something changes, it quietly re-plans and sends updated routes to drivers' phones. The human planners approve the big changes and handle the weird days. The AI handles the constant small ones.",
      },
      {
        type: "stats",
        items: [
          { value: 12, suffix: "x", label: "Return on the project cost" },
          { value: 38, suffix: "%", label: "Fewer empty miles driven" },
          { value: 400, suffix: "+", label: "Routes re-planned every morning" },
        ],
      },
      { type: "h2", text: "Where the 12x actually comes from" },
      {
        type: "list",
        items: [
          "Fuel that was being burned on empty miles",
          "Overtime hours that came from bad afternoon surprises",
          "Missed delivery windows that used to turn into penalty fees",
          "Trucks that can now do one more job per day",
        ],
      },
      {
        type: "p",
        text: "None of these savings is dramatic on its own. Together, across a full fleet and a full year, they paid for the project twelve times over. The finance team checked our math twice. We were happy to let them.",
      },
      {
        type: "quote",
        text: "The drivers noticed before the dashboards did. They just stopped having those days where everything goes wrong after lunch.",
        attribution: "Fleet Director, Global Logistics Ltd",
      },
      {
        type: "p",
        text: "If your business moves things, whether that is parcels, people, or pallets, route intelligence is one of the fastest wins in all of AI. It is pure math applied to money you are already spending.",
      },
    ],
  },
  {
    slug: "forty-specialists",
    title: "Heliox Is Now 40 People Strong",
    excerpt:
      "We started as a handful of engineers who liked solving unglamorous problems. This month we crossed 40 AI specialists. Here is what that means and what it does not.",
    category: "News",
    date: "May 30, 2026",
    dateISO: "2026-05-30",
    readTime: "4 min",
    author: wahaj,
    image: "/blog/forty-specialists.jpg",
    imageAlt: "A warm sun with orbit rings, growing outward",
    body: [
      {
        type: "p",
        text: "I still remember the first project we ever shipped. Three of us, one client, a document pipeline held together with determination and late-night tea. The client did not care how small we were. They cared that the thing worked on Monday morning.",
      },
      {
        type: "p",
        text: "This month, Heliox crossed 40 AI specialists. I wanted to write this down before it becomes normal to us, because to me it still is not.",
      },
      { type: "h2", text: "What 40 people lets us do" },
      {
        type: "p",
        text: "It means we can put the right specialist on the right problem instead of the nearest available person. Model training, data engineering, security review, interface design, deployment. Each of these is now someone's whole job here, not a hat someone wears on Thursdays.",
      },
      {
        type: "list",
        items: [
          "Machine learning engineers who fine-tune models on your data",
          "Data engineers who make messy company data usable",
          "Security specialists who try to break what we build before anyone else can",
          "Designers who make powerful tools feel simple",
          "Delivery leads who keep projects on the calendar, not just on the roadmap",
        ],
      },
      { type: "h2", text: "What has not changed" },
      {
        type: "p",
        text: "We still take on a small number of projects at a time. We still measure ourselves on one question: did the client's numbers move? And we still believe the best AI system is the one your team actually uses on a random Tuesday, not the one that looks impressive in a demo.",
      },
      {
        type: "quote",
        text: "Growth is only interesting if the work gets better. Otherwise it is just headcount.",
      },
      {
        type: "callout",
        title: "A thank you",
        text: "To every client who trusted a smaller Heliox before there was a bigger one: this milestone is yours as much as ours. You gave us the problems that made us better.",
      },
      {
        type: "p",
        text: "If you want to work with us, on your project or on our team, the door is open. Write to us and a human will answer.",
      },
    ],
  },
  {
    slug: "ai-safety",
    title: "How We Keep Your AI Safe and Secure",
    excerpt:
      "Before anything we build goes live, we try to break it. A look inside our security process, written by the person who runs it.",
    category: "Security",
    date: "May 12, 2026",
    dateISO: "2026-05-12",
    readTime: "6 min",
    author: anonymous,
    image: "/blog/ai-safety.jpg",
    imageAlt: "Concentric arcs around a glowing ember core on dark background",
    body: [
      {
        type: "p",
        text: "I run security at Heliox. I am writing this without my name on it, which my colleagues find funny, but I think it makes the point better than any certification could. Good security is a habit of assuming things can go wrong, including things with your name on them.",
      },
      { type: "h2", text: "We attack our own systems first" },
      {
        type: "p",
        text: "Every system we build goes through an internal attack phase before launch. We try prompt injection. We try to make the model leak data it should not. We try to trick it into doing things outside its job. We feed it hostile documents and watch what happens. If we find a way in, we fix it and try again.",
      },
      {
        type: "p",
        text: "This is not paranoia. It is the same discipline that fire drills are. You practice the bad day before the bad day practices on you.",
      },
      { type: "h2", text: "Your data stays yours" },
      {
        type: "list",
        items: [
          "Client data is never mixed between projects, full stop",
          "Models trained on your data belong to you, not to us",
          "We deploy inside your infrastructure whenever you want us to",
          "Access is logged, reviewed, and revoked the moment a project ends",
        ],
      },
      {
        type: "quote",
        text: "The most secure system is not the one with the most features. It is the one where you can explain exactly who can see what, and why.",
      },
      { type: "h2", text: "What we tell every client" },
      {
        type: "p",
        text: "Ask your AI vendor how they tried to break their own system. If the answer is a blank look, that is your answer. Any of us at Heliox can walk you through our last red team exercise on a call. Even me. Especially me.",
      },
      {
        type: "callout",
        title: "One practical tip",
        text: "Before you connect any AI tool to company data, write one sentence: this system is allowed to see X and must never see Y. If your vendor cannot enforce that sentence, do not connect it.",
      },
    ],
  },
  {
    slug: "assistants-roi",
    title: "How AI Assistants Save Your Business Time and Money",
    excerpt:
      "The honest math behind task automation: where the hours actually go, and what changes when an assistant finishes the job instead of starting it.",
    category: "Strategy",
    date: "April 28, 2026",
    dateISO: "2026-04-28",
    readTime: "5 min",
    author: mediaTeam,
    image: "/blog/assistants-roi.jpg",
    imageAlt: "A warm clock face with an ember sweep",
    body: [
      {
        type: "p",
        text: "Most teams do not know where their hours go. Not because they are careless, but because the time disappears in small pieces. Ten minutes writing the same email. Fifteen minutes copying numbers between systems. Twenty minutes finding a document someone renamed.",
      },
      {
        type: "p",
        text: "When we audit a client's week, the same picture appears almost every time: hours of skilled people doing work that follows the exact same steps every single time. That is the work an assistant should own.",
      },
      {
        type: "stats",
        items: [
          { value: 11, suffix: " hrs", label: "Average weekly hours per person on repeat tasks" },
          { value: 70, suffix: "%", label: "Of those tasks follow fixed, learnable steps" },
          { value: 8, suffix: " weeks", label: "Typical time for an assistant to pay for itself" },
        ],
      },
      { type: "h2", text: "The difference between a chatbot and an assistant" },
      {
        type: "p",
        text: "A chatbot answers questions. An assistant completes work. That distinction sounds small and changes everything. The assistants we build do not tell your team how to file an invoice. They file the invoice, attach the receipt, update the ledger, and leave a note saying it is done.",
      },
      {
        type: "quote",
        text: "The return on an assistant is not the minutes it saves. It is what your best people do with the attention they get back.",
      },
      { type: "h2", text: "Where to look in your own business" },
      {
        type: "list",
        items: [
          "Any task someone does more than five times a week, the same way",
          "Any process where information is retyped from one place into another",
          "Any inbox that people describe with the word dread",
          "Any report that is assembled by hand every Monday",
        ],
      },
      {
        type: "p",
        text: "Find one of those, and you have found your first AI project. It will not be glamorous. It will pay for itself before the quarter ends. Glamour can come later.",
      },
    ],
  },
  {
    slug: "millions-of-documents",
    title: "Finding the Right Answer in Millions of Documents",
    excerpt:
      "How we teach AI to search your own files and cite its sources, so you get the right answer instead of a confident guess.",
    category: "Behind the Scenes",
    date: "April 15, 2026",
    dateISO: "2026-04-15",
    readTime: "7 min",
    author: wahaj,
    image: "/blog/millions-of-documents.jpg",
    imageAlt: "Rows of thin lines with one line highlighted in ember",
    body: [
      {
        type: "p",
        text: "A pharmaceutical client once told us their company knew the answer to almost any question someone could ask. The problem was that the answer lived in one paragraph, in one PDF, in one folder, among two decades of research archives. Knowing you have the answer is not the same as having it.",
      },
      { type: "h2", text: "Why we insist on citations" },
      {
        type: "p",
        text: "The heart of our approach is simple to say and hard to build: the AI is never allowed to answer from memory. Every answer must come with receipts. It finds the relevant passages in your documents, reads them, and answers with links pointing at exactly where each claim came from.",
      },
      {
        type: "p",
        text: "If it cannot find a source, it says so. A system that can say I do not know is worth ten systems that always sound sure.",
      },
      {
        type: "quote",
        text: "An answer without a source is an opinion wearing a suit.",
      },
      { type: "h2", text: "What this looked like in practice" },
      {
        type: "p",
        text: "For Healix Pharmaceuticals, we trained a private model on years of their research notes and connected it to their archive. Questions that used to take a research assistant half a day now take seconds, and every answer shows its sources so scientists can verify before they rely on it.",
      },
      {
        type: "stats",
        items: [
          { value: 60, suffix: "%", label: "Lower cost of organizing research data" },
          { value: 10, suffix: " yrs", label: "Of archives made searchable" },
          { value: 100, suffix: "%", label: "Of answers backed by citations" },
        ],
      },
      { type: "h2", text: "The part nobody sees" },
      {
        type: "p",
        text: "Most of the work is not the model. It is the pipeline that cleans and prepares the documents so the model reads good information. Scanned pages, tables, handwritten margins, files with names like final_v7_REAL. Making that mess readable is unglamorous engineering, and it is where accuracy is actually won.",
      },
      {
        type: "p",
        text: "If your company's knowledge is trapped in folders nobody dares to open, that is not a storage problem. It is a search problem, and it is very solvable.",
      },
    ],
  },
  {
    slug: "where-to-start",
    title: "Where to Start With AI (When Everyone Is Shouting at You)",
    excerpt:
      "Ignore the hype cycle. Three questions that tell you exactly which part of your business AI should touch first.",
    category: "Strategy",
    date: "March 30, 2026",
    dateISO: "2026-03-30",
    readTime: "4 min",
    author: wahaj,
    image: "/blog/where-to-start.jpg",
    imageAlt: "Three circles stepping upward on a dark background",
    body: [
      {
        type: "p",
        text: "Every founder I talk to is getting the same pressure from every direction. The board asks about AI strategy. Vendors promise transformation. Twitter says you are already too late. It is a lot of noise, and most of it is selling something.",
      },
      {
        type: "p",
        text: "Here is the framework we actually use with clients. It is three questions, and you can answer them in an afternoon.",
      },
      { type: "h2", text: "Question one: what do people complain about?" },
      {
        type: "p",
        text: "Not in surveys. In the kitchen. The task your team jokes about hating is almost always repetitive, rule-based, and morale-draining. That combination is exactly what AI is good at taking over. Complaints are free consulting.",
      },
      { type: "h2", text: "Question two: where does work wait?" },
      {
        type: "p",
        text: "Find the queue. Every business has one: unanswered emails, unprocessed forms, unreviewed applications. Where work piles up, a bottleneck lives, and bottlenecks are where automation pays fastest because every hour saved flows through the whole system.",
      },
      { type: "h2", text: "Question three: what decision needs data you never have time to read?" },
      {
        type: "p",
        text: "Pricing, staffing, inventory, risk. Somewhere in your business is a decision made on gut feeling because reading the relevant data would take a week. AI reads it in minutes. Same decision, better information, same decision-maker.",
      },
      {
        type: "callout",
        title: "The rule that protects you",
        text: "Start with one project small enough to ship in six weeks and measurable enough to prove itself in twelve. If a vendor cannot work that way, keep your money.",
      },
      {
        type: "quote",
        text: "You do not need an AI strategy. You need one AI project that works, and then another.",
      },
      {
        type: "p",
        text: "Answer the three questions, pick the overlap, and start there. And if you want a second pair of eyes, that is literally what our free calls are for.",
      },
    ],
  },
  {
    slug: "your-data",
    title: "Why We Train AI on Your Data, Not the Internet's",
    excerpt:
      "Generic models get the details wrong. A look at how a model tuned to your business stops guessing and starts helping.",
    category: "Behind the Scenes",
    date: "March 11, 2026",
    dateISO: "2026-03-11",
    readTime: "5 min",
    author: anonymous,
    image: "/blog/your-data.jpg",
    imageAlt: "A grid of cells with several lit in ember",
    body: [
      {
        type: "p",
        text: "Ask a general-purpose AI about your business and it will answer like a smart stranger: fluent, confident, and wrong about the details that matter. It does not know that your product codes changed in 2024, that Region B means something specific in your reports, or that your legal team bans a certain phrase.",
      },
      {
        type: "p",
        text: "That gap between fluent and correct is where most AI disappointment lives. It is also where we do most of our work.",
      },
      { type: "h2", text: "What tuning on your data actually means" },
      {
        type: "p",
        text: "We take a strong base model and teach it your world: your documents, your terms, your formats, your rules. Think of it as onboarding a very fast new employee. The base model brings general intelligence. Your data brings the context that makes it useful on day one instead of month six.",
      },
      {
        type: "list",
        items: [
          "It learns your vocabulary, so Region B finally means Region B",
          "It learns your formats, so outputs drop into your systems without cleanup",
          "It learns your boundaries, so it stays inside policy without being reminded",
          "It learns your history, so it stops repeating mistakes you already fixed",
        ],
      },
      {
        type: "quote",
        text: "A generic model knows everything about the world and nothing about your Tuesday.",
      },
      { type: "h2", text: "And the data never leaves your control" },
      {
        type: "p",
        text: "Training on your data does not mean sending it away. The models we tune for you belong to you, run where you decide, and are never shared with anyone else, including our other clients. That is not a premium feature. It is just how we work.",
      },
      {
        type: "p",
        text: "The result is an AI that answers like a colleague instead of a stranger. Once teams feel that difference, they stop asking whether AI is useful and start asking what to hand it next.",
      },
    ],
  },
]

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function otherPosts(slug: string, count = 2): BlogPost[] {
  const idx = blogPosts.findIndex((p) => p.slug === slug)
  if (idx === -1) return blogPosts.slice(0, count)
  return Array.from({ length: count }, (_, i) => blogPosts[(idx + 1 + i) % blogPosts.length])
}
