import type * as React from "react"
import { cn } from "@/lib/utils"
import { Star } from "./star"

interface MarqueeProps {
  items: string[]
  className?: string
  itemClassName?: string
  speed?: number
  reverse?: boolean
}

/** Infinite horizontal ticker. Pauses on hover. */
export function Marquee({
  items,
  className,
  itemClassName,
  speed = 40,
  reverse = false,
}: MarqueeProps) {
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex w-max shrink-0 items-center">
      {items.map((item, i) => (
        <span
          key={i}
          className={cn(
            "flex items-center gap-6 pr-6 md:gap-10 md:pr-10 whitespace-nowrap font-display font-medium tracking-tight",
            itemClassName
          )}
        >
          <Star className="h-[0.5em] w-[0.5em] text-ember" />
          {item}
        </span>
      ))}
    </div>
  )

  return (
    <div className={cn("marquee-hover relative flex w-full overflow-hidden", className)}>
      <div
        className="animate-marquee flex w-max"
        style={
          {
            "--marquee-duration": `${speed}s`,
            animationDirection: reverse ? "reverse" : undefined,
          } as React.CSSProperties
        }
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
