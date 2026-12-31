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
  const selectedWork = uiUxPicks.length >= 4 ? uiUxPicks : sortedByNewest;
  const featured = selectedWork.slice(0, 4);
  const heroProject = featured[3] || featured[0];
  const workProjects = featured.slice(0, 3);
  const isFa = locale === "fa";

  return (
    <main className="editorial-home">
      {/* HERO — balanced introduction, not a poster */}
      <section className="hero-stage relative px-6 pb-14 pt-12 sm:pb-16 sm:pt-16">
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-7 flex items-center gap-3 text-[10px] font-semibold tracking-[.16em] text-muted-foreground">
            <span className="h-px w-8 bg-primary" />
            <span>{t.eyebrow}</span><span className="text-primary">/</span><span className="tracking-normal">{t.badgeAvailable}</span>
          </div>
          <div className="grid items-center gap-9 lg:grid-cols-[1.08fr_.92fr] lg:gap-14">
            <div className="hero-copy min-w-0">
              <p className="mb-2 text-sm font-medium text-muted-foreground">{t.hiPrefix}</p>
              <h1 className="hero-title text-[clamp(2.7rem,5.2vw,4.65rem)] font-extrabold leading-[1.2] tracking-normal">
                <span className="block">{t.name}</span>
                <span className="mt-1 block text-primary">UI/UX <span className="align-middle text-[.22em] font-semibold tracking-[.18em] text-muted-foreground">DESIGNER</span></span>
              </h1>
              <p className="mt-6 max-w-xl border-s-2 border-primary ps-4 text-sm leading-8 text-muted-foreground sm:text-base">{t.tagline}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">{t.ctaContact}<ArrowUpRight size={16}/></Link>
                <Link href="#work" className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">{t.ctaWork}<ArrowDown size={15}/></Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2"><Figma size={14} className="text-primary"/>{t.badgeTool}</span>
                <span>{isFa ? "طراح مستقل · آماده همکاری" : "Independent designer · Open to work"}</span>
              </div>
            </div>

            <div className="relative">
              <div className="mb-2 flex items-center justify-between text-[10px] font-mono tracking-[.12em] text-muted-foreground">
                <span>DESIGN NOTES / 2026</span><span>FG—01</span>
              </div>
              <div className="hero-image relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-border bg-muted shadow-xl">
                {heroProject?.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={heroProject.image} alt={heroProject.title} referrerPolicy="no-referrer" className="h-full w-full object-cover"/>
                ) : <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/15 to-muted"><span className="text-7xl font-black text-primary/40">FG.</span></div>}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 to-transparent p-4 pt-14 text-white">
                  <div><span className="mb-1 block text-[9px] tracking-[.18em] text-white/65">A SELECTED EXPLORATION</span><h2 className="text-base font-bold">{heroProject?.title || "UI / UX DESIGN"}</h2></div>
                  {heroProject && <Link href={`/works/${heroProject.id}`} aria-label={isFa ? "مشاهده پروژه" : "View project"} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-primary hover:border-primary"><ArrowUpRight size={17}/></Link>}
                </div>
              </div>
              <div className="mt-2 flex justify-between text-[9px] font-mono tracking-[.1em] text-muted-foreground"><span>RESEARCH · INTERACTION · VISUALS</span><span>01 / 04</span></div>
            </div>
          </div>
          <div className="mt-12 flex items-center gap-4 rounded-full border border-border bg-card/60 px-5 py-3 text-[9px] font-semibold tracking-[.16em] text-muted-foreground shadow-sm">
            <span className="text-primary">SCROLL TO EXPLORE</span><span className="h-px flex-1 bg-border"/><span>PORTFOLIO — FATEME GHAFARI</span>
          </div>
        </div>
      </section>

      {/* SELECTED WORK — consistent three-column gallery */}
      <Reveal>
        <section id="work" className="scroll-mt-24 border-y border-border bg-muted/15 px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div><SectionLabel index="01">{t.workEyebrow}</SectionLabel><h2 className="section-heading text-2xl font-extrabold sm:text-3xl">{t.workTitle}</h2></div>
              <Link href="/works" className="inline-flex items-center gap-2 border-b border-primary pb-1.5 text-xs font-semibold text-primary">{t.seeAll}<ArrowUpRight size={15}/></Link>
            </div>
            {projects === null && <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[0,1,2].map(i=><div key={i} className="skeleton aspect-[4/3]"/>)}</div>}
            {Array.isArray(projects) && workProjects.length > 0 && <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{workProjects.map((project,index)=><WorkCard key={project.id} project={project} index={index}/>)}</div>}
            {Array.isArray(projects) && workProjects.length === 0 && <div className="border border-border p-7 text-center"><p className="mb-4 text-sm text-muted-foreground">{t.workFallback}</p><Button asChild><a href={DRIBBBLE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2"><Dribbble size={16}/>{t.viewDribbble}</a></Button></div>}
          </div>
        </section>
      </Reveal>

      {/* ABOUT */}
      <Reveal>
        <section className="about-section px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <SectionLabel index="02">{t.aboutEyebrow}</SectionLabel>
            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
              <h2 className="section-heading max-w-lg text-2xl font-extrabold leading-[1.5] sm:text-3xl">{t.aboutTitle}</h2>
              <div><p className="max-w-2xl text-sm leading-8 text-muted-foreground">{t.aboutBody}</p>
                <div className="mt-7 grid gap-x-8 sm:grid-cols-2">
                  {t.expertise.map((item,index)=><div key={item.t} className="border-t border-border py-4"><span className="mb-2 block font-mono text-[10px] text-primary">0{index+1}</span><h3 className="mb-1.5 text-sm font-bold">{item.t}</h3><p className="text-xs leading-6 text-muted-foreground">{item.d}</p></div>)}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SERVICES */}
      <Reveal>
        <section className="services-section border-y border-border bg-muted/15 px-6 py-14 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <div><SectionLabel index="03">{t.servicesEyebrow}</SectionLabel><h2 className="section-heading text-2xl font-extrabold leading-[1.5] sm:text-3xl">{t.servicesTitle}</h2><p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">{t.servicesTeaser}</p><Link href="/services" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary">{t.seeServices}<ArrowUpRight size={15}/></Link></div>
            <div className="border-t border-border">
              {t.services.map((service,index)=><Link key={service.title} href="/services" className="group grid grid-cols-[34px_1fr_auto] items-start gap-3 border-b border-border py-4"><span className="pt-0.5 font-mono text-[11px] text-primary">0{index+1}</span><span><span className="block text-sm font-bold group-hover:text-primary">{service.title}</span><span className="mt-1.5 block max-w-xl text-xs leading-6 text-muted-foreground">{service.desc}</span></span><ArrowUpRight size={16} className="mt-1 text-muted-foreground group-hover:text-primary"/></Link>)}
            </div>
          </div>
        </section>
      </Reveal>

      {/* PROCESS */}
      <Reveal>
        <section className="px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl"><SectionLabel index="04">{t.processEyebrow}</SectionLabel><h2 className="section-heading mb-8 max-w-2xl text-2xl font-extrabold leading-[1.5] sm:text-3xl">{t.processTitle}</h2>
            <div className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-5">
              {t.process.map((step,index)=><div key={step.t} className="border-b border-border py-4 pe-4 sm:border-e sm:ps-4 sm:first:ps-0 lg:border-b-0"><span className="mb-4 block font-mono text-[11px] text-primary">0{index+1}</span><h3 className="mb-1.5 text-sm font-bold">{step.t}</h3><p className="text-xs leading-6 text-muted-foreground">{step.d}</p></div>)}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="border-y border-border bg-muted/15 px-6 py-14 sm:py-16"><div className="mx-auto max-w-4xl"><SectionLabel index="05">{t.faqEyebrow}</SectionLabel><h2 className="mb-7 text-2xl font-extrabold sm:text-3xl">{t.faqTitle}</h2><Faq items={t.faq}/></div></section>
      </Reveal>

      {/* CONTACT */}
      <Reveal>
        <section id="contact" className="px-6 py-14 sm:py-16"><div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div><SectionLabel index="06">{t.linksEyebrow}</SectionLabel><h2 className="text-2xl font-extrabold leading-[1.5] sm:text-3xl">{t.linksTitle}</h2><p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">{t.linksSub}</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 border-b border-primary pb-1.5 text-xs font-semibold text-primary">{t.nav.contact}<ArrowUpRight size={15}/></Link></div>
          <div className="contact-panel border border-border bg-card p-4 shadow-lg sm:p-6"><ContactForm/></div>
        </div></section>
      </Reveal>
    </main>
  );
}
