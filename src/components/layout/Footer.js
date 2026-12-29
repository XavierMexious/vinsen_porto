"use client";

import { useLang } from "@/providers/LanguageProvider";
import Container from "@/components/ui/Container";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-slate-900 text-slate-400">
      <Container className="py-6 text-center text-xs">{t.footer.text}</Container>
    </footer>
  );
}
