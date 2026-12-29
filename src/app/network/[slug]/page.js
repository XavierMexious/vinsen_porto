import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NetworkDetail from "@/components/NetworkDetail";
import id from "@/dictionaries/id.json";

export const dynamicParams = false;

export function generateStaticParams() {
  return id.projectsNetwork.items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = id.projectsNetwork.items.find((p) => p.slug === slug);
  if (!item) return { title: "Proyek Jaringan" };
  return {
    title: `${item.name} — Vinsensius Adrian Wijaya`,
    description: item.summary,
  };
}

export default async function NetworkPage({ params }) {
  const { slug } = await params;
  return (
    <>
      <Header />
      <main>
        <NetworkDetail slug={slug} />
      </main>
      <Footer />
    </>
  );
}
