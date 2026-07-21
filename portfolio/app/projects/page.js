import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects | Harish",
  description:
    "Featured projects by Harish including an AI-powered Plant Disease Detection System using CNN and JewelKart, a full stack jewellery e-commerce platform.",
};

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Two projects that reflect how I think: one applies AI to a real agricultural problem, the other delivers a complete, production-style e-commerce experience."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
