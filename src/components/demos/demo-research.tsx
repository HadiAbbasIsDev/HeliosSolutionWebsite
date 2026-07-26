import { cn } from "@/lib/utils"

/**
 * DemoResearch — looping GIF-like SVG panel: "find the answer in your documents".
 *
 * A stack of document cards is swept by an ember scan band; the 5th text line
 * lights up, and a cited answer chip springs in bottom-right, connected back to
 * the highlighted line by an elbow connector. 7s infinite loop, pure CSS/SVG —
 * renders on the server, no JS. Under prefers-reduced-motion the loop is
 * disabled and the static base styles show the resolved state (highlight +
 * chip + connector visible, scan band hidden).
 *
 * No <defs>/ids are used, so multiple instances can share a page safely; all
 * class names and keyframes are prefixed `hxres-`.
 */
export function DemoResearch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="AI finding a cited answer inside documents"
      className={cn("w-full h-auto", className)}
    >
      <style>{`
        .hxres-band {
          opacity: 0;
          animation: hxres-band 7s linear infinite;
          will-change: transform, opacity;
        }
        @keyframes hxres-band {
          0%        { transform: translateY(0); opacity: 0; }
          2%        { opacity: 1; }
          40%       { transform: translateY(204px); opacity: 1; }
          46%, 100% { transform: translateY(204px); opacity: 0; }
        }

        .hxres-hl {
          opacity: 0.35;
          animation: hxres-hl 7s linear infinite;
        }
        @keyframes hxres-hl {
          0%, 22%   { opacity: 0; }
          27%, 84%  { opacity: 0.35; }
          94%, 100% { opacity: 0; }
        }

        .hxres-conn {
          opacity: 0.6;
          animation: hxres-conn 7s linear infinite;
        }
        @keyframes hxres-conn {
          0%, 44%   { stroke-dashoffset: 64px; opacity: 0; }
          46%       { opacity: 0.6; }
          54%       { stroke-dashoffset: 0px; }
          84%       { stroke-dashoffset: 0px; opacity: 0.6; }
          94%, 100% { stroke-dashoffset: 0px; opacity: 0; }
        }

        .hxres-chip {
          transform-box: fill-box;
          transform-origin: 20% 0%;
          animation: hxres-chip 7s linear infinite;
        }
        @keyframes hxres-chip {
          0%, 50% {
            opacity: 0;
            transform: scale(0.6);
            animation-timing-function: cubic-bezier(0.2, 0.9, 0.3, 1.35);
          }
          56%       { opacity: 1; transform: scale(1.05); }
          61%       { transform: scale(1); }
          84%       { opacity: 1; transform: scale(1); }
          94%, 100% { opacity: 0; transform: scale(1); }
        }

        .hxres-tag {
          font-family: var(--font-plex-mono), ui-monospace, monospace;
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.12em;
        }

        @media (prefers-reduced-motion: reduce) {
          .hxres-band, .hxres-hl, .hxres-conn, .hxres-chip {
            animation: none;
          }
        }
      `}</style>

      {/* Fanned documents behind the main card (depth) */}
      <g opacity="0.5">
        <rect
          x="48"
          y="38"
          width="190"
          height="224"
          rx="12"
          fill="var(--card)"
          stroke="currentColor"
          strokeOpacity="0.25"
          transform="rotate(-7 143 150)"
        />
      </g>
      <g opacity="0.5">
        <rect
          x="48"
          y="38"
          width="190"
          height="224"
          rx="12"
          fill="var(--card)"
          stroke="currentColor"
          strokeOpacity="0.25"
          transform="rotate(5 143 150)"
        />
      </g>

      {/* Main document card */}
      <rect
        x="48"
        y="38"
        width="190"
        height="224"
        rx="12"
        fill="var(--card)"
        stroke="currentColor"
        strokeOpacity="0.3"
      />

      {/* Title bar + divider */}
      <rect
        x="66"
        y="58"
        width="98"
        height="9"
        rx="4.5"
        fill="currentColor"
        opacity="0.45"
      />
      <rect x="66" y="76" width="154" height="1" fill="currentColor" opacity="0.12" />

      {/* Ember highlight underlay for the 5th line — fades in as the scan
          passes and stays until the loop resets */}
      <rect
        className="hxres-hl"
        x="62"
        y="158"
        width="152"
        height="14"
        rx="4"
        fill="var(--ember)"
      />

      {/* Body text lines (5th line sits on the highlight above) */}
      <g fill="currentColor" opacity="0.25">
        <rect x="66" y="86" width="152" height="6" rx="3" />
        <rect x="66" y="105" width="130" height="6" rx="3" />
        <rect x="66" y="124" width="154" height="6" rx="3" />
        <rect x="66" y="143" width="118" height="6" rx="3" />
        <rect x="66" y="162" width="144" height="6" rx="3" />
        <rect x="66" y="181" width="140" height="6" rx="3" />
        <rect x="66" y="200" width="108" height="6" rx="3" />
        <rect x="66" y="219" width="150" height="6" rx="3" />
      </g>

      {/* Ember scan band sweeping the document top to bottom */}
      <g className="hxres-band">
        <rect x="52" y="42" width="182" height="14" fill="var(--ember)" opacity="0.18" />
        <rect
          x="52"
          y="54"
          width="182"
          height="2"
          rx="1"
          fill="var(--ember)"
          opacity="0.8"
        />
      </g>

      {/* Elbow connector from the highlighted line to the answer chip,
          drawn in via dashoffset (path length = 42 + 22 = 64) */}
      <polyline
        className="hxres-conn"
        points="216,165 258,165 258,187"
        fill="none"
        stroke="var(--ember)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="64"
      />

      {/* Answer chip with citation */}
      <g className="hxres-chip">
        <rect
          x="248"
          y="186"
          width="134"
          height="84"
          rx="12"
          fill="var(--background)"
          stroke="var(--ember)"
          strokeWidth="1.5"
        />
        {/* Quote glyph */}
        <g fill="var(--ember)">
          <path d="M262 198h6l-4 12h-5.4z" />
          <path d="M271 198h6l-4 12h-5.4z" />
        </g>
        {/* Answer text lines */}
        <g fill="currentColor" opacity="0.3">
          <rect x="284" y="199" width="84" height="5" rx="2.5" />
          <rect x="284" y="210" width="62" height="5" rx="2.5" />
        </g>
        {/* Footer: divider + source tag */}
        <rect x="260" y="236" width="110" height="1" fill="currentColor" opacity="0.15" />
        <text className="hxres-tag" x="260" y="255" fill="var(--ember)">
          SOURCE ✓
        </text>
      </g>
    </svg>
  )
}
