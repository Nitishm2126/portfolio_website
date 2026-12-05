import type { ReactNode, SVGProps } from "react";
import type { Glyph } from "@/content/skills";

type P = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ------------------------------- brand marks ------------------------------ */

export const GitHubIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.24 3.34.95.1-.74.4-1.24.72-1.53-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.95.13 2.87.39 2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.27 5.66.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.2.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
  </svg>
);

export const LinkedInIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45z" />
  </svg>
);

export const MailIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="1" />
    <path d="m2.8 5.6 9.2 7 9.2-7" />
  </svg>
);

export const ArrowUpRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);

export const ArrowDown = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 4v16M6 14l6 6 6-6" />
  </svg>
);

export const Plus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Close = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
);

/* ------------------------------ tech glyphs ------------------------------- */
/* Abstract monochrome marks — one shared visual language across the stack. */

const glyphs: Record<Glyph, ReactNode> = {
  code: <path d="m8.5 8-4.5 4 4.5 4M15.5 8l4.5 4-4.5 4M13.5 5l-3 14" />,
  atom: (
    <>
      <circle cx="12" cy="12" r="2.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.4" />
      <ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(120 12 12)" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="6.5" rx="1" />
      <rect x="3" y="13.5" width="18" height="6.5" rx="1" />
      <path d="M6.8 7.2h.01M6.8 16.8h.01M11 7.2h4M11 16.8h4" />
    </>
  ),
  wrench: <path d="M15.5 3.5a5.5 5.5 0 0 0-5 7.7L3.8 17.9a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a5.5 5.5 0 0 0 7-7.1l-3 3-2.6-.7-.7-2.6 2.8-2.8Z" />,
  brain: (
    <>
      <path d="M12 5.2a3 3 0 0 0-5.7-1A2.8 2.8 0 0 0 4 8.6a3 3 0 0 0 .6 4.6A3 3 0 0 0 9 18.4a2.8 2.8 0 0 0 3-.8Z" />
      <path d="M12 5.2a3 3 0 0 1 5.7-1A2.8 2.8 0 0 1 20 8.6a3 3 0 0 1-.6 4.6A3 3 0 0 1 15 18.4a2.8 2.8 0 0 1-3-.8Z" />
      <path d="M12 5.2v13" />
    </>
  ),
  chip: (
    <>
      <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" />
      <rect x="10" y="10" width="4" height="4" rx=".6" />
      <path d="M9.5 3.2v3.3M14.5 3.2v3.3M9.5 17.5v3.3M14.5 17.5v3.3M3.2 9.5h3.3M3.2 14.5h3.3M17.5 9.5h3.3M17.5 14.5h3.3" />
    </>
  ),
  git: (
    <>
      <circle cx="7" cy="6" r="2.4" />
      <circle cx="7" cy="18" r="2.4" />
      <circle cx="17" cy="12" r="2.4" />
      <path d="M7 8.4v7.2M9.4 6.6h3.2a2 2 0 0 1 2 2v1.4" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.8" rx="7.5" ry="3" />
      <path d="M4.5 5.8v12.4c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5.8" />
      <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
    </>
  ),
  cube: (
    <>
      <path d="m12 2.8 8.4 4.6v9.2L12 21.2 3.6 16.6V7.4L12 2.8Z" />
      <path d="m3.6 7.4 8.4 4.6 8.4-4.6M12 12v9.2" />
    </>
  ),
  flame: <path d="M12 21c4 0 6.5-2.6 6.5-6 0-4.6-4.4-6.4-3.6-11.4C11.8 4.8 9.7 7 9.4 10c-.7-.6-1.3-1.6-1.4-2.8C5.9 8.6 5.5 11.4 5.5 15c0 3.4 2.5 6 6.5 6Z" />,
  terminal: (
    <>
      <rect x="2.6" y="4.4" width="18.8" height="15.2" rx="1.4" />
      <path d="m6.6 9.6 3 2.8-3 2.8M12.4 15.4h5" />
    </>
  ),
  browser: (
    <>
      <rect x="2.6" y="4.4" width="18.8" height="15.2" rx="1.4" />
      <path d="M2.6 9h18.8M6 6.7h.01M8.6 6.7h.01" />
    </>
  ),
  mobile: (
    <>
      <rect x="6.4" y="2.4" width="11.2" height="19.2" rx="2" />
      <path d="M10.8 5.4h2.4M12 18.4h.01" />
    </>
  ),
  cloud: <path d="M6.8 18.6A4.2 4.2 0 0 1 7 10.2a5.4 5.4 0 0 1 10.2 1.3 3.7 3.7 0 0 1-.5 7.1Z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9.2" />
      <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2 5.2-2Z" />
    </>
  ),
};

export function TechGlyph({ name, ...p }: { name: Glyph } & P) {
  return (
    <svg {...base} {...p}>
      {glyphs[name]}
    </svg>
  );
}
