"use client";

import { createContext, useContext, useEffect, useState } from "react";
import id from "@/dictionaries/id.json";
import en from "@/dictionaries/en.json";

const dictionaries = { id, en };

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("id");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "id" || saved === "en") {
        setLangState(saved);
      }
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

  const value = {
    lang,
    setLang,
    t: dictionaries[lang] || dictionaries.id,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLang must be used inside <LanguageProvider>");
  }
  return ctx;
}
