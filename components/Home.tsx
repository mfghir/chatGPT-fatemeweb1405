"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MousePointer2, Figma, Search, PenTool, Layers, GitBranch, Dribbble } from "lucide-react";
import { useSite } from "./SiteContext";
import { useProjects } from "./useProjects";
import WorkCard from "./WorkCard";
import Reveal from "./Reveal";
import { DRIBBBLE_URL, bucketOf } from "./copy";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "./Decor";
import HeroShowcase from "./HeroShowcase";
import ContactForm from "./ContactForm";
import { Faq } from "./Faq";

const EXPERTISE_ICONS = { research: Search, design: PenTool, system: Layers, handoff: GitBranch } as const;

function MagneticButton({
  children,
  style,
  className,
  href,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  href: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setPos({ x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25 });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      style={{ ...style, transform: `translate(${pos.x}px, ${pos.y}px)`, transition: "transform .15s ease-out" }}
      className={className}
    >
      {children}
    </a>
  );
}

// 3D tilt card that follows the pointer — replaces the plain float animation on the hero mockup.
function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        setRot({ x: py * -10, y: px * 12 });
      }}
      onMouseLeave={() => setRot({ x: 0, y: 0 })}
      style={{ perspective: 1000 }}
    >
      <div style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`, transition: "transform .25s ease-out", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </div>
  );
}

export default function Home() {
  const { t, isDark } = useSite();
  const [spot, setSpot] = useState({ x: 50, y: 30 });
  const projects = useProjects();
  // Newest first (by id), so both the hero showcase and the featured-work
  // preview below lead with the latest work.
  const sortedByNewest = Array.isArray(projects)
    ? [...projects].sort((a, b) => {
        const na = Number(a.id);
        const nb = Number(b.id);
        return Number.isFinite(na) && Number.isFinite(nb) ? nb - na : String(b.id).localeCompare(String(a.id));
      })
    : [];
  const uiUxPicks = sortedByNewest.filter((p) => bucketOf(p.category) === "ui-ux");
  // Falls back to all projects if too few are in the UI/UX category — both the
  // slider and the preview grid need enough cards to be worth having.
  const latestDesignWork = uiUxPicks.length >= 3 ? uiUxPicks : sortedByNewest;
  const heroPicks = latestDesignWork.slice(0, 8);
  const preview = Array.isArray(projects) ? latestDesignWork.slice(0, 3) : null;

  return (
    <div onMouseMove={(e) => setSpot({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 })}>
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{ background: `radial-gradient(600px circle at ${spot.x}% ${spot.y}%, rgba(0,123,255,${isDark ? 0.1 : 0.07}), transparent 40%)` }}
      />


      {/* HERO — glassmorphism portfolio introduction */}
      <section className="relative isolate -mt-1 overflow-hidden bg-[linear-gradient(135deg,#62B8F7_0%,#48A8F0_48%,#82CCFA_100%)] px-4 py-8 sm:px-6 md:py-12">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#087BDA]/25 blur-3xl" />
        <div className={`relative mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border p-6 shadow-[0_30px_90px_rgba(12,75,130,0.22)] backdrop-blur-2xl sm:p-9 lg:rounded-[2rem] lg:p-12 ${isDark ? "border-white/15 bg-[#101827]/90 text-white" : "border-white/70 bg-white/[0.94] text-[#111827]"}`}>
          <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[#66B8F4]/15 blur-3xl" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="relative z-10">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className={`h-px w-8 ${isDark ? "bg-sky-400" : "bg-[#1687D9]"}`} />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-600">{t.eyebrow}</span>
                <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold ${isDark ? "border-emerald-300/20 bg-emerald-300/10 text-emerald-300" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
                  <span className="me-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />{t.badgeAvailable}
                </span>
              </div>

              <p className={`mb-3 text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-500"}`}>{t.hiPrefix}</p>
              <h1 className="mb-6 text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[1.12] tracking-[-0.055em]">
                <span className="block">{t.name}</span>
                <span className="mt-2 block text-[#1687D9]">UI<span className={isDark ? "text-white/30" : "text-slate-300"}>/</span>UX <span className={`align-middle text-[11px] font-semibold tracking-[0.2em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>DESIGNER</span></span>
              </h1>
              <p className={`mb-8 max-w-xl text-[15px] leading-[2] sm:text-base ${isDark ? "text-slate-300" : "text-slate-500"}`}>{t.tagline}</p>

              <div className="mb-8 flex flex-wrap items-center gap-3">
                <MagneticButton href="/contact" style={{ background: "#1687D9" }} className="glow inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition-all hover:-translate-y-0.5">
                  {t.ctaContact} <ArrowUpRight size={16} />
                </MagneticButton>
                <MagneticButton href="#work" className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${isDark ? "border-white/15 text-white hover:bg-white/5" : "border-slate-200 text-slate-700 hover:border-sky-300 hover:bg-sky-50"}`}>
                  {t.ctaWork} <ArrowUpRight size={15} className="text-[#1687D9]" />
                </MagneticButton>
              </div>

              <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-5 text-xs font-medium ${isDark ? "border-white/10 text-slate-300" : "border-slate-200 text-slate-500"}`}>
                <span className="inline-flex items-center gap-2"><Figma size={15} className="text-[#1687D9]" />{t.badgeTool}</span>
                <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{isDark ? "Available for collaboration" : "Independent designer · Tehran"}</span>
              </div>
            </div>

            <div className="relative mx-auto flex min-h-[330px] w-full max-w-[490px] items-center justify-center sm:min-h-[390px]" dir="ltr">
              <div className={`absolute left-[8%] top-[12%] h-56 w-56 rounded-full blur-3xl ${isDark ? "bg-sky-500/20" : "bg-sky-300/50"}`} />
              <div className={`absolute right-[8%] bottom-[8%] h-48 w-48 rounded-full blur-3xl ${isDark ? "bg-indigo-500/20" : "bg-indigo-200/60"}`} />

              <div className={`relative z-10 w-[ min(72%, 290px)] rounded-[2rem] border p-6 text-center shadow-[0_25px_70px_rgba(35,94,145,0.18)] backdrop-blur-xl ${isDark ? "border-white/15 bg-white/[0.08]" : "border-white/80 bg-white/75"}`}>
                <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full border-[6px] border-white/80 bg-[radial-gradient(circle_at_35%_25%,#BFE7FF_0%,#6CB8F0_42%,#2679C8_100%)] shadow-lg shadow-sky-900/10">
                  <span className="text-4xl font-black tracking-[-0.08em] text-white">FG</span>
                </div>
                <div className={`text-lg font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}>Fateme Ghafari</div>
                <div className="mt-1 text-xs font-medium tracking-[0.16em] text-sky-600">UI / UX DESIGNER</div>
                <div className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
                <div className={`mt-4 text-xs ${isDark ? "text-slate-300" : "text-slate-500"}`}>Designing useful digital experiences</div>
              </div>

              <div className={`absolute left-0 top-[10%] flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-xl backdrop-blur-xl ${isDark ? "border-white/15 bg-slate-900/80 text-white" : "border-white/80 bg-white/90 text-slate-700"}`}>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F1E9FF] text-[#8B5CF6]"><Figma size={16}/></span> Figma
              </div>
              <div className={`absolute right-0 top-[23%] flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-xl backdrop-blur-xl ${isDark ? "border-white/15 bg-slate-900/80 text-white" : "border-white/80 bg-white/90 text-slate-700"}`}>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sky-700"><Search size={15}/></span> User Research
              </div>
              <div className={`absolute left-[1%] bottom-[22%] flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-xl backdrop-blur-xl ${isDark ? "border-white/15 bg-slate-900/80 text-white" : "border-white/80 bg-white/90 text-slate-700"}`}>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-amber-600"><PenTool size={15}/></span> UI Design
              </div>
              <div className={`absolute right-[1%] bottom-[17%] flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-xl backdrop-blur-xl ${isDark ? "border-white/15 bg-slate-900/80 text-white" : "border-white/80 bg-white/90 text-slate-700"}`}>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700"><Layers size={15}/></span> Design Systems
              </div>
              <div className={`absolute bottom-[2%] left-1/2 -translate-x-1/2 rounded-full border px-4 py-2 text-[10px] font-bold tracking-[0.16em] shadow-lg ${isDark ? "border-white/15 bg-slate-900/80 text-slate-200" : "border-white/80 bg-white/90 text-slate-500"}`}>
                RESEARCH · DESIGN · PROTOTYPE
              </div>
              {heroPicks[0] && (
                <Link href={`/works/${heroPicks[0].id}`} className="absolute right-[4%] top-[1%] z-20 inline-flex max-w-[180px] items-center gap-1.5 rounded-full bg-[#1687D9] px-3 py-2 text-[10px] font-semibold text-white shadow-lg shadow-sky-500/25 transition-transform hover:-translate-y-1">
                  <span className="truncate">{heroPicks[0].title}</span><ArrowUpRight size={12} className="shrink-0"/>
                </Link>
              )}
            </div>
          </div>
        </div>
        <div className="relative mx-auto mt-5 flex max-w-6xl flex-wrap items-center justify-between gap-3 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 sm:text-[11px]">
          <span>Independent designer · Tehran</span>
          <a href="#work" className="inline-flex items-center gap-2 transition-opacity hover:opacity-75">Scroll to explore <span>↓</span></a>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden py-4 border-y border-border">
        <div className="marquee-track flex gap-10 whitespace-nowrap w-max">
          {[...t.marquee, ...t.marquee].map((s, i) => (
            <span key={i} className="text-sm font-semibold flex items-center gap-2 text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* EXPERTISE — concrete answer to "what does she actually do" */}
      <Reveal>
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-border">
          <SectionLabel index="01">{t.expertiseEyebrow}</SectionLabel>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-10 max-w-2xl">{t.expertiseTitle}</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {t.expertise.map((x, i) => {
              const Icon = EXPERTISE_ICONS[x.icon] || Search;
              return (
                <div key={i} className="group rounded-xl p-5 bg-card border border-border transition-transform hover:-translate-y-1">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-muted transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <div className="text-base font-bold mb-1.5">{x.t}</div>
                  <div className="text-sm leading-relaxed text-muted-foreground">{x.d}</div>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* SERVICES teaser — links to the full pricing/services page */}
      <Reveal>
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-border">
          <div className="flex items-end justify-between mb-6 flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <SectionLabel index="02">{t.servicesEyebrow}</SectionLabel>
              <h2 className="text-2xl md:text-3xl font-extrabold max-w-2xl mb-2">{t.servicesTitle}</h2>
              <p className="text-sm text-muted-foreground max-w-md">{t.servicesTeaser}</p>
            </div>
            <Link href="/services" className="text-sm font-semibold inline-flex items-center gap-1 shrink-0 text-primary">
              {t.seeServices} <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {t.services.map((service, i) => (
              <Link
                key={i}
                href="/services"
                className="group rounded-xl p-5 bg-card border border-border transition-all hover:-translate-y-1"
              >
                <h3 className="text-sm font-bold mb-2">{service.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground mb-3">{service.desc}</p>
                <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                  {t.seeServices} <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      {/* PROCESS */}
      <Reveal>
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-border relative overflow-hidden">
          <SectionLabel index="03">{t.processEyebrow}</SectionLabel>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-10 max-w-2xl">{t.processTitle}</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {t.process.map((p, i) => (
              <div
                key={i}
                className="rounded-xl p-4 bg-card border border-border transition-transform hover:-translate-y-1"
              >
                <div className="text-xs font-bold mb-2 text-primary">0{i + 1}</div>
                <div className="text-sm font-bold mb-1">{p.t}</div>
                <div className="text-xs leading-relaxed text-muted-foreground">{p.d}</div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* WORK PREVIEW — links to the dedicated /works page */}
      <Reveal>
        <section id="work" className="max-w-5xl mx-auto px-6 py-16 border-t border-border">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <SectionLabel index="04">{t.workEyebrow}</SectionLabel>
              <h2 className="text-2xl md:text-3xl font-extrabold max-w-2xl">{t.workTitle}</h2>
            </div>
            <Link href="/works" className="text-sm font-semibold inline-flex items-center gap-1 shrink-0 text-primary">
              {t.seeAll} <ArrowUpRight size={14} />
            </Link>
          </div>

          {preview === null && (
            <div className="grid md:grid-cols-3 gap-5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-border">
                  <div className="skeleton h-32" />
                  <div className="p-5 space-y-2">
                    <div className="skeleton h-3 w-20 rounded" />
                    <div className="skeleton h-4 w-32 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {preview && preview.length > 0 && (
            <div className="grid md:grid-cols-3 gap-5">
              {preview.map((w, i) => (
                <WorkCard key={w.id} project={w} index={i} />
              ))}
            </div>
          )}

          {preview && preview.length === 0 && (
            <div className="rounded-2xl p-8 text-center bg-card border border-border">
              <p className="text-sm mb-4 text-muted-foreground">{t.workFallback}</p>
              <Button asChild>
                <a href={DRIBBBLE_URL} target="_blank" rel="noreferrer" className="glow inline-flex items-center gap-2">
                  <Dribbble size={16} /> {t.viewDribbble}
                </a>
              </Button>
            </div>
          )}
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="max-w-3xl mx-auto px-6 py-16 border-t border-border">
          <SectionLabel index="05">{t.faqEyebrow}</SectionLabel>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-10 max-w-2xl">{t.faqTitle}</h2>
          <Faq items={t.faq} />
        </section>
      </Reveal>

      {/* CONTACT — the full page lives at /contact; this is a lighter version so home doesn't dead-end at FAQ */}
      <Reveal>
        <section id="contact" className="max-w-3xl mx-auto px-6 py-16 border-t border-border">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <SectionLabel index="06">{t.linksEyebrow}</SectionLabel>
              <h2 className="text-2xl md:text-3xl font-extrabold max-w-2xl">{t.linksTitle}</h2>
            </div>
            <Link href="/contact" className="text-sm font-semibold inline-flex items-center gap-1 shrink-0 text-primary">
              {t.nav.contact} <ArrowUpRight size={14} />
            </Link>
          </div>
          <ContactForm />
        </section>
      </Reveal>
    </div>
  );
}
