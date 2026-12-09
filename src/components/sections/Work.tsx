import { useState } from "react";
import { projects, type Project } from "../../data/profile";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

function BrowserFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-zinc-200 bg-zinc-100 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
      </div>
      <img src={src} alt={alt} className="h-auto w-full object-cover object-top" loading="lazy" />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Reveal className="rounded-2xl border border-zinc-200 p-6 md:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <BrowserFrame src={project.screenshotDesktop} alt={`${project.name} — desktop preview`} />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.1em] text-accent">
              {project.status}
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-900">{project.name}</h3>
          <p className="text-sm leading-relaxed text-zinc-600">{project.summary}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-2 w-28">
            <img
              src={project.screenshotMobile}
              alt={`${project.name} — mobile preview`}
              className="w-full rounded-lg border border-zinc-200 shadow-sm"
              loading="lazy"
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-accent hover:text-accent-light"
            >
              View live site ↗
            </a>
            <button
              onClick={() => setExpanded((v) => !v)}
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
            >
              {expanded ? "Hide case study ↑" : "View case study ↓"}
            </button>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-8 md:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-zinc-900">Objective</h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.objective}</p>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-[0.1em] text-zinc-900">Approach</h4>
            <ul className="mt-2 flex flex-col gap-2 text-sm leading-relaxed text-zinc-600">
              {project.approach.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-accent">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-zinc-900">Key features</h4>
            <ul className="mt-2 flex flex-col gap-2 text-sm leading-relaxed text-zinc-600">
              {project.features.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-accent">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-[0.1em] text-zinc-900">
              SEO &amp; technical work
            </h4>
            <ul className="mt-2 flex flex-col gap-2 text-sm leading-relaxed text-zinc-600">
              {project.seoWork.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-accent">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-[0.1em] text-zinc-900">Tech stack</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600">
                  {tech}
                </span>
              ))}
            </div>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-[0.1em] text-zinc-900">What's next</h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.nextSteps}</p>
          </div>
        </div>
      )}
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="bg-paper py-24">
      <Container>
        <SectionHeading
          eyebrow="Work"
          title="Recent sample builds"
          description="Unsolicited demo sites built for real local businesses that didn't have one yet — not paid client work (yet), but a real look at what I'd build for you."
        />
        <div className="mt-12 flex flex-col gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
