"use client";

import { useLang } from "@/providers/LanguageProvider";
import CardGridSection from "@/components/ui/CardGridSection";
import ProjectCard from "@/components/developer/ProjectCard";

export default function ProjectsDev() {
  const { t } = useLang();

  return (
    <CardGridSection
      id="projects-dev"
      tone="light"
      content={t.projectsDev}
      renderItem={(project) => <ProjectCard key={project.slug} project={project} />}
    />
  );
}
