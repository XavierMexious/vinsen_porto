import { cx } from "@/utils/cx";

const VARIANTS = {
  chip: {
    list: "gap-1.5",
    item: "bg-paper-3 px-2 py-0.5 text-[11px] font-medium text-ink-2",
  },
  pill: {
    list: "gap-2",
    item: "border border-rule bg-paper-3 px-3 py-1 text-xs font-medium text-ink",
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
