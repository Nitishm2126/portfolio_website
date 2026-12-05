import portraitAbout from "@/assets/portrait-about.jpg";

/**
 * Single source of truth for identity + contact.
 * Everything the UI renders about Nitish lives here so a future
 * admin/CMS layer can replace this module without touching components.
 */

export const personal = {
  firstName: "Nitish",
  fullName: "Nitish M",
  handle: "Nitish M",
  discipline: "Computer & Communication Engineering — Sri Sairam Engineering College",
  location: "Chennai, India",
  locationShort: "Chennai, IN",
  timezone: "Asia/Kolkata",
  statusLabel: "Open to internships & collaborations",
  intro:
    "I'm Nitish M, a Computer and Communication Engineering student at Sri Sairam Engineering College, Chennai. I work on web application development, software engineering and digital media editing. My interests include building full-stack applications, developing practical software solutions and creating engaging video content.",
  portraits: { about: portraitAbout },
} as const;

export const links = {
  email: "nitishplus21@gmail.com",
  github: "https://github.com/Nitishm2126",
  linkedin: "https://www.linkedin.com/in/nitish-m-a7a95137a/",
  resume: "https://github.com/Nitishm2126",
} as const;

export const nav = [
  { label: "Work", href: "#work", index: "01" },
  { label: "Recognition", href: "#recognition", index: "02" },
  { label: "Stack", href: "#stack", index: "03" },
  { label: "About", href: "#about", index: "04" },
  { label: "Off-hours", href: "#offhours", index: "05" },
] as const;

export const hero = {
  headline: ["BUILDING", "DIGITAL EXPERIENCES."],
  subHeadline: ["SOFTWARE DEVELOPER.", "FULL-STACK DEVELOPER.", "VIDEO EDITOR."],
  marqueeLine: "SOFTWARE DEVELOPER. FULL-STACK DEVELOPER. VIDEO EDITOR.",
  supporting:
    "Developing web applications and creating digital content through technology and creativity.",
  stats: [
    { value: "04", label: "Projects" },
    { value: "3rd", label: "5G Hackathon '26" },
    { value: "IST", label: "Chennai based" },
  ],
} as const;

export const work = {
  heading: ["THINGS I'VE BEEN", "BUILDING."],
  body: "A mesh communication network, a logistics platform, an academic achievement system and a real estate application.",
  note: "Tap any project for details.",
} as const;

export const recognition = {
  heading: ["NOT JUST", "EXPERIMENTS."],
  body: "A few of the rooms where the work got noticed — and the credentials behind it.",
} as const;

export const stack = {
  heading: ["THINGS I", "WORK WITH."],
  body: "Languages, frameworks and tools used across the projects above.",
} as const;

export const about = {
  heading: ["WHO", "AM I?"],
  paragraphs: [
    "I'm Nitish M, a Computer and Communication Engineering student at Sri Sairam Engineering College, Chennai.",
    "I work on web application development, software engineering and digital media editing.",
    "My interests include building full-stack applications, developing practical software solutions and creating engaging video content.",
    "Open to internships and collaborations.",
  ],
  facts: [
    { k: "Based in", v: "Chennai, India" },
    { k: "Studying", v: "Computer & Communication Engg." },
    { k: "College", v: "Sri Sairam Engineering College" },
    { k: "Team", v: "FineWorks" },
    { k: "Focus", v: "Web apps · Full-stack · Video editing" },
    { k: "Available", v: "Internships & collaborations" },
  ],
} as const;

export const offHours = {
  heading: ["WHAT I DO WHEN", "I'M NOT BUILDING."],
  body: "Hackathons, lab sessions and life in Chennai.",
  hint: "Drag them around. Double-click a frame to send it back.",
  controls: { tidy: "Tidy up", shuffle: "Shuffle" },
} as const;

export const contact = {
  heading: ["LET'S WORK", "TOGETHER."],
  body: "Open to internships and collaborations on web development and video editing projects.",
  cta: "Say hello",
  closing: ["BUILDING", "DIGITAL EXPERIENCES."],
} as const;
