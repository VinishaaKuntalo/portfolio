import { useState, type FormEvent } from "react";
import { profile } from "../../data/profile";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type FormState = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  projectType: "New website",
  budget: "$800–$1,500",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!emailPattern.test(form.email.trim())) next.email = "That email address doesn't look right.";
    if (!form.message.trim()) next.message = "Let me know a bit about your project.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) {
      setSent(false);
      return;
    }

    const subject = `New project inquiry — ${form.projectType}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project type: ${form.projectType}`,
      `Budget: ${form.budget}`,
      "",
      form.message,
    ].join("\n");

    window.location.href = `${profile.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  const inputClass =
    "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-accent-light focus:outline-none";
  const labelClass = "text-xs font-semibold uppercase tracking-[0.1em] text-zinc-400";
  const errorClass = "mt-1 text-xs text-red-400";

  return (
    <section id="contact" className="bg-ink py-24">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading eyebrow="Contact" title="Want a site like this?" light />
          <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400">
            If you run a small business without a website, or you're hiring for a project, tell me a bit
            about it and I'll get back to you.
          </p>
          <p className="mt-6 text-sm text-zinc-500">
            Prefer email directly?{" "}
            <a href={profile.emailHref} className="link-underline text-zinc-300">
              {profile.email}
            </a>
          </p>
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div>
              <label className={labelClass} htmlFor="name">
                Name
              </label>
              <input
                id="name"
                type="text"
                className={`mt-2 ${inputClass}`}
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
              {errors.name && <p className={errorClass}>{errors.name}</p>}
            </div>

            <div>
              <label className={labelClass} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                className={`mt-2 ${inputClass}`}
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
              {errors.email && <p className={errorClass}>{errors.email}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="projectType">
                  Project type
                </label>
                <select
                  id="projectType"
                  className={`mt-2 ${inputClass}`}
                  value={form.projectType}
                  onChange={(e) => update("projectType", e.target.value)}
                >
                  <option>New website</option>
                  <option>Website redesign</option>
                  <option>Booking integration</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="budget">
                  Budget
                </label>
                <select
                  id="budget"
                  className={`mt-2 ${inputClass}`}
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                >
                  <option>$800–$1,500</option>
                  <option>$1,500–$2,500</option>
                  <option>Not sure yet</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="message">
                Tell me about your project
              </label>
              <textarea
                id="message"
                rows={4}
                className={`mt-2 ${inputClass}`}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
              />
              {errors.message && <p className={errorClass}>{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-light"
            >
              Send via email
            </button>
            {sent && (
              <p className="text-sm text-accent-light">
                Opening your email app with this filled in — just hit send.
              </p>
            )}
          </form>
        </Reveal>
      </Container>
    </section>
  );
}
