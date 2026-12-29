"use client";

import { useLang } from "@/components/LanguageProvider";
import NetworkCard from "@/components/NetworkCard";

export default function ProjectsNetwork() {
  const { t } = useLang();
  const p = t.projectsNetwork;

  return (
    <section id="projects-network" className="bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {p.title}
        </h2>
        <p className="mt-3 max-w-2xl text-slate-600">{p.intro}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {p.items.map((item) => (
            <NetworkCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
