import { cn } from "@/lib/utils"

/**
 * DemoDocs — looping GIF-like SVG demo: "AI sorts paperwork".
 *
 * Pure SVG + CSS keyframes (server component, no JS). Three document cards
 * stagger through a 7s loop: inbox → scanner (ember beam sweep + check-circle
 * stamp) → one of two sorted trays. With prefers-reduced-motion the scene
 * rests statically: docs sitting in the sorted stacks.
 */
export function DemoDocs({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="AI sorting documents automatically"
      className={cn("w-full h-auto", className)}
    >
      <style>{`
        .hxdocs-label {
          font: 9px var(--font-plex-mono, ui-monospace), monospace;
          letter-spacing: 0.12em;
        }
        .hxdocs-doc1 {
          transform: translate(300px, 90px);
          animation: hxdocs-doc-a 7s ease-in-out infinite;
        }
        .hxdocs-doc2 {
          transform: translate(300px, 190px);
          animation: hxdocs-doc-b 7s ease-in-out infinite;
          animation-delay: -2.3333s;
        }
        .hxdocs-doc3 {
          transform: translate(304px, 86px);
          animation: hxdocs-doc-c 7s ease-in-out infinite;
          animation-delay: -4.6667s;
        }
        .hxdocs-check {
          transform-box: fill-box;
          transform-origin: center;
          animation: hxdocs-check 7s ease-in-out infinite;
        }
        .hxdocs-doc2 .hxdocs-check { animation-delay: -2.3333s; }
        .hxdocs-doc3 .hxdocs-check { animation-delay: -4.6667s; }
        .hxdocs-beam {
          opacity: 0;
          animation: hxdocs-beam 2.33333s ease-in-out infinite;
          animation-delay: -0.93333s;
        }
        @keyframes hxdocs-doc-a {
          0%    { transform: translate(50px, 188px); opacity: 1; }
          8%    { transform: translate(50px, 188px); }
          20%   { transform: translate(176px, 88px); }
          44%   { transform: translate(176px, 88px); }
          56%   { transform: translate(300px, 90px); }
          88%   { transform: translate(300px, 90px); opacity: 1; }
          93%   { transform: translate(300px, 90px); opacity: 0; }
          93.2% { transform: translate(50px, 188px); opacity: 0; }
          100%  { transform: translate(50px, 188px); opacity: 1; }
        }
        @keyframes hxdocs-doc-b {
          0%    { transform: translate(50px, 188px); opacity: 1; }
          8%    { transform: translate(50px, 188px); }
          20%   { transform: translate(176px, 88px); }
          44%   { transform: translate(176px, 88px); }
          56%   { transform: translate(300px, 190px); }
          88%   { transform: translate(300px, 190px); opacity: 1; }
          93%   { transform: translate(300px, 190px); opacity: 0; }
          93.2% { transform: translate(50px, 188px); opacity: 0; }
          100%  { transform: translate(50px, 188px); opacity: 1; }
        }
        @keyframes hxdocs-doc-c {
          0%    { transform: translate(50px, 188px); opacity: 1; }
          8%    { transform: translate(50px, 188px); }
          20%   { transform: translate(176px, 88px); }
          44%   { transform: translate(176px, 88px); }
          56%   { transform: translate(304px, 86px); }
          88%   { transform: translate(304px, 86px); opacity: 1; }
          93%   { transform: translate(304px, 86px); opacity: 0; }
          93.2% { transform: translate(50px, 188px); opacity: 0; }
          100%  { transform: translate(50px, 188px); opacity: 1; }
        }
        @keyframes hxdocs-check {
          0%, 36%   { transform: scale(0); opacity: 0; }
          40%       { transform: scale(1.25); opacity: 1; }
          44%       { transform: scale(1); opacity: 1; }
          88%       { transform: scale(1); opacity: 1; }
          93%, 100% { transform: scale(0); opacity: 0; }
        }
        @keyframes hxdocs-beam {
          0%   { transform: translateX(0); opacity: 0; }
          8%   { transform: translateX(7px); opacity: 1; }
          56%  { transform: translateX(48px); opacity: 1; }
          66%  { transform: translateX(56px); opacity: 0; }
          100% { transform: translateX(56px); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          [class^='hxdocs-'] { animation: none !important; }
        }
      `}</style>

      <defs>
        {/* Document card: rounded rect + text-line bars */}
        <g id="hxdocs-card">
          <rect
            width="48"
            height="60"
            rx="6"
            fill="var(--card)"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <rect x="8" y="12" width="30" height="3.5" rx="1.75" fill="currentColor" opacity="0.35" />
          <rect x="8" y="22" width="22" height="3.5" rx="1.75" fill="currentColor" opacity="0.25" />
          <rect x="8" y="32" width="26" height="3.5" rx="1.75" fill="currentColor" opacity="0.25" />
        </g>
        {/* Open tray: front face fills over doc bottoms so cards sit "inside" */}
        <g id="hxdocs-tray">
          <path
            d="M0 0 v16 a8 8 0 0 0 8 8 h60 a8 8 0 0 0 8 -8 v-16"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
        </g>
      </defs>

      {/* Soft shadows under trays */}
      <ellipse cx="72" cy="268" rx="44" ry="5" fill="currentColor" opacity="0.08" />
      <ellipse cx="326" cy="160" rx="44" ry="5" fill="currentColor" opacity="0.08" />
      <ellipse cx="326" cy="260" rx="44" ry="5" fill="currentColor" opacity="0.08" />

      {/* Scanner frame */}
      <rect
        x="166"
        y="78"
        width="68"
        height="80"
        rx="8"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      {/* Ember viewfinder corner brackets */}
      <g fill="none" stroke="var(--ember)" strokeWidth="2" strokeLinecap="round">
        <path d="M162 88 v-6 a8 8 0 0 1 8 -8 h6" />
        <path d="M224 74 h6 a8 8 0 0 1 8 8 v6" />
        <path d="M238 148 v6 a8 8 0 0 1 -8 8 h-6" />
        <path d="M176 162 h-6 a8 8 0 0 1 -8 -8 v-6" />
      </g>

      {/* Static resting stack in the inbox */}
      <use href="#hxdocs-card" transform="translate(42, 198)" opacity="0.55" />
      <use href="#hxdocs-card" transform="translate(46, 193)" opacity="0.75" />

      {/* Static backing cards in the sorted trays */}
      <use href="#hxdocs-card" transform="translate(296, 94)" opacity="0.55" />
      <use href="#hxdocs-card" transform="translate(296, 194)" opacity="0.55" />

      {/* Animated documents (base transforms = resting in sorted stacks) */}
      <g className="hxdocs-doc1">
        <use href="#hxdocs-card" />
        <g transform="translate(41, 7)">
          <g className="hxdocs-check">
            <circle r="8" fill="var(--ember)" />
            <path
              d="M-3.5 0.2 l2.6 2.8 L4.5 -3"
              fill="none"
              stroke="var(--ember-foreground)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>
      <g className="hxdocs-doc2">
        <use href="#hxdocs-card" />
        <g transform="translate(41, 7)">
          <g className="hxdocs-check">
            <circle r="8" fill="var(--ember)" />
            <path
              d="M-3.5 0.2 l2.6 2.8 L4.5 -3"
              fill="none"
              stroke="var(--ember-foreground)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>
      <g className="hxdocs-doc3">
        <use href="#hxdocs-card" />
        <g transform="translate(41, 7)">
          <g className="hxdocs-check">
            <circle r="8" fill="var(--ember)" />
            <path
              d="M-3.5 0.2 l2.6 2.8 L4.5 -3"
              fill="none"
              stroke="var(--ember-foreground)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>

      {/* Scanner beam: layered opacities for a soft ember glow.
          Positioning transform lives on the outer <g>: the CSS animation on
          .hxdocs-beam animates the transform property, which would override
          (not compose with) a transform presentation attribute on the same
          element. */}
      <g transform="translate(172, 0)">
        <g className="hxdocs-beam">
          <rect x="-7" y="82" width="14" height="72" rx="7" fill="var(--ember)" opacity="0.12" />
          <rect x="-3" y="82" width="6" height="72" rx="3" fill="var(--ember)" opacity="0.3" />
          <line x1="0" y1="82" x2="0" y2="154" stroke="var(--ember)" strokeWidth="2" opacity="0.9" strokeLinecap="round" />
        </g>
      </g>

      {/* Trays (front faces drawn over the cards) */}
      <use href="#hxdocs-tray" transform="translate(34, 240)" />
      <use href="#hxdocs-tray" transform="translate(288, 132)" />
      <use href="#hxdocs-tray" transform="translate(288, 232)" />

      {/* Labels */}
      <text x="72" y="282" textAnchor="middle" className="hxdocs-label" fill="currentColor" opacity="0.5">
        INBOX
      </text>
      <text x="326" y="174" textAnchor="middle" className="hxdocs-label" fill="currentColor" opacity="0.5">
        APPROVED
      </text>
      <text x="326" y="274" textAnchor="middle" className="hxdocs-label" fill="currentColor" opacity="0.5">
        FLAGGED
      </text>
    </svg>
  )
}
