import { profile, techStack } from "../../data/profile";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="bg-paper py-24">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="About" title="Why I build for small businesses" />
        <Reveal>
          <p className="mt-6 text-base leading-relaxed text-zinc-600">
            A lot of great local businesses — salons, barbershops, repair shops — run entirely on word of
            mouth and a Google Maps listing, with no real website. That means they're invisible to anyone
            searching online, even with hundreds of great reviews.
          </p>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            I build fast, modern, mobile-friendly sites for exactly that kind of business — grounded in
            their real details (hours, services, reviews), with the SEO groundwork done from day one, based
            here in {profile.location}.
          </p>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            By day, I work as a Senior Database Engineer with 7+ years in enterprise database and cloud
            platforms — the same reliability and attention to detail carries over into every site I build.{" "}
            <a href="./engineering.html" className="link-underline font-medium text-zinc-900">
              See my technical background →
            </a>
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {techStack.map((group, i) => (
            <Reveal key={group.category} delay={i * 60}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-zinc-400">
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
