export type Achievement = {
  id: string;
  title: string;
  issuer: string;
  kind: string;
  note: string;
};

/** The headline result — rendered as the section's feature block. */
export const feature = {
  rank: "3RD",
  rankWord: "PLACE",
  title: "5G Innovation Hackathon 2026",
  issuer: "Department of Telecommunications",
  venue: "Hosted at VIT Chennai",
  team: "FineWorks",
  members: ["Nitish", "Vineet", "Praveen Balaji"],
  project: "Finelynk",
  line: "Team FineWorks presented FineLynk.",
} as const;

/**
 * Only verifiable memberships / learning credentials.
 * Nothing here is invented — extend this array as new ones land.
 */
export const achievements: Achievement[] = [
  {
    id: "ieee",
    title: "IEEE Student Member",
    issuer: "IEEE",
    kind: "Membership",
    note: "Student membership in IEEE.",
  },
  {
    id: "1m1b",
    title: "Shape the Future",
    issuer: "1M1B",
    kind: "Program",
    note: "Selected for the 1M1B Shape the Future program.",
  },
];
