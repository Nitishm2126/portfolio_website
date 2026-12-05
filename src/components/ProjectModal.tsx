import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { projectRepoFallback, type Project } from "@/content/projects";
import { links } from "@/content/site";
import { ArrowUpRight, Close, GitHubIcon } from "./icons";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ProjectModal({
  project,
  onClose,
  onStep,
}: {
  project: Project | null;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose, onStep]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto overscroll-contain bg-ink-deep/92 p-0 backdrop-blur-md sm:p-6 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.001 : 0.35 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} — project details`}
        >
          <motion.div
            className="relative my-0 w-full max-w-[1180px] border border-line bg-ink shadow-[0_40px_120px_rgba(0,0,0,0.6)] sm:my-6"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 46, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.99 }}
            transition={{ duration: reduce ? 0.001 : 0.6, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* header bar */}
            <div className="flex items-center justify-between border-b border-line px-4 py-3 md:px-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tracking-[0.22em] text-volt">
                  {project.index}
                </span>
                <span className="eyebrow">{project.status}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  className="hidden h-9 w-9 items-center justify-center border border-line text-ash transition-colors hover:border-bone hover:text-bone sm:flex"
                  aria-label="Previous project"
                >
                  <ArrowUpRight className="h-4 w-4 -scale-x-100" />
                </button>
                <button
                  type="button"
                  onClick={() => onStep(1)}
                  className="hidden h-9 w-9 items-center justify-center border border-line text-ash transition-colors hover:border-bone hover:text-bone sm:flex"
                  aria-label="Next project"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center border border-line text-ash transition-colors hover:border-volt hover:text-volt"
                  aria-label="Close project details"
                >
                  <Close className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-12">
              {/* image */}
              <div className="relative md:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden md:h-full md:aspect-auto md:min-h-[420px]">
                  <motion.img
                    src={project.image}
                    alt={project.alt}
                    className="h-full w-full object-cover"
                    initial={reduce ? {} : { scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: reduce ? 0.001 : 1.4, ease: EASE }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.7),transparent_60%)]" />
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="border border-white/20 bg-ink-deep/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-bone/85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* body */}
              <div className="flex flex-col gap-6 border-t border-line p-5 md:col-span-6 md:border-l md:border-t-0 md:p-7">
                <div>
                  <p className="eyebrow mb-3">{project.kicker}</p>
                  <h3 className="display text-[clamp(2.4rem,5.4vw,4.2rem)] text-white">
                    {project.name}
                  </h3>
                </div>

                <p className="text-[15px] leading-[1.7] text-bone/80">{project.detail}</p>

                <div>
                  <p className="eyebrow mb-3 border-b border-line pb-2">What's inside</p>
                  <ul className="flex flex-col">
                    {project.highlights.map((h, i) => (
                      <motion.li
                        key={h}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: reduce ? 0.001 : 0.6,
                          ease: EASE,
                          delay: reduce ? 0 : 0.12 + i * 0.07,
                        }}
                        className="group flex gap-3 border-b border-line-soft py-2.5"
                      >
                        <span className="mt-[3px] font-mono text-[10px] text-ash-dim transition-colors group-hover:text-volt">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[13.5px] leading-relaxed text-ash transition-colors group-hover:text-bone">
                          {h}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-2">
                  <a
                    href={project.repo ?? projectRepoFallback}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex h-11 flex-1 items-center justify-between gap-3 bg-bone px-4 text-ink-deep transition-colors duration-500 hover:bg-volt sm:flex-none sm:min-w-[210px]"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                      {project.repo ? "View repository" : "Code on GitHub"}
                    </span>
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex h-11 items-center gap-3 border border-line px-4 font-mono text-[11px] uppercase tracking-[0.18em] text-bone transition-colors hover:border-volt hover:text-volt"
                    >
                      Live demo <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={`mailto:${links.email}?subject=${encodeURIComponent(project.name)}`}
                    className="ul-draw ml-auto font-mono text-[11px] uppercase tracking-[0.18em] text-ash transition-colors hover:text-bone"
                  >
                    Ask about it
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
