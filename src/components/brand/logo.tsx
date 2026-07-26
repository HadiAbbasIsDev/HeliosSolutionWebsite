import { cn } from "@/lib/utils"

/**
 * Heliox "Solar H" mark: two stems with the sun as the crossbar.
 * Pure SVG so it stays crisp at any size and inherits the text color
 * for the stems; the sun is always ember. When a parent has the
 * `group` class, hovering it spins the orbit ring once.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label="Heliox"
      className={cn("h-9 w-9", className)}
    >
      <rect x="14" y="11" width="15" height="78" rx="5" fill="currentColor" />
      <rect x="71" y="11" width="15" height="78" rx="5" fill="currentColor" />
      <g className="origin-center transition-transform duration-700 ease-out group-hover:rotate-180">
        <ellipse
          cx="50"
          cy="50"
          rx="33"
          ry="13"
          fill="none"
          stroke="var(--ember)"
          strokeWidth="4"
          opacity="0.4"
          transform="rotate(-24 50 50)"
        />
      </g>
      <circle cx="50" cy="50" r="20" fill="var(--ember)" />
      <circle cx="43" cy="43" r="6" fill="#fff" opacity="0.35" />
    </svg>
  )
}
