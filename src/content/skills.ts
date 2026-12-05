export type Glyph =
  | "code"
  | "atom"
  | "server"
  | "wrench"
  | "brain"
  | "chip"
  | "git"
  | "database"
  | "cube"
  | "flame"
  | "terminal"
  | "browser"
  | "mobile"
  | "cloud"
  | "compass";

export type SkillItem = { name: string; glyph: Glyph };

export type SkillGroup = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  items: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming",
    blurb: "Languages used in my projects.",
    items: [
      { name: "C", glyph: "chip" },
      { name: "Python", glyph: "terminal" },
      { name: "JavaScript", glyph: "code" },
      { name: "TypeScript", glyph: "code" },
      { name: "Dart", glyph: "code" },
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend",
    blurb: "Web and mobile interfaces.",
    items: [
      { name: "React", glyph: "atom" },
      { name: "Next.js", glyph: "atom" },
      { name: "React Native", glyph: "mobile" },
      { name: "Expo", glyph: "mobile" },
      { name: "Flutter", glyph: "mobile" },
      { name: "HTML", glyph: "browser" },
      { name: "CSS", glyph: "browser" },
    ],
  },
  {
    id: "backend",
    index: "03",
    title: "Backend",
    blurb: "APIs and data storage.",
    items: [
      { name: "FastAPI", glyph: "server" },
      { name: "PostgreSQL", glyph: "database" },
      { name: "MongoDB", glyph: "database" },
    ],
  },
  {
    id: "tools",
    index: "04",
    title: "Tools & Platforms",
    blurb: "Version control, hosting and testing.",
    items: [
      { name: "Git", glyph: "git" },
      { name: "GitHub", glyph: "git" },
      { name: "VS Code", glyph: "terminal" },
      { name: "Vercel", glyph: "cloud" },
      { name: "Cloudflare", glyph: "cloud" },
      { name: "Firebase", glyph: "flame" },
      { name: "Postman", glyph: "compass" },
    ],
  },
  {
    id: "interests",
    index: "05",
    title: "Interest Areas",
    blurb: "What I work on and want to learn more about.",
    items: [
      { name: "Full-Stack Development", glyph: "code" },
      { name: "Software Engineering", glyph: "code" },
      { name: "Video Editing", glyph: "cube" },
      { name: "UI/UX Design", glyph: "compass" },
      { name: "Artificial Intelligence", glyph: "brain" },
    ],
  },
];
