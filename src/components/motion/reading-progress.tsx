"use client"

import { motion, useScroll, useSpring } from "framer-motion"

/** Thin ember bar under the navbar showing how far through the article you are. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.4 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-ember"
      style={{ scaleX }}
    />
  )
}
