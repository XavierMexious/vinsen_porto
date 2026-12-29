import PageShell from "@/components/layout/PageShell";
import NetworkDetail from "@/components/network/NetworkDetail";
import { findBySlug, networkProjects, siteName } from "@/services/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return networkProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = findBySlug(networkProjects, slug);
  if (!item) return { title: "Proyek Jaringan" };
  return {
    title: `${item.name} — ${siteName}`,
    description: item.summary,
  };
}

export default async function NetworkPage({ params }) {
  const { slug } = await params;
  return (
    <PageShell>
      <NetworkDetail slug={slug} />
    </PageShell>
  );
}
