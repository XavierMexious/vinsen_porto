import { cx } from "@/utils/cx";

const VARIANTS = {
  primary: "border-accent bg-accent text-accent-ink hover:bg-focus hover:border-focus",
  outline: "border-rule bg-paper text-ink hover:border-accent hover:text-accent",
};

export default function Button({ href, variant = "primary", external = false, className, children }) {
  return (
    <a
      href={href}
      className={cx(
        "inline-block whitespace-nowrap border px-5 py-2.5 text-sm font-semibold uppercase tracking-wider",
        "shadow-block transition-[transform,box-shadow,background-color,border-color,color] duration-150 ease-out",
        "active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
        VARIANTS[variant],
        className
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
