import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

export default function AboutPreview() {
  return (
    <section className="bg-cream-50 py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <SectionHeading
          eyebrow="About me"
          title="Good software should feel obvious."
          description="I enjoy the whole journey from a rough idea to a useful product: asking questions, shaping the interface, designing the data, and polishing the details."
        />
        <div className="rounded-[2rem] bg-ink-950 p-7 text-white sm:p-10 lg:justify-self-end">
          <p className="display-text max-w-xl text-3xl leading-tight sm:text-4xl">
            “My favorite code is the kind another developer can understand
            without needing a treasure map.”
          </p>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-acid-400 hover:text-white"
          >
            More about my approach
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
