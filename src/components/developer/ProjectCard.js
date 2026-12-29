"use client";

import { useLang } from "@/providers/LanguageProvider";
import { LinkCard, CardCover, CardBody, CardCta } from "@/components/ui/LinkCard";
import TagList from "@/components/ui/TagList";
import Tetromino, { SHAPE_NAMES } from "@/components/ui/Tetromino";

// Bentuk tetromino ditentukan dari nama proyek, jadi tiap kartu punya potongan sendiri.
function shapeFor(name) {
  const hash = [...name].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 36);
  return SHAPE_NAMES[hash % SHAPE_NAMES.length];
}

function CoverFallback({ name }) {
  return (
    <div className="flex h-44 w-full items-center justify-between gap-4 bg-paper-3 p-6">
      <span className="min-w-0 break-words font-display text-sm leading-relaxed text-ink [overflow-wrap:anywhere]">
        {name}
      </span>
      <Tetromino shape={shapeFor(name)} size={22} />
    </div>
  );
}

function LabeledText({ label, text }) {
  return (
    <p className="line-clamp-3 text-ink-2">
      <span className="font-medium text-ink">{label}:</span> {text}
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
        <h3 className="font-semibold text-ink">{project.name}</h3>
        <p className="mt-1 text-sm text-muted">{project.tagline}</p>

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
