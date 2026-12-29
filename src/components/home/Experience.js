"use client";

import { useLang } from "@/providers/LanguageProvider";
import PageSection from "@/components/ui/PageSection";
import TimelineItem from "@/components/home/TimelineItem";

export default function Experience() {
  const { t } = useLang();
  const e = t.experience;

  return (
    <PageSection id="experience" title={e.title}>
      <ol className="border-l border-slate-200">
        {e.items.map((item, i) => (
          <TimelineItem key={i} item={item} />
        ))}
      </ol>
    </PageSection>
  );
}
