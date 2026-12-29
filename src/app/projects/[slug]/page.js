import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectDetail from "@/components/ProjectDetail";
import id from "@/dictionaries/id.json";

export const dynamicParams = false;

export function generateStaticParams() {
  return id.projectsDev.items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = id.projectsDev.items.find((p) => p.slug === slug);
  if (!project) return { title: "Proyek" };
  return {
    title: `${project.name} — Vinsensius Adrian Wijaya`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  return (
    <>
      <Header />
      <main>
        <ProjectDetail slug={slug} />
      </main>
      <Footer />
    </>
  );
}
