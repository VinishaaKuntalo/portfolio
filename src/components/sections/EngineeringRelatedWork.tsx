import { projects } from "../../data/profile";
import { BrowserFrame } from "../ui/BrowserFrame";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function EngineeringRelatedWork() {
  return (
    <section className="bg-zinc-50 py-24">
      <Container>
        <SectionHeading
          eyebrow="Also building"
          title="Full products, not just the data layer"
          description="Outside my database engineering work, I also design and build complete websites end to end — see the write-ups on my web design work →"
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 80}>
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="block">
                <BrowserFrame src={project.screenshotDesktop} alt={`${project.name} — desktop preview`} />
              </a>
              <p className="mt-3 text-sm font-medium text-zinc-900">{project.name}</p>
              <a href="./index.html#work" className="link-underline text-sm text-zinc-500">
                See the case study →
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
