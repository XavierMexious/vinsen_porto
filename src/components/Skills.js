"use client";

import { useLang } from "@/components/LanguageProvider";

export default function Skills() {
  const { t } = useLang();
  const s = t.skills;

  return (
    <section id="skills" className="bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {s.title}
        </h2>
        <p className="mt-3 max-w-2xl text-slate-600">{s.intro}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {s.groups.map((g) => (
            <div
              key={g.name}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <h3 className="font-semibold text-slate-900">{g.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
