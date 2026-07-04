import { HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import Container from "../components/common/Container";
import PageIntro from "../components/common/PageIntro";
import SectionHeading from "../components/common/SectionHeading";

const values = [
  {
    icon: Lightbulb,
    title: "Stay curious",
    description:
      "I ask questions early and keep learning until the real problem is clear.",
  },
  {
    icon: ShieldCheck,
    title: "Build responsibly",
    description:
      "Reliable behavior, clear errors, and safe data handling are part of the product.",
  },
  {
    icon: HeartHandshake,
    title: "Work openly",
    description:
      "I share progress, explain tradeoffs, and make collaboration comfortable.",
  },
];

export default function About() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="Developer, problem-solver, and lifelong student."
        description="I build full-stack web applications with an eye for thoughtful interfaces and code another developer can confidently maintain."
      />
      <section className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="My approach" title="Simple is a feature" />
          <div className="space-y-6 text-base leading-8 text-ink-600 sm:text-lg">
            <p>
              I started building for the web because it combines logic,
              creativity, and direct human feedback. A small improvement can
              make someone&apos;s work noticeably easier—that still feels
              magical to me.
            </p>
            <p>
              Today I work across React frontends, Node.js APIs, MongoDB data,
              and authentication. I prefer small, named pieces over clever
              shortcuts so projects remain understandable as they grow.
            </p>
            <p>
              Outside the editor, I enjoy studying product design, documenting
              what I learn, and turning vague ideas into concrete plans.
            </p>
          </div>
        </Container>
      </section>
      <section className="border-y border-ink-950/10 bg-cream-100 py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Values"
            title="How I like to work"
            description="The habits that guide my technical and product decisions."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-[2rem] border border-ink-950/10 bg-cream-50 p-7"
              >
                <div className="flex items-center justify-between">
                  <Icon className="text-violet-500" />
                  <span className="font-mono text-xs text-ink-600">
                    0{index + 1}
                  </span>
                </div>
                <h2 className="display-text mt-10 text-4xl">{title}</h2>
                <p className="mt-2 leading-7 text-ink-600">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
