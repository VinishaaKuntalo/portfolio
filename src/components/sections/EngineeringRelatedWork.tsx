import { projects } from "../../data/profile";
import { Container } from "../ui/Container";

export function EngineeringRelatedWork() {
  return (
    <section className="bg-paper py-10">
      <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:text-left">
        <p className="text-xs text-zinc-500">Also building full websites end to end:</p>
        <div className="flex gap-3">
          {projects.map((project) => (
            <a
              key={project.slug}
              href="./index.html#work"
              className="flex items-center gap-2 rounded-lg border border-zinc-200 py-1 pl-1 pr-3 text-xs text-zinc-600 hover:border-accent/40"
            >
              <img
                src={project.screenshotDesktop}
                alt=""
                className="h-8 w-12 rounded object-cover object-top"
                loading="lazy"
              />
              {project.name}
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
