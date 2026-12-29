import { cx } from "@/utils/cx";

export default function BulletList({ items, small = false, className }) {
  return (
    <ul
      className={cx(
        "list-disc space-y-1.5 pl-5 text-ink-2 marker:text-accent",
        small && "text-sm",
        className
      )}
    >
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
