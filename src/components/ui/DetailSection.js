// Blok berjudul di halaman detail (Ringkasan, Peran, dst).
export default function DetailSection({ title, children }) {
  return (
    <section className="mt-12">
      <h2 className="break-words font-display text-sm leading-relaxed text-ink [overflow-wrap:anywhere]">{title}</h2>
      <div className="mt-4 [&>p]:max-w-prose [&>ul]:max-w-prose [&>ol]:max-w-prose">{children}</div>
    </section>
  );
}
