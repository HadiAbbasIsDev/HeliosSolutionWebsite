import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { CtaBand } from "@/components/layout/CtaBand"
import { Reveal } from "@/components/motion/reveal"
import { Counter } from "@/components/motion/counter"
import { Star } from "@/components/motion/star"
import { TiltCard } from "@/components/motion/tilt-card"
import { ReadingProgress } from "@/components/motion/reading-progress"
import { AuthorBadge } from "@/components/blog/author-badge"
import { JsonLd } from "@/components/seo/json-ld"
import { blogPosts, getPost, otherPosts, type BlogBlock } from "@/lib/blog"
import { SITE_URL, SITE_NAME } from "@/lib/site"

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.dateISO,
      authors: [post.author.name],
      images: [post.image],
    },
    alternates: { canonical: `/blog/${slug}` },
  }
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-lg leading-relaxed text-foreground/85">{block.text}</p>
    case "h2":
      return (
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight pt-6">
          {block.text}
        </h2>
      )
    case "quote":
      return (
        <blockquote className="border-l-2 border-ember pl-6 md:pl-8 py-2 my-2">
          <p className="font-display text-2xl md:text-3xl font-medium tracking-tight leading-snug">
            &ldquo;{block.text}&rdquo;
          </p>
          {block.attribution && (
            <footer className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {block.attribution}
            </footer>
          )}
        </blockquote>
      )
    case "stats":
      return (
        <div className="grid sm:grid-cols-3 gap-4 my-4">
          {block.items.map((stat) => (
            <div key={stat.label} className="rounded-2xl border bg-card p-6">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-ember"
              />
              <p className="mt-2 text-sm text-muted-foreground leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      )
    case "list":
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-lg leading-relaxed text-foreground/85">
              <Star className="mt-2 h-3.5 w-3.5 shrink-0 text-ember" />
              {item}
            </li>
          ))}
        </ul>
      )
    case "callout":
      return (
        <aside className="rounded-2xl border bg-card p-7 md:p-8 my-2">
          <p className="font-mono text-xs uppercase tracking-widest text-ember mb-3">
            {block.title}
          </p>
          <p className="text-lg leading-relaxed text-foreground/85">{block.text}</p>
        </aside>
      )
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const next = otherPosts(post.slug)

  const postUrl = `${SITE_URL}/blog/${post.slug}`
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    image: `${SITE_URL}${post.image}`,
    url: postUrl,
    author: {
      "@type": post.author.handle === "media-team" ? "Organization" : "Person",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.png`,
      },
    },
    mainEntityOfPage: postUrl,
  }

  return (
    <div>
      <JsonLd data={blogPostingJsonLd} />
      <ReadingProgress />

      <article className="pt-32 md:pt-40">
        {/* Header */}
        <header className="container mx-auto px-4 md:px-6 max-w-3xl">
          <Reveal>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-ember transition-colors mb-8"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All notes
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
              <span className="text-ember">{post.category}</span>
              <span>{post.date}</span>
              <span>{post.readTime} read</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              {post.title}
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">{post.excerpt}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <AuthorBadge author={post.author} />
          </Reveal>
        </header>

        {/* Hero image */}
        <Reveal delay={0.25} className="container mx-auto px-4 md:px-6 max-w-5xl mt-12 md:mt-16">
          <Image
            src={post.image}
            alt={post.imageAlt}
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="w-full rounded-2xl border"
          />
        </Reveal>

        {/* Body */}
        <div className="container mx-auto px-4 md:px-6 max-w-3xl py-14 md:py-20 space-y-7">
          {post.body.map((block, i) => (
            <Reveal key={i} delay={0.05}>
              <Block block={block} />
            </Reveal>
          ))}
        </div>

        {/* Author card */}
        <div className="container mx-auto px-4 md:px-6 max-w-3xl pb-16">
          <Reveal>
            <div className="rounded-2xl border bg-card p-7 md:p-8 flex flex-wrap items-center justify-between gap-6">
              <AuthorBadge author={post.author} size="lg" />
              <a
                href="mailto:HelioxSolutions@protonmail.com"
                className="font-mono text-sm text-muted-foreground hover:text-ember transition-colors"
              >
                HelioxSolutions@protonmail.com
              </a>
            </div>
          </Reveal>
        </div>

        {/* Read next */}
        <section className="container mx-auto px-4 md:px-6 max-w-5xl pb-20 md:pb-28">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-8">
              Read next
            </p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {next.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Link href={`/blog/${p.slug}`} className="block h-full">
                  <TiltCard className="h-full rounded-2xl">
                    <article className="group h-full rounded-2xl border bg-card p-6 md:p-7">
                      <Image
                        src={p.image}
                        alt={p.imageAlt}
                        width={1600}
                        height={900}
                        sizes="(max-width: 768px) 100vw, 480px"
                        className="w-full rounded-xl border mb-6"
                      />
                      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
                        <span className="text-ember">{p.category}</span>
                        <span>{p.readTime}</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight flex items-start justify-between gap-3">
                        {p.title}
                        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-foreground/30 transition-all duration-300 group-hover:text-ember group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </h3>
                    </article>
                  </TiltCard>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </article>

      <CtaBand
        title="Want this for *your* business?"
        subtitle="Every story on this blog started with one free call. Tell us what eats your team's time and we will tell you honestly whether AI can fix it."
      />
    </div>
  )
}
