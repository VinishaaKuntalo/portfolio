import { profile } from "../../data/profile";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="bg-ink py-24">
      <Container className="flex flex-col items-start gap-6">
        <SectionHeading eyebrow="Contact" title="Want a site like this?" light />
        <p className="max-w-xl text-base leading-relaxed text-zinc-400">
          If you run a small business without a website, or you're hiring for a project, I'd like to hear
          from you.
        </p>
        <ButtonLink href={profile.emailHref} variant="primary">
          Email {profile.email}
        </ButtonLink>
      </Container>
    </section>
  );
}
