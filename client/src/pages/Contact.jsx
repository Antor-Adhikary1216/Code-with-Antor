import { Mail, MessageCircle } from "lucide-react";
import Container from "../components/common/Container";
import PageIntro from "../components/common/PageIntro";
import ContactForm from "../components/contact/ContactForm";
import { CONTACT_EMAIL } from "../utils/constants";

export default function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Tell me what you want to build."
        description="Share the goal, the rough edges, or even the half-formed idea. A clear first conversation is the best place to begin."
      />
      <section className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <div className="inline-flex rounded-2xl bg-violet-400/20 p-3">
              <MessageCircle size={26} className="text-violet-500" />
            </div>
            <h2 className="display-text mt-7 text-5xl">Let&apos;s talk.</h2>
            <p className="mt-3 leading-7 text-ink-600">
              I&apos;ll read your message carefully and reply with useful next
              steps—usually within two working days.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-coral-600 hover:text-violet-500"
            >
              <Mail size={18} />
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="rounded-[2rem] border border-ink-950/10 bg-white p-6 sm:p-10">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
