import { skillGroups } from "../../data/skills";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

export default function SkillsPreview() {
  return (
    <section className="border-y border-ink-950/10 bg-cream-100 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Toolkit"
          title="Right tools. Clear reasons."
          description="A practical stack for designing, building, testing, and shipping modern web applications."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              className="group rounded-[2rem] border border-ink-950/10 bg-cream-50 p-7 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-ink-600">
                  /0{index + 1}
                </span>
                <span className="h-2 w-2 rounded-full bg-violet-400 transition-transform group-hover:scale-[1.8]" />
              </div>
              <h3 className="display-text mt-10 text-4xl">{group.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ink-600">
                {group.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-ink-950/10 px-3 py-1.5 text-[0.68rem] font-bold text-ink-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
