"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WORK_TINTS, projectDesc, bucketOf } from "./copy";
import { useSite } from "./SiteContext";
import type { Project } from "@/lib/types";

export default function WorkCard({ project, index }: { project: Project; index: number }) {
  const { t, locale } = useSite();
  const tint = WORK_TINTS[index % WORK_TINTS.length];
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image) && !imgFailed;
  const desc = projectDesc(project, locale);
  const bucket = bucketOf(project.category);
  const bucketLabel = bucket === "case-study" ? t.filterCaseStudy : bucket === "frontend" ? t.filterFrontend : t.filterUiUx;
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link href={`/works/${project.id}`} className="work-card group block min-w-0 rounded-3xl border border-border/70 bg-card/70 p-2.5" aria-label={`${project.title} — ${bucketLabel}`}>
      <div className="relative work-card-media relative aspect-[16/10] overflow-hidden bg-muted" style={{ background: !showImage ? `linear-gradient(135deg, ${tint}28, var(--muted))` : undefined }}>
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.image as string} alt={project.title} referrerPolicy="no-referrer" loading="lazy" onError={() => setImgFailed(true)} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center"><span className="font-mono text-7xl font-bold tracking-tighter" style={{ color: tint }}>/{number}</span></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
        <span className="absolute bottom-3 start-3 font-mono text-[11px] tracking-[.18em] text-white">/{number}</span>
        <span className="absolute bottom-3 end-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-black/25 text-white backdrop-blur-sm transition-all duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="work-card-meta pb-3 pt-3">
        <div className="mb-2 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.16em] text-primary">
          <span>{bucketLabel}</span><span className="h-px flex-1 bg-border" />
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-lg font-bold tracking-tight transition-colors group-hover:text-primary sm:text-xl">{project.title}</h3>
            {desc && <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground line-clamp-2">{desc}</p>}
          </div>
          <ArrowUpRight size={19} className="mt-1 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
        </div>
        {project.tags?.length > 0 && <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">{project.tags.slice(0, 4).map((tag) => <span key={tag} className="text-[10px] font-medium text-muted-foreground">{tag}</span>)}</div>}
      </div>
    </Link>
  );
}
