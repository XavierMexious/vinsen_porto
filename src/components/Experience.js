"use client";

import { useLang } from "@/components/LanguageProvider";

export default function Experience() {
  const { t } = useLang();
  const e = t.experience;

  return (
    <section id="experience" className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {e.title}
        </h2>

        <ol className="mt-10 border-l border-slate-200">
          {e.items.map((item, i) => (
            <li key={i} className="relative pl-8 pb-10 last:pb-0">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-indigo-600" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold text-slate-900">{item.role}</h3>
                <span className="text-sm text-slate-500">{item.period}</span>
              </div>
              <p className="text-sm font-medium text-indigo-700">{item.org}</p>
              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
                  {item.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
