import BulletList from "@/components/ui/BulletList";

export default function TimelineItem({ item }) {
  return (
    <li className="relative pl-8 pb-10 last:pb-0">
      <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 border-2 border-paper bg-accent" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-semibold text-ink">{item.role}</h3>
        <span className="text-sm text-muted">{item.period}</span>
      </div>
      <p className="text-sm font-medium text-accent">{item.org}</p>
      {item.bullets && item.bullets.length > 0 && (
        <BulletList items={item.bullets} small className="mt-3" />
      )}
    </li>
  );
}
