import Container from "../components/common/Container";
import PageIntro from "../components/common/PageIntro";
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <>
      <PageIntro
        eyebrow="Skills"
        title="A practical toolkit for complete products."
        description="I choose familiar, dependable tools and use them with care—from the first component to the final API response."
      />
      <section className="py-24 sm:py-32">
        <Container className="space-y-4">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              className="group grid gap-8 rounded-[2rem] border border-ink-950/10 bg-white p-7 transition-transform hover:-translate-y-1 md:grid-cols-[0.8fr_1.2fr] md:p-10"
            >
              <div>
                <span className="font-mono text-xs text-violet-500">
                  / 0{index + 1}
                </span>
                <h2 className="display-text mt-4 text-5xl">{group.title}</h2>
                <p className="mt-3 leading-7 text-ink-600">
                  {group.description}
                </p>
              </div>
              <div className="flex flex-wrap content-center gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-ink-950/10 bg-cream-50 px-4 py-2 text-sm font-bold text-ink-800 group-hover:border-violet-400/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
