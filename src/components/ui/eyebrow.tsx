import type * as React from "react"
import { cn } from "@/lib/utils"
import { Star } from "@/components/motion/star"

/** Small mono section label with the spinning Heliox star. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground",
        className
      )}
    >
      <Star className="h-3 w-3 text-ember animate-spin-star" />
      {children}
    </div>
  )
}
