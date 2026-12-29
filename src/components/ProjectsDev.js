"use client";

import { useLang } from "@/components/LanguageProvider";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsDev() {
  const { t } = useLang();
  const p = t.projectsDev;

  return (
    <section id="projects-dev" className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {p.title}
        </h2>
        <p className="mt-3 max-w-2xl text-slate-600">{p.intro}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {p.items.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
