import { profile } from "../../data/profile";
import { Container } from "../ui/Container";

export function EngineeringNav() {
  return (
    <header className="border-b border-zinc-200 bg-paper/90 backdrop-blur-sm">
      <Container className="flex items-center justify-between py-4">
        <a href="./index.html" className="link-underline text-sm font-medium text-zinc-600">
          ← Back to web design work
        </a>
        <a href="./index.html" className="font-display text-lg font-semibold tracking-tight text-zinc-900">
          {profile.name}
        </a>
      </Container>
    </header>
  );
}
