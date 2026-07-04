import Container from "../components/common/Container";
import PageIntro from "../components/common/PageIntro";
import ProjectGrid from "../components/projects/ProjectGrid";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <>
      <PageIntro
        eyebrow="Projects"
        title="Useful products, built with intention."
        description="Each project is an opportunity to simplify a real workflow, make careful technical choices, and learn something new."
      />
      <section className="py-24 sm:py-32">
        <Container>
          <ProjectGrid projects={projects} />
        </Container>
      </section>
    </>
  );
}
