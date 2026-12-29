"use client";

import { useLang } from "@/components/LanguageProvider";

function isPlaceholder(v) {
  return !v || v.trim().startsWith("{{");
}

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;

  const rows = [
    {
      label: c.labels.email,
      value: c.email,
      href: isPlaceholder(c.email) ? null : `mailto:${c.email}`,
    },
    {
      label: c.labels.linkedin,
      value: c.linkedin,
      href: isPlaceholder(c.linkedin) ? null : `https://${c.linkedin}`,
    },
    {
      label: c.labels.github,
      value: c.github,
      href: isPlaceholder(c.github) ? null : `https://github.com/${c.github}`,
    },
    {
      label: c.labels.phone,
      value: c.phone,
      href: isPlaceholder(c.phone)
        ? null
        : `tel:${c.phone.replace(/[^+\d]/g, "")}`,
    },
    { label: c.labels.location, value: c.location, href: null },
  ];

  return (
    <section id="contact" className="bg-slate-900 text-white">
      <div className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="text-3xl font-bold tracking-tight">{c.title}</h2>
        <p className="mt-3 max-w-2xl text-slate-300">{c.intro}</p>

        <dl className="mt-10 divide-y divide-slate-800 border-y border-slate-800">
          {rows
            .filter((r) => !isPlaceholder(r.value))
            .map((r) => (
              <div
                key={r.label}
                className="flex flex-wrap items-baseline gap-x-4 py-3"
              >
                <dt className="w-24 text-sm font-medium text-slate-400">
                  {r.label}
                </dt>
                <dd className="text-sm text-slate-100">
                  {r.href ? (
                    <a
                      href={r.href}
                      className="transition hover:text-indigo-400"
                      target={r.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        r.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {r.value}
                    </a>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            ))}
        </dl>

        {!isPlaceholder(c.cvHref) && (
          <a
            href={c.cvHref}
            className="mt-8 inline-block rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.cvLabel}
          </a>
        )}
      </div>
    </section>
  );
}
