"use client";

import { useLang } from "@/providers/LanguageProvider";
import { LinkCard, CardCover, CardBody, CardCta } from "@/components/ui/LinkCard";
import TagList from "@/components/ui/TagList";

export default function NetworkCard({ item }) {
  const { t } = useLang();
  const ui = t.projectsNetwork.ui;

  return (
    <LinkCard href={`/network/${item.slug}`}>
      <CardCover src={item.image} alt={item.name} heightClass="h-40" />
      <CardBody>
        <h3 className="font-semibold text-slate-900">{item.name}</h3>
        <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
        <TagList items={item.tools} className="mt-4" />
        <CardCta>{ui.cta}</CardCta>
      </CardBody>
    </LinkCard>
  );
}
