"use client";

import { useState } from "react";
import { useLang } from "@/providers/LanguageProvider";
import LangToggle from "@/components/layout/LangToggle";
import MenuToggleButton from "@/components/layout/MenuToggleButton";
import Container from "@/components/ui/Container";

const LINKS = [
  { href: "/#about", key: "about" },
  { href: "/#skills", key: "skills" },
  { href: "/#experience", key: "experience" },
  { href: "/#projects-network", key: "projectsNetwork" },
  { href: "/#projects-dev", key: "projectsDev" },
  { href: "/#contact", key: "contact" },
];

export default function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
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
          <LangToggle />
          <MenuToggleButton
            open={open}
            label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          />
        </div>
      </Container>

      {open && (
        <nav className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col py-2">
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
          </Container>
        </nav>
      )}
    </header>
  );
}
