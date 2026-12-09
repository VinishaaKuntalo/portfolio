import { pricing, services } from "../../data/profile";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="bg-zinc-50 py-24">
      <Container>
        <SectionHeading eyebrow="Services" title="What I offer" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <div key={service.name} className="rounded-xl border border-zinc-200 bg-paper p-6">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-900">{service.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-accent/20 bg-accent/5 p-6">
          <h3 className="text-lg font-semibold tracking-tight text-zinc-900">Pricing</h3>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-accent">{pricing.range}</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">{pricing.note}</p>
        </div>
      </Container>
    </section>
  );
}
