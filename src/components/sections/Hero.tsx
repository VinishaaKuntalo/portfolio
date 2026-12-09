import { profile } from "../../data/profile";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";

export function Hero() {
  return (
    <section id="top" className="flex min-h-screen items-center bg-paper pt-24">
      <Container>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {profile.role} · {profile.location}
        </span>
        <h1 className="mt-5 max-w-3xl text-balance text-5xl font-semibold tracking-tight text-zinc-900 md:text-7xl">
          Hi, I'm {profile.name}.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">{profile.tagline}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="#work" variant="primary">
            See my work
          </ButtonLink>
          <ButtonLink href={profile.emailHref} variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
