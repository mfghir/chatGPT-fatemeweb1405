"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowDownUp, Dribbble, Search, X } from "lucide-react";
import { useSite } from "./SiteContext";
import { useProjects } from "./useProjects";
import WorkCard from "./WorkCard";
import Reveal from "./Reveal";
import { DRIBBBLE_URL, projectDesc, bucketOf, type ProjectBucket } from "./copy";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const PAGE_SIZE = 6;

type Bucket = ProjectBucket;
type Sort = "newest" | "oldest";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="font-mono text-xs font-bold shrink-0 text-primary">／00</span>
      <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">{children}</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export default function WorksPage() {
  const { t, locale } = useSite();
  const projects = useProjects();
  const [bucket, setBucket] = useState<Bucket>("all");
  const [sort, setSort] = useState<Sort>("newest");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    if (!Array.isArray(projects)) return projects;
    const q = query.trim().toLowerCase();

    const result = projects.filter((p) => {
      const matchesBucket = bucket === "all" || bucketOf(p.category) === bucket;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        projectDesc(p, locale).toLowerCase().includes(q) ||
        (p.tags || []).some((tg) => tg.toLowerCase().includes(q));
      return matchesBucket && matchesQuery;
    });

    return [...result].sort((a, b) => {
      const na = Number(a.id);
      const nb = Number(b.id);
      const cmp = Number.isFinite(na) && Number.isFinite(nb) ? na - nb : String(a.id).localeCompare(String(b.id));
      return sort === "newest" ? -cmp : cmp;
    });
  }, [projects, bucket, query, locale, sort]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [bucket, query, sort]);

  const hasAnyProjects = Array.isArray(projects) && projects.length > 0;
  const visible = Array.isArray(filtered) ? filtered.slice(0, visibleCount) : filtered;
  const canLoadMore = Array.isArray(filtered) && visibleCount < filtered.length;

  const buckets: { code: Bucket; label: string }[] = [
    { code: "all", label: t.filterAll },
    { code: "ui-ux", label: t.filterUiUx },
    { code: "case-study", label: t.filterCaseStudy },
    { code: "frontend", label: t.filterFrontend },
  ];

  return (
    <div>
      <section className="max-w-6xl mx-auto px-6 pt-16 md:pt-20 pb-10 md:pb-14">
        <Link href="/" className="text-xs font-semibold inline-flex items-center gap-1 mb-6 text-muted-foreground">
          <ArrowRight size={13} className="rotate-180" /> {t.back}
        </Link>
        <SectionLabel>{t.workEyebrow}</SectionLabel>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl mb-3 font-extrabold tracking-tight">{t.workPageTitle}</h1>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">{t.workPageSub}</p>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground">SELECTED WORKS / 01—{String(projects?.length || 0).padStart(2, "0")}</span>
        </div>

        {hasAnyProjects && (
          <div className="mt-9 flex flex-col gap-4 border-y border-border/80 py-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search size={15} className="absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none text-muted-foreground" />
                <Input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="ps-9 pe-9"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute top-1/2 -translate-y-1/2 end-3 text-muted-foreground"
                    aria-label="clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-border bg-card p-1 w-fit">
                {buckets.map(({ code, label }) => (
                  <Button
                    key={code}
                    size="sm"
                    variant={bucket === code ? "default" : "ghost"}
                    className="h-7 px-3 rounded-full text-xs"
                    onClick={() => setBucket(code)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSort((s) => (s === "newest" ? "oldest" : "newest"))}
              className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground shrink-0"
            >
              <ArrowDownUp size={13} />
              {sort === "newest" ? t.sortNewest : t.sortOldest}
            </button>
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        {projects === null && (
          <div className="grid md:grid-cols-3 gap-5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-border">
                <div className="skeleton h-36" />
                <div className="p-5 space-y-2">
                  <div className="skeleton h-3 w-20 rounded" />
                  <div className="skeleton h-4 w-32 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {Array.isArray(projects) && projects.length === 0 && (
          <div className="rounded-2xl p-8 text-center bg-card border border-border">
            <p className="text-sm mb-4 text-muted-foreground">{t.workFallback}</p>
            <Button asChild>
              <a href={DRIBBBLE_URL} target="_blank" rel="noreferrer" className="glow inline-flex items-center gap-2">
                <Dribbble size={16} /> {t.viewDribbble}
              </a>
            </Button>
          </div>
        )}

        {hasAnyProjects && filtered && filtered.length > 0 && (
          <Reveal>
            <div className="grid gap-x-7 gap-y-14 sm:grid-cols-2 md:gap-x-9 md:gap-y-16">
              {visible!.map((w, i) => (
                <WorkCard key={w.id} project={w} index={i} />
              ))}
            </div>
          </Reveal>
        )}

        {canLoadMore && (
          <div className="flex justify-center mt-8">
            <Button variant="chip" onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}>
              {t.loadMore}
            </Button>
          </div>
        )}

        {hasAnyProjects && filtered && filtered.length === 0 && (
          <div className="rounded-2xl p-8 text-center bg-card border border-border">
            <p className="text-sm text-muted-foreground">{t.noResults}</p>
          </div>
        )}
      </section>
    </div>
  );
}
