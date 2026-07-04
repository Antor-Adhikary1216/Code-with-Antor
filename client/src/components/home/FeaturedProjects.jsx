import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ProjectCard from "../projects/ProjectCard";

export default function FeaturedProjects() {
  return (
    <section className="bg-ink-950 py-24 text-white sm:py-32">
      <Container>
        <div className="[&_h2]:text-white [&_p]:text-white/50">
          <SectionHeading
            eyebrow="Selected work"
            title="Built to be used, not just viewed."
            description="Selected projects combining interface design, application logic, and careful implementation."
          />
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.slug} project={project} dark />
          ))}
        </div>
        <Link
          to="/projects"
          className="mt-10 inline-flex items-center gap-2 text-sm font-extrabold text-acid-400 hover:text-white"
        >
          View every project
          <ArrowRight size={18} />
        </Link>
      </Container>
    </section>
  );
}
