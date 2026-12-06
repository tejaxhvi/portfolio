import {
  siDocker,
  siFigma,
  siGit,
  siGithub,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostman,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
  siVercel,
  siX,
} from "simple-icons";

export type IconDef = {
  /** 24x24 viewBox path(s) */
  path: string;
  /** filled brand mark vs stroked glyph */
  variant: "fill" | "stroke";
  /** brand color, hex without # */
  hex?: string;
  /** label for accessibility */
  title?: string;
};

/* -------------------------------------------------------------
   Built-in stroked glyphs (24x24, round caps/joins)
   ------------------------------------------------------------- */
const strokeIcons: Record<string, string> = {
  user: "M15.5 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5 20a7 7 0 0 1 14 0",
  briefcase:
    "M3 8.5A1.5 1.5 0 0 1 4.5 7h15A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-10ZM9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18M11 12v1.5h2V12",
  layers:
    "M12 3 3 7.5l9 4.5 9-4.5L12 3ZM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5",
  code: "M8.5 8 4 12l4.5 4M15.5 8 20 12l-4.5 4M13.5 5l-3 14",
  pen: "M4 20l4.2-1 10.6-10.6a2 2 0 0 0 0-2.8 2 2 0 0 0-2.8 0L5.4 16.2 4 20ZM14.5 6.5l3 3",
  at: "M16 8.5V13a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.6 7.2M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  mail: "M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11ZM3.5 6.5 12 13l8.5-6.5",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8",
  moon: "M20.5 14.3A8.5 8.5 0 1 1 9.7 3.5a6.8 6.8 0 0 0 10.8 10.8Z",
  external: "M14 4h6v6M20 4l-8.5 8.5M18 14.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4.5",
  arrowUpRight: "M7 17 17 7M8 7h9v9",
  file: "M6 3h7l5 5v13H6V3ZM13 3v5h5M9 13h6M9 17h4",
  download: "M12 4v11M7.5 11 12 15.5 16.5 11M5 19h14",
  sparkles:
    "M12 3.5 13.6 8 18 9.6 13.6 11.2 12 15.6 10.4 11.2 6 9.6 10.4 8 12 3.5ZM18.5 15l.7 1.9 1.8.6-1.8.7-.7 1.8-.7-1.8-1.9-.7 1.9-.6.7-1.9Z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
};

/* -------------------------------------------------------------
   Brand marks that simple-icons no longer ships (trademark)
   ------------------------------------------------------------- */
const customFill: Record<string, { path: string; hex: string; title: string }> = {
  linkedin: {
    path: "M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z",
    hex: "0A66C2",
    title: "LinkedIn",
  },
};

const simpleIconMap: Record<string, { path: string; hex: string; title: string }> = {
  github: { path: siGithub.path, hex: siGithub.hex, title: siGithub.title },
  x: { path: siX.path, hex: siX.hex, title: siX.title },
  typescript: { path: siTypescript.path, hex: siTypescript.hex, title: siTypescript.title },
  javascript: { path: siJavascript.path, hex: siJavascript.hex, title: siJavascript.title },
  python: { path: siPython.path, hex: siPython.hex, title: siPython.title },
  postgresql: { path: siPostgresql.path, hex: siPostgresql.hex, title: siPostgresql.title },
  react: { path: siReact.path, hex: siReact.hex, title: siReact.title },
  nextdotjs: { path: siNextdotjs.path, hex: siNextdotjs.hex, title: siNextdotjs.title },
  tailwindcss: { path: siTailwindcss.path, hex: siTailwindcss.hex, title: siTailwindcss.title },
  nodedotjs: { path: siNodedotjs.path, hex: siNodedotjs.hex, title: siNodedotjs.title },
  git: { path: siGit.path, hex: siGit.hex, title: siGit.title },
  docker: { path: siDocker.path, hex: siDocker.hex, title: siDocker.title },
  postman: { path: siPostman.path, hex: siPostman.hex, title: siPostman.title },
  figma: { path: siFigma.path, hex: siFigma.hex, title: siFigma.title },
  mongodb: { path: siMongodb.path, hex: siMongodb.hex, title: siMongodb.title },
  redis: { path: siRedis.path, hex: siRedis.hex, title: siRedis.title },
  vercel: { path: siVercel.path, hex: siVercel.hex, title: siVercel.title },
};

export function getIcon(name: string): IconDef | null {
  if (strokeIcons[name]) {
    return { path: strokeIcons[name], variant: "stroke" };
  }
  if (customFill[name]) {
    const c = customFill[name];
    return { path: c.path, variant: "fill", hex: c.hex, title: c.title };
  }
  if (simpleIconMap[name]) {
    const s = simpleIconMap[name];
    return { path: s.path, variant: "fill", hex: s.hex, title: s.title };
  }
  return null;
}

export function iconHex(name: string): string {
  const icon = getIcon(name);
  return icon?.hex ? `#${icon.hex}` : "currentColor";
}
