import { cn } from "@/lib/utils"

/**
 * Looping GIF-like SVG demo: "smarter delivery routes".
 *
 * 8s loop — a grey, tangled route fades away while an ember-colored
 * optimized route draws itself; a delivery dot rides the new route
 * (pausing briefly at each stop) and a "-38% MILES" chip appears
 * before the scene resets. Pure SVG + CSS + SMIL, no JS — safe as a
 * server component. Reduced motion shows the finished route + chip.
 */
export function DemoRoutes({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="AI optimizing a delivery route"
      className={cn("w-full h-auto", className)}
    >
      <style>{`
        .hxroute-old {
          animation: hxroute-old 8s linear infinite;
        }
        @keyframes hxroute-old {
          0%, 24% { opacity: 1; }
          40%, 94% { opacity: 0; }
          100% { opacity: 1; }
        }
        .hxroute-new {
          animation: hxroute-new 8s linear infinite;
        }
        @keyframes hxroute-new {
          0%, 6% { opacity: 0; }
          12%, 95% { opacity: 1; }
          100% { opacity: 0; }
        }
        .hxroute-draw {
          stroke-dasharray: 750;
          animation: hxroute-draw 8s linear infinite;
        }
        @keyframes hxroute-draw {
          0%, 8% { stroke-dashoffset: 750; animation-timing-function: ease-in-out; }
          30%, 100% { stroke-dashoffset: 0; }
        }
        .hxroute-chip {
          opacity: 0;
          animation: hxroute-chip 8s linear infinite;
        }
        @keyframes hxroute-chip {
          0%, 84% { opacity: 0; }
          88%, 95% { opacity: 1; }
          100% { opacity: 0; }
        }
        .hxroute-halo {
          animation: hxroute-halo 2s ease-in-out infinite;
        }
        @keyframes hxroute-halo {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.3; }
        }
        .hxroute-dot-static {
          display: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .hxroute-old { animation: none; opacity: 0; }
          .hxroute-new { animation: none; opacity: 1; }
          .hxroute-draw { animation: none; stroke-dasharray: none; stroke-dashoffset: 0; }
          .hxroute-chip { animation: none; opacity: 1; }
          .hxroute-halo { animation: none; }
          .hxroute-dot-anim { display: none; }
          .hxroute-dot-static { display: inline; }
        }
      `}</style>

      <defs>
        <pattern
          id="hxroute-grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="10" cy="10" r="1.2" fill="currentColor" opacity="0.12" />
        </pattern>
      </defs>

      {/* Dot-grid map background */}
      <rect width="400" height="300" fill="url(#hxroute-grid)" />

      {/* Old inefficient route — tangled, crosses itself, fades out mid-loop */}
      <g className="hxroute-old">
        <polyline
          points="58,232 335,76 140,78 255,200 58,232"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Optimized ember route — draws itself on */}
      <g className="hxroute-new">
        <path
          id="hxroute-path"
          className="hxroute-draw"
          d="M 58 232 C 70 160 100 110 140 78 C 200 40 280 40 335 76 C 355 110 320 170 255 200 C 200 225 120 240 58 232"
          fill="none"
          stroke="var(--ember)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Location pins (depot = ember) */}
      <g transform="translate(58 232)">
        <rect
          x="-8"
          y="-8"
          width="16"
          height="16"
          rx="5"
          fill="var(--card)"
          stroke="var(--ember)"
          strokeOpacity="0.9"
          strokeWidth="1.5"
        />
        <circle r="2.2" fill="var(--ember)" />
      </g>
      <g transform="translate(140 78)">
        <rect
          x="-8"
          y="-8"
          width="16"
          height="16"
          rx="5"
          fill="var(--card)"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <circle r="2.2" fill="currentColor" opacity="0.55" />
      </g>
      <g transform="translate(335 76)">
        <rect
          x="-8"
          y="-8"
          width="16"
          height="16"
          rx="5"
          fill="var(--card)"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <circle r="2.2" fill="currentColor" opacity="0.55" />
      </g>
      <g transform="translate(255 200)">
        <rect
          x="-8"
          y="-8"
          width="16"
          height="16"
          rx="5"
          fill="var(--card)"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <circle r="2.2" fill="currentColor" opacity="0.55" />
      </g>

      {/* Delivery dot rides the ember route, pausing briefly at each stop */}
      <g className="hxroute-new">
        <g className="hxroute-dot-anim">
          <circle r="10" fill="var(--ember)" className="hxroute-halo" />
          <circle r="5" fill="var(--ember)" />
          <animateMotion
            dur="8s"
            repeatCount="indefinite"
            calcMode="linear"
            keyPoints="0;0;0.2386;0.2386;0.5132;0.5132;0.7303;0.7303;1;1"
            keyTimes="0;0.3;0.4;0.44;0.56;0.6;0.7;0.74;0.86;1"
          >
            <mpath href="#hxroute-path" />
          </animateMotion>
        </g>
      </g>

      {/* Static dot at the depot for reduced motion */}
      <g className="hxroute-dot-static" transform="translate(58 232)">
        <circle r="10" fill="var(--ember)" opacity="0.15" />
        <circle r="5" fill="var(--ember)" />
      </g>

      {/* Result chip — fades in near loop end */}
      <g className="hxroute-chip" transform="translate(306 14)">
        <rect width="80" height="22" rx="11" fill="var(--ember)" />
        <text
          x="40"
          y="11"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="9"
          letterSpacing="1"
          fill="var(--ember-foreground)"
          className="font-mono"
        >
          -38% MILES
        </text>
      </g>
    </svg>
  )
}
