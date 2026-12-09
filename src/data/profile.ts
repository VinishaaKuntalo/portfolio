export const profile = {
  name: "Vinishaa",
  role: "Website Designer & Developer",
  location: "Toronto, ON",
  email: "vinishaareddy@gmail.com",
  emailHref: "mailto:vinishaareddy@gmail.com",
  tagline: "I design and build custom websites for small businesses that don't have one yet.",
};

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export type Project = {
  slug: string;
  name: string;
  status: string;
  tags: string[];
  liveUrl: string;
  screenshotDesktop: string;
  screenshotMobile: string;
  summary: string;
  objective: string;
  approach: string[];
  features: string[];
  techStack: string[];
  seoWork: string[];
  nextSteps: string;
};

export const projects: Project[] = [
  {
    slug: "real-beauty-salon",
    name: "Real Beauty Hair Salon",
    status: "Unsolicited sample build",
    tags: ["React", "Tailwind", "SEO"],
    liveUrl: "https://vinishaakuntalo.github.io/real-beauty-salon/",
    screenshotDesktop: "./previews/real-beauty-salon.jpg",
    screenshotMobile: "./previews/real-beauty-salon-mobile.jpg",
    summary:
      "A sample site built for a real Toronto hair salon that had strong Google reviews but no website at all.",
    objective:
      "Give a well-reviewed, search-invisible salon a real online presence — built from their actual Google Maps listing, with nothing invented.",
    approach: [
      "Pulled every real detail from the salon's Google Business listing: address, phone, rating, review themes",
      "Used placeholder photography clearly labeled as such, rather than inventing a false sense of their actual space",
      "Built review highlights from genuine recurring themes in their public reviews, not fabricated testimonials",
      "Left opening hours out entirely until they're confirmed, rather than guessing",
    ],
    features: [
      "Services overview with pricing guidance",
      "Review-theme highlights sourced from real Google reviews",
      "Mobile-first responsive layout",
      "Direct call-to-book CTA",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS v4", "Vite", "GitHub Pages"],
    seoWork: [
      "Schema.org HairSalon structured data",
      "Open Graph + Twitter card meta tags",
      "Canonical URL, robots.txt, sitemap.xml",
    ],
    nextSteps: "Swap in the salon's real photography, confirmed hours and a booking integration once hired.",
  },
  {
    slug: "hos-team-barbershop",
    name: "Ho's Team Barbers & Hairstylists",
    status: "Unsolicited sample build",
    tags: ["React", "Tailwind", "Booking UI"],
    liveUrl: "https://vinishaakuntalo.github.io/hos-team-barbershop/",
    screenshotDesktop: "./previews/hos-team-barbershop.jpg",
    screenshotMobile: "./previews/hos-team-barbershop-mobile.jpg",
    summary:
      "A sample site for a walk-in, cash-only barbershop with 324 Google reviews and no website — including a working booking-preview UI.",
    objective:
      "Show what a real booking experience could look like for a shop that currently takes walk-ins only, without pretending that functionality already exists.",
    approach: [
      "Verified every detail directly on the shop's Google Maps listing — hours, rating, accessibility, payment method",
      "Built a genuinely working date/time picker generated from their real posted hours",
      "Labeled the picker clearly as a preview feature, routing to a real call CTA instead of a fake booking confirmation",
      "Added an explicit footer disclaimer that this is an independent demo, not an official site",
    ],
    features: [
      "Fully working date/time picker (next 14 days, real hourly slots per day)",
      "Review-topic tags pulled from Google's own extracted review themes",
      "Services grid with placeholder photography, clearly labeled",
      "Independent-demo disclaimer in the footer",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS v4", "Vite", "GitHub Pages"],
    seoWork: [
      "Schema.org HairSalon structured data with confirmed opening hours",
      "Open Graph + Twitter card meta tags",
      "Canonical URL, robots.txt, sitemap.xml",
    ],
    nextSteps: "Wire the booking picker to a real scheduler once the shop decides to offer online booking.",
  },
];

export type ServicePackage = {
  name: string;
  description: string;
};

export const services: ServicePackage[] = [
  {
    name: "Website Design & Development",
    description: "A custom website designed around your business, your customers, and your real content.",
  },
  {
    name: "Website Redesign",
    description: "Turn an outdated or missing website into a modern, fast, mobile-friendly site.",
  },
  {
    name: "SEO & Performance",
    description: "Structured data, meta tags, sitemaps and crawlable, fast-loading pages — the technical foundation search engines need to find and index your site.",
  },
  {
    name: "Booking & Integrations",
    description: "Wiring an existing booking platform (Fresha, Square, Calendly) or inquiry form into your site.",
  },
];

export const pricing = {
  range: "$800–$2,500",
  note: "Flat fee for a finished site with your real content — final quote depends on scope. Hosting is free; a custom domain is optional.",
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const process: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description: "Understand your business, your customers, and what you actually need the site to do.",
  },
  {
    step: "02",
    title: "Creative direction",
    description: "Set the visual direction, layout and content plan around your real services and photos.",
  },
  {
    step: "03",
    title: "Design & development",
    description: "Build the responsive site and any functionality — booking, forms, integrations.",
  },
  {
    step: "04",
    title: "Launch & handoff",
    description: "Test across devices, deploy, and hand over something you can keep updating yourself.",
  },
];

export type TechGroup = {
  category: string;
  items: string[];
};

export const techStack: TechGroup[] = [
  { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
  { category: "Tooling & deployment", items: ["Vite", "Git / GitHub", "GitHub Actions", "GitHub Pages"] },
  { category: "SEO & performance", items: ["Schema.org structured data", "Open Graph tags", "Sitemaps", "Responsive, mobile-first layouts"] },
];
