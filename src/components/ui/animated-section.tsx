"use client"

import * as React from "react"
import { HTMLMotionProps, motion, useInView } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedSectionProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  delay?: number
  direction?: "up" | "down" | "left" | "right" | "none"
  duration?: number
  once?: boolean
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 0.6,
  once = true,
  ...props
}: AnimatedSectionProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, margin: "-10%" })

  const getVariant = () => {
    switch (direction) {
      case "up":
        return { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } }
      case "down":
        return { initial: { opacity: 0, y: -30 }, animate: { opacity: 1, y: 0 } }
      case "left":
        return { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 } }
      case "right":
        return { initial: { opacity: 0, x: -30 }, animate: { opacity: 1, x: 0 } }
      case "none":
        return { initial: { opacity: 0 }, animate: { opacity: 1 } }
      default:
        return { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } }
    }
  }

  const variant = getVariant()

  return (
    <motion.div
      ref={ref}
      initial={variant.initial}
      animate={isInView ? variant.animate : variant.initial}
      transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn("w-full", className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
