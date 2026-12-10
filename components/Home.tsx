"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Figma, Search, PenTool, Layers, GitBranch, Dribbble } from "lucide-react";
import { useSite } from "./SiteContext";
import { useProjects } from "./useProjects";
import WorkCard from "./WorkCard";
import Reveal from "./Reveal";
import { DRIBBBLE_URL, bucketOf } from "./copy";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "./Decor";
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

export default function Home() {
  const { t, isDark, locale } = useSite();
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


      {/* HERO — glassy creative portfolio */}
      <section className="relative isolate -mt-1 overflow-hidden bg-[radial-gradient(ellipse_at_12%_10%,#A9DEFF_0%,transparent_34%),radial-gradient(ellipse_at_88%_90%,#1687D9_0%,transparent_38%),linear-gradient(125deg,#55B5F5_0%,#2995E8_48%,#78C8F8_100%)] px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-white/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-[#087BDA]/30 blur-3xl" />
        <div className={`relative mx-auto max-w-6xl overflow-hidden rounded-[1.6rem] border shadow-[0_35px_100px_rgba(9,62,112,0.28)] backdrop-blur-2xl sm:rounded-[2rem] ${isDark ? "border-white/20 bg-[#0B1220]/90 text-white" : "border-white/80 bg-[#F9FCFF]/95 text-[#111827]"}`}>
          <div className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(rgba(22,135,217,.045) 1px, transparent 1px),linear-gradient(90deg,rgba(22,135,217,.045) 1px,transparent 1px)", backgroundSize: "34px 34px" }} />
          <div className="relative grid items-center gap-8 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:px-14 lg:py-14">
            <div className="relative z-10">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className={`h-px w-9 ${isDark ? "bg-sky-400" : "bg-[#1687D9]"}`} />
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-sky-600">{t.eyebrow}</span>
                <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold ${isDark ? "border-emerald-300/20 bg-emerald-300/10 text-emerald-300" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10B981]" />{t.badgeAvailable}
                </span>
              </div>

              <p className={`mb-2 text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-500"}`}>{t.hiPrefix}</p>
              <h1 className="mb-5 text-[clamp(2.65rem,6vw,5.25rem)] font-extrabold leading-[1.12] tracking-[-0.055em]">
                <span className="block">{t.name}</span>
                <span className="mt-2 block text-[#1687D9]">UI<span className={isDark ? "text-white/30" : "text-slate-300"}>/</span>UX <span className={`align-middle text-[11px] font-semibold tracking-[0.2em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>DESIGNER</span></span>
              </h1>
              <p className={`mb-8 max-w-xl text-[15px] leading-[2] sm:text-base ${isDark ? "text-slate-300" : "text-slate-500"}`}>{t.tagline}</p>

              <div className="mb-9 flex flex-wrap items-center gap-3">
                <MagneticButton href="/contact" style={{ background: "#007BFF" }} className="glow inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-1">
                  {t.ctaContact} <ArrowUpRight size={16} />
                </MagneticButton>
                <MagneticButton href="#work" className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-1 ${isDark ? "border-white/15 text-white hover:bg-white/5" : "border-slate-200 text-slate-700 hover:border-sky-300 hover:bg-sky-50"}`}>
                  {t.ctaWork} <ArrowUpRight size={15} className="text-[#1687D9]" />
                </MagneticButton>
              </div>

              <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-5 text-xs font-medium ${isDark ? "border-white/10 text-slate-300" : "border-slate-200 text-slate-500"}`}>
                <span className="inline-flex items-center gap-2"><Figma size={15} className="text-[#1687D9]" />{t.badgeTool}</span>
                <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{locale === "fa" ? "طراح مستقل · آماده همکاری" : "Independent designer · Open to work"}</span>
              </div>
            </div>

            <div className="relative mx-auto flex min-h-[330px] w-full max-w-[560px] items-center justify-center sm:min-h-[420px] lg:min-h-[470px]" dir="ltr">
              <div className={`absolute left-[12%] top-[12%] h-64 w-64 rounded-full blur-3xl ${isDark ? "bg-sky-500/25" : "bg-sky-300/60"}`} />
              <div className={`absolute bottom-[4%] right-[7%] h-56 w-56 rounded-full blur-3xl ${isDark ? "bg-indigo-500/20" : "bg-indigo-200/70"}`} />

              <div className={`absolute left-[5%] top-[7%] z-20 flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-[11px] font-semibold shadow-xl backdrop-blur-xl sm:left-[1%] sm:px-4 sm:py-3 ${isDark ? "border-white/15 bg-[#182438]/90 text-white" : "border-white/90 bg-white/90 text-slate-700"}`}>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F1E9FF] text-[#8B5CF6]"><Figma size={17}/></span> Figma
              </div>
              <div className={`absolute right-[1%] top-[17%] z-20 flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-[11px] font-semibold shadow-xl backdrop-blur-xl sm:px-4 sm:py-3 ${isDark ? "border-white/15 bg-[#182438]/90 text-white" : "border-white/90 bg-white/90 text-slate-700"}`}>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-100 text-sky-700"><Search size={16}/></span> User Research
              </div>

              <div className={`relative z-10 w-[84%] max-w-[410px] overflow-hidden rounded-[1.45rem] border p-3 shadow-[0_30px_80px_rgba(13,57,102,0.22)] backdrop-blur-xl sm:w-[82%] sm:rounded-[1.8rem] sm:p-4 ${isDark ? "border-white/20 bg-[#101B2D]/90" : "border-white/90 bg-white/85"}`}>
                <div className={`mb-3 flex items-center justify-between border-b pb-3 ${isDark ? "border-white/10" : "border-slate-200"}`}>
                  <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#FF6B64]"/><span className="h-2 w-2 rounded-full bg-[#F6C65B]"/><span className="h-2 w-2 rounded-full bg-[#56C78B]"/></div>
                  <span className={`text-[9px] font-semibold tracking-[0.18em] ${isDark ? "text-slate-400" : "text-slate-400"}`}>FG / CREATIVE SPACE</span>
                  <span className="h-6 w-6 rounded-lg bg-[#007BFF]"/>
                </div>
                <div className="grid grid-cols-[68px_1fr] gap-3">
                  <div className={`space-y-2 rounded-xl p-2 ${isDark ? "bg-white/[0.045]" : "bg-slate-100/90"}`}>
                    <div className="mb-3 flex items-center gap-1.5"><span className="h-4 w-4 rounded-md bg-[#007BFF]"/><span className={`h-1.5 w-7 rounded ${isDark ? "bg-white/30" : "bg-slate-300"}`}/></div>
                    {[0,1,2,3,4].map((n)=><div key={n} className={`flex items-center gap-1.5 rounded-md px-1.5 py-2 ${n===1 ? "bg-[#007BFF]/15" : ""}`}><span className={`h-2 w-2 rounded-sm ${n===1 ? "bg-[#1687D9]" : isDark ? "bg-white/20" : "bg-slate-300"}`}/><span className={`h-1 w-7 rounded ${isDark ? "bg-white/15" : "bg-slate-300"}`}/></div>)}
                  </div>
                  <div className={`min-w-0 rounded-xl p-3 ${isDark ? "bg-[#17243A]" : "bg-[#EEF6FF]"}`}>
                    <div className="mb-3 flex items-center justify-between"><div><div className={`mb-1 h-1.5 w-14 rounded ${isDark ? "bg-white/25" : "bg-slate-300"}`}/><div className={`h-2.5 w-24 rounded ${isDark ? "bg-white/75" : "bg-slate-800/80"}`}/></div><div className="h-7 w-7 rounded-full bg-[#007BFF]/15"/></div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className={`rounded-lg p-2 ${isDark ? "bg-white/[0.07]" : "bg-white"}`}><div className="mb-2 h-1 w-10 rounded bg-[#1687D9]/40"/><div className="h-9 rounded-md bg-gradient-to-br from-[#B8E4FF] to-[#3C91E5]"/></div>
                      <div className={`rounded-lg p-2 ${isDark ? "bg-white/[0.07]" : "bg-white"}`}><div className="mb-2 h-1 w-8 rounded bg-violet-400/50"/><div className="flex h-9 items-end gap-1 rounded-md bg-gradient-to-br from-[#E9E4FF] to-[#B5A7F7] p-1.5">{[35,65,48,85,58].map((h,i)=><span key={i} className="flex-1 rounded-t-sm bg-[#7666D8]" style={{height:`${h}%`}}/>)}</div></div>
                    </div>
                    <div className={`mt-2 rounded-lg p-2 ${isDark ? "bg-white/[0.07]" : "bg-white"}`}>
                      <div className="mb-2 flex items-center justify-between"><span className={`h-1.5 w-16 rounded ${isDark ? "bg-white/35" : "bg-slate-300"}`}/><span className="h-1.5 w-8 rounded bg-emerald-400/70"/></div>
                      <div className="flex h-10 items-end gap-1 border-b border-l border-slate-300/40 px-1">{[32,55,42,75,62,92,70,100,78,88].map((h,i)=><span key={i} className="flex-1 rounded-t-[2px] bg-[#1687D9]" style={{height:`${h}%`,opacity:.45+i*.05}}/>)}</div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2"><span className={`truncate text-[9px] font-semibold ${isDark ? "text-slate-300" : "text-slate-600"}`}>DESIGN SYSTEM / PRODUCT UI</span><span className="rounded-full bg-[#007BFF]/10 px-2.5 py-1 text-[9px] font-bold text-[#1687D9]">01 — 04</span></div>
              </div>

              <div className={`absolute bottom-[9%] left-[0%] z-20 flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-[11px] font-semibold shadow-xl backdrop-blur-xl sm:left-[-1%] sm:px-4 sm:py-3 ${isDark ? "border-white/15 bg-[#182438]/90 text-white" : "border-white/90 bg-white/90 text-slate-700"}`}>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-600"><PenTool size={16}/></span> UI Design
              </div>
              <div className={`absolute bottom-[5%] right-[0%] z-20 flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-[11px] font-semibold shadow-xl backdrop-blur-xl sm:right-[-1%] sm:px-4 sm:py-3 ${isDark ? "border-white/15 bg-[#182438]/90 text-white" : "border-white/90 bg-white/90 text-slate-700"}`}>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700"><Layers size={16}/></span> Design Systems
              </div>
              {heroPicks[0] && (
                <Link href={`/works/${heroPicks[0].id}`} className="absolute bottom-[0%] left-1/2 z-30 inline-flex max-w-[190px] -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#007BFF] px-3.5 py-2.5 text-[10px] font-semibold text-white shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-1">
                  <span className="truncate">{heroPicks[0].title}</span><ArrowUpRight size={12} className="shrink-0"/>
                </Link>
              )}
            </div>
          </div>
          <div className={`relative flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 text-[10px] font-semibold tracking-[0.12em] sm:px-10 lg:px-14 ${isDark ? "border-white/10 text-slate-400" : "border-slate-200 text-slate-500"}`}>
            <span>{locale === "fa" ? "طراحی تجربه‌های دیجیتال معنادار" : "DESIGNING MEANINGFUL DIGITAL EXPERIENCES"}</span>
            <a href="#work" className="inline-flex items-center gap-2 transition-opacity hover:opacity-70">{locale === "fa" ? "برای دیدن نمونه‌کارها اسکرول کنید" : "SCROLL TO EXPLORE"} <span className="text-[#1687D9]">↓</span></a>
          </div>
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
