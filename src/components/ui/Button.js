import { cx } from "@/utils/cx";

const VARIANTS = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-500",
  outline:
    "border border-slate-600 text-slate-200 hover:border-slate-400 hover:text-white",
};

export default function Button({ href, variant = "primary", external = false, className, children }) {
  return (
    <a
      href={href}
      className={cx(
        "rounded-md px-5 py-2.5 text-sm font-medium transition",
        VARIANTS[variant],
        className
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
