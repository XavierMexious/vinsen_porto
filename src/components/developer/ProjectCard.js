"use client";

import { useLang } from "@/providers/LanguageProvider";
import { LinkCard, CardCover, CardBody, CardCta } from "@/components/ui/LinkCard";
import TagList from "@/components/ui/TagList";

function CoverFallback({ name }) {
  return (
    <div className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-indigo-500 to-slate-800 text-2xl font-bold text-white">
      {name}
    </div>
  );
}

function LabeledText({ label, text }) {
  return (
    <p className="line-clamp-3 text-slate-600">
      <span className="font-medium text-slate-900">{label}:</span> {text}
    </p>
  );
}

export default function ProjectCard({ project }) {
  const { t } = useLang();
  const ui = t.projectsDev.ui;

  return (
    <LinkCard href={`/projects/${project.slug}`}>
      <CardCover
        src={project.image}
        alt={project.name}
        heightClass="h-44"
        fallback={<CoverFallback name={project.name} />}
      />
      <CardBody>
        <h3 className="font-semibold text-slate-900">{project.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{project.tagline}</p>

        <div className="mt-4 space-y-2 text-sm">
          <LabeledText label={ui.problem} text={project.problem} />
          <LabeledText label={ui.solution} text={project.solution} />
        </div>

        <TagList items={project.stack} className="mt-4" />
        <CardCta>{ui.cta}</CardCta>
      </CardBody>
    </LinkCard>
  );
}
