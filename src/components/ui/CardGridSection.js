import PageSection from "@/components/ui/PageSection";

// Section berisi grid kartu. Jenis kartu dipasang lewat renderItem (open/closed).
export default function CardGridSection({ id, tone, content, renderItem }) {
  return (
    <PageSection id={id} tone={tone} title={content.title} intro={content.intro}>
      <div className="grid gap-6 sm:grid-cols-2">{content.items.map(renderItem)}</div>
    </PageSection>
  );
}
