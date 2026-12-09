import { profile } from "../../data/profile";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function Hero() {
  return (
    <section id="top" className="flex min-h-screen flex-col justify-center bg-paper pt-24">
      <Container>
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {profile.location} · Available for select projects
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-5 max-w-3xl text-balance font-display text-5xl font-semibold tracking-tight text-zinc-900 md:text-7xl">
            Thoughtful websites, built with care.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">{profile.tagline}</p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="#work" variant="primary">
              See my work ↓
            </ButtonLink>
            <ButtonLink href={profile.emailHref} variant="secondary">
              Get in touch
            </ButtonLink>
          </div>
        </Reveal>
      </Container>

      <div className="mt-20 flex justify-center pb-10">
        <span className="animate-bounce-slow text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
          Scroll to explore
        </span>
      </div>
    </section>
  );
}
