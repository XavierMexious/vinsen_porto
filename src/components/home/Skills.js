"use client";

import { useLang } from "@/providers/LanguageProvider";
import PageSection from "@/components/ui/PageSection";
import SkillGroup from "@/components/home/SkillGroup";

export default function Skills() {
  const { t } = useLang();
  const s = t.skills;

  return (
    <PageSection id="skills" tone="muted" title={s.title} intro={s.intro}>
      <div className="grid gap-6 sm:grid-cols-2">
        {s.groups.map((g) => (
          <SkillGroup key={g.name} group={g} />
        ))}
      </div>
    </PageSection>
  );
}
