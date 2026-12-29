"use client";

import { useLang } from "@/providers/LanguageProvider";
import { findBySlug } from "@/services/content";
import Container from "@/components/ui/Container";
import BackLink from "@/components/ui/BackLink";
import DetailSection from "@/components/ui/DetailSection";
import BulletList from "@/components/ui/BulletList";
import TagList from "@/components/ui/TagList";
import { GalleryGrid } from "@/components/ui/Gallery";

const BACK_HREF = "/#projects-network";

export default function NetworkDetail({ slug }) {
  const { t } = useLang();
  const p = t.projectsNetwork;
  const item = findBySlug(p.items, slug);
  const ui = p.detailUi;

  if (!item) {
    return (
      <Container width="detail" className="py-20">
        <BackLink href={BACK_HREF} label={ui.back} />
      </Container>
    );
  }

  const hasGallery = item.gallery && item.gallery.length > 0;

  return (
    <Container width="detail" className="py-12">
      <BackLink href={BACK_HREF} label={ui.back} />

      <header className="mt-6">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image} alt={item.name} className="mb-6 w-full border border-rule object-cover" />
        ) : null}
        <h1 className="break-words font-display text-lg leading-relaxed text-ink [overflow-wrap:anywhere] sm:text-2xl sm:leading-relaxed">{item.name}</h1>
      </header>

      <DetailSection title={ui.summary}>
        <p className="text-ink-2">{item.summary}</p>
      </DetailSection>

      <DetailSection title={ui.details}>
        <BulletList items={item.bullets} />
      </DetailSection>

      <DetailSection title={ui.tools}>
        <TagList items={item.tools} />
      </DetailSection>

      {hasGallery && (
        <DetailSection title={ui.gallery}>
          <GalleryGrid items={item.gallery} placeholder={ui.photoSoon} />
        </DetailSection>
      )}

      <div className="mt-12 border-t border-rule pt-6">
        <BackLink href={BACK_HREF} label={ui.back} />
      </div>
    </Container>
  );
}
