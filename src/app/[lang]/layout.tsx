import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/dictionaries";
import { hasLocale, locales } from "@/content/types";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Domínio final do site. Na Vercel, defina NEXT_PUBLIC_SITE_URL se for outro.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://christophermoreiradev.com";

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  return {
    title: t.title,
    description: t.description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: `/${lang}`, languages: { "pt-BR": "/pt", en: "/en", "x-default": "/pt" } },
    openGraph: { title: t.title, description: t.description, type: "website", locale: t.ogLocale, url: `/${lang}` },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
  };
}

// Aplica o tema salvo (ou o do sistema) antes da pintura, para não piscar.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`;

// Esconde os blocos que entram com animação antes da primeira pintura. Se o JS da
// página não assumir em 3 s (erro, rede lenta), tudo volta a aparecer.
const revealScript = `(function(){try{if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var r=document.documentElement;r.classList.add('reveal-ready');setTimeout(function(){if(!r.dataset.revealOn)r.classList.remove('reveal-ready')},3000)}catch(e){}})()`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang === "pt" ? "pt-BR" : "en"}
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans">{children}</body>
    </html>
  );
}
