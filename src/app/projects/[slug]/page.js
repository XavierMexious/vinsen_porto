import PageShell from "@/components/layout/PageShell";
import ProjectDetail from "@/components/developer/ProjectDetail";
import { findBySlug, devProjects, siteName } from "@/services/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return devProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = findBySlug(devProjects, slug);
  if (!project) return { title: "Proyek" };
  return {
    title: `${project.name} — ${siteName}`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  return (
    <PageShell>
      <ProjectDetail slug={slug} />
    </PageShell>
  );
}
