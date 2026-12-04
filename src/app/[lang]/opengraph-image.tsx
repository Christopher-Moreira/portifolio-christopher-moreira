import { ImageResponse } from "next/og";
import { getDictionary } from "@/content/dictionaries";
import { hasLocale } from "@/content/types";

export const alt = "Christopher Moreira · AI Engineer · Full Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const d = getDictionary(hasLocale(lang) ? lang : "pt");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#fafafa",
          color: "#0a0a0a",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontWeight: 600 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: "#0a0a0a" }} />
          christophermoreiradev.com
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{d.hero.titleA}</div>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -3, lineHeight: 1, color: "#525252" }}>{d.hero.titleB}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#525252" }}>{`${d.career.stats[0].value} ${d.career.stats[0].label} · Python · TypeScript · React · AWS`}</div>
      </div>
    ),
    size,
  );
}
