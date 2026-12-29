"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

function BackLink({ label }) {
  return (
    <Link
      href="/#projects-network"
      className="text-sm font-medium text-indigo-600 hover:underline"
    >
      {label}
    </Link>
  );
}

export default function NetworkDetail({ slug }) {
  const { t } = useLang();
  const p = t.projectsNetwork;
  const item = p.items.find((x) => x.slug === slug);
  const ui = p.detailUi;

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <BackLink label={ui.back} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <BackLink label={ui.back} />

      <header className="mt-6">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="mb-6 w-full rounded-lg object-cover"
          />
        ) : null}
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {item.name}
        </h1>
      </header>

      <Section title={ui.summary}>
        <p className="text-slate-600">{item.summary}</p>
      </Section>

      <Section title={ui.details}>
        <ul className="list-disc space-y-1.5 pl-5 text-slate-600">
          {item.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </Section>

      <Section title={ui.tools}>
        <ul className="flex flex-wrap gap-1.5">
          {item.tools.map((tool) => (
            <li
              key={tool}
              className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {tool}
            </li>
          ))}
        </ul>
      </Section>

      {item.gallery && item.gallery.length > 0 && (
        <Section title={ui.gallery}>
          <div className="grid gap-4 sm:grid-cols-2">
            {item.gallery.map((g, i) => (
              <figure
                key={i}
                className="overflow-hidden rounded-lg border border-slate-200"
              >
                {g.src ? (
                  <img src={g.src} alt={g.caption} className="w-full object-cover" />
                ) : (
                  <div className="flex h-32 items-center justify-center bg-slate-100 text-sm text-slate-400">
                    {ui.photoSoon}
                  </div>
                )}
                <figcaption className="px-3 py-2 text-xs leading-relaxed text-slate-500">
                  {g.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      <div className="mt-12 border-t border-slate-200 pt-6">
        <BackLink label={ui.back} />
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
