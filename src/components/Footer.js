"use client";

import { useLang } from "@/components/LanguageProvider";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-5xl px-4 py-6 text-center text-xs">
        {t.footer.text}
      </div>
    </footer>
  );
}
