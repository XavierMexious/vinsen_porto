"use client";

import { useLang } from "@/providers/LanguageProvider";
import PageSection from "@/components/ui/PageSection";
import DefinitionBox from "@/components/ui/DefinitionBox";
import ProfileImage from "@/components/home/ProfileImage";

export default function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <PageSection id="about" title={a.title}>
      <div className="grid gap-10 md:grid-cols-[220px_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-[220px]">
          <ProfileImage src={a.photo} name={t.meta.name} initials={t.meta.initials} />
        </div>

        <div>
          <p className="max-w-prose text-ink-2">{a.p1}</p>
          <p className="mt-4 max-w-prose text-ink-2">{a.p2}</p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {a.facts.map((f) => (
              <DefinitionBox key={f.label} label={f.label} value={f.value} />
            ))}
          </dl>
        </div>
      </div>
    </PageSection>
  );
}
