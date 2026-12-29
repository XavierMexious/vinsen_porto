"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function NetworkCard({ item }) {
  const { t } = useLang();
  const ui = t.projectsNetwork.ui;

  return (
    <Link
      href={`/network/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-indigo-300 hover:shadow-md"
    >
      {item.image ? (
        <img
          src={item.image}
          alt={item.name}
          className="h-40 w-full object-cover"
        />
      ) : null}

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-slate-900">{item.name}</h3>
        <p className="mt-1 text-sm text-slate-600">{item.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {item.tools.map((tool) => (
            <li
              key={tool}
              className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {tool}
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
