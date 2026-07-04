import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project, dark = false }) {
  const cardColors = dark
    ? "border-white/10 bg-white/[0.045]"
    : "border-ink-950/10 bg-white";
  const bodyColors = dark ? "text-white/50" : "text-ink-600";

  return (
    <article
      className={`group overflow-hidden rounded-[2rem] border ${cardColors}`}
    >
      <div
        className={`relative flex h-56 items-end overflow-hidden bg-gradient-to-br ${project.accent} p-6`}
      >
        <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[28px] border-white/20 transition-transform duration-500 group-hover:scale-125" />
        <p className="rounded-full bg-ink-950 px-3 py-1.5 text-[0.65rem] font-bold tracking-wide text-white uppercase">
          {project.category}
        </p>
      </div>
      <div className="p-7">
        <h2 className="display-text text-4xl">{project.title}</h2>
        <p className={`mt-3 leading-7 ${bodyColors}`}>{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className={`rounded-full px-3 py-1.5 text-[0.68rem] font-bold ${
                dark
                  ? "border border-white/10 text-white/70"
                  : "border border-ink-950/10 text-ink-800"
              }`}
            >
              {technology}
            </span>
          ))}
        </div>
        <Link
          to={`/projects/${project.slug}`}
          className={`mt-7 inline-flex items-center gap-2 text-sm font-extrabold group-hover:gap-3 ${
            dark ? "text-acid-400" : "text-coral-600"
          }`}
        >
          Read case study
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}
