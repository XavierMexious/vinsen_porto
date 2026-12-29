// Blok berjudul di halaman detail (Ringkasan, Peran, dst).
export default function DetailSection({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
