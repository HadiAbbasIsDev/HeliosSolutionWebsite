import { cn } from "@/lib/utils"

/** Four-point sparkle glyph — the recurring Heliox brand mark. */
export function Star({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M12 0c1 6.9 5.1 11 12 12-6.9 1-11 5.1-12 12-1-6.9-5.1-11-12-12C6.9 11 11 6.9 12 0Z" />
    </svg>
  )
}
