"use client";

import { useEffect } from "react";

// Entradas no scroll, no ritmo da galeria do Figma: cada bloco aparece quando
// chega na tela, e os que chegam juntos entram em sequência (70 ms entre eles).
// Os desenhos dos cards (svg[data-draw]) se constroem traço a traço.

const TARGETS = "[data-reveal], [data-stagger] > *, .section div:has(> h2)";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const STEP = 70;
const MAX_STEPS = 6;

type Shape = SVGGeometryElement & { style: CSSStyleDeclaration };

function prepareDrawing(svg: SVGSVGElement) {
  svg.querySelectorAll<Shape>("path, line, rect, circle, polyline").forEach((el) => {
    const filled = el.getAttribute("fill") === "currentColor";
    if (filled) {
      el.style.opacity = "0";
      return;
    }
    const len = Math.ceil(el.getTotalLength());
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
  });
}

function draw(svg: SVGSVGElement, delay: number) {
  const shapes = svg.querySelectorAll<Shape>("path, line, rect, circle, polyline");
  shapes.forEach((el, i) => {
    const d = delay + Math.min(i, 10) * 45;
    if (el.style.opacity === "0") {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: d + 300, easing: EASE, fill: "forwards" });
    } else {
      el.animate([{ strokeDashoffset: el.style.strokeDashoffset }, { strokeDashoffset: "0" }], {
        duration: 900,
        delay: d,
        easing: EASE,
        fill: "forwards",
      });
    }
  });
}

export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("reveal-ready")) return;
    root.dataset.revealOn = "1";

    const svgs = Array.from(document.querySelectorAll<SVGSVGElement>("svg[data-draw]"));
    svgs.forEach(prepareDrawing);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
        visible.forEach((el, i) => {
          const delay = Math.min(i, MAX_STEPS) * STEP;
          el.style.setProperty("--d", `${delay}ms`);
          el.dataset.shown = "";
          el.querySelectorAll<SVGSVGElement>("svg[data-draw]").forEach((svg) => draw(svg, delay + 250));
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    document.querySelectorAll(TARGETS).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
