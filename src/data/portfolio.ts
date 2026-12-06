/* =============================================================
   PORTFOLIO DATA — the single file you edit.
   Everything on the site is driven from this object.
   Change the values here and the whole site updates.
   ============================================================= */

export type Social = {
  /** simple-icons slug, or a built-in key: "email" | "resume" | "phone" */
  icon: string;
  label: string;
  handle: string;
  url: string;
};

export type NavItem = {
  /** id of the section in the page (must match the section's `id`) */
  id: string;
  label: string;
  /** simple-icons slug, or a built-in key */
  icon: string;
};

export type Project = {
  title: string;
  /** one-line description shown under the title */
  description: string;
  url: string;
  /** shows the green "Live" dot */
  live?: boolean;
  /** label on the preview thumbnail */
  screenshotLabel?: string;
  /** path to the preview image in /public */
  image?: string;
  /** path to the hover background in /public */
  background?: string;
  /** small tag row under the description */
  tags?: string[];
};

export type Experience = {
  period: string;
  role: string;
  org: string;
  description: string;
  current?: boolean;
};

export type Skill = {
  name: string;
  /** simple-icons slug */
  icon: string;
  /** hex color, defaults to the icon's brand color */
  color?: string;
};

export type Quote = {
  text: string;
  author: string;
  work: string;
};

