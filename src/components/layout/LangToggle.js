"use client";

import { LANGS } from "@/services/content";
import { useLang } from "@/providers/LanguageProvider";
import { cx } from "@/utils/cx";

export default function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex overflow-hidden border border-rule text-xs font-semibold">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={cx(
            "px-2 py-1 transition",
            lang === code
              ? "bg-accent text-accent-ink"
              : "bg-paper text-ink-2 hover:bg-paper-2"
          )}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
