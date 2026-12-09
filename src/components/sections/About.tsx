import { profile } from "../../data/profile";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="bg-paper py-24">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="About" title="Why I build for small businesses" />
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
      </Container>
    </section>
  );
}
