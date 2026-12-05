import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { contact, links, personal } from "@/content/site";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "./icons";
import { FitText } from "./FitText";
import { Magnetic, Marquee, Reveal, SectionHead } from "./primitives";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function useClock() {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: personal.timezone,
    });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

const socials = [
  {
    label: "GitHub",
    value: `@${links.github.replace(/\/+$/, "").split("/").pop()}`,
    href: links.github,
    Icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    value: `in/${links.linkedin.replace(/\/+$/, "").split("/").pop()}`,
    href: links.linkedin,
    Icon: LinkedInIcon,
  },
  { label: "Email", value: links.email, href: `mailto:${links.email}`, Icon: MailIcon },
] as const;

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const clock = useClock();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const rise = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -30]);

  return (
    <>
      <section
        ref={ref}
        id="contact"
        className="relative overflow-hidden border-t border-line py-16 md:py-28"
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="blueprint absolute inset-0 opacity-50" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_110%,rgba(200,255,0,0.1),transparent_60%)]" />
        </div>

        <div className="mx-auto max-w-[1720px] px-5 md:px-10">
          <Reveal>
            <SectionHead
              index="06"
              label="Contact"
              right={
                <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-ash">
                  <span className="relative flex h-1.5 w-1.5 text-volt">
                    <span className="pulse-ring absolute inset-0 rounded-full" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-volt" />
                  </span>
                  <span className="tabular-nums text-bone">IST {clock}</span>
                </span>
              }
            />
          </Reveal>

          <motion.div style={{ y: rise }} className="mt-8 md:mt-14">
            <Reveal>
              <FitText
                as="h2"
                text={contact.heading[0]}
                className="text-white"
                max={320}
                fill={0.995}
                letterSpacing={-0.03}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <FitText
                text={contact.heading[1]}
                className="hollow"
                max={320}
                fill={0.995}
                letterSpacing={-0.03}
              />
            </Reveal>
          </motion.div>

          <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-10 border-t border-line pt-8 md:mt-16 md:gap-x-6">
            <Reveal className="col-span-12 lg:col-span-5">
              <p className="max-w-[44ch] text-[15px] leading-[1.75] text-ash md:text-[17px]">
                {contact.body}
              </p>
              <p className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bone">
                <PinIcon className="h-3.5 w-3.5 text-volt" />
                {personal.location}
              </p>
            </Reveal>

            <div className="col-span-12 lg:col-span-7">
              <Magnetic strength={0.12} className="block w-full">
                <a
                  href={`mailto:${links.email}`}
                  data-cursor="link"
                  className="group relative flex h-[92px] w-full items-center justify-between overflow-hidden border border-volt px-5 md:h-[120px] md:px-8"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-volt transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />
                  <span className="relative display text-[clamp(1.5rem,4.6vw,3.4rem)] text-volt transition-colors duration-500 group-hover:text-ink-deep">
                    {contact.cta}
                  </span>
                  <span className="relative flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-volt transition-colors duration-500 group-hover:text-ink-deep">
                    <span className="hidden sm:inline">{links.email}</span>
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 md:h-7 md:w-7" />
                  </span>
                </a>
              </Magnetic>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {socials.map(({ label, value, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 border border-line px-4 py-4 transition-colors duration-500 hover:border-bone hover:bg-ink-raise"
                  >
                    <span className="min-w-0">
                      <span className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-ash-dim transition-colors group-hover:text-volt">
                        {label}
                      </span>
                      <span className="mt-1 block truncate text-[12.5px] text-bone">{value}</span>
                    </span>
                    <Icon className="h-4 w-4 shrink-0 text-ash transition-all duration-500 group-hover:-translate-y-0.5 group-hover:text-volt" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function Footer() {
  const reduce = useReducedMotion();
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-deep pt-10">
      <Marquee duration={30}>
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="flex shrink-0 items-baseline">
            <span
              className={`display px-4 text-[clamp(3rem,11vw,10rem)] md:px-8 ${
                i % 2 === 1 ? "hollow" : "text-bone"
              }`}
            >
              {personal.firstName.toUpperCase()}
            </span>
            <span className="display px-4 text-[clamp(1.2rem,3vw,2.6rem)] text-volt md:px-6">
              {contact.closing[1]}
            </span>
          </span>
        ))}
      </Marquee>

      <div className="mx-auto max-w-[1720px] px-5 md:px-10">
        <div className="flex flex-col gap-6 border-t border-line py-7 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ash-dim">
            © {year} {personal.fullName} — {personal.handle}. Built in Chennai.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash-dim">
              {personal.discipline}
            </span>
            <motion.a
              href="#top"
              whileHover={reduce ? {} : { y: -3 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bone"
            >
              Back to top
              <span className="flex h-7 w-7 items-center justify-center border border-line transition-colors duration-500 group-hover:border-volt group-hover:text-volt">
                <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
              </span>
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
