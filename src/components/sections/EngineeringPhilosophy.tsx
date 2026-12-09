import { engineering } from "../../data/engineering";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function EngineeringPhilosophy() {
  return (
    <section className="bg-zinc-50 py-24">
      <Container className="max-w-2xl">
        <Reveal>
          <blockquote className="border-l-2 border-accent pl-6 font-display text-2xl leading-snug tracking-tight text-zinc-900 md:text-3xl">
            {engineering.philosophy.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </blockquote>
          <p className="mt-6 text-sm font-medium uppercase tracking-[0.1em] text-zinc-500">{engineering.motto}</p>
        </Reveal>
      </Container>
    </section>
  );
}
