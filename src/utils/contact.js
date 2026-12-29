// Logika murni untuk baris kontak (tanpa JSX), supaya mudah diuji/diubah.
export function isPlaceholder(value) {
  return !value || value.trim().startsWith("{{");
}

export function buildContactRows(c) {
  return [
    { label: c.labels.email, value: c.email, href: `mailto:${c.email}` },
    { label: c.labels.linkedin, value: c.linkedin, href: `https://${c.linkedin}` },
    { label: c.labels.github, value: c.github, href: `https://github.com/${c.github}` },
    {
      label: c.labels.phone,
      value: c.phone,
      href: `tel:${(c.phone || "").replace(/[^+\d]/g, "")}`,
    },
    { label: c.labels.location, value: c.location, href: null },
  ]
    .filter((row) => !isPlaceholder(row.value))
    .map((row) => ({
      ...row,
      href: row.href && !isPlaceholder(row.value) ? row.href : null,
      external: Boolean(row.href && row.href.startsWith("http")),
    }));
}
