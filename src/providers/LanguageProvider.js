"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_LANG, getDictionary, isLang } from "@/services/content";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(DEFAULT_LANG);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (isLang(saved)) setLangState(saved);
    } catch (e) {
      // localStorage not available; keep default
    }
  }, []);

  function setLang(next) {
    setLangState(next);
    try {
      localStorage.setItem("lang", next);
    } catch (e) {
      // ignore write failure
    }
  }

  const value = { lang, setLang, t: getDictionary(lang) };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLang must be used inside <LanguageProvider>");
  }
  return ctx;
}
