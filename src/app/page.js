import PageShell from "@/components/layout/PageShell";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Skills from "@/components/home/Skills";
import Experience from "@/components/home/Experience";
import ProjectsDev from "@/components/developer/ProjectsDev";
import ProjectsNetwork from "@/components/network/ProjectsNetwork";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <ProjectsNetwork />
      <ProjectsDev />
      <Contact />
    </PageShell>
  );
}
