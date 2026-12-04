// Cena isométrica do MP Lab, no estilo das ilustrações do design-extractor:
// placas sobre uma grade em losango, ligadas por traços que correm, que se
// montam quando o card aparece e depois flutuam devagar.
// ERP (dados da venda) → MP Lab → recibo, OS, dashboard e catálogo.

import type { CSSProperties, ReactNode } from "react";

const C = 0.866; // cos 30°
const P = (u: number, v: number, z = 0) => `${((u - v) * C).toFixed(1)},${((u + v) * 0.5 - z).toFixed(1)}`;

// Matriz que leva coordenadas locais do topo de uma placa (origem no canto u, v)
// para a tela, na altura z.
const top = (u: number, v: number, z: number) =>
  `matrix(${C} 0.5 ${-C} 0.5 ${((u - v) * C).toFixed(2)} ${((u + v) * 0.5 - z).toFixed(2)})`;

type SlabProps = { u: number; v: number; w: number; d: number; h: number; solid?: boolean; children?: ReactNode };

function Slab({ u, v, w, d, h, solid, children }: SlabProps) {
  const topPts = [P(u, v, h), P(u + w, v, h), P(u + w, v + d, h), P(u, v + d, h)].join(" ");
  const front = [P(u, v + d, h), P(u + w, v + d, h), P(u + w, v + d, 0), P(u, v + d, 0)].join(" ");
  const right = [P(u + w, v, h), P(u + w, v + d, h), P(u + w, v + d, 0), P(u + w, v, 0)].join(" ");
  return (
    <g>
      <polygon points={front} className="iso-side-a" />
      <polygon points={right} className="iso-side-b" />
      <polygon points={topPts} className={solid ? "iso-top-solid" : "iso-top"} />
      <g transform={top(u, v, h)}>{children}</g>
    </g>
  );
}

function Tile({ i, children }: { i: number; children: ReactNode }) {
  return (
    <g className="iso-tile" style={{ "--i": i } as CSSProperties}>
      <g className="iso-float" style={{ animationDelay: `${i * -0.7}s` }}>
        {children}
      </g>
    </g>
  );
}

const mono = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" };

// Linhas de texto falsas no topo de uma placa (coordenadas do plano).
function Lines({ u, v, n, w, gap = 5 }: { u: number; v: number; n: number; w: number; gap?: number }) {
  return (
    <g className="iso-ink">
      {Array.from({ length: n }, (_, k) => (
        <rect key={k} x={u} y={v + k * gap} width={k === 0 ? w : w * (0.55 + ((k * 37) % 40) / 100)} height="1.6" rx="0.8" opacity={k === 0 ? 0.9 : 0.4} />
      ))}
    </g>
  );
}

const DOCS = [
  { u: 150, v: -34, label: "recibo" },
  { u: 196, v: -34, label: "OS" },
  { u: 150, v: 18, label: "dashboard" },
  { u: 196, v: 18, label: "catálogo" },
];

export function IsoLab() {
  // grade em losango no plano z = 0
  const grid: string[] = [];
  for (let k = -60; k <= 260; k += 20) {
    grid.push(`M${P(k, -80)}L${P(k, 120)}`);
  }
  for (let k = -80; k <= 120; k += 20) {
    grid.push(`M${P(-60, k)}L${P(260, k)}`);
  }

  return (
    <svg viewBox="-48 -14 292 166" preserveAspectRatio="xMidYMid meet" aria-hidden className="iso-scene h-[92%] w-full">
      <defs>
        <radialGradient id="iso-fade" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="iso-mask">
          <rect x="-48" y="-14" width="292" height="166" fill="url(#iso-fade)" />
        </mask>
      </defs>

      <path d={grid.join("")} className="iso-grid" mask="url(#iso-mask)" />

      {/* traços que correm entre as placas */}
      <g className="iso-wire">
        <path d={`M${P(46, 22)}L${P(72, 22)}`} />
        {DOCS.map((d) => (
          <path key={d.label} d={`M${P(132, 22)}L${P(141, 22)}L${P(141, d.v + 18)}L${P(d.u, d.v + 18)}`} />
        ))}
      </g>

      {/* ERP: dados da venda */}
      <Tile i={0}>
        <Slab u={0} v={0} w={46} d={44} h={5}>
          <text x="6" y="11" className="iso-label" style={mono}>
            ERP
          </text>
          <Lines u={6} v={18} n={4} w={30} />
        </Slab>
      </Tile>

      {/* MP Lab: placa principal, sólida */}
      <Tile i={1}>
        <Slab u={72} v={-6} w={60} d={56} h={11} solid>
          <rect x="8" y="8" width="11" height="11" rx="3" className="iso-on-solid" />
          <rect x="14" y="14" width="11" height="11" rx="3" className="iso-on-solid-line" />
          <text x="8" y="40" className="iso-label-solid" style={mono}>
            MP Lab
          </text>
          <rect x="8" y="45" width="30" height="1.6" rx="0.8" className="iso-on-solid" opacity="0.5" />
        </Slab>
      </Tile>

      {/* saídas */}
      {DOCS.map((d, k) => (
        <Tile key={d.label} i={2 + k}>
          <Slab u={d.u} v={d.v} w={38} d={36} h={4}>
            <text x="5" y="9" className="iso-label-sm" style={mono}>
              {d.label}
            </text>
            {d.label === "dashboard" ? (
              <g className="iso-ink">
                {[8, 14, 6, 18, 12].map((hgt, j) => (
                  <rect key={j} x={6 + j * 5.5} y={30 - hgt} width="3.4" height={hgt} rx="0.8" opacity={0.35 + j * 0.12} />
                ))}
              </g>
            ) : d.label === "catálogo" ? (
              <g className="iso-ink" opacity="0.5">
                {[0, 1, 2, 3].map((j) => (
                  <rect key={j} x={5 + (j % 2) * 14} y={13 + Math.floor(j / 2) * 10} width="11" height="7.5" rx="1.5" />
                ))}
              </g>
            ) : (
              <Lines u={5} v={14} n={4} w={24} gap={4.5} />
            )}
          </Slab>
        </Tile>
      ))}
    </svg>
  );
}
