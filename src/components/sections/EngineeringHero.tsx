import { engineering } from "../../data/engineering";
import { profile } from "../../data/profile";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function EngineeringHero() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Database &amp; Cloud Engineering
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-5 max-w-2xl text-balance font-display text-4xl font-semibold tracking-tight text-zinc-900 md:text-6xl">
            {engineering.title}
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">{engineering.tagline}</p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={`${profile.emailHref}?subject=${encodeURIComponent("Database Engineering Opportunity")}`} variant="primary">
              Get in touch
            </ButtonLink>
            <ButtonLink href="./index.html" variant="secondary">
              See my web design work →
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
