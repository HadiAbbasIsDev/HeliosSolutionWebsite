"use client"

import * as React from "react"
import { animate, useInView } from "framer-motion"

interface CounterProps {
  value: number
  prefix?: string
  suffix?: string
  className?: string
  duration?: number
}

/** Number that counts up from 0 when it scrolls into view. */
export function Counter({ value, prefix = "", suffix = "", className, duration = 1.8 }: CounterProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10% 0px" })
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  )
}
