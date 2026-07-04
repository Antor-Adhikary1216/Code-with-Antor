import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/common/Container";

export default function NotFound() {
  return (
    <section className="bg-ink-950 pb-28 pt-44 text-center text-white">
      <Container>
        <p className="eyebrow justify-center text-acid-400">404 error</p>
        <h1 className="display-text mt-6 text-6xl sm:text-8xl">
          This page wandered off.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/50">
          The address may have changed, or the page may never have existed.
        </p>
        <Link to="/" className="button-primary mt-8">
          <ArrowLeft size={18} />
          Back home
        </Link>
      </Container>
    </section>
  );
}
