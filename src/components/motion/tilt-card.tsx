"use client"

import * as React from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { cn } from "@/lib/utils"

const SPRING = { stiffness: 150, damping: 20, mass: 0.5 }

const HOVER_QUERY = "(hover: hover)"
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

function subscribeHover(onChange: () => void) {
  const mq = window.matchMedia(HOVER_QUERY)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  /** Max rotation in degrees at the card's edge. */
  maxTilt?: number
  /** Show a pointer-tracking glare highlight. */
  glare?: boolean
}

/**
 * 3D perspective tilt-on-hover wrapper. Pointer position drives sprung
 * rotateX/rotateY motion values and --gx/--gy glare custom properties
 * directly on the DOM node — zero React re-renders per mousemove.
 * Falls back to a plain div for reduced-motion users and touch devices.
 */
export function TiltCard({ children, className, maxTilt = 7, glare = true }: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement>(null)

  // Server renders the interactive branch for both checks; the client
  // snapshots correct them after hydration. (framer-motion's useReducedMotion
  // reads matchMedia during the hydration render itself, which would make the
  // server and client trees diverge for reduced-motion users.)
  const reducedMotion = React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false
  )
  const canHover = React.useSyncExternalStore(
    subscribeHover,
    () => window.matchMedia(HOVER_QUERY).matches,
    () => true
  )

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const rotateX = useSpring(tiltX, SPRING)
  const rotateY = useSpring(tiltY, SPRING)

  const glareOpacity = useMotionValue(0)
  const glareSpring = useSpring(glareOpacity, SPRING)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    // Normalized pointer offset from center: -0.5 .. 0.5 on each axis.
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    tiltY.set(x * maxTilt * 2)
    tiltX.set(-y * maxTilt * 2)
    if (glare) {
      el.style.setProperty("--gx", `${(x + 0.5) * 100}%`)
      el.style.setProperty("--gy", `${(y + 0.5) * 100}%`)
    }
  }

  const handleMouseEnter = () => {
    glareOpacity.set(1)
  }

  const handleMouseLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
    glareOpacity.set(0)
  }

  if (reducedMotion || !canHover) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ scale: 1.02 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn("relative [transform-style:preserve-3d] will-change-transform", className)}
    >
      {children}
      {glare && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ borderRadius: "inherit" }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              opacity: glareSpring,
              background:
                "radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,0.28), transparent 55%)",
            }}
          />
        </div>
      )}
    </motion.div>
  )
}
