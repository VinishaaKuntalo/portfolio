import { engineeringCapabilities } from "../../data/engineering";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function EngineeringCapabilities() {
  return (
    <section className="bg-paper py-24">
      <Container>
        <SectionHeading eyebrow="Technical capabilities" title="What I work with" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringCapabilities.map((group, i) => (
            <Reveal key={group.category} delay={i * 60} className="rounded-xl border border-zinc-200 p-6">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-accent">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-col gap-1.5 text-sm text-zinc-700">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
