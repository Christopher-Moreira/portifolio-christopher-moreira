"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, Mail } from "./icons";

type Labels = { copy: string; copied: string; send: string };

export function CopyEmail({ email, labels }: { email: string; labels: Labels }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div
      className="mx-auto flex max-w-[600px] items-center gap-2 rounded-full px-2 py-2 pl-4 sm:gap-3 sm:pl-5"
      style={{
        background: "var(--input-bg)",
        border: "1px solid var(--input-border)",
        boxShadow: "var(--input-shadow)",
      }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <Mail className="hidden shrink-0 text-muted min-[420px]:block" />
        <span className="min-w-0 break-all text-left text-[13px] leading-tight text-secondary min-[400px]:text-sm sm:text-base">{email}</span>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? labels.copied : labels.copy}
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-panel-2 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong"
      >
        {copied ? <Check className="text-positive" /> : <Copy />}
      </button>
      <a
        href={`mailto:${email}`}
        aria-label={labels.send}
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-page transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong focus-visible:ring-offset-2 focus-visible:ring-offset-page"
      >
        <ArrowRight />
      </a>
      <span role="status" className="sr-only">
        {copied ? labels.copied : ""}
      </span>
    </div>
  );
}
