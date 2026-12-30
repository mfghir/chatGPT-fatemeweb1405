"use client";

import { useSite } from "./SiteContext";

export default function Footer() {
  const { t } = useSite();
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-8 text-[11px] text-muted-foreground">
      <span className="font-mono tracking-[.08em]">© {new Date().getFullYear()} FATEME GHAFARI — {t.footer}</span>
      <span>{t.made}</span>
    </footer>
  );
}
