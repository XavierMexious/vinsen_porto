import TagList from "@/components/ui/TagList";

export default function SkillGroup({ group }) {
  return (
    <div className="border border-rule bg-paper p-6">
      <h3 className="font-semibold text-ink">{group.name}</h3>
      <TagList items={group.items} variant="pill" className="mt-4" />
    </div>
  );
}
