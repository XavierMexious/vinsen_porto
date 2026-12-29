"use client";

import { useLang } from "@/components/LanguageProvider";

export default function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {a.title}
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-[220px_1fr]">
          <div className="mx-auto w-full max-w-[220px]">
            {a.photo ? (
              <img
                src={a.photo}
                alt={t.meta.name}
                className="aspect-square w-full rounded-2xl object-cover shadow-sm"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-slate-900 text-4xl font-bold text-white">
                {t.meta.initials}
              </div>
            )}
          </div>

          <div>
            <p className="text-slate-600">{a.p1}</p>
            <p className="mt-4 text-slate-600">{a.p2}</p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {a.facts.map((f) => (
                <div
                  key={f.label}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                >
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
