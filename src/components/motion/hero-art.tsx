import { cn } from "@/lib/utils"
import { Star } from "./star"

/**
 * Looping "Heliox sun" art — a pulsing core with orbiting rings and sparkles.
 * Pure CSS animation, so it runs forever like a GIF at zero bandwidth.
 */
export function HeroArt({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square select-none", className)} aria-hidden="true">
      {/* warm halo */}
      <div className="absolute inset-[12%] rounded-full bg-ember/20 blur-3xl animate-pulse-soft" />

      {/* outer dashed orbit */}
      <div className="absolute inset-0 rounded-full border border-dashed border-foreground/20 animate-spin-slower">
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/70" />
      </div>

      {/* middle orbit, counter-rotating */}
      <div className="absolute inset-[13%] rounded-full border border-foreground/25 animate-spin-reverse">
        <span className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember shadow-[0_0_18px_2px] shadow-ember/50" />
        <span className="absolute left-1/2 bottom-0 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-foreground/50" />
      </div>

      {/* inner orbit */}
      <div className="absolute inset-[27%] rounded-full border border-foreground/15 animate-spin-slow">
        <span className="absolute top-1/2 right-0 h-2 w-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-foreground/60" />
      </div>

      {/* core sun */}
      <div className="absolute inset-[38%] rounded-full bg-gradient-to-br from-ember via-ember to-[#f2b28c] shadow-[0_0_90px_-10px] shadow-ember/60 animate-pulse-soft" />

      {/* drifting sparkles */}
      <Star className="absolute right-[5%] top-[13%] h-6 w-6 text-ember animate-spin-star" />
      <Star className="absolute left-[7%] bottom-[16%] h-4 w-4 text-foreground/40 animate-spin-star [animation-direction:reverse]" />
      <Star className="absolute left-[15%] top-[5%] h-3 w-3 text-foreground/30 animate-spin-star" />
    </div>
  )
}
