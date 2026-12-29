"use client";

import { useLang } from "@/components/LanguageProvider";

export default function Hero() {
  const { t } = useLang();

  return (
    <section id="top" className="bg-slate-900 text-white">
      <div className="mx-auto max-w-5xl px-4 py-24 sm:py-32">
        <p className="text-sm font-medium uppercase tracking-widest text-indigo-400">
          {t.hero.kicker}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          {t.hero.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">{t.hero.tagline}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects-dev"
            className="rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
          >
            {t.hero.ctaProjects}
          </a>
          <a
            href="#contact"
            className="rounded-md border border-slate-600 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white"
          >
            {t.hero.ctaContact}
          </a>
        </div>
      </div>
    </section>
  );
}
