import { ArrowDownRight, ArrowUpRight, Braces, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";

const capabilities = [
  "React interfaces",
  "Node.js systems",
  "Product thinking",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-ink-950 pb-14 pt-36 text-white sm:pt-44">
      <div className="grid-noise absolute inset-0" />
      <div className="absolute -left-32 top-32 h-96 w-96 rounded-full bg-violet-500/20 blur-[100px]" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-acid-400/10 blur-[100px]" />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <p className="eyebrow text-acid-400">Full-stack developer</p>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[0.65rem] font-bold tracking-wide text-white/55 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-acid-400 shadow-[0_0_12px_#c9ff57]" />
                Available for work
              </span>
            </div>

            <h1 className="display-text mt-8 max-w-5xl text-6xl leading-[0.88] sm:text-8xl lg:text-[7.6rem]">
              Building useful things for the{" "}
              <span className="italic text-violet-400">modern web.</span>
            </h1>

            <div className="mt-9 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl text-base leading-8 text-white/55 sm:text-lg">
                I&apos;m Antor—a developer focused on turning complicated ideas
                into clear, fast, and memorable digital products.
              </p>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link to="/projects" className="button-primary">
                  View projects
                  <ArrowUpRight size={18} />
                </Link>
                <Link to="/contact" className="button-secondary">
                  Let&apos;s talk
                </Link>
              </div>
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <Braces className="text-acid-400" size={23} />
              <span className="font-mono text-[0.65rem] tracking-widest text-white/35 uppercase">
                What I do
              </span>
            </div>
            <div className="mt-6 space-y-5">
              {capabilities.map((capability, index) => (
                <div
                  key={capability}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-sm font-bold">{capability}</span>
                  <span className="font-mono text-xs text-white/30">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-2 rounded-2xl bg-acid-400 px-4 py-3 text-xs font-extrabold text-ink-950">
              <MapPin size={15} />
              Based in India · Working worldwide
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-white/10 pt-7">
          <p className="text-xs font-bold tracking-widest text-white/35 uppercase">
            Scroll to explore
          </p>
          <ArrowDownRight className="text-acid-400" />
        </div>
      </Container>
    </section>
  );
}
