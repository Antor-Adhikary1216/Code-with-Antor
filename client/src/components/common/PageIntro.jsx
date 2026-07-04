import Container from "./Container";

export default function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden bg-ink-950 pb-20 pt-36 text-white sm:pb-28 sm:pt-44">
      <div className="grid-noise absolute inset-0 opacity-70" />
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
      <Container className="relative">
        <p className="eyebrow text-acid-400">{eyebrow}</p>
        <h1 className="display-text mt-7 max-w-5xl text-5xl leading-[0.96] sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}
