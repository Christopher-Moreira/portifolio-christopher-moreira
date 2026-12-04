"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { OUTER_R, type GraphNode } from "./graph";

type NodeState = "idle" | "active" | "linked" | "dim";

/* ---------- Cores vindas dos tokens CSS ---------- */

type Palette = { ink: string; muted: string; line: string };

function readPalette(): Palette {
  const s = getComputedStyle(document.documentElement);
  const v = (n: string) => s.getPropertyValue(n).trim() || "#888";
  return { ink: v("--text-primary"), muted: v("--text-muted"), line: v("--border-strong") };
}

function usePalette() {
  const [p, setP] = useState<Palette>(readPalette);
  useEffect(() => {
    const obs = new MutationObserver(() => setP(readPalette()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return p;
}

/* ---------- Nó ---------- */

function Node({
  node,
  palette,
  state,
  onHover,
  onSelect,
}: {
  node: GraphNode;
  palette: Palette;
  state: NodeState;
  onHover: (id: string | null) => void;
  onSelect: (node: GraphNode) => void;
}) {
  const isTech = node.kind === "tech";
  // Contextos: trabalho = esfera sólida; projeto no ar = sólida maior; estudo = wireframe.
  const solid = isTech || node.contextKind !== "study";
  const color =
    state === "dim" ? palette.line : isTech ? (state === "idle" ? palette.muted : palette.ink) : palette.ink;
  const scale = state === "active" ? 1.6 : state === "linked" ? 1.3 : 1;
  const r = isTech ? 0.06 : node.contextKind === "live" ? 0.17 : 0.14;

  return (
    <group position={node.pos}>
      <mesh scale={scale} raycast={() => null}>
        <sphereGeometry args={[r, 24, 24]} />
        <meshBasicMaterial color={color} wireframe={!solid} />
      </mesh>
      {/* Área de interação invisível, bem maior que a esfera visível */}
      <mesh
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        onHover(node.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "";
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(node);
      }}
    >
        <sphereGeometry args={[isTech ? 0.2 : 0.32, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

/* ---------- Arestas ---------- */

function Edges({ nodes, active, palette }: { nodes: GraphNode[]; active: string | null; palette: Palette }) {
  const { base, hot } = useMemo(() => {
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const b: number[] = [];
    const h: number[] = [];
    nodes
      .filter((n) => n.kind === "context")
      .forEach((p) => {
        p.links.forEach((tid) => {
          const t = byId.get(tid);
          if (!t) return;
          const seg = [...p.pos, ...t.pos];
          if (active && (active === p.id || active === t.id)) h.push(...seg);
          else b.push(...seg);
        });
      });
    return { base: new Float32Array(b), hot: new Float32Array(h) };
  }, [nodes, active]);

  return (
    <>
      <lineSegments key={`b-${active}`}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[base, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={palette.line} transparent opacity={active ? 0.15 : 0.45} />
      </lineSegments>
      {hot.length > 0 && (
        <lineSegments key={`h-${active}`}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[hot, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={palette.ink} />
        </lineSegments>
      )}
    </>
  );
}

/* ---------- Projeção dos rótulos (DOM fora do canvas) ---------- */

function LabelProjector({
  nodes,
  group,
  getLabel,
  states,
}: {
  nodes: GraphNode[];
  group: MutableRefObject<THREE.Group | null>;
  getLabel: (id: string) => HTMLDivElement | null;
  states: MutableRefObject<Record<string, NodeState>>;
}) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  const camDir = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!group.current) return;
    camDir.copy(camera.position).normalize();
    for (const n of nodes) {
      const el = getLabel(n.id);
      if (!el) continue;
      v.set(n.pos[0], n.pos[1], n.pos[2]).applyMatrix4(group.current.matrixWorld);
      // 0 = atrás da esfera, 1 = de frente para a câmera
      const depth = THREE.MathUtils.clamp((v.dot(camDir) + OUTER_R) / (OUTER_R * 2), 0, 1);
      v.project(camera);
      const x = ((v.x + 1) / 2) * size.width;
      const y = ((1 - v.y) / 2) * size.height;
      const offset = n.kind === "tech" ? 8 : 14;
      el.style.transform = `translate3d(${x}px, ${y - offset}px, 0) translate(-50%, -100%)`;
      const st = states.current[n.id] ?? "idle";
      const idle = n.kind === "tech" ? 0.08 + depth * depth * 0.62 : 0.35 + depth * 0.65;
      el.style.opacity = String(st === "dim" ? (n.kind === "tech" ? 0.04 : 0.15) : st === "idle" ? idle : 1);
      el.style.zIndex = String(st === "active" ? 1000 : Math.round(depth * 100));
    }
  });

  return null;
}

/* ---------- Cena ---------- */

export default function Scene({
  nodes,
  active,
  onHover,
  onSelect,
}: {
  nodes: GraphNode[];
  active: string | null;
  onHover: (id: string | null) => void;
  onSelect: (node: GraphNode) => void;
}) {
  const palette = usePalette();
  // A cena só renderiza no cliente (ssr: false), então matchMedia está disponível.
  const [reduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const group = useRef<THREE.Group | null>(null);
  const labels = useRef<Record<string, HTMLDivElement | null>>({});
  const states = useRef<Record<string, NodeState>>({});
  const getLabel = (id: string) => labels.current[id] ?? null;

  const linked = useMemo(() => {
    if (!active) return new Set<string>();
    return new Set(nodes.find((x) => x.id === active)?.links ?? []);
  }, [active, nodes]);

  const stateOf = (id: string): NodeState =>
    !active ? "idle" : id === active ? "active" : linked.has(id) ? "linked" : "dim";

  useEffect(() => {
    states.current = Object.fromEntries(nodes.map((n) => [n.id, stateOf(n.id)]));
  });

  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0.5, 10.4], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onPointerMissed={() => onHover(null)}
      >
        <group ref={group} rotation={[0.25, 0, 0]}>
          <Edges nodes={nodes} active={active} palette={palette} />
          {nodes.map((n) => (
            <Node key={n.id} node={n} palette={palette} state={stateOf(n.id)} onHover={onHover} onSelect={onSelect} />
          ))}
        </group>
        <LabelProjector nodes={nodes} group={group} getLabel={getLabel} states={states} />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={!reduced && !active}
          autoRotateSpeed={0.6}
          rotateSpeed={0.6}
          enableDamping
        />
      </Canvas>

      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {nodes.map((n) => {
          const st = stateOf(n.id);
          return (
            <div
              key={n.id}
              ref={(el) => {
                labels.current[n.id] = el;
              }}
              className={`absolute left-0 top-0 whitespace-nowrap will-change-transform select-none ${
                n.kind === "context"
                  ? "rounded-full border border-pill-border bg-pill-bg px-2 py-0.5 text-[11.5px] font-semibold tracking-tight text-primary backdrop-blur-sm"
                  : `text-[10.5px] font-medium ${st === "active" || st === "linked" ? "text-primary" : "text-secondary"}`
              }`}
              style={{ opacity: 0 }}
            >
              {n.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
