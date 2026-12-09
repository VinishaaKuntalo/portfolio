import { projects } from "../../data/profile";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function Work() {
  return (
    <section id="work" className="bg-paper py-24">
      <Container>
        <SectionHeading
          eyebrow="Work"
          title="Recent sample builds"
          description="Unsolicited demo sites built for real local businesses that didn't have one yet — not paid client work (yet), but a real look at what I'd build for you."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-4 rounded-xl border border-zinc-200 p-6 transition-colors hover:border-accent/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-accent">
                  {project.status}
                </span>
                <span className="text-sm text-zinc-400 transition-transform group-hover:translate-x-1">
                  View site →
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-zinc-900">{project.name}</h3>
              <p className="text-sm leading-relaxed text-zinc-600">{project.description}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
