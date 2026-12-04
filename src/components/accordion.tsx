"use client";

import { useId, useState } from "react";
import { Chevron } from "./icons";

export function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div
      data-open={open}
      className="overflow-hidden rounded-2xl border border-border-subtle bg-panel"
    >
      <h3 className="m-0 text-base font-medium">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-start font-medium text-primary transition-opacity duration-150 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-strong"
        >
          {q}
          <Chevron
            className={`shrink-0 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      <div className="acc-body" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`}>
        <div className="acc-inner">
          <p className="acc-answer px-5 pb-4 leading-relaxed text-secondary">{a}</p>
        </div>
      </div>
    </div>
  );
}
