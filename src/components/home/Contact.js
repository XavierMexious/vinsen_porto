"use client";

import { useLang } from "@/providers/LanguageProvider";
import PageSection from "@/components/ui/PageSection";
import Button from "@/components/ui/Button";
import ContactRow from "@/components/home/ContactRow";
import { buildContactRows, isPlaceholder } from "@/utils/contact";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const rows = buildContactRows(c);

  return (
    <PageSection id="contact" tone="dark" title={c.title} intro={c.intro}>
      <dl className="divide-y divide-rule border-y border-rule">
        {rows.map((row) => (
          <ContactRow key={row.label} row={row} />
        ))}
      </dl>

      {!isPlaceholder(c.cvHref) && (
        <Button href={c.cvHref} external className="mt-8 inline-block">
          {c.cvLabel}
        </Button>
      )}
    </PageSection>
  );
}
