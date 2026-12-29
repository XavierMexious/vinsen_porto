"use client";

import { useLang } from "@/providers/LanguageProvider";
import { findBySlug } from "@/services/content";
import Container from "@/components/ui/Container";
import BackLink from "@/components/ui/BackLink";
import DetailSection from "@/components/ui/DetailSection";
import BulletList from "@/components/ui/BulletList";
import TagList from "@/components/ui/TagList";
import Gallery from "@/components/ui/Gallery";
import StepList from "@/components/developer/detail/StepList";
import ArchitectureGrid from "@/components/developer/detail/ArchitectureGrid";
import PreviousApps from "@/components/developer/detail/PreviousApps";

const BACK_HREF = "/#projects-dev";

export default function ProjectDetail({ slug }) {
  const { t } = useLang();
  const p = t.projectsDev;
  const project = findBySlug(p.items, slug);
  const ui = p.detailUi;

  if (!project) {
    return (
      <Container width="detail" className="py-20">
        <BackLink href={BACK_HREF} label={ui.back} />
      </Container>
    );
  }

  const d = project.detail;
  const hasGallery = d.gallery && d.gallery.length > 0;

  return (
    <Container width="detail" className="py-12">
      <BackLink href={BACK_HREF} label={ui.back} />

      <header className="mt-6">
        <h1 className="break-words font-display text-lg leading-relaxed text-ink [overflow-wrap:anywhere] sm:text-2xl sm:leading-relaxed">{project.name}</h1>
        <p className="mt-2 text-muted">{project.tagline}</p>
        <TagList items={project.stack} className="mt-4" />
      </header>

      <DetailSection title={ui.summary}>
        <p className="text-ink-2">{d.summary}</p>
      </DetailSection>

      <DetailSection title={ui.role}>
        <p className="text-ink-2">{d.role}</p>
      </DetailSection>

      <DetailSection title={ui.how}>
        <StepList steps={d.how} />
      </DetailSection>

      <DetailSection title={ui.features}>
        <BulletList items={d.features} />
      </DetailSection>

      <DetailSection title={ui.architecture}>
        <ArchitectureGrid rows={d.architecture} />
      </DetailSection>

      {d.previous && (
        <DetailSection title={ui.previous}>
          <PreviousApps previous={d.previous} ui={ui} />
        </DetailSection>
      )}

      {hasGallery && (
        <DetailSection title={ui.gallery}>
          <Gallery gallery={d.gallery} placeholder={ui.photoSoon} />
        </DetailSection>
      )}

      <div className="mt-12 border-t border-rule pt-6">
        <BackLink href={BACK_HREF} label={ui.back} />
      </div>
    </Container>
  );
}
