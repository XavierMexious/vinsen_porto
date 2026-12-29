import DefinitionBox from "@/components/ui/DefinitionBox";

export default function ArchitectureGrid({ rows }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {rows.map((row) => (
        <DefinitionBox key={row.label} label={row.label} value={row.value} compact />
      ))}
    </dl>
  );
}
