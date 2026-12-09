import { profile } from "../../data/profile";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function EngineeringContact() {
  return (
    <section className="bg-ink py-24">
      <Container className="max-w-2xl text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">Contact</span>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Open to database engineering &amp; cloud data platform opportunities
          </h2>
          <p className="mt-6 text-base leading-relaxed text-zinc-400">
            Based in {profile.location}. Reach out directly if you'd like to talk.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={`${profile.emailHref}?subject=${encodeURIComponent("Database Engineering Opportunity")}`}
              variant="primary"
            >
              {profile.email}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
