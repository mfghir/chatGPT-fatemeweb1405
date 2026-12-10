"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search, Bell, Plus, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { useSite } from "./SiteContext";
import { projectDesc } from "./copy";

const accents = ["#1687FF", "#8B7CFF", "#20B99A", "#F29A52", "#E879A8", "#42A5C8"];

export default function HeroShowcase({ projects }: { projects: Project[] }) {
  const { locale } = useSite();
  const isFa = locale === "fa";
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const drag = useRef({ startX: 0, startScroll: 0, dragging: false, moved: false });
  const current = projects[active];

  useEffect(() => {
    if (paused || projects.length < 2) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % projects.length), 5000);
    return () => window.clearInterval(id);
  }, [paused, projects.length]);

  useEffect(() => {
    const rail = railRef.current;
    const card = cardRefs.current[active];
    if (!rail || !card) return;
    const railRect = rail.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    if (cardRect.left < railRect.left) rail.scrollBy({ left: cardRect.left - railRect.left, behavior: "smooth" });
    else if (cardRect.right > railRect.right) rail.scrollBy({ left: cardRect.right - railRect.right, behavior: "smooth" });
  }, [active]);

  if (!current) return null;

  const change = (direction: 1 | -1) => setActive((i) => (i + direction + projects.length) % projects.length);
  const accent = accents[active % accents.length];

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !railRef.current) return;
    drag.current = { startX: e.clientX, startScroll: railRef.current.scrollLeft, dragging: true, moved: false };
    setPaused(true);
    railRef.current.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.dragging || !railRef.current) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    railRef.current.scrollLeft = drag.current.startScroll - dx;
  }
  function onPointerUp() {
    drag.current.dragging = false;
    setPaused(false);
  }

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Link
        href={`/works/${current.id}`}
        aria-label={`${current.title} — view project`}
        className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-border shadow-xl transition-transform hover:-translate-y-0.5"
        style={{ background: "linear-gradient(135deg, #101a2b 0%, #0b1220 55%, #111827 100%)" }}
      >
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full blur-3xl opacity-20 transition-opacity duration-700 group-hover:opacity-35" style={{ background: accent }} />
        <div className="absolute -bottom-24 -left-10 h-56 w-56 rounded-full blur-3xl opacity-15" style={{ background: "#007BFF" }} />

        <div dir="ltr" className="absolute inset-0 flex flex-col p-3 text-white sm:p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FF6B64]" />
              <span className="h-2 w-2 rounded-full bg-[#F6C65B]" />
              <span className="h-2 w-2 rounded-full bg-[#56C78B]" />
            </div>
            <div className="flex items-center gap-2 text-[8px] tracking-[0.16em] text-slate-400 sm:text-[9px]">
              <span>STUDIO / 2026</span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1">LIVE PREVIEW</span>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 gap-2.5 pt-3">
            <aside className="hidden w-[17%] shrink-0 flex-col rounded-lg border border-white/10 bg-white/[0.035] p-2 sm:flex">
              <div className="mb-4 flex items-center gap-1.5 text-[8px] font-bold tracking-wide text-white/80">
                <span className="h-4 w-4 rounded bg-[#1687FF]" /> FRAME
              </div>
              {["Overview", "Projects", "Analytics", "Settings"].map((label, i) => (
                <div key={label} className={`mb-1 flex items-center gap-1.5 rounded-md px-1.5 py-1.5 text-[7px] ${i === 0 ? "bg-[#1687FF]/20 text-white" : "text-slate-500"}`}>
                  <span className="h-1 w-1 rounded-full" style={{ background: i === 0 ? accent : "#64748b" }} />{label}
                </div>
              ))}
              <div className="mt-auto rounded-md border border-white/10 p-1.5">
                <div className="mb-1 h-1 w-8 rounded bg-white/20" />
                <div className="h-1 w-full rounded bg-white/10" />
              </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[7px] text-slate-400 sm:text-[8px]">MONDAY, 09 NOVEMBER 2026</div>
                  <div className="mt-0.5 text-xs font-semibold sm:text-base">Your workspace</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-md border border-white/10 p-1.5 text-slate-400"><Search size={10} /></span>
                  <span className="rounded-md border border-white/10 p-1.5 text-slate-400"><Bell size={10} /></span>
                  <span className="flex items-center gap-1 rounded-md px-2 py-1.5 text-[7px] font-semibold" style={{ background: accent }}><Plus size={9} /> New</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {[
                  ["Total views", "24.8k", "+12.8%"],
                  ["Engagement", "8.42%", "+4.6%"],
                  ["Active users", "1,284", "+8.2%"],
                ].map(([label, value, growth]) => (
                  <div key={label} className="rounded-lg border border-white/10 bg-white/[0.055] p-2 sm:p-2.5">
                    <div className="truncate text-[6px] text-slate-400 sm:text-[8px]">{label}</div>
                    <div className="mt-1 flex flex-wrap items-baseline gap-1">
                      <span className="text-[11px] font-bold sm:text-base">{value}</span>
                      <span className="text-[6px] text-emerald-400 sm:text-[7px]">{growth}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-2 grid min-h-0 flex-1 grid-cols-[1.45fr_0.8fr] gap-1.5 sm:gap-2">
                <div className="rounded-lg border border-white/10 bg-white/[0.045] p-2 sm:p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[7px] font-semibold sm:text-[9px]">Performance</span>
                    <span className="text-[6px] text-slate-500">Last 7 days⌄</span>
                  </div>
                  <div className="mt-2 flex h-[58%] min-h-10 items-end gap-[5%] border-b border-l border-white/10 px-1">
                    {[34, 48, 40, 67, 55, 82, 72, 96, 68, 88, 78, 100].map((height, i) => (
                      <span key={i} className="flex-1 rounded-t-[2px]" style={{ height: `${height}%`, background: i === 9 ? "#fff" : accent, opacity: i === 9 ? 0.95 : 0.72 }} />
                    ))}
                  </div>
                  <div className="mt-1.5 flex justify-between text-[6px] text-slate-500"><span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span></div>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.045] p-2 sm:p-2.5">
                  <span className="text-[7px] font-semibold sm:text-[9px]">Traffic source</span>
                  <div className="mx-auto my-2 flex aspect-square w-[62%] items-center justify-center rounded-full" style={{ background: `conic-gradient(${accent} 0 68%, #34445e 68% 88%, #1d2a3d 88% 100%)` }}>
                    <div className="flex h-[68%] w-[68%] items-center justify-center rounded-full bg-[#111b2b] text-[9px] font-bold sm:text-xs">68%</div>
                  </div>
                  <div className="space-y-1 text-[6px] text-slate-400 sm:text-[7px]">
                    <div className="flex items-center justify-between"><span><i className="mr-1 inline-block h-1 w-1 rounded-full" style={{ background: accent }} />Direct</span><b className="text-white">68%</b></div>
                    <div className="flex items-center justify-between"><span><i className="mr-1 inline-block h-1 w-1 rounded-full bg-[#34445e]" />Social</span><b className="text-white">20%</b></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2 flex items-end justify-between gap-3 border-t border-white/10 pt-2">
            <div className="min-w-0">
              <div className="mb-0.5 text-[7px] font-bold uppercase tracking-[0.18em]" style={{ color: accent }}>{current.category || "SELECTED PROJECT"}</div>
              <div className="truncate text-[10px] font-semibold sm:text-xs">{current.title}</div>
              {projectDesc(current, locale) && <div className="mt-0.5 truncate text-[7px] text-slate-400 sm:text-[8px]">{projectDesc(current, locale)}</div>}
            </div>
            <span className="flex shrink-0 items-center gap-1 text-[7px] font-semibold text-slate-300 sm:text-[8px]">VIEW CASE <ArrowUpRight size={11} /></span>
          </div>
        </div>
      </Link>

      {projects.length > 1 && (
        <div className="relative mt-3 flex items-center gap-1.5">
          <button onClick={() => change(-1)} aria-label={isFa ? "پروژه قبلی" : "Previous project"} className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary sm:flex">
            <ChevronLeft size={14} />
          </button>
          <div ref={railRef} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerLeave={onPointerUp} className="no-scrollbar flex flex-1 items-end gap-2 overflow-x-auto py-1 cursor-grab select-none active:cursor-grabbing" style={{ scrollSnapType: "x proximity" }}>
            {projects.map((project, i) => {
              const selected = i === active;
              return (
                <button key={project.id} ref={(el) => { cardRefs.current[i] = el; }} onClick={() => { if (!drag.current.moved) setActive(i); }} className="flex shrink-0 flex-col gap-1 text-start" style={{ scrollSnapAlign: "start" }} aria-label={project.title}>
                  <span className="relative block overflow-hidden rounded-lg border-2 transition-all" style={{ width: selected ? 58 : 46, height: selected ? 48 : 38, borderColor: selected ? accent : "var(--border)", background: `linear-gradient(135deg, ${accents[i % accents.length]}35, #101827)`, opacity: selected ? 1 : 0.65 }}>
                    <span className="absolute left-[15%] top-[18%] h-[12%] w-[65%] rounded-sm bg-white/35" />
                    <span className="absolute left-[15%] top-[38%] h-[42%] w-[28%] rounded-sm bg-white/15" />
                    <span className="absolute right-[15%] top-[38%] h-[42%] w-[42%] rounded-sm" style={{ background: accents[i % accents.length], opacity: 0.65 }} />
                  </span>
                  <span className="max-w-[58px] truncate text-[9px] font-medium" style={{ color: selected ? "var(--foreground)" : "var(--muted-foreground)" }}>{project.title}</span>
                </button>
              );
            })}
          </div>
          <button onClick={() => change(1)} aria-label={isFa ? "پروژه بعدی" : "Next project"} className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary sm:flex">
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
