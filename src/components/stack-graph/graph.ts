// Layout do grafo em matemática pura (sem three.js), para não pesar o bundle inicial.
import type { Context, ContextKind, Tech, TechGroup } from "@/content/shared";

export type Vec3 = [number, number, number];

export type GraphNode = {
  id: string;
  label: string;
  kind: "tech" | "context";
  group?: TechGroup;
  contextKind?: ContextKind;
  href?: string;
  pos: Vec3;
  links: string[];
};

const len = (v: Vec3) => Math.hypot(v[0], v[1], v[2]);
const scale = (v: Vec3, s: number): Vec3 => [v[0] * s, v[1] * s, v[2] * s];
const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const setLen = (v: Vec3, l: number): Vec3 => scale(v, l / (len(v) || 1));

function fibonacciSphere(n: number, radius: number): Vec3[] {
  const pts: Vec3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = golden * i;
    pts.push([Math.cos(a) * r * radius, y * radius, Math.sin(a) * r * radius]);
  }
  return pts;
}

const CONTEXT_R = 1.55;
export const OUTER_R = 3.4;

/**
 * Contextos (cargos e projetos) numa esfera interna; tecnologias numa casca externa,
 * puxadas na direção média dos contextos onde foram usadas.
 */
export function buildGraph(techs: Tech[], contexts: Context[]): GraphNode[] {
  const cPts = fibonacciSphere(contexts.length, CONTEXT_R);
  const contextNodes: GraphNode[] = contexts.map((c, i) => ({
    id: c.id,
    label: c.label,
    kind: "context",
    contextKind: c.kind,
    href: c.href,
    pos: cPts[i],
    links: c.tech,
  }));
  const ctxById = new Map(contextNodes.map((n) => [n.id, n]));

  const shell = fibonacciSphere(techs.length, 1);
  const techNodes: GraphNode[] = techs.map((tech, i) => {
    const users = contexts.filter((c) => c.tech.includes(tech.id)).map((c) => c.id);
    let dir: Vec3 = [0, 0, 0];
    users.forEach((id) => {
      const c = ctxById.get(id);
      if (c) dir = add(dir, c.pos);
    });
    dir = len(dir) < 0.1 ? shell[i] : setLen(dir, 1);
    dir = setLen(add(scale(dir, 0.5), scale(shell[i], 0.5)), OUTER_R);
    return { id: tech.id, label: tech.label, kind: "tech", group: tech.group, pos: dir, links: users };
  });

  // Relaxamento para espalhar as tecnologias na casca.
  const MIN = 0.78;
  for (let it = 0; it < 120; it++) {
    for (let a = 0; a < techNodes.length; a++) {
      for (let b = a + 1; b < techNodes.length; b++) {
        const pa = techNodes[a];
        const pb = techNodes[b];
        const diff = sub(pa.pos, pb.pos);
        const d = len(diff);
        if (d < MIN) {
          const push = setLen(diff, (MIN - d) * 0.5);
          pa.pos = setLen(add(pa.pos, push), OUTER_R);
          pb.pos = setLen(sub(pb.pos, push), OUTER_R);
        }
      }
    }
  }

  return [...contextNodes, ...techNodes];
}
