"use client";

import { LANGS } from "@/services/content";
import { useLang } from "@/providers/LanguageProvider";
import { cx } from "@/utils/cx";

export default function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex overflow-hidden rounded-md border border-slate-300 text-xs font-medium">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={cx(
            "px-2 py-1 transition",
            lang === code
              ? "bg-indigo-600 text-white"
              : "bg-white text-slate-600 hover:bg-slate-50"
          )}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
