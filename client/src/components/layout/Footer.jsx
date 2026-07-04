import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT_EMAIL, NAV_LINKS, SITE_NAME } from "../../utils/constants";
import Container from "../common/Container";

export default function Footer() {
  return (
    <footer className="bg-ink-950 pb-8 pt-20 text-white">
      <Container>
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow text-acid-400">Ready when you are</p>
            <h2 className="display-text mt-5 max-w-3xl text-5xl leading-none sm:text-7xl">
              Let&apos;s make something{" "}
              <span className="italic text-violet-400">worth using.</span>
            </h2>
          </div>
          <a href={`mailto:${CONTACT_EMAIL}`} className="button-primary">
            Start a project
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="flex flex-col gap-6 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Built with care.
          </p>
          <nav className="flex flex-wrap gap-5" aria-label="Footer">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
