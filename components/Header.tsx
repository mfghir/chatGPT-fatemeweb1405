"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useSite } from "./SiteContext";
import { Button } from "@/components/ui/button";
import type { Locale, Theme } from "@/lib/types";

const LOCALE_SHORT: Record<Locale, string> = { fa: "فا", en: "EN" };
const LOCALES: Locale[] = ["fa", "en"];

const THEMES: { code: Theme; icon: typeof Sun; label: string }[] = [
  { code: "light", icon: Sun, label: "light theme" },
  { code: "dark", icon: Moon, label: "dark theme" },
];

// Language and theme now share the exact same visual treatment: a row of
// always-visible small buttons in one bordered pill, so every option is
// visible at a glance for both.
function PreferencesSwitcher() {
  const { locale, setLocale, theme, setTheme } = useSite();

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
        {LOCALES.map((code) => (
          <Button
            key={code}
            size="sm"
            variant={locale === code ? "default" : "ghost"}
            className="h-6 px-2.5 rounded-full text-[11px] font-semibold"
            onClick={() => setLocale(code)}
          >
            {LOCALE_SHORT[code]}
          </Button>
        ))}
      </div>
      <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
        {THEMES.map(({ code, icon: Icon, label }) => (
          <Button
            key={code}
            size="icon"
            variant={theme === code ? "default" : "ghost"}
            className="h-6 w-6 rounded-full transition-transform hover:scale-110 active:scale-90"
            aria-label={label}
            onClick={() => setTheme(code)}
          >
            <Icon size={12} />
          </Button>
        ))}
      </div>
    </div>
  );
}

// The approved geometric FG mark: two angular strokes and the blue dot.
function Logo() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      className="h-11 w-11 shrink-0 text-foreground transition-transform duration-300 group-hover:-translate-y-0.5"
      fill="none"
    >
      <path fill="currentColor" d="M14 222V76C14 36 39 14 79 14h91l-31 48H91c-18 0-28 10-28 28v55L14 222Z" />
      <path fill="currentColor" d="M63 103h163v57c0 40-23 66-65 66h-91l33-49h48c17 0 27-9 29-25H63l35-49Z" />
      <circle cx="188" cy="42" r="23" fill="#007BFF" />
    </svg>
  );
}

export default function Header() {
  const { t } = useSite();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/works", label: t.nav.work },
    { href: "/services", label: t.nav.services },
    { href: "/resume", label: t.nav.resume },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b border-border/50 backdrop-blur-xl transition-all"
      style={{
        background: scrolled ? "color-mix(in srgb, var(--background) 88%, transparent)" : "color-mix(in srgb, var(--background) 72%, transparent)",
        boxShadow: scrolled ? "0 8px 30px rgba(0,0,0,.04)" : "none",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-6 py-3 md:py-3.5">
        {/* Approved geometric FG brand mark + name */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group" aria-label={t.name}>
          <Logo />
          <span className="flex flex-col">
            <span className="text-sm font-extrabold tracking-tight leading-tight">{t.name}</span>
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">UI / UX Designer</span>
          </span>
        </Link>

        {/* Nav: plain text links, active one underlined — no filled pill container */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7 mx-auto">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href === "/" && pathname === "/");
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
                className="relative rounded-full px-2.5 py-2 text-[11px] font-semibold tracking-wide transition-colors hover:bg-muted hover:text-foreground" style={{ color: active ? "var(--primary)" : "var(--muted-foreground)" }}>
                {item.label}
                <span
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-primary transition-all duration-300"
                  style={{ width: active ? "100%" : "0%" }}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <PreferencesSwitcher />
          <Button
            size="icon"
            variant="outline"
            className="rounded-xl md:hidden"
            aria-label="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={16} className="text-primary" /> : <Menu size={16} className="text-primary" />}
          </Button>
        </div>
      </div>

      <div
        className="md:hidden grid transition-all duration-300 ease-in-out border-t border-border/70 bg-background/95 backdrop-blur-xl"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 pt-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
