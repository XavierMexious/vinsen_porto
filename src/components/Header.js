"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";

const LINKS = [
  { href: "/#about", key: "about" },
  { href: "/#skills", key: "skills" },
  { href: "/#experience", key: "experience" },
  { href: "/#projects-network", key: "projectsNetwork" },
  { href: "/#projects-dev", key: "projectsDev" },
  { href: "/#contact", key: "contact" },
];

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="/#top" className="font-semibold tracking-tight text-slate-900">
          {t.meta.name}
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-600 transition hover:text-indigo-600"
            >
              {t.nav[l.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex overflow-hidden rounded-md border border-slate-300 text-xs font-medium">
            <button
              type="button"
              onClick={() => setLang("id")}
              className={
                "px-2 py-1 transition " +
                (lang === "id"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-50")
              }
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={
                "px-2 py-1 transition " +
                (lang === "en"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-50")
              }
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="rounded-md border border-slate-300 p-1.5 text-slate-600 md:hidden"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white md:hidden">
          <div className="mx-auto flex max-w-5xl flex-col px-4 py-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-slate-600 hover:text-indigo-600"
              >
                {t.nav[l.key]}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
