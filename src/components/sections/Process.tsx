import { process } from "../../data/profile";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Process() {
  return (
    <section id="process" className="bg-paper py-24">
      <Container>
        <SectionHeading eyebrow="Process" title="How a project runs" />
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-4">
          {process.map((item, i) => (
            <Reveal key={item.step} delay={i * 80} className="relative">
              <span className="font-display text-4xl font-semibold tracking-tight text-accent/25">{item.step}</span>
              <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-zinc-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.description}</p>
              {i < process.length - 1 && (
                <div className="mt-6 hidden h-px w-full bg-zinc-200 md:block" aria-hidden="true" />
              )}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
