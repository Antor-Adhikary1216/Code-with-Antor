import { ArrowLeft, CheckCircle2, ExternalLink, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Container from "../components/common/Container";
import { findProjectBySlug } from "../data/projects";
import NotFound from "./NotFound";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = findProjectBySlug(slug);

  if (!project) {
    return <NotFound />;
  }

  return (
    <article>
      <header className="relative overflow-hidden bg-ink-950 pb-16 pt-36 text-white sm:pt-44">
        <div className="grid-noise absolute inset-0" />
        <Container className="relative">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-bold text-white/50 hover:text-acid-400"
          >
            <ArrowLeft size={17} />
            All projects
          </Link>
          <p className="eyebrow mt-12 text-acid-400">{project.category}</p>
          <h1 className="display-text mt-6 max-w-5xl text-6xl leading-[0.9] sm:text-8xl">
            {project.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/55">
            {project.summary}
          </p>
          <div
            className={`relative mt-12 h-52 overflow-hidden rounded-[2rem] bg-gradient-to-br sm:h-72 ${project.accent}`}
          >
            <span className="absolute -right-8 -top-20 h-72 w-72 rounded-full border-[52px] border-white/20" />
            <span className="absolute bottom-7 left-7 font-mono text-xs font-bold tracking-widest text-ink-950/55 uppercase">
              Case study / {project.slug}
            </span>
          </div>
        </Container>
      </header>

      <section className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow text-violet-500">Overview</p>
            <h2 className="display-text mt-5 text-5xl">The project</h2>
            <p className="mt-5 text-lg leading-8 text-ink-600">
              {project.description}
            </p>
            <h2 className="display-text mt-14 text-5xl">Key highlights</h2>
            <ul className="mt-5 space-y-4">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-ink-600">
                  <CheckCircle2
                    size={20}
                    className="mt-1 shrink-0 text-violet-500"
                  />
                  <span className="leading-7">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-[2rem] bg-ink-950 p-7 text-white sm:p-9">
            <p className="font-mono text-xs tracking-widest text-acid-400 uppercase">
              Technology
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-bold text-white/70"
                >
                  {technology}
                </span>
              ))}
            </div>
            {(project.liveUrl || project.repositoryUrl) && (
              <div className="mt-7 flex flex-col gap-3">
                {project.liveUrl && (
                  <ProjectLink
                    href={project.liveUrl}
                    icon={ExternalLink}
                    label="Open live project"
                  />
                )}
                {project.repositoryUrl && (
                  <ProjectLink
                    href={project.repositoryUrl}
                    icon={Github}
                    label="View source code"
                  />
                )}
              </div>
            )}
          </aside>
        </Container>
      </section>
    </article>
  );
}

function ProjectLink({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 text-sm font-bold text-acid-400 hover:text-white"
    >
      <Icon size={18} />
      {label}
    </a>
  );
}
