import { pricing, services } from "../../data/profile";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="bg-zinc-50 py-24">
      <Container>
        <SectionHeading eyebrow="Services" title="What I offer" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.name} delay={i * 60} className="rounded-xl border border-zinc-200 bg-paper p-6">
              <span className="text-xs font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-zinc-900">{service.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{service.description}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 rounded-xl border border-accent/20 bg-accent/5 p-6">
          <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-900">Pricing</h3>
          <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-accent">{pricing.range}</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">{pricing.note}</p>
        </Reveal>
      </Container>
    </section>
  );
}
