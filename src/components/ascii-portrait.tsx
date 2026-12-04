"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { portrait } from "@/content/portrait";

// Retrato em ASCII gerado da foto de perfil. Monta linha a linha quando a
// página carrega, embaralha alguns caracteres perto do cursor e, ao clicar,
// troca para a foto de verdade.

type Labels = { alt: string; showPhoto: string; showAscii: string };

const RAMP = ".,:;-=+*#%@";
const CHAR_W = 0.6; // largura de um caractere da Geist Mono, em em
const LINE_H = CHAR_W / 0.55; // a grade foi gerada com célula de proporção 0,55

type Hot = { r: number; c: number; seed: number } | null;

function scramble(lines: string[], hot: Hot) {
  if (!hot) return lines;
  return lines.map((line, r) => {
    const dr = Math.abs(r - hot.r);
    if (dr > 2) return line;
    const reach = 5 - dr * 1.5;
    let out = "";
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      if (ch !== " " && Math.abs(c - hot.c) <= reach) {
        out += RAMP[(c * 7 + r * 13 + hot.seed) % RAMP.length];
      } else {
        out += ch;
      }
    }
    return out;
  });
}

function Grid({ lines, hot, className }: { lines: string[]; hot: Hot; className: string }) {
  const shown = scramble(lines, hot);
  return (
    <pre aria-hidden className={`ascii-grid ${className}`}>
      {shown.map((line, i) => (
        <span key={i} className="ascii-line" style={{ "--i": i } as CSSProperties}>
          {line || " "}
        </span>
      ))}
    </pre>
  );
}

export function AsciiPortrait({ labels }: { labels: Labels }) {
  const [photo, setPhoto] = useState(false);
  const [hot, setHot] = useState<Hot>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const still = useRef(false);

  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => clearTimeout(timer.current);
  }, []);

  function onMove(e: PointerEvent<HTMLButtonElement>) {
    if (still.current || photo || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const c = Math.floor(((e.clientX - box.left) / box.width) * portrait.cols);
    const r = Math.floor(((e.clientY - box.top) / box.height) * portrait.rows);
    setHot({ r, c, seed: Math.floor(Math.random() * 97) });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHot(null), 260);
  }

  return (
    <button
      type="button"
      onClick={() => setPhoto((p) => !p)}
      onPointerMove={onMove}
      onPointerLeave={() => setHot(null)}
      aria-pressed={photo}
      aria-label={photo ? labels.showAscii : labels.showPhoto}
      title={photo ? labels.showAscii : labels.showPhoto}
      className="ascii-portrait group relative block w-full cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong"
      style={{ aspectRatio: portrait.aspect, "--cols": portrait.cols, "--cw": CHAR_W, "--lh": LINE_H } as CSSProperties}
    >
      <span role="img" aria-label={labels.alt} className={`absolute inset-0 transition-opacity duration-500 ${photo ? "opacity-0" : "opacity-100"}`}>
        <Grid lines={portrait.dark} hot={hot} className="hidden text-primary/85 dark:block" />
        <Grid lines={portrait.light} hot={hot} className="block text-primary/90 dark:hidden" />
      </span>
      <Image
        src="/christopher.webp"
        alt={photo ? labels.alt : ""}
        width={560}
        height={520}
        priority={false}
        className={`absolute inset-0 h-full w-full object-contain grayscale transition-opacity duration-500 ${photo ? "opacity-100" : "opacity-0"}`}
      />
    </button>
  );
}
