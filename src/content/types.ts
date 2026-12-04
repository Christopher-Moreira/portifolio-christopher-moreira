import type { TechGroup } from "./shared";

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";
export const hasLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export type Project = {
  slug: string;
  status: "production" | "live";
  category: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  glyph: string;
  wide?: boolean;
  facts?: string[];
};

export type Role = {
  period: string;
  title: string;
  company: string;
  place: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
};

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  href?: string;
  files?: { label: string; href: string }[];
  group?: "events" | "uni" | "corp";
};

export type Dictionary = {
  meta: { title: string; description: string; ogLocale: string };
  nav: { projects: string; career: string; stack: string; certs: string; community: string; faq: string; cta: string; themeLabel: string };
  hero: { badge: string; titleA: string; titleB: string; lead: string; seeProjects: string; worksWith: string; portrait: { alt: string; showPhoto: string; showAscii: string } };
  copy: { copy: string; copied: string; send: string };
  projects: {
    eyebrow: string;
    title: string;
    lead: string;
    seeGithub: string;
    statusProduction: string;
    statusLive: string;
    items: Project[];
  };
  career: {
    eyebrow: string;
    title: string;
    lead: string;
    now: string;
    stats: { value: string; label: string }[];
    roles: Role[];
    educationTitle: string;
    education: { title: string; school: string; period: string; detail: string; file?: { label: string; href: string } }[];
    languagesTitle: string;
    languages: string[];
  };
  graph: {
    eyebrow: string;
    title: string;
    lead: string;
    hint: string;
    legendWork: string;
    legendLive: string;
    legendStudy: string;
    legendTech: string;
    usedIn: string;
    builtWith: string;
    noContext: string;
    open: string;
    allTitle: string;
    groups: Record<TechGroup, string>;
  };
  certs: {
    eyebrow: string;
    title: string;
    lead: string;
    featuredTitle: string;
    featured: Certificate[];
    otherTitle: string;
    other: Certificate[];
    open: string;
    expires: string;
    coursesToggle: string;
    tabs: { events: string; uni: string; corp: string };
    hours: string;
  };
  community: {
    eyebrow: string;
    title: string;
    lead: string;
    workshopsTitle: string;
    workshops: { date: string; title: string; place: string; body: string }[];
    articlesTitle: string;
    articles: { date: string; title: string; body: string; href: string; lang: string }[];
    read: string;
  };
  services: { eyebrow: string; badge: string; title: string; lead: string; items: { title: string; body: string }[] };
  faq: { eyebrow: string; title: string; lead: string; items: { q: string; a: string }[] };
  contact: { title: string; lead: string; email: string; secondary: string };
  footer: { location: string; tagline: string; navTitle: string; linksTitle: string; langTitle: string };
};