export const portfolio = {
  /* ---------------- identity ---------------- */
  identity: {
    name: "Tejashvi Yadav",
    role: "Software Engineer",
    location: "Your City",
    focus: "Product & Engineering",
    /** one line under the name */
    tagline:
      "I build infrastructure for LLM to scale, evaluate — systems, interfaces, and the occasional over-engineered side project.",
    /** short line next to the avatar */
    status: "Open to new work",
    email: "you@example.com",
    /** path to your avatar in /public */
    avatar: "/avatar.svg",
    resumeUrl: "/resume.pdf",
  },

  /* ---------------- hero quotes (greek philosophy) ---------------- */
  quotes: [
    {
      text: "The unexamined life is not worth living.",
      author: "Socrates",
      work: "Apology, 38a",
    },
    {
      text: "All men by nature desire to know.",
      author: "Aristotle",
      work: "Metaphysics, 980a",
    },
    {
      text: "No man ever steps in the same river twice, for it is not the same river and he is not the same man.",
      author: "Heraclitus",
      work: "Fragment B91",
    },
    {
      text: "Waste no more time arguing about what a good man should be. Be one.",
      author: "Marcus Aurelius",
      work: "Meditations, 10.16",
    },
  ] as Quote[],

  /* ---------------- left rail: socials ---------------- */
  socials: [
    {
      icon: "github",
      label: "GitHub",
      handle: "@yourhandle",
      url: "https://github.com/yourhandle",
    },
    {
      icon: "linkedin",
      label: "LinkedIn",
      handle: "in/yourhandle",
      url: "https://linkedin.com/in/yourhandle",
    },
    {
      icon: "x",
      label: "X",
      handle: "@yourhandle",
      url: "https://x.com/yourhandle",
    },
    {
      icon: "email",
      label: "Email",
      handle: "you@example.com",
      url: "mailto:you@example.com",
    },
  ] as Social[],

  /* ---------------- right rail: page sections ---------------- */
  nav: [
    { id: "about", label: "about", icon: "user" },
    { id: "experience", label: "experience", icon: "briefcase" },
    { id: "projects", label: "projects", icon: "layers" },
    { id: "skills", label: "skills", icon: "code" },
    { id: "writing", label: "writing", icon: "pen" },
    { id: "contact", label: "contact", icon: "at" },
  ] as NavItem[],

  /* ---------------- about ---------------- */
  about: {
    heading: "Someone who likes shipping small things carefully.",
    body: [
      "I'm a developer working mostly on product and web platforms. I like small, well-scoped tools that solve a real problem, and I like the part where an interface finally feels right.",
      "Most of my time goes into shipping, reading, and the occasional deep dive into something I have no business knowing about. Currently open to collaborations, freelance work, and interesting conversations.",
    ],
    /** small stat blocks under the about text */
    stats: [
      { value: "3+", label: "years building" },
      { value: "12", label: "projects shipped" },
      { value: "∞", label: "tabs open" },
    ],
  },

  /* ---------------- experience ---------------- */
  experience: [
    {
      period: "2025 — now",
      role: "Senior Software Engineer",
      org: "Company Name",
      description:
        "Building and maintaining a product used by a few thousand people a week.",
      current: true,
    },
    {
      period: "2023 — 2025",
      role: "Software Engineer",
      org: "Another Company",
      description:
        "Worked across the stack — APIs, internal tooling, and a design system that finally stuck.",
    },
    {
      period: "2022 — 2023",
      role: "Frontend Developer",
      org: "Studio Name",
      description:
        "Shipped marketing sites and web apps for clients who needed things to work everywhere.",
    },
  ] as Experience[],

  /* ---------------- projects ---------------- */
  projects: [
    {
      title: "Project One",
      description:
        "A short, honest description of what the project does and why it exists.",
      url: "https://example.com",
      live: true,
      screenshotLabel: "Screenshots",
      image: "/projects/one.svg",
      background: "/projects/bg1.svg",
      tags: ["Next.js", "Postgres"],
    },
    {
      title: "Project Two",
      description:
        "A short, honest description of what the project does and why it exists.",
      url: "https://example.com",
      live: true,
      screenshotLabel: "Dashboard",
      image: "/projects/two.svg",
      background: "/projects/bg2.svg",
      tags: ["React", "Redis"],
    },
    {
      title: "Project Three",
      description:
        "A short, honest description of what the project does and why it exists.",
      url: "https://example.com",
      live: false,
      screenshotLabel: "Landing",
      image: "/projects/three.svg",
      background: "/projects/bg3.svg",
      tags: ["TypeScript", "Docker"],
    },
    {
      title: "Project Four",
      description:
        "A short, honest description of what the project does and why it exists.",
      url: "https://example.com",
      live: true,
      screenshotLabel: "Mobile",
      image: "/projects/four.svg",
      background: "/projects/bg4.svg",
      tags: ["Expo", "SQLite"],
    },
  ] as Project[],

  /* ---------------- writing ---------------- */
  writing: [
    {
      year: "2026",
      title: "On shipping the boring version first",
      description: "Why the first release should be the one nobody notices.",
      url: "https://example.com",
    },
    {
      year: "2025",
      title: "A small guide to sane design tokens",
      description: "Naming, hierarchy, and how many greys you actually need.",
      url: "https://example.com",
    },
    {
      year: "2024",
      title: "Notes on building a personal site",
      description: "Static, fast, and boring — the way I like it.",
      url: "https://example.com",
    },
  ],

  /* ---------------- skills & technologies ---------------- */
  skills: {
    heading: "Skills & Technologies",
    groups: [
      {
        label: "Languages",
        items: [
          { name: "TypeScript", icon: "typescript" },
          { name: "JavaScript", icon: "javascript" },
          { name: "Python", icon: "python" },
          { name: "SQL", icon: "postgresql" },
        ] as Skill[],
      },
      {
        label: "Frameworks",
        items: [
          { name: "React", icon: "react" },
          { name: "Next.js", icon: "nextdotjs" },
          { name: "Tailwind CSS", icon: "tailwindcss" },
          { name: "Node.js", icon: "nodedotjs" },
        ] as Skill[],
      },
      {
        label: "Tooling",
        items: [
          { name: "Git", icon: "git" },
          { name: "Docker", icon: "docker" },
          { name: "Postman", icon: "postman" },
          { name: "Figma", icon: "figma" },
        ] as Skill[],
      },
      {
        label: "Infrastructure",
        items: [
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "MongoDB", icon: "mongodb" },
          { name: "Redis", icon: "redis" },
          { name: "Vercel", icon: "vercel" },
        ] as Skill[],
      },
    ],
  },

  /* ---------------- contact ---------------- */
  contact: {
    heading: "Let's build something.",
    body: "Open to freelance work, collaborations, and interesting problems. The fastest way to reach me is email.",
    cta: "Send an email",
  },
};
