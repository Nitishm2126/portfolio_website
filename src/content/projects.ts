import { links } from "./site";
import finelynk from "@/assets/proj-finelynk.jpg";
import fineflow from "@/assets/proj-fineflow.jpg";
import ccepgpa from "@/assets/proj-ccepgpa.jpg";
import realestate from "@/assets/proj-realestate.jpg";

export type Project = {
  id: string;
  index: string;
  name: string;
  kicker: string;
  summary: string;
  detail: string;
  tags: string[];
  highlights: string[];
  image: string;
  alt: string;
  status: string;
  /** 12-column desktop span + aspect treatment — keeps the bento asymmetric. */
  span: string;
  aspect: string;
  layout: "wide" | "tall" | "banner";
  /** Point at a real repo when one exists; otherwise falls back to the profile. */
  repo: string | null;
  demo: string | null;
};

export const projects: Project[] = [
  {
    id: "finelynk",
    index: "01",
    name: "FineLynk",
    kicker: "Decentralized emergency mesh network",
    summary:
      "An emergency communication network for areas where cellular infrastructure is down. LoRa and ESP-NOW nodes relay messages across a mesh, with a network simulator for testing topologies.",
    detail:
      "FineLynk is a decentralized emergency communication network for situations where infrastructure fails. Battery-powered nodes relay short messages over LoRa and ESP-NOW, hopping across the mesh until they reach a gateway. A network simulation layer lets the topology, packet paths and failure cases be studied before hardware is deployed.",
    tags: ["LoRa", "ESP-NOW", "Mesh", "Embedded C", "Network Sim"],
    highlights: [
      "Multi-hop mesh routing with node discovery",
      "ESP-NOW and LoRa relay for range and throughput",
      "Network simulator for packet paths and failure cases",
      "Message prioritisation for emergency traffic",
    ],
    image: finelynk,
    alt: "Abstract render of radio nodes linked by glowing green signal lines across dark terrain",
    status: "Mesh network",
    span: "md:col-span-7",
    aspect: "aspect-[4/3]",
    layout: "wide",
    repo: null,
    demo: null,
  },
  {
    id: "fineflow",
    index: "02",
    name: "FineFlow",
    kicker: "LCL logistics management platform",
    summary:
      "A mobile-first platform for managing less-than-container-load (LCL) shipments, from consolidation and booking to documentation and tracking.",
    detail:
      "FineFlow manages LCL (less than container load) logistics: consolidation, booking, documentation and shipment tracking. The client app is built with React Native and Expo so operations teams can use it on a warehouse floor. The API layer is FastAPI with MongoDB, structured so each stage of a shipment can be queried independently.",
    tags: ["React Native", "Expo", "FastAPI", "MongoDB"],
    highlights: [
      "Cross-platform mobile client built with React Native and Expo",
      "FastAPI service layer with staged shipment states",
      "MongoDB document model for consolidation and booking records",
      "Document generation and tracking for each shipment leg",
    ],
    image: fineflow,
    alt: "Isometric render of dark shipping containers traced by green route lines",
    status: "Mobile + API",
    span: "md:col-span-5",
    aspect: "aspect-[4/3]",
    layout: "wide",
    repo: null,
    demo: null,
  },
  {
    id: "cce-pgpa",
    index: "03",
    name: "CCE PGPA Management System",
    kicker: "Academic achievement management platform",
    summary:
      "A centralized platform for the Computer and Communication Engineering department to handle student achievement submissions, certificates and mentor verification.",
    detail:
      "A centralized academic achievement management platform developed for the Computer and Communication Engineering department. The system streamlines student achievement submissions, certificate management and mentor verification through dedicated student, mentor and HOD interfaces.",
    tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Firebase Auth", "Google Drive"],
    highlights: [
      "Student, mentor and HOD dashboards",
      "Certificate submission and achievement tracking",
      "Mentor verification of student submissions",
      "Student management",
    ],
    image: ccepgpa,
    alt: "Dark dashboard wireframe with summary panels and a checklist of verified entries",
    status: "Web platform",
    span: "md:col-span-4",
    aspect: "aspect-[3/4]",
    layout: "tall",
    repo: null,
    demo: null,
  },
  {
    id: "real-estate-flutter",
    index: "04",
    name: "Real Estate Flutter Application",
    kicker: "Real estate CRM for Madras City Properties",
    summary:
      "A Flutter application for a real estate company covering property estimation, bookings, customer management and PDF generation.",
    detail:
      "A CRM application built with Flutter for Madras City Properties, a real estate company. It covers property estimation, booking, customer management and PDF generation, presented through a dark green and gold dashboard.",
    tags: ["Flutter", "Dart", "PDF Generation"],
    highlights: [
      "Property estimation",
      "Booking management",
      "Customer management",
      "PDF generation",
    ],
    image: realestate,
    alt: "Outlines of dark apartment blocks with a few lit green windows above a green ground line",
    status: "Mobile app",
    span: "md:col-span-4",
    aspect: "aspect-[3/4]",
    layout: "tall",
    repo: null,
    demo: null,
  },
];

export const projectRepoFallback = links.github;
