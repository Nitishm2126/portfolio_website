import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { links, nav, personal } from "@/content/site";
import { cn } from "@/utils/cn";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Magnetic } from "./primitives";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function useChennaiClock() {
  const [t, setT] = useState("");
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

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const clock = useChennaiClock();
  const reduce = useReducedMotion();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700",
          scrolled
            ? "border-b border-line bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1720px] items-center justify-between gap-6 px-5 md:h-20 md:px-10">
          {/* wordmark */}
          <a
            href="#top"
            className="group flex items-baseline gap-2"
            aria-label="Back to top"
          >
            <span className="display text-[22px] leading-none tracking-[0.02em] text-white md:text-[26px]">
              NITISH M
            </span>
            <span className="font-mono text-[9px] tracking-[0.18em] text-ash-dim transition-colors group-hover:text-volt">
              ©26
            </span>
          </a>

          {/* desktop links */}
          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={cn(
                  "ul-draw font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300",
                  active === n.href ? "text-volt" : "text-ash hover:text-white"
                )}
              >
                <span className="mr-1.5 text-[9px] text-ash-dim">{n.index}</span>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-5">
            <span className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-ash xl:flex">
              <span className="text-ash-dim">IST</span>
              <span className="tabular-nums text-bone">{clock}</span>
            </span>

            <a
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="hidden h-9 w-9 items-center justify-center border border-line text-ash transition-all duration-500 hover:border-volt hover:text-volt sm:flex"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <Magnetic className="hidden md:inline-block" strength={0.28}>
              <a
                href="#contact"
                className="group relative inline-flex h-10 items-center overflow-hidden border border-volt px-5"
              >
                <span className="absolute inset-0 -translate-y-full bg-volt transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
                <span className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-volt transition-colors duration-300 group-hover:text-ink-deep">
                  Let's talk
                </span>
              </a>
            </Magnetic>

            {/* burger */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-line lg:hidden"
            >
              <motion.span
                animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="block h-[1.5px] w-4 bg-bone"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="block h-[1.5px] w-4 bg-bone"
              />
            </button>
          </div>
        </div>
      </header>

      {/* full screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.001 : 0.4 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink-deep lg:hidden"
          >
            <div className="blueprint pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative flex flex-1 flex-col justify-between px-5 pb-8 pt-24">
              <nav className="flex flex-col">
                {nav.map((n, i) => (
                  <motion.a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: reduce ? 0.001 : 0.7,
                      ease: EASE,
                      delay: reduce ? 0 : 0.06 + i * 0.06,
                    }}
                    className="group flex items-baseline justify-between border-b border-line py-4"
                  >
                    <span className="display text-[clamp(2.4rem,12vw,4rem)] text-bone transition-colors group-hover:text-volt">
                      {n.label}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-ash-dim">
                      {n.index}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex h-11 flex-1 items-center justify-center gap-2 border border-line font-mono text-[11px] uppercase tracking-[0.18em] text-bone"
                  >
                    <GitHubIcon className="h-4 w-4" /> GitHub
                  </a>
                  <a
                    href={links.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex h-11 flex-1 items-center justify-center gap-2 border border-line font-mono text-[11px] uppercase tracking-[0.18em] text-bone"
                  >
                    <LinkedInIcon className="h-4 w-4" /> LinkedIn
                  </a>
                </div>
                <p className="font-mono text-[11px] leading-relaxed tracking-[0.14em] text-ash-dim">
                  {personal.location.toUpperCase()} · IST {clock}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
