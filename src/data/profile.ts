export const profile = {
  name: "Vinishaa",
  role: "Web Developer",
  location: "Toronto, ON",
  email: "vinishaareddy@gmail.com",
  emailHref: "mailto:vinishaareddy@gmail.com",
  tagline: "I build clean, fast websites for small businesses that don't have one yet.",
};

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  liveUrl: string;
  status: string;
};

export const projects: Project[] = [
  {
    name: "Real Beauty Hair Salon",
    description:
      "A sample site built for a real Toronto hair salon that didn't have one — includes services, Google review highlights, and SEO foundations (schema, sitemap, meta tags).",
    tags: ["React", "Tailwind", "SEO"],
    liveUrl: "https://vinishaakuntalo.github.io/real-beauty-salon/",
    status: "Sample build",
  },
  {
    name: "Ho's Team Barbers & Hairstylists",
    description:
      "A sample site for a walk-in barbershop with no website — includes a working date/time picker preview and the same SEO groundwork, ready to hand off once hired.",
    tags: ["React", "Tailwind", "Booking UI"],
    liveUrl: "https://vinishaakuntalo.github.io/hos-team-barbershop/",
    status: "Sample build",
  },
];

export type Service = {
  name: string;
  description: string;
};

export const services: Service[] = [
  {
    name: "Small business websites",
    description: "A complete, mobile-friendly site built around your real photos, services and hours.",
  },
  {
    name: "SEO foundations",
    description: "Meta tags, schema markup, sitemap and a canonical URL so your business shows up on Google.",
  },
  {
    name: "Booking integration",
    description: "Wiring an existing booking platform (Fresha, Square, Calendly) into the site, if you use one.",
  },
  {
    name: "Free hosting",
    description: "Deployed on GitHub Pages at no ongoing hosting cost, unless you'd rather use your own domain.",
  },
];

export const pricing = {
  range: "$800–$2,500",
  note: "Flat fee for a finished site with your real content — final quote depends on scope. Hosting is free; a custom domain is optional.",
};
