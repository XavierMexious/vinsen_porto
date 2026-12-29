import Link from "next/link";

// Cangkang kartu yang seluruh areanya adalah link.
export function LinkCard({ href, children }) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-indigo-300 hover:shadow-md"
    >
      {children}
    </Link>
  );
}

export function CardCover({ src, alt, heightClass, fallback = null }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={`${heightClass} w-full object-cover`} />;
  }
  return fallback;
}

export function CardBody({ children }) {
  return <div className="flex flex-1 flex-col p-5">{children}</div>;
}

export function CardCta({ children }) {
  return (
    <span className="mt-4 text-sm font-medium text-indigo-600 group-hover:underline">
      {children}
    </span>
  );
}
