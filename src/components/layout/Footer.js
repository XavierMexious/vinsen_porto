"use client";

import { useLang } from "@/providers/LanguageProvider";
import Container from "@/components/ui/Container";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t-2 border-rule bg-paper-2 text-muted">
      <Container className="py-6 text-center text-xs">{t.footer.text}</Container>
    </footer>
  );
}
