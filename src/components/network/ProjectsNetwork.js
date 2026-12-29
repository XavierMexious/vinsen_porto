"use client";

import { useLang } from "@/providers/LanguageProvider";
import CardGridSection from "@/components/ui/CardGridSection";
import NetworkCard from "@/components/network/NetworkCard";

export default function ProjectsNetwork() {
  const { t } = useLang();

  return (
    <CardGridSection
      id="projects-network"
      tone="muted"
      content={t.projectsNetwork}
      renderItem={(item) => <NetworkCard key={item.slug} item={item} />}
    />
  );
}
