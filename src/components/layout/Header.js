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
    <header className="sticky top-0 z-50 border-b-2 border-rule bg-paper">
      <Container className="flex items-center justify-between gap-6 py-3">
        <a href="/#top" className="shrink-0 font-display text-[0.65rem] leading-none text-ink sm:text-xs">
          <span className="sm:hidden">{t.meta.initials}</span>
          <span className="hidden sm:inline">{t.meta.name}</span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-ink-2 transition-colors hover:text-accent"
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
        <nav className="border-t border-rule bg-paper lg:hidden">
          <Container className="flex flex-col py-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-semibold uppercase tracking-wider text-ink-2 hover:text-accent"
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
