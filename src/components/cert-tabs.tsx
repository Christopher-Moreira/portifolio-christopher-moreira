"use client";

import { useId, useState } from "react";
import type { Certificate } from "@/content/types";
import type { Course } from "@/content/sicoob-courses";
import { ArrowUpRight } from "./icons";

// Abas segmentadas no estilo do seletor de clientes do design-extractor
// (Claude Code | claude.ai | Codex …): uma pílula clara marca a aba ativa.

type Group = { key: string; label: string; count: number; items: Certificate[]; courses?: Course[] };

const ext = { target: "_blank", rel: "noopener noreferrer" };

export function CertTabs({ groups }: { groups: Group[] }) {
  const [active, setActive] = useState(groups[0]?.key);
  const id = useId();
  const current = groups.find((g) => g.key === active) ?? groups[0];

  return (
    <div>
      <div role="tablist" aria-label="Certificados" className="flex gap-1 overflow-x-auto rounded-full border border-border-subtle bg-panel p-1 [scrollbar-width:none]">
        {groups.map((g) => {
          const on = g.key === current.key;
          return (
            <button
              key={g.key}
              type="button"
              role="tab"
              id={`${id}-${g.key}`}
              aria-selected={on}
              aria-controls={`${id}-panel`}
              onClick={() => setActive(g.key)}
              className={`flex-1 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong ${
                on ? "bg-primary text-page" : "text-muted hover:text-secondary"
              }`}
            >
              {g.label} <span className={`ml-1 font-mono text-xs tabular-nums ${on ? "opacity-70" : ""}`}>{g.count}</span>
            </button>
          );
        })}
      </div>

      <div key={current.key} id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${current.key}`} className="tab-panel mt-4">
        {current.items.length > 0 && (
          <ul className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-panel">
            {current.items.map((c) => (
              <li key={c.title} className="grid gap-1 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:px-7">
                <div>
                  <p className="text-sm font-semibold text-primary">
                    {c.href ? (
                      <a href={c.href} {...ext} className="underline-offset-4 hover:underline">
                        {c.title}
                      </a>
                    ) : (
                      c.title
                    )}
                  </p>
                  <p className="text-xs text-muted">{c.issuer}</p>
                  {c.files && (
                    <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                      {c.files.map((f) => (
                        <a key={f.href} href={f.href} {...ext} className="inline-flex items-center gap-0.5 font-medium text-secondary underline-offset-4 hover:text-primary hover:underline">
                          {f.label} <ArrowUpRight className="size-3" />
                        </a>
                      ))}
                    </p>
                  )}
                </div>
                <p className="font-mono text-xs tabular-nums text-muted sm:text-right">
                  {c.date} · {c.detail}
                </p>
              </li>
            ))}
          </ul>
        )}
        {current.courses && (
          <ul className="mt-3 grid gap-x-8 rounded-2xl border border-border-subtle bg-panel px-5 py-3 sm:grid-cols-2 sm:px-7 lg:grid-cols-3">
            {current.courses.map((c) => (
              <li key={c.href} className="flex items-baseline justify-between gap-3 border-b border-border-subtle/60 py-2 text-xs last:border-0">
                <a href={c.href} {...ext} className="min-w-0 text-secondary underline-offset-4 hover:text-primary hover:underline">
                  {c.title}
                </a>
                <span className="shrink-0 font-mono tabular-nums text-muted">
                  {c.date.slice(5, 7)}/{c.date.slice(0, 4)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
