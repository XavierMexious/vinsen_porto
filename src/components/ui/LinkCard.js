import Link from "next/link";

// Cangkang kartu yang seluruh areanya adalah link.
export function LinkCard({ href, children }) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden border border-rule bg-paper-2 shadow-block transition-[transform,box-shadow] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-block-hover"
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
  return <div className="flex flex-1 flex-col border-t border-rule p-5">{children}</div>;
}

export function CardCta({ children }) {
  return (
    <span className="mt-4 text-sm font-semibold text-accent underline-offset-4 group-hover:underline">
      {children}
    </span>
  );
}
