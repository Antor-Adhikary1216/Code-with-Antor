import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";

export default function ContactCta() {
  return (
    <section className="bg-cream-50 py-24 sm:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-acid-400 px-7 py-14 text-ink-950 sm:px-12 sm:py-16 lg:flex lg:items-end lg:justify-between">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[40px] border-ink-950/5" />
          <div>
            <p className="eyebrow">Have an idea?</p>
            <h2 className="display-text mt-5 max-w-3xl text-5xl leading-none sm:text-7xl">
              Let&apos;s make it real.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-ink-950/65">
              Tell me what you&apos;re building, where it feels stuck, and what
              a great result would look like.
            </p>
          </div>
          <Link
            to="/contact"
            className="relative mt-8 inline-flex shrink-0 items-center gap-2 rounded-full bg-ink-950 px-6 py-4 text-sm font-extrabold text-white hover:bg-violet-500 lg:mt-0"
          >
            Tell me about it
            <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
