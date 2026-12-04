"use client";

import { locales, type Locale } from "@/content/types";

export function LangSwitch({ current }: { current: Locale }) {
  return (
    <div
      role="group"
      aria-label="Language / Idioma"
      className="inline-flex h-9 items-center rounded-full border border-border-subtle bg-elevated p-0.5"
    >
      {locales.map((l) => {
        const active = l === current;
        return (
          // <a> em vez de <Link>: a troca de idioma troca o root layout, e a navegação
          // client-side recriava o <html> sem a classe .dark. Com navegação completa,
          // o script de tema do layout roda de novo antes da pintura.
          <a
            key={l}
            href={`/${l}`}
            hrefLang={l}
            aria-current={active ? "true" : undefined}
            onClick={() => {
              document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={`inline-flex h-full items-center rounded-full px-2.5 text-xs font-semibold uppercase tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong ${
              active ? "bg-primary text-page" : "text-muted hover:text-secondary"
            }`}
          >
            {l}
          </a>
        );
      })}
    </div>
  );
}
