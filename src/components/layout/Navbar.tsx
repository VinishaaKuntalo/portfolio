import { useEffect, useState } from "react";
import { navLinks, profile } from "../../data/profile";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight text-zinc-900">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link-underline hover:text-zinc-900">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <ButtonLink href={profile.emailHref} variant="primary" className="!px-4 !py-2 !text-xs">
            Get in touch
          </ButtonLink>
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
      >
        <span className="block h-[1.5px] w-6 bg-zinc-900" />
        <span className="block h-[1.5px] w-6 bg-zinc-900" />
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full bg-paper px-6 py-6 shadow-lg">
          <ul className="flex flex-col gap-4 text-sm font-medium text-zinc-900">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.emailHref}
            className="mt-6 block rounded-lg bg-accent px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.1em] text-white"
          >
            Get in touch
          </a>
        </div>
      )}
    </div>
  );
}
