// Ilustrações monocromáticas para os cards (no lugar de screenshots).

import { IsoLab } from "./iso-lab";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Glyph({ name }: { name: string }) {
  switch (name) {
    case "agent":
      return (
        <g {...stroke}>
          <circle cx="60" cy="60" r="14" />
          <circle cx="60" cy="60" r="4" fill="currentColor" />
          {[0, 72, 144, 216, 288].map((deg) => {
            const r = (deg * Math.PI) / 180;
            const x = 60 + Math.cos(r) * 40;
            const y = 60 + Math.sin(r) * 40;
            const x1 = 60 + Math.cos(r) * 14;
            const y1 = 60 + Math.sin(r) * 14;
            return (
              <g key={deg}>
                <line x1={x1} y1={y1} x2={x} y2={y} strokeDasharray="2 4" />
                <rect x={x - 7} y={y - 7} width="14" height="14" rx="4" />
              </g>
            );
          })}
        </g>
      );
    case "doc":
      return (
        <g {...stroke}>
          <rect x="34" y="18" width="52" height="84" rx="6" />
          <line x1="44" y1="34" x2="70" y2="34" />
          <line x1="44" y1="44" x2="76" y2="44" opacity=".5" />
          <line x1="44" y1="52" x2="72" y2="52" opacity=".5" />
          <rect x="44" y="64" width="18" height="18" rx="2" />
          <line x1="68" y1="70" x2="76" y2="70" opacity=".5" />
          <line x1="68" y1="78" x2="76" y2="78" opacity=".5" />
          <path d="M44 94h32" strokeDasharray="2 3" />
        </g>
      );
    case "pulse":
      return (
        <g {...stroke}>
          <rect x="38" y="16" width="44" height="88" rx="10" />
          <path d="M44 62h8l5-14 8 26 5-12h6" />
          <circle cx="76" cy="26" r="5" fill="currentColor" />
          <line x1="54" y1="96" x2="66" y2="96" />
        </g>
      );
    case "stack":
      return (
        <g {...stroke}>
          <path d="M60 24 96 42 60 60 24 42z" />
          <path d="M24 60l36 18 36-18" opacity=".7" />
          <path d="M24 78l36 18 36-18" opacity=".4" />
        </g>
      );
    case "lock":
      return (
        <g {...stroke}>
          <rect x="36" y="52" width="48" height="40" rx="8" />
          <path d="M46 52V42a14 14 0 0 1 28 0v10" />
          <circle cx="60" cy="70" r="4" />
          <line x1="60" y1="74" x2="60" y2="82" />
        </g>
      );
    case "cron":
      return (
        <g {...stroke}>
          <rect x="28" y="28" width="64" height="64" rx="8" />
          <line x1="28" y1="44" x2="92" y2="44" />
          <line x1="44" y1="20" x2="44" y2="34" />
          <line x1="76" y1="20" x2="76" y2="34" />
          <rect x="38" y="52" width="10" height="10" rx="2" fill="currentColor" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={54 + (i % 3) * 14} y={52 + Math.floor((i + 1) / 3) * 14} width="10" height="10" rx="2" opacity=".35" />
          ))}
        </g>
      );
    case "grid":
      return (
        <g {...stroke}>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <g key={`${r}-${c}`} opacity={r === 0 && c === 0 ? 1 : 0.55}>
                <rect x={26 + c * 24} y={26 + r * 24} width="20" height="20" rx="4" />
                {r === 0 && c === 0 && <rect x={30} y={30} width="12" height="8" rx="1.5" fill="currentColor" />}
              </g>
            )),
          )}
        </g>
      );
    case "browser":
      return (
        <g {...stroke}>
          <rect x="16" y="24" width="88" height="72" rx="8" />
          <line x1="16" y1="38" x2="104" y2="38" />
          <circle cx="24" cy="31" r="1.5" fill="currentColor" />
          <circle cx="30" cy="31" r="1.5" fill="currentColor" />
          <circle cx="36" cy="31" r="1.5" fill="currentColor" />
          <line x1="28" y1="52" x2="64" y2="52" strokeWidth="3" />
          <line x1="28" y1="60" x2="56" y2="60" opacity=".5" />
          <rect x="28" y="68" width="18" height="7" rx="3.5" fill="currentColor" />
          <rect x="70" y="48" width="24" height="36" rx="4" opacity=".6" />
        </g>
      );
    default:
      return null;
  }
}

export function ProjectArt({ glyph, wide }: { glyph: string; wide?: boolean }) {
  return (
    <div className={`relative w-full overflow-hidden bg-panel-2 ${wide ? "aspect-[1200/630] sm:aspect-[2400/630]" : "aspect-[1200/630]"}`}>
      <div
        aria-hidden
        className={`absolute inset-0 ${glyph === "iso-lab" ? "hidden" : ""}`}
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(circle at center, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(circle at center, #000 30%, transparent 75%)",
        }}
      />
      {glyph === "iso-lab" ? (
        <div className="absolute inset-0 flex items-center justify-center px-4 text-primary">
          <IsoLab />
        </div>
      ) : (
      <svg
        viewBox="0 0 120 120"
        aria-hidden
        data-draw=""
        className="absolute left-1/2 top-1/2 h-[70%] -translate-x-1/2 -translate-y-1/2 text-primary transition-transform duration-[350ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.06] motion-reduce:transition-none"
      >
        <Glyph name={glyph} />
      </svg>
      )}
    </div>
  );
}
