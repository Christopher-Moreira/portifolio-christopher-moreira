"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { contexts, techs } from "@/content/shared";
import type { Dictionary } from "@/content/types";
import { ArrowUpRight } from "../icons";
import { buildGraph, type GraphNode } from "./graph";

const Scene = dynamic(() => import("./scene"), { ssr: false });

export function StackGraph({ t }: { t: Dictionary["graph"] }) {
  const nodes = useMemo(() => buildGraph(techs, contexts), []);
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const activeId = hover ?? pinned;
  const active = activeId ? byId.get(activeId) : undefined;

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="relative h-[440px] overflow-hidden rounded-2xl border border-border-subtle bg-panel sm:h-[560px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(circle at center, #000 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(circle at center, #000 20%, transparent 70%)",
          }}
        />
        <Scene nodes={nodes} active={activeId} onHover={setHover} onSelect={(n) => setPinned((c) => (c === n.id ? null : n.id))} />
        <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-pill-border bg-pill-bg px-3 py-1 text-[11px] font-medium text-muted backdrop-blur-sm">
          {t.hint}
        </p>
      </div>

      <aside className="flex flex-col gap-4">
        <div className="min-h-[200px] rounded-2xl border border-border-subtle bg-panel p-5" aria-live="polite">
          {active ? <NodeDetails node={active} byId={byId} t={t} /> : <p className="text-sm leading-relaxed text-muted">{t.lead}</p>}
        </div>
        <ul className="flex flex-col gap-2.5 rounded-2xl border border-border-subtle bg-panel p-5 text-sm text-secondary">
          <li className="flex items-center gap-3">
            <span className="size-3 rounded-full bg-primary" /> {t.legendWork}
          </li>
          <li className="flex items-center gap-3">
            <span className="size-3.5 rounded-full bg-primary ring-2 ring-border-strong ring-offset-2 ring-offset-panel" /> {t.legendLive}
          </li>
          <li className="flex items-center gap-3">
            <span className="size-3 rounded-full border border-primary" /> {t.legendStudy}
          </li>
          <li className="flex items-center gap-3">
            <span className="ml-1 size-1.5 rounded-full bg-muted" /> {t.legendTech} · {techs.length}
          </li>
        </ul>
      </aside>

      {/* Alternativa acessível ao canvas */}
      <ul className="sr-only">
        {contexts.map((c) => (
          <li key={c.id}>
            {c.label}: {c.tech.map((id) => byId.get(id)?.label).join(", ")}
          </li>
        ))}
      </ul>
    </div>
  );
}

function NodeDetails({ node, byId, t }: { node: GraphNode; byId: Map<string, GraphNode>; t: Dictionary["graph"] }) {
  const isTech = node.kind === "tech";
  const kindLabel = isTech
    ? t.groups[node.group ?? "lang"]
    : node.contextKind === "live"
      ? t.legendLive
      : node.contextKind === "study"
        ? t.legendStudy
        : t.legendWork;

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">{kindLabel}</p>
      <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-primary">{node.label}</h3>
      <p className="mt-3 text-xs font-medium text-muted">
        {isTech ? (node.links.length ? t.usedIn : t.noContext) : `${t.builtWith} · ${node.links.length}`}
      </p>
      <div className="mt-2 flex max-h-[220px] flex-wrap gap-1.5 overflow-y-auto">
        {node.links.map((id) => (
          <span key={id} className="rounded-full border border-border-subtle bg-elevated px-2.5 py-0.5 text-[11px] font-medium text-secondary">
            {byId.get(id)?.label}
          </span>
        ))}
      </div>
      {node.href && (
        <a
          href={node.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4"
        >
          {t.open} <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
