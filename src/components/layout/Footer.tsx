import { profile } from "../../data/profile";
import { Container } from "../ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-paper py-10">
      <Container className="flex flex-col items-center gap-2 text-center text-sm text-zinc-500">
        <p className="font-display font-semibold text-zinc-900">{profile.name}</p>
        <a href={profile.emailHref} className="link-underline">
          {profile.email}
        </a>
        <p className="mt-2 text-xs text-zinc-400">{profile.location}</p>
      </Container>
    </footer>
  );
}
