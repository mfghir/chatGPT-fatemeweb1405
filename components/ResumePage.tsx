"use client";

import { useState } from "react";
import { Eye, Download, X } from "lucide-react";
import { useSite } from "./SiteContext";
import Reveal from "./Reveal";
import { SectionLabel } from "./Decor";
import { RESUME_URL, PORTFOLIO_URL } from "./copy";
import { toDriveDownload, toDrivePreview } from "@/lib/drive";
import { Button } from "@/components/ui/button";

type DocKind = "resume" | "portfolio";

export default function ResumePage() {
  const { t, locale } = useSite();
  // Stores *which* document is open (not a frozen url/title) — so if the
  // language changes while the viewer is open, it re-resolves to that
  // language's file automatically instead of staying on the old one.
  const [openKind, setOpenKind] = useState<DocKind | null>(null);

  const docs: { kind: DocKind; title: string; url: string }[] = [
    { kind: "resume", title: t.resumeCardTitle, url: RESUME_URL[locale] },
    { kind: "portfolio", title: t.portfolioCardTitle, url: PORTFOLIO_URL[locale] },
  ];

  const openDoc = docs.find((d) => d.kind === openKind) ?? null;

  return (
    <Reveal>
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-24">
        <SectionLabel index="01">{t.resumePageTitle}</SectionLabel>
        <h1 style={{ fontWeight: 800 }} className="text-3xl md:text-4xl mb-3 max-w-2xl">
          {t.resumePageTitle}
        </h1>
        <p className="text-sm text-muted-foreground mb-10 max-w-xl">{t.resumePageSub}</p>

        <div className="grid sm:grid-cols-2 gap-5 mb-8">
          {docs.map(({ kind, title, url }) => {
            const isOpen = openKind === kind;
            return (
              <div key={kind} className="rounded-2xl p-6 bg-card border border-border">
                <h2 className="text-base font-bold mb-5">{title}</h2>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="glow rounded-full">
                    <a href={toDriveDownload(url)} download>
                      <Download size={15} /> {t.downloadPdf}
                    </a>
                  </Button>
                  <Button
                    variant={isOpen ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setOpenKind(isOpen ? null : kind)}
                  >
                    <Eye size={15} /> {t.viewOnline}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Opens right here on the page instead of a new tab. Keyed by url so
            a language switch (which changes the url for the same open kind)
            reloads the iframe to the new-language file automatically. */}
        {openDoc && (
          <div className="rounded-2xl border border-border overflow-hidden bg-card">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <span className="text-sm font-semibold">{openDoc.title}</span>
              <button
                onClick={() => setOpenKind(null)}
                aria-label="close"
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
              >
                <X size={15} />
              </button>
            </div>
            <iframe
              key={openDoc.url}
              src={toDrivePreview(openDoc.url)}
              className="w-full"
              style={{ height: "75vh", minHeight: 420 }}
              allow="autoplay"
              title={openDoc.title}
            />
          </div>
        )}
      </section>
    </Reveal>
  );
}
