"use client"

import * as React from "react"
import { HTMLMotionProps, motion, useInView } from "framer-motion"
import { cn } from "@/lib/utils"

const EASE = [0.16, 1, 0.3, 1] as const

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  delay?: number
  y?: number
  once?: boolean
  duration?: number
}

/** Scroll-triggered reveal: rise + fade + blur-in. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  duration = 0.8,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-10% 0px" }}
      transition={{ duration, delay, ease: EASE }}
      className={cn("w-full", className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface TextRevealProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
}

/**
 * Headline reveal: each word slides up from a clipped mask, staggered.
 * Words wrapped in *asterisks* render in the serif italic accent style.
 */
export function TextReveal({ text, className, delay = 0, stagger = 0.05 }: TextRevealProps) {
  // Observe the unclipped container: the word spans start translated outside
  // their overflow-hidden masks, so an observer on the words themselves would
  // report zero visibility and the animation would never fire.
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10% 0px" })

  const words: { word: string; accent: boolean }[] = []
  let prevEndedWithSpace = true
  text.split(/(\*[^*]+\*)/).forEach((run) => {
    if (!run) return
    const accent = run.length > 1 && run.startsWith("*") && run.endsWith("*")
    const content = accent ? run.slice(1, -1) : run
    const startsWithSpace = /^\s/.test(content)
    content
      .split(/\s+/)
      .filter(Boolean)
      .forEach((part, i) => {
        // Glue punctuation like the "." in "*promises*." onto the previous word
        if (i === 0 && !startsWithSpace && !prevEndedWithSpace && words.length > 0) {
          words[words.length - 1].word += part
        } else {
          words.push({ word: part, accent })
        }
      })
    prevEndedWithSpace = /\s$/.test(content)
  })

  return (
    <span ref={ref} className={className}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className={cn(
                "inline-block",
                w.accent && "font-serif italic text-ember text-[1.06em]"
              )}
              initial={{ y: "115%" }}
              animate={inView ? { y: 0 } : { y: "115%" }}
              transition={{ delay: delay + i * stagger, duration: 0.7, ease: EASE }}
            >
              {w.word}
            </motion.span>
          </span>{" "}
        </React.Fragment>
      ))}
    </span>
  )
}
