"use client";

import { useLang } from "@/providers/LanguageProvider";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  const { t } = useLang();

  return (
    <section id="top" className="bg-slate-900 text-white">
      <Container className="py-24 sm:py-32">
        <p className="text-sm font-medium uppercase tracking-widest text-indigo-400">
          {t.hero.kicker}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">{t.hero.name}</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">{t.hero.tagline}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="#projects-dev">{t.hero.ctaProjects}</Button>
          <Button href="#contact" variant="outline">
            {t.hero.ctaContact}
          </Button>
        </div>
      </Container>
    </section>
  );
}
