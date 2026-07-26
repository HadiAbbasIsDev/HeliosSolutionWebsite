import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/layout/PageHero"
import { CtaBand } from "@/components/layout/CtaBand"
import { Reveal } from "@/components/motion/reveal"
import { Star } from "@/components/motion/star"
import { TiltCard } from "@/components/motion/tilt-card"
import { AuthorBadge } from "@/components/blog/author-badge"
import { blogPosts } from "@/lib/blog"

export const metadata: Metadata = {
  title: "AI Blog: Plain-English Lessons From Real Projects",
  description:
    "Plain-English AI lessons from the Heliox studio: case stories, milestones, and what we learn building practical AI for real businesses. No jargon, no hype.",
  alternates: { canonical: "/blog" },
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  return (
    <div>
      <PageHero
        eyebrow="From the studio"
        title="Notes in *plain English*."
        description="Case stories, milestones, and behind-the-scenes lessons from the Heliox team. No jargon, no hype — just what we're learning while building."
      />

      <section className="container mx-auto px-4 md:px-6 pb-8">
        {/* Featured post */}
        <Reveal>
          <Link href={`/blog/${featured.slug}`} className="block">
            <article className="group relative overflow-hidden rounded-2xl border bg-foreground text-background mb-16 transition-all duration-500 hover:shadow-2xl grid lg:grid-cols-2">
              <div className="p-8 md:p-14 flex flex-col justify-center">
                <Star className="absolute right-8 top-8 h-8 w-8 text-ember animate-spin-star" />
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-widest text-background/60 mb-6">
                  <span className="text-ember">Featured · {featured.category}</span>
                  <span>{featured.date}</span>
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tighter mb-5 transition-transform duration-500 group-hover:translate-x-1">
                  {featured.title}
                </h2>
                <p className="text-background/70 text-lg leading-relaxed mb-8">
                  {featured.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ember">
                  Read the story
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <div className="relative min-h-64 lg:min-h-full">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </article>
          </Link>
        </Reveal>

        {/* Post grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.08}>
              <Link href={`/blog/${post.slug}`} className="block h-full">
                <TiltCard className="h-full rounded-2xl">
                  <article className="group flex flex-col h-full rounded-2xl border bg-card p-6 transition-colors duration-500 hover:border-foreground/30">
                    <div className="overflow-hidden rounded-xl border mb-6">
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        width={1600}
                        height={900}
                        sizes="(max-width: 768px) 100vw, 420px"
                        className="w-full transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
                      <span className="text-ember">{post.category}</span>
                      <span>{post.date}</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold tracking-tight mb-3">
                      {post.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-5 border-t">
                      <AuthorBadge author={post.author} />
                    </div>
                  </article>
                </TiltCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Rather just *ask us*?"
        subtitle="Skip the reading list. Bring your questions to a free call and get answers specific to your business."
      />
    </div>
  )
}
