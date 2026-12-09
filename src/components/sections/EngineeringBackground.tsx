import { engineering } from "../../data/engineering";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function EngineeringBackground() {
  return (
    <section className="bg-zinc-50 py-24">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Background" title={`Currently at ${engineering.currentRole.company}`} />
        <Reveal>
          <p className="mt-6 text-base leading-relaxed text-zinc-600">{engineering.currentRole.summary}</p>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">{engineering.currentRole.scope}</p>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-8 text-base leading-relaxed text-zinc-600">{engineering.focus.intro}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {engineering.focus.items.map((item) => (
              <span key={item} className="rounded-md bg-paper px-3 py-1.5 text-sm text-zinc-700 border border-zinc-200">
                {item}
              </span>
            ))}
          </div>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">{engineering.focus.closing}</p>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-8 text-base leading-relaxed text-zinc-600">{engineering.earlier}</p>
        </Reveal>
      </Container>
    </section>
  );
}
