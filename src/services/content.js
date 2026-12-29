// Satu-satunya pintu akses ke data (dictionaries).
// Komponen dan halaman bergantung ke file ini, bukan ke JSON langsung.
import id from "@/dictionaries/id.json";
import en from "@/dictionaries/en.json";

const dictionaries = { id, en };

export const DEFAULT_LANG = "id";
export const LANGS = Object.keys(dictionaries);

export function isLang(value) {
  return LANGS.includes(value);
}

export function getDictionary(lang) {
  return dictionaries[lang] || dictionaries[DEFAULT_LANG];
}

export function findBySlug(items, slug) {
  return items.find((item) => item.slug === slug);
}

// Dipakai di sisi server (generateStaticParams, metadata): selalu bahasa default.
const defaults = getDictionary(DEFAULT_LANG);
export const siteName = defaults.meta.name;
export const devProjects = defaults.projectsDev.items;
export const networkProjects = defaults.projectsNetwork.items;
