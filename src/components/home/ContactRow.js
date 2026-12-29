export default function ContactRow({ row }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 py-3">
      <dt className="w-24 text-sm font-medium text-slate-400">{row.label}</dt>
      <dd className="text-sm text-slate-100">
        {row.href ? (
          <a
            href={row.href}
            className="transition hover:text-indigo-400"
            {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {row.value}
          </a>
        ) : (
          row.value
        )}
      </dd>
    </div>
  );
}
