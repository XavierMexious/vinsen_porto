"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function ProjectCard({ project }) {
  const { t } = useLang();
  const ui = t.projectsDev.ui;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-indigo-300 hover:shadow-md"
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.name}
          className="h-44 w-full object-cover"
        />
      ) : (
        <div className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-indigo-500 to-slate-800 text-2xl font-bold text-white">
          {project.name}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-slate-900">{project.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{project.tagline}</p>

        <div className="mt-4 space-y-2 text-sm">
          <p className="line-clamp-3 text-slate-600">
            <span className="font-medium text-slate-900">{ui.problem}:</span>{" "}
            {project.problem}
          </p>
          <p className="line-clamp-3 text-slate-600">
            <span className="font-medium text-slate-900">{ui.solution}:</span>{" "}
            {project.solution}
          </p>
        </div>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <li
              key={s}
              className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {s}
            </li>
          ))}
        </ul>

        <span className="mt-4 text-sm font-medium text-indigo-600 group-hover:underline">
          {ui.cta}
        </span>
      </div>
    </Link>
  );
}
