import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { AccordionItem } from "@/components/accordion";
import { CopyEmail } from "@/components/copy-email";
import { ArrowRight, ArrowUpRight, GitHub, LinkedIn } from "@/components/icons";
import { AsciiPortrait } from "@/components/ascii-portrait";
import { CertTabs } from "@/components/cert-tabs";
import { LangSwitch } from "@/components/lang-switch";
import { ProjectArt } from "@/components/project-art";
import { Reveal } from "@/components/reveal";
import { StackGraph } from "@/components/stack-graph";
import { ThemeToggle } from "@/components/theme-toggle";
import { getDictionary } from "@/content/dictionaries";
import { coreStack, profile, techs, type TechGroup } from "@/content/shared";
import { sicoobCourses } from "@/content/sicoob-courses";
import { hasLocale, type Dictionary, type Locale } from "@/content/types";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong focus-visible:ring-offset-2 focus-visible:ring-offset-page";
const btnBase = `inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border font-semibold transition ${focusRing}`;
const btnPrimary = `${btnBase} border-transparent bg-primary text-page hover:opacity-90`;
const btnPill = `${btnBase} border-pill-border bg-pill-bg font-medium text-secondary backdrop-blur-sm hover:text-primary`;
const ext = { target: "_blank", rel: "noopener noreferrer" };

const h2Style: CSSProperties = { fontSize: "clamp(1.5rem, 4vw, 2.25rem)", letterSpacing: "-0.04em" };

function rise(delay: number, distance = 16): CSSProperties {
  return { "--d": `${delay}ms`, "--rise": `${distance}px` } as CSSProperties;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-widest text-muted">{children}</p>;
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border-subtle bg-elevated px-2.5 py-0.5 text-[11px] font-medium text-secondary">
      {children}
    </span>
  );
}

function Logo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      <rect className="logo-sq logo-sq-a" x="2" y="2" width="12" height="12" rx="3" fill="currentColor" />
      <rect className="logo-sq logo-sq-b" x="10" y="10" width="12" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/* ---------------------------------------------------------------- */

