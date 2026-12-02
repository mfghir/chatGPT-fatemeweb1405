"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, ArrowUpRight } from "lucide-react";
import { WORK_TINTS, projectDesc, bucketOf } from "./copy";
import { Badge } from "@/components/ui/badge";
import { useSite } from "./SiteContext";
import type { Project } from "@/lib/types";

export default function WorkCard({ project, index }: { project: Project; index: number }) {
  const { t, locale } = useSite();
  const tint = WORK_TINTS[index % WORK_TINTS.length];
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image) && !imgFailed;
  const desc = projectDesc(project, locale);
  const bucket = bucketOf(project.category);
  const bucketLabel =
    bucket === "case-study" ? t.filterCaseStudy : bucket === "frontend" ? t.filterFrontend : t.filterUiUx;
  const Arrow = t.dir === "rtl" ? ArrowLeft : ArrowRight;
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/works/${project.id}`}
      className="group block min-w-0"
      aria-label={`${project.title} — ${bucketLabel}`}
    >
      <div
        className="relative aspect-[5/4] overflow-hidden rounded-[1.35rem] border border-border/70"
        style={{ background: !showImage ? `linear-gradient(135deg, ${tint}20, ${tint}05)` : "var(--muted)" }}
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image as string}
            alt={project.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div style={{ borderColor: `${tint}66` }} className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] border bg-card/70">
              <div style={{ background: tint }} className="h-7 w-7 rounded-lg" />
            </div>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/45 to-transparent p-4 pt-14">
          <span className="font-mono text-[11px] tracking-[0.18em] text-white/85">/{number}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/15 text-white backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-primary group-hover:border-primary">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>

      <div className="pt-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span style={{ color: tint }} className="text-[10px] font-bold uppercase tracking-[0.16em]">
            {bucketLabel}
          </span>
          <span className="h-px flex-1 max-w-16 bg-border transition-colors group-hover:bg-primary/60" />
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-lg font-bold tracking-tight transition-colors group-hover:text-primary md:text-xl">{project.title}</h3>
            {desc && <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground line-clamp-2">{desc}</p>}
          </div>
          <Arrow size={18} className="mt-1 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
        </div>
        {project.tags && project.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tg) => (
              <Badge key={tg} variant="outline" className="border-border/80 bg-transparent px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
                {tg}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
