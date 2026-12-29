"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

function BackLink({ label }) {
  return (
    <Link
      href="/#projects-dev"
      className="text-sm font-medium text-indigo-600 hover:underline"
    >
      {label}
    </Link>
  );
}

export default function ProjectDetail({ slug }) {
  const { t } = useLang();
  const p = t.projectsDev;
  const project = p.items.find((x) => x.slug === slug);
  const ui = p.detailUi;

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <BackLink label={ui.back} />
      </div>
    );
  }

  const d = project.detail;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <BackLink label={ui.back} />

      <header className="mt-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {project.name}
        </h1>
        <p className="mt-2 text-slate-500">{project.tagline}</p>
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
      </header>

      <Section title={ui.summary}>
        <p className="text-slate-600">{d.summary}</p>
      </Section>

      <Section title={ui.role}>
        <p className="text-slate-600">{d.role}</p>
      </Section>

      <Section title={ui.how}>
        <ol className="space-y-4">
          {d.how.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                {i + 1}
              </span>
              <div>
                <p className="font-medium text-slate-900">{step.title}</p>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={ui.features}>
        <ul className="list-disc space-y-1.5 pl-5 text-slate-600">
          {d.features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </Section>

      <Section title={ui.architecture}>
        <dl className="grid gap-3 sm:grid-cols-2">
          {d.architecture.map((row) => (
            <div
              key={row.label}
              className="rounded-lg border border-slate-200 bg-slate-50 p-3"
            >
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {row.label}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-slate-900">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {d.previous && (
        <Section title={ui.previous}>
          <p className="text-slate-600">{d.previous.body}</p>
          <ul className="mt-4 space-y-3">
            {d.previous.apps.map((app) => (
              <PreviousAppItem key={app.name} app={app} ui={ui} />
            ))}
          </ul>
        </Section>
      )}

      {d.gallery && d.gallery.length > 0 && (
        <Section title={ui.gallery}>
          {d.gallery[0].items ? (
            <div className="space-y-8">
              {d.gallery.map((group, gi) => (
                <div key={gi}>
                  <h3 className="font-semibold text-slate-900">{group.title}</h3>
                  {group.desc && (
                    <p className="mt-1 text-sm text-slate-600">{group.desc}</p>
                  )}
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    {group.items.map((g, i) => (
                      <GalleryFigure key={i} g={g} ui={ui} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {d.gallery.map((g, i) => (
                <GalleryFigure key={i} g={g} ui={ui} />
              ))}
            </div>
          )}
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

function GalleryFigure({ g, ui }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-slate-200">
      {g.src ? (
        <img src={g.src} alt={g.caption} className="w-full object-cover" />
      ) : (
        <div className="flex h-40 items-center justify-center bg-slate-100 text-sm text-slate-400">
          {ui.photoSoon}
        </div>
      )}
      <figcaption className="px-3 py-2 text-xs text-slate-500">{g.caption}</figcaption>
    </figure>
  );
}

function PreviousAppItem({ app, ui }) {
  const [open, setOpen] = useState(false);
  const hasGallery = app.gallery && app.gallery.length > 0;

  return (
    <li className="rounded-lg border border-slate-200 p-4">
      <p className="font-mono text-sm font-medium text-slate-900">{app.name}</p>
      <p className="mt-1 text-sm text-slate-600">{app.desc}</p>

      {hasGallery && (
        <>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100"
          >
            {open ? ui.previousHidePhotos : ui.previousShowPhotos}
          </button>

          {open && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {app.gallery.map((g, i) => (
                <GalleryFigure key={i} g={g} ui={ui} />
              ))}
            </div>
          )}
        </>
      )}
    </li>
  );
}
