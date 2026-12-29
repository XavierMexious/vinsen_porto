import TagList from "@/components/ui/TagList";

export default function SkillGroup({ group }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="font-semibold text-slate-900">{group.name}</h3>
      <TagList items={group.items} variant="pill" className="mt-4" />
    </div>
  );
}
