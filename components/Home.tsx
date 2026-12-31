"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowDown, Figma, Dribbble } from "lucide-react";
import { useSite } from "./SiteContext";
import { useProjects } from "./useProjects";
import WorkCard from "./WorkCard";
import Reveal from "./Reveal";
import { DRIBBBLE_URL, bucketOf } from "./copy";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "./Decor";
import ContactForm from "./ContactForm";
import { Faq } from "./Faq";

export default function Home() {
  const { t, locale } = useSite();
  const projects = useProjects();
  const sortedByNewest = Array.isArray(projects)
    ? [...projects].sort((a, b) => {
        const na = Number(a.id);
        const nb = Number(b.id);
        return Number.isFinite(na) && Number.isFinite(nb) ? nb - na : String(b.id).localeCompare(String(a.id));
      })
    : [];
  const uiUxPicks = sortedByNewest.filter((p) => bucketOf(p.category) === "ui-ux");
  const selectedWork = uiUxPicks.length >= 3 ? uiUxPicks : sortedByNewest;
  const featured = selectedWork.slice(0, 3);
  const isFa = locale === "fa";

  return (
    <main className="editorial-home">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-14 pt-9 sm:pb-16 sm:pt-14 lg:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 h-[26rem] w-[26rem] rounded-full bg-primary/[0.09] blur-[110px]" />
        <div className="relative mx-auto grid max-w-5xl items-center gap-9 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <div className="min-w-0">
            <div className="mb-6 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[.22em] text-muted-foreground">
              <span className="h-px w-10 bg-primary" />
              <span>{t.eyebrow}</span>
              <span className="text-primary">/</span>
              <span className="normal-case tracking-normal">{t.badgeAvailable}</span>
            </div>
            <p className="mb-3 text-sm font-medium text-muted-foreground">{t.hiPrefix}</p>
            <h1 className="max-w-5xl text-[clamp(3rem,6.2vw,5.8rem)] font-extrabold leading-[.98] tracking-[-.075em]">
              <span className="block">{t.name}</span>
              <span className="mt-3 block text-primary">UI<span className="text-muted-foreground/40">/</span>UX<span className="ms-3 align-middle text-[clamp(.7rem,1.4vw,1rem)] font-semibold tracking-[.2em] text-muted-foreground">DESIGNER</span></span>
            </h1>
            <div className="mt-7 grid gap-5 border-t border-border pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="max-w-xl text-sm leading-[1.9] text-muted-foreground sm:text-base">{t.tagline}</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-1">
                  {t.ctaContact}<ArrowUpRight size={16} />
                </Link>
                <Link href="#work" className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
                  {t.ctaWork}<ArrowDown size={15} />
                </Link>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Figma size={14} className="text-primary" />{t.badgeTool}</span>
              <span>{isFa ? "طراح مستقل · آماده همکاری" : "Independent designer · Open to work"}</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[350px] lg:mb-2">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[.16em] text-muted-foreground">
              <span>SELECTED FRAME / 001</span><span>FG—UIUX</span>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              {featured[0]?.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={featured[0].image} alt={featured[0].title} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-end bg-gradient-to-br from-primary/25 via-muted to-muted p-8">
                  <span className="text-8xl font-black tracking-tighter text-primary/30">FG.</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <span className="mb-2 block font-mono text-[10px] tracking-[.2em] text-white/65">FEATURED PROJECT</span>
                <h2 className="text-lg font-bold sm:text-xl">{featured[0]?.title || "UI / UX DESIGN"}</h2>
                {featured[0] && <Link href={`/works/${featured[0].id}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">{isFa ? "مشاهده پروژه" : "Explore project"}<ArrowUpRight size={16}/></Link>}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-[10px] font-mono tracking-[.12em] text-muted-foreground">
              <span>DESIGN / RESEARCH / SYSTEMS</span><span>01—03</span>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-5xl items-center gap-4 border-y border-border py-4 text-[10px] font-semibold uppercase tracking-[.18em] text-muted-foreground sm:mt-14">
          <span className="text-primary">SCROLL TO EXPLORE</span><span className="h-px flex-1 bg-border" /><span>PORTFOLIO — 2026</span>
        </div>
      </section>

      {/* SELECTED WORK — moved directly after hero */}
      <Reveal>
        <section id="work" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-12 sm:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <SectionLabel index="01">{t.workEyebrow}</SectionLabel>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{t.workTitle}</h2>
            </div>
            <Link href="/works" className="inline-flex items-center gap-2 border-b border-primary pb-2 text-sm font-semibold text-primary">
              {t.seeAll}<ArrowUpRight size={16}/>
            </Link>
          </div>
          {projects === null && (
            <div className="grid gap-8 md:grid-cols-2">
              {[0,1,2].map((i)=><div key={i} className="skeleton aspect-[5/4]"/>)}
            </div>
          )}
          {Array.isArray(projects) && featured.length > 0 && (
            <div className="grid gap-x-7 gap-y-9 md:grid-cols-12">
              {featured.map((project, index) => (
                <div key={project.id} className={index === 0 ? "md:col-span-7" : "md:col-span-5"}>
                  <WorkCard project={project} index={index} />
                </div>
              ))}
            </div>
          )}
          {Array.isArray(projects) && featured.length === 0 && (
            <div className="border border-border p-8 text-center">
              <p className="mb-4 text-sm text-muted-foreground">{t.workFallback}</p>
              <Button asChild><a href={DRIBBBLE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2"><Dribbble size={16}/>{t.viewDribbble}</a></Button>
            </div>
          )}
        </section>
      </Reveal>

      {/* ABOUT + EXPERTISE */}
      <Reveal>
        <section className="border-y border-border bg-muted/20 px-6 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <SectionLabel index="02">{t.aboutEyebrow}</SectionLabel>
            <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
              <h2 className="text-2xl font-extrabold leading-[1.35] tracking-tight sm:text-4xl">{t.aboutTitle}</h2>
              <div>
                <p className="max-w-2xl text-sm leading-[1.9] text-muted-foreground sm:text-base">{t.aboutBody}</p>
                <div className="mt-7 grid gap-x-8 sm:grid-cols-2">
                  {t.expertise.map((item, index) => (
                    <div key={item.t} className="border-t border-border py-4">
                      <div className="mb-3 font-mono text-xs text-primary">0{index + 1}</div>
                      <h3 className="mb-2 text-base font-bold">{item.t}</h3>
                      <p className="text-sm leading-7 text-muted-foreground">{item.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SERVICES */}
      <Reveal>
        <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <SectionLabel index="03">{t.servicesEyebrow}</SectionLabel>
              <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">{t.servicesTitle}</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">{t.servicesTeaser}</p>
              <Link href="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t.seeServices}<ArrowUpRight size={16}/></Link>
            </div>
            <div className="border-t border-border">
              {t.services.map((service, index) => (
                <Link key={service.title} href="/services" className="group grid gap-3 border-b border-border py-4 sm:grid-cols-[44px_1fr_auto] sm:items-start">
                  <span className="font-mono text-sm text-primary">0{index + 1}</span>
                  <span><span className="block text-base font-bold transition-colors group-hover:text-primary">{service.title}</span><span className="mt-2 block max-w-xl text-sm leading-7 text-muted-foreground">{service.desc}</span></span>
                  <ArrowUpRight size={18} className="text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"/>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* PROCESS */}
      <Reveal>
        <section className="border-y border-border bg-muted/20 px-6 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <SectionLabel index="04">{t.processEyebrow}</SectionLabel>
            <h2 className="mb-12 max-w-3xl text-2xl font-extrabold leading-tight sm:text-4xl">{t.processTitle}</h2>
            <div className="grid gap-0 md:grid-cols-5">
              {t.process.map((step, index) => (
                <div key={step.t} className="relative border-s border-t border-border py-5 ps-5 md:border-s-0 md:border-t-2 md:pe-5">
                  <span className="mb-4 block font-mono text-sm text-primary">0{index + 1}</span>
                  <h3 className="mb-2 text-sm font-bold">{step.t}</h3>
                  <p className="text-xs leading-6 text-muted-foreground">{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
          <SectionLabel index="05">{t.faqEyebrow}</SectionLabel>
          <h2 className="mb-7 text-2xl font-extrabold sm:text-4xl">{t.faqTitle}</h2>
          <Faq items={t.faq} />
        </section>
      </Reveal>

      {/* CONTACT */}
      <Reveal>
        <section id="contact" className="border-t border-border bg-muted/20 px-6 py-12 sm:py-16">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
            <div>
              <SectionLabel index="06">{t.linksEyebrow}</SectionLabel>
              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{t.linksTitle}</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">{t.linksSub}</p>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-2 border-b border-primary pb-2 text-sm font-semibold text-primary">{t.nav.contact}<ArrowUpRight size={16}/></Link>
            </div>
            <div className="border border-border bg-background p-4 sm:p-6"><ContactForm /></div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
