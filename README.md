# Portfolio

A personal portfolio site built with **Next.js 15 (App Router) + Tailwind CSS v4**.

The visual language is a mix of two references:

| From | What was taken |
| --- | --- |
| `yathaarth.dev` | Fixed **left rail** with socials, fixed **right rail** with section jump buttons (hover tooltips, active-section ring), dot-grid backdrop, dark default with a toggle |
| `rinkitadhana.com` | **Dashed separator system** (vertical rails on every band + full-bleed horizontal rules), **project grid** with short descriptions and preview frames, **filled social chips**, **outlined tech-stack boxes**, section headers with counters |

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

---

## Editing your content

**Everything lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).**

You never need to touch the components to change text, links, projects or skills.

```ts
export const portfolio = {
  identity: { name, role, location, focus, tagline, status, email, avatar, resumeUrl },
  socials: [ { icon, label, handle, url } ],
  nav:     [ { id, label, icon } ],      // right rail + mobile jump row
  about:   { heading, body, stats },
  experience: [ { period, role, org, description, current } ],
  projects:  [ { title, description, url, live, screenshotLabel, image, background, tags } ],
  writing:   [ { year, title, description, url } ],
  skills:    { heading, groups: [ { label, items: [ { name, icon, color } ] } ] },
  contact:   { heading, body, cta },
};
```

### Adding a project

1. Drop your preview image in `public/projects/` (e.g. `my-app.svg` or `my-app.png`).
2. Optionally drop a hover background in `public/projects/` (e.g. `bg5.svg`).
3. Add an entry to `portfolio.projects`:

```ts
{
  title: "My App",
  description: "One sentence about what it does.",
  url: "https://my-app.dev",
  live: true,
  screenshotLabel: "Dashboard",
  image: "/projects/my-app.svg",
  background: "/projects/bg5.svg",
  tags: ["Next.js", "Postgres"],
}
```

The grid is 2 columns on desktop and 1 on mobile — it handles any number of projects.

### Icons

Icons come from [`simple-icons`](https://simpleicons.org). The slugs that are already wired up live in
[`src/components/icons.ts`](src/components/icons.ts) — add one there and it becomes available
everywhere (socials, nav, skills).

Built-in stroked glyphs: `user`, `briefcase`, `layers`, `code`, `pen`, `at`, `mail`, `sun`,
`moon`, `external`, `arrowUpRight`, `file`, `download`, `sparkles`, `menu`, `close`.

---

## Structure

```
app/
  layout.tsx            fonts, metadata, theme bootstrap script
  page.tsx              page composition
  globals.css           design tokens + the dashed-line system
public/
  avatar.svg            placeholder portrait
  resume.pdf            placeholder resume
  projects/*.svg        placeholder project previews + hover backgrounds
src/
  data/portfolio.ts     ← all your content lives here
  components/
    Band.tsx            dashed band, separator rule, section title
    Header.tsx          avatar, role, status, resume, theme toggle
    Hero.tsx            name, meta line, tagline
    SocialRail.tsx      fixed left rail
    SectionRail.tsx     fixed right rail (scroll-spy)
    MobileNav.tsx       horizontal jump row (small screens)
    Footer.tsx
    icons.ts            icon registry
    sections/           About, Experience, Projects, Skills, Writing, Contact
```

---

## Theming

Colours are CSS custom properties in `app/globals.css`, defined once for dark and once for
light. The toggle writes `data-theme` on `<html>` and remembers the choice in
`localStorage` under `portfolio-theme`.

```css
:root, [data-theme="dark"] { --background: #0b0d13; --border-color: #1e2432; /* … */ }
[data-theme="light"]       { --background: #f4f1ea; --border-color: #dbd3c2; /* … */ }
```

Change those values to re-skin the whole site.

### The dashed system

Every separator is a painted `repeating-linear-gradient` (6px dash / 8px gap), not a border,
so the dash phase stays continuous across elements:

- `.rails` — vertical dashes on the left and right edge of a band
- `.rule-h` — horizontal dashed rule (full bleed)
- `.rule-v` — vertical dashed rule
- `.dot-grid` — the dotted texture behind the hero
