"use client"

import dynamic from "next/dynamic"
import { HeroArt } from "@/components/motion/hero-art"
import { cn } from "@/lib/utils"

/**
 * Client-only wrapper for the 3D hero scene. While the three.js chunk loads
 * (and on the server, where it never renders), the existing CSS orbital-sun
 * art fills the same square so there is no layout shift.
 */
const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <HeroArt className="h-full w-full" />,
})

export function Hero3D({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square", className)} aria-hidden="true">
      <HeroScene />
    </div>
  )
}
