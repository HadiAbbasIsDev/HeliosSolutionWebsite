import { Star } from "@/components/motion/star"
import { cn } from "@/lib/utils"
import type { BlogAuthor } from "@/lib/blog"

function AuthorMark({ author, className }: { author: BlogAuthor; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-ember/15 text-ember font-display font-semibold",
        className
      )}
    >
      {author.handle === "anonymous" ? (
        <Star className="h-[40%] w-[40%]" />
      ) : author.handle === "media-team" ? (
        "MT"
      ) : (
        author.name.charAt(0)
      )}
    </span>
  )
}

export function AuthorBadge({
  author,
  size = "sm",
}: {
  author: BlogAuthor
  size?: "sm" | "lg"
}) {
  if (size === "lg") {
    return (
      <div className="flex items-center gap-4">
        <AuthorMark author={author} className="h-14 w-14 text-xl" />
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">{author.name}</p>
          <p className="text-sm text-muted-foreground">{author.role}</p>
        </div>
      </div>
    )
  }
  return (
    <div className="flex items-center gap-2.5">
      <AuthorMark author={author} className="h-8 w-8 text-xs" />
      <span className="text-sm text-muted-foreground">
        <span className="text-foreground font-medium">{author.name}</span> · {author.role}
      </span>
    </div>
  )
}
