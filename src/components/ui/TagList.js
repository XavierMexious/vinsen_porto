import { cx } from "@/utils/cx";

const VARIANTS = {
  chip: {
    list: "gap-1.5",
    item: "rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600",
  },
  pill: {
    list: "gap-2",
    item: "rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700",
  },
};

export default function TagList({ items, variant = "chip", className }) {
  const style = VARIANTS[variant];
  return (
    <ul className={cx("flex flex-wrap", style.list, className)}>
      {items.map((item) => (
        <li key={item} className={style.item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
