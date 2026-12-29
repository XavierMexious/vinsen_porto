"use client";

import { useLang } from "@/providers/LanguageProvider";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import TetrisBackdrop from "@/components/home/TetrisBackdrop";

export default function Hero() {
  const { t } = useLang();

  return (
    <section id="top" className="relative overflow-hidden bg-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Container className="h-full">
          <div className="h-full opacity-30 md:opacity-60 lg:opacity-90">
            <TetrisBackdrop labels={t.hero.tspin} />
          </div>
        </Container>
      </div>

      <Container className="relative min-h-[34rem] pb-28 pt-20 sm:pb-32 sm:pt-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          {t.hero.kicker}
        </p>
        <h1 className="mt-6 max-w-3xl break-words font-display text-2xl leading-snug text-ink [overflow-wrap:anywhere] sm:text-4xl sm:leading-snug">
          {t.hero.name}
        </h1>
        <p className="mt-8 max-w-xl text-lg text-ink-2">{t.hero.tagline}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="#projects-network">{t.hero.ctaProjects}</Button>
          <Button href="#contact" variant="outline">
            {t.hero.ctaContact}
          </Button>
        </div>
      </Container>
    </section>
  );
}