function Nav({ t, lang }: { t: Dictionary["nav"]; lang: Locale }) {
  const links = [
    [t.projects, "#projetos"],
    [t.career, "#carreira"],
    [t.stack, "#stack"],
    [t.certs, "#certificados"],
    [t.community, "#comunidade"],
    [t.faq, "#faq"],
  ];
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border-subtle/60 bg-page/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <a href="#" className={`group flex min-w-0 items-center gap-2.5 rounded-md text-primary ${focusRing}`}>
          <Logo />
          <span className="hidden truncate text-sm font-semibold tracking-tight min-[420px]:inline sm:text-base">
            {profile.name}
          </span>
        </a>
        <div className="hidden items-center lg:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`rounded-md px-3 py-2 text-sm font-medium text-secondary transition-colors hover:text-primary active:opacity-80 ${focusRing}`}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <LangSwitch current={lang} />
          <ThemeToggle label={t.themeLabel} />
          <a href="#contato" className={`${btnPrimary} hidden px-4 py-2 text-sm sm:inline-flex`}>
            {t.cta}
          </a>
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto border-t border-border-subtle/60 px-2 py-1.5 [scrollbar-width:none] lg:hidden">
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] font-medium text-secondary transition-colors hover:text-primary ${focusRing}`}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function Hero({ d }: { d: Dictionary }) {
  return (
    <section className="px-4 pb-10 pt-10 text-center sm:px-6 sm:pb-14 sm:pt-16 lg:pt-20">
      <div className="mx-auto grid max-w-[1100px] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12 lg:text-left">
      <div className="rise mx-auto w-[min(78vw,300px)] lg:order-2 lg:w-full" style={rise(0, 10)}>
        <AsciiPortrait labels={d.hero.portrait} />
      </div>
      <div className="lg:order-1">
      <div>
        <div className="rise mb-8 flex justify-center lg:justify-start" style={rise(0, 12)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-pill-border bg-pill-bg px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="relative inline-flex size-2 rounded-full bg-positive" />
            </span>
            <span className="text-[13px] font-medium leading-none text-secondary">{d.hero.badge}</span>
          </span>
        </div>
        <h1
          className="rise text-balance text-[clamp(2.25rem,8.5vw+0.35rem,5rem)] font-bold leading-[0.95] text-primary lg:text-[3.9rem] xl:text-[4.3rem]"
          style={{ ...rise(80), letterSpacing: "-0.05em" }}
        >
          {d.hero.titleA}
          <br className="hidden sm:block" /> {d.hero.titleB}
        </h1>
        <p
          className="rise mx-auto mt-5 max-w-xl leading-[1.35] text-secondary lg:mx-0"
          style={{ ...rise(160), fontSize: "clamp(16px, 2vw, 20px)", letterSpacing: "-0.02em" }}
        >
          {d.hero.lead}
        </p>
      </div>
      <div className="rise mt-10 lg:max-w-[600px]" style={rise(240, 18)}>
        <CopyEmail email={profile.email} labels={d.copy} />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
          <a href={profile.links.github} {...ext} className={`${btnPill} px-4 py-2 text-sm`}>
            <GitHub /> GitHub
          </a>
          <a href={profile.links.linkedin} {...ext} className={`${btnPill} px-4 py-2 text-sm`}>
            <LinkedIn /> LinkedIn
          </a>
          <a href="#projetos" className={`${btnPill} px-4 py-2 text-sm`}>
            {d.hero.seeProjects} <ArrowRight />
          </a>
        </div>
      </div>
      </div>
      </div>
      <div className="rise mx-auto mt-14 flex max-w-[1100px] flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-border-subtle pt-5" style={rise(320, 10)}>
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{d.hero.worksWith}</span>
        {coreStack.map((x) => (
          <span key={x} className="text-sm font-medium text-secondary">
            {x}
          </span>
        ))}
      </div>
    </section>
  );
}

function Projects({ t }: { t: Dictionary["projects"] }) {
  return (
    <section id="projetos" className="section scroll-mt-28 lg:scroll-mt-20">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div className="col-span-full mb-4 flex items-end justify-between gap-4 sm:gap-6">
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 className="mt-3 font-bold leading-[1.1] text-primary" style={h2Style}>
              {t.title}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-secondary">{t.lead}</p>
          </div>
          <a href={profile.links.github} {...ext} className={`${btnPill} hidden px-4 py-2 text-sm sm:inline-flex sm:px-5 sm:py-3`}>
            {t.seeGithub} <ArrowUpRight />
          </a>
        </div>
        {t.items.map((p) => {
          const Card = p.href ? "a" : "article";
          const linkProps = p.href ? { href: p.href, ...ext } : {};
          return (
            <Card
              key={p.slug}
              {...linkProps}
              data-reveal=""
              className={`group flex flex-col overflow-hidden rounded-lg border text-start ${p.wide ? "sm:col-span-2" : ""} ${p.href ? focusRing : ""}`}
              style={{ background: "var(--bg-panel)", borderColor: "var(--card-border)", boxShadow: "var(--card-shadow)" }}
            >
              <div className="relative">
                <ProjectArt glyph={p.glyph} wide={p.wide} />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-pill-border bg-pill-bg px-2.5 py-1 text-[11px] font-medium text-secondary backdrop-blur-sm">
                  <span className={`size-1.5 rounded-full ${p.status === "live" ? "bg-positive" : "bg-primary"}`} />
                  {p.status === "live" ? t.statusLive : t.statusProduction}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-4 py-3.5">
                <span className="mb-1.5 block truncate text-xs font-semibold uppercase tracking-widest text-muted">{p.category}</span>
                <h3 className="flex items-start justify-between gap-2 text-base font-semibold leading-tight tracking-[-0.02em] text-primary">
                  <span className={p.href ? "group-hover:underline" : ""}>{p.title}</span>
                  {p.href && <ArrowUpRight className="mt-0.5 shrink-0 text-muted transition-colors group-hover:text-primary" />}
                </h3>
                <p className={`mt-1.5 text-sm font-medium leading-snug text-muted ${p.wide ? "max-w-3xl" : ""}`}>{p.description}</p>
                {p.facts && (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                    {p.facts.map((f) => (
                      <li key={f} className="rounded-lg border border-border-subtle bg-elevated px-3 py-2 text-xs font-semibold leading-snug text-primary">
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {p.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

function Career({ t }: { t: Dictionary["career"] }) {
  return (
    <section id="carreira" className="section scroll-mt-28 lg:scroll-mt-20 px-4 sm:px-6">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-balance font-bold leading-[1.1] text-primary" style={h2Style}>
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">{t.lead}</p>
          <dl className="mt-8 grid max-w-md grid-cols-3 overflow-hidden rounded-2xl border border-border-subtle bg-panel">
            {t.stats.map((s, i) => (
              <div key={s.label} className={`p-4 ${i > 0 ? "border-l border-border-subtle" : ""}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-mono text-xl font-semibold tabular-nums tracking-tight text-primary">{s.value}</dd>
                <dd className="mt-0.5 text-xs leading-snug text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid max-w-md gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.educationTitle}</p>
              <ul className="mt-2 grid gap-4">
                {t.education.map((e) => (
                  <li key={e.title}>
                    <p className="text-sm font-semibold text-primary">{e.title}</p>
                    <p className="text-xs text-muted">
                      {e.school} · <span className="font-mono tabular-nums">{e.period}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-secondary">{e.detail}</p>
                    {e.file && (
                      <a href={e.file.href} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-flex items-center gap-0.5 text-xs font-medium text-secondary underline-offset-4 hover:text-primary hover:underline">
                        {e.file.label} <ArrowUpRight className="size-3" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.languagesTitle}</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {t.languages.map((l) => (
                  <Tag key={l}>{l}</Tag>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <ol className="relative">
          {/* trilho vertical */}
          <span aria-hidden data-reveal="rail" className="absolute bottom-3 left-[7px] top-3 w-px bg-border-subtle" />
          {t.roles.map((r, i) => {
            const prev = t.roles[i - 1];
            const newCompany = !prev || prev.company !== r.company;
            return (
              <li key={`${r.company}-${r.title}`} data-reveal="" className={`relative pl-9 ${i > 0 ? (newCompany ? "pt-10" : "pt-6") : ""}`}>
                {newCompany && (
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">
                    {r.company} · {r.place}
                  </p>
                )}
                <div className="relative rounded-lg border border-border-subtle bg-panel p-5 transition-colors hover:border-border-strong">
                  <span
                    aria-hidden
                    className={`absolute -left-9 top-[22px] flex size-[15px] items-center justify-center rounded-full border ${
                      r.current ? "border-primary bg-primary" : "border-border-strong bg-page"
                    }`}
                  >
                    {r.current && <span className="size-[5px] rounded-full bg-page" />}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-base font-semibold leading-snug tracking-[-0.02em] text-primary">{r.title}</h3>
                    {r.current && (
                      <span className="inline-flex items-center rounded-full bg-primary px-1.5 py-px text-[10px] font-semibold uppercase tracking-[0.08em] text-page">
                        {t.now}
                      </span>
                    )}
                    <span className="ml-auto font-mono text-xs tabular-nums text-muted">{r.period}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">{r.summary}</p>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {r.highlights.map((h) => (
                      <li key={h} className="grid grid-cols-[12px_minmax(0,1fr)] gap-2 text-sm leading-relaxed text-secondary">
                        <span aria-hidden className="mt-[9px] h-px w-2.5 bg-border-strong" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {r.tech.map((x) => (
                      <Tag key={x}>{x}</Tag>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Stack({ d }: { d: Dictionary }) {
  return (
    <section id="stack" className="section scroll-mt-28 lg:scroll-mt-20 px-4 sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 max-w-2xl">
          <Eyebrow>{d.graph.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-balance font-bold leading-[1.1] text-primary" style={h2Style}>
            {d.graph.title}
          </h2>
        </div>
        <div data-reveal="">
          <StackGraph t={d.graph} />
        </div>
        <h3 className="mb-3 mt-10 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {d.graph.allTitle} · {techs.length}
        </h3>
        <div data-stagger="" className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-panel">
          {(Object.keys(d.graph.groups) as TechGroup[]).map((g) => (
            <div key={g} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-6 sm:px-7">
              <h4 className="w-44 shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{d.graph.groups[g]}</h4>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                {techs
                  .filter((x) => x.group === g)
                  .map((x) => (
                    <li key={x.id} className="text-sm font-medium text-secondary">
                      {x.label}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certs({ t }: { t: Dictionary["certs"] }) {
  return (
    <section id="certificados" className="section scroll-mt-28 lg:scroll-mt-20 px-4 sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div className="max-w-2xl">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-balance font-bold leading-[1.1] text-primary" style={h2Style}>
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">{t.lead}</p>
        </div>

        <h3 className="mb-3 mt-10 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.featuredTitle}</h3>
        <div data-stagger="" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.featured.map((c) => (
            <a
              key={c.title}
              href={c.href}
              {...ext}
              className={`group flex flex-col rounded-lg border p-5 transition-colors hover:border-border-strong ${focusRing}`}
              style={{ background: "var(--bg-panel)", borderColor: "var(--card-border)", boxShadow: "var(--card-shadow)" }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted">{c.issuer}</span>
                <span className="font-mono text-xs tabular-nums text-muted">{c.date}</span>
              </div>
              <h4 className="mt-3 text-base font-semibold leading-snug tracking-[-0.02em] text-primary group-hover:underline">{c.title}</h4>
              <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs">
                <span className="text-muted">
                  {t.expires} <span className="font-mono tabular-nums">{c.detail}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-secondary group-hover:text-primary">
                  {t.open} <ArrowUpRight />
                </span>
              </div>
            </a>
          ))}
        </div>

        <h3 className="mb-3 mt-10 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.otherTitle}</h3>
        <div data-reveal="">
          <CertTabs
            groups={(["events", "uni", "corp"] as const).map((g) => {
              const items = t.other.filter((c) => c.group === g);
              const courses = g === "corp" ? sicoobCourses : undefined;
              return {
                key: g,
                label: t.tabs[g],
                count: courses ? courses.length : items.reduce((n, c) => n + (c.files?.length ?? 1), 0),
                items,
                courses,
              };
            })}
          />
        </div>
      </div>
    </section>
  );
}

function Community({ t }: { t: Dictionary["community"] }) {
  return (
    <section id="comunidade" className="section scroll-mt-28 lg:scroll-mt-20 px-4 sm:px-6">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-balance font-bold leading-[1.1] text-primary" style={h2Style}>
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">{t.lead}</p>
        </div>
        <div className="grid gap-10">
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.workshopsTitle}</h3>
            <ol data-stagger="" className="flex flex-col gap-3">
              {t.workshops.map((w) => (
                <li key={w.title} className="rounded-lg border border-border-subtle bg-panel p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-muted">{w.place}</span>
                    <span className="font-mono text-xs tabular-nums text-muted">{w.date}</span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold leading-snug tracking-[-0.02em] text-primary">{w.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-secondary">{w.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.articlesTitle}</h3>
            <ul data-stagger="" className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-panel">
              {t.articles.map((a) => (
                <li key={a.href}>
                  <a href={a.href} {...ext} className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 px-5 py-4 sm:px-6">
                    <div>
                      <p className="font-mono text-xs tabular-nums text-muted">
                        {a.date} · {a.lang}
                      </p>
                      <h4 className="mt-1 text-sm font-semibold leading-snug text-primary group-hover:underline">{a.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-secondary">{a.body}</p>
                    </div>
                    <ArrowUpRight className="mt-1 text-muted transition-colors group-hover:text-primary" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ t }: { t: Dictionary["services"] }) {
  return (
    <section id="servicos" className="section scroll-mt-28 lg:scroll-mt-20 px-4 sm:px-6">
      <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-2 md:gap-16">
        <div className="max-w-xl">
          <div className="flex items-center gap-2">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <span className="inline-flex items-center rounded-full bg-primary px-1.5 py-px text-[10px] font-semibold uppercase tracking-[0.08em] text-page">
              {t.badge}
            </span>
          </div>
          <h2 className="mt-3 text-balance font-bold leading-[1.1] text-primary" style={h2Style}>
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">{t.lead}</p>
        </div>
        <ol data-stagger="" className="flex flex-col">
          {t.items.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 border-t border-border-subtle py-5 first:border-t-0 first:pt-0">
              <span className="pt-0.5 font-mono text-xs tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-base font-semibold leading-snug text-primary">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-secondary">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section id="faq" className="section scroll-mt-28 lg:scroll-mt-20 px-4 sm:px-6">
      <div className="mx-auto grid max-w-[820px] gap-8">
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 font-bold leading-[1.1] text-primary" style={h2Style}>
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">{t.lead}</p>
        </div>
        <div data-stagger="" className="space-y-3">
          {t.items.map((f) => (
            <AccordionItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ t }: { t: Dictionary["contact"] }) {
  return (
    <section id="contato" className="section scroll-mt-28 lg:scroll-mt-20 px-4 sm:px-6">
      <div data-reveal="" className="mx-auto max-w-[640px] rounded-2xl">
        <div className="rounded-2xl border border-border-subtle bg-panel px-6 py-12 text-center sm:px-12 sm:py-16">
          <h2
            className="text-balance font-bold leading-[1.1] text-primary"
            style={{ fontSize: "clamp(1.5rem, 4.5vw + 0.25rem, 2.5rem)", letterSpacing: "-0.04em" }}
          >
            {t.title}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-secondary">{t.lead}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <a href={`mailto:${profile.email}`} className={`${btnPrimary} px-5 py-2.5 text-sm`}>
              {t.email} <ArrowRight />
            </a>
            <a href="#projetos" className={`${btnPill} px-5 py-2.5 text-sm`}>
              {t.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ d, lang }: { d: Dictionary; lang: Locale }) {
  const t = d.footer;
  const col = "text-[11px] font-semibold uppercase tracking-[0.16em] text-muted";
  const link = "text-sm text-secondary transition-colors hover:text-primary";
  const nav = [
    [d.nav.projects, "#projetos"],
    [d.nav.career, "#carreira"],
    [d.nav.stack, "#stack"],
    [d.nav.certs, "#certificados"],
    [d.nav.community, "#comunidade"],
    [d.nav.faq, "#faq"],
  ];
  return (
    <footer className="mt-auto border-t bg-sunken" style={{ borderColor: "var(--footer-border)", boxShadow: "var(--footer-shadow)" }}>
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div className="max-w-sm">
          <p className="flex items-center gap-2.5 font-semibold tracking-tight text-primary">
            <Logo /> {profile.name}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-secondary">{t.tagline}</p>
          <a
            href={`mailto:${profile.email}`}
            className={`mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3 py-1.5 text-xs text-secondary transition-colors hover:text-primary ${focusRing}`}
          >
            <span className="truncate">{profile.email}</span>
          </a>
        </div>
        <div>
          <p className={col}>{t.navTitle}</p>
          <ul className="mt-3 grid gap-2">
            {nav.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={link}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={col}>{t.linksTitle}</p>
          <ul className="mt-3 grid gap-2">
            <li><a href={profile.links.github} {...ext} className={link}>GitHub</a></li>
            <li><a href={profile.links.linkedin} {...ext} className={link}>LinkedIn</a></li>
            <li><a href={profile.links.medium} {...ext} className={link}>Medium</a></li>
          </ul>
        </div>
        <div>
          <p className={col}>{t.langTitle}</p>
          {/* Navegação completa de propósito (como no LangSwitch): preserva o tema. */}
          {/* eslint-disable @next/next/no-html-link-for-pages */}
          <ul className="mt-3 grid gap-2">
            <li><a href="/pt" hrefLang="pt" className={`${link} ${lang === "pt" ? "text-primary" : ""}`}>Português</a></li>
            <li><a href="/en" hrefLang="en" className={`${link} ${lang === "en" ? "text-primary" : ""}`}>English</a></li>
          </ul>
          {/* eslint-enable @next/next/no-html-link-for-pages */}
        </div>
      </div>
      <div className="border-t" style={{ borderColor: "var(--footer-border)" }}>
        <p className="mx-auto max-w-[1440px] px-4 py-5 text-xs text-muted sm:px-6">
          © 2026 {profile.name} · {t.location}
        </p>
      </div>
    </footer>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);

  return (
    <>
      <Reveal />
      <Nav t={d.nav} lang={lang} />
      <main className="flex-1">
        <div className="grid-fade-top">
          <Hero d={d} />
        </div>
        <Projects t={d.projects} />
        <Career t={d.career} />
        <Stack d={d} />
        <Certs t={d.certs} />
        <Community t={d.community} />
        <Services t={d.services} />
        <Faq t={d.faq} />
        <Contact t={d.contact} />
      </main>
      <Footer d={d} lang={lang} />
    </>
  );
}
