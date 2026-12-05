import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/utils/cn";

/* --------------------------------- reveal --------------------------------- */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "span";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: reduce ? 0.001 : 0.9, ease: EASE, delay: reduce ? 0 : delay }}
    >
      {children}
    </M>
  );
}

/** Line-mask reveal — each line slides up from behind an overflow clip. */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("block", className)}>
      {lines.map((l, i) => (
        <span key={i} className="-mt-[0.06em] block overflow-hidden pt-[0.06em]">
          <motion.span
            className={cn("block will-change-transform", lineClassName)}
            initial={reduce ? { opacity: 0 } : { y: "108%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{
              duration: reduce ? 0.001 : 1.05,
              ease: EASE,
              delay: reduce ? 0 : delay + i * stagger,
            }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* --------------------------------- marquee -------------------------------- */

export function Marquee({
  children,
  duration = 38,
  reverse = false,
  className,
  ariaHidden = true,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
  ariaHidden?: boolean;
}) {
  return (
    <div className={cn("marquee-host relative overflow-hidden", className)}>
      <div
        className={cn("marquee-track whitespace-nowrap", reverse && "rev")}
        style={{ "--mq-duration": `${duration}s` } as CSSProperties}
        aria-hidden={ariaHidden}
      >
        <div className="flex shrink-0 whitespace-nowrap">{children}</div>
        <div className="flex shrink-0 whitespace-nowrap">{children}</div>
      </div>
    </div>
  );
}

/* -------------------------------- magnetic -------------------------------- */

export function Magnetic({
  children,
  className,
  strength = 0.32,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 190, damping: 16, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 190, damping: 16, mass: 0.5 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      x.set((e.clientX - (r.left + r.width / 2)) * strength);
      y.set((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      x.set(0);
      y.set(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [reduce, strength, x, y]);

  return (
    <motion.span ref={ref} style={{ x: sx, y: sy }} className={cn("inline-block", className)}>
      {children}
    </motion.span>
  );
}

/* -------------------------------- parallax -------------------------------- */

export function Parallax({
  progress,
  distance = 90,
  children,
  className,
}: {
  progress: MotionValue<number>;
  distance?: number;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const y = useTransform(progress, [0, 1], reduce ? [0, 0] : [distance, -distance]);
  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* ------------------------------ section chrome ---------------------------- */

export function SectionHead({
  index,
  label,
  right,
}: {
  index: string;
  label: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[11px] tracking-[0.22em] text-volt">{index}</span>
        <span className="eyebrow">{label}</span>
      </div>
      {right}
    </div>
  );
}

/* --------------------------------- cursor --------------------------------- */

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "link" | "view">("default");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 320, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 320, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      const interactive = t?.closest(
        "a,button,[data-cursor='view'],[role='button'],input,select,textarea"
      );
      const view = t?.closest("[data-cursor='view']");
      setVariant(view ? "view" : interactive ? "link" : "default");
    };
    const down = () => setVariant("link");
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden md:block"
        style={{ x: sx, y: sy }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-volt/60"
          animate={{
            width: variant === "default" ? 34 : variant === "link" ? 58 : 84,
            height: variant === "default" ? 34 : variant === "link" ? 58 : 84,
            backgroundColor: variant === "view" ? "rgba(200,255,0,0.14)" : "rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.35, ease: EASE }}
        />
      </motion.div>
    </>
  );
}

/* ------------------------------ scroll progress --------------------------- */

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <div className="fixed left-0 top-0 z-[65] h-[2px] w-full bg-transparent">
      <motion.div
        className="h-full origin-left bg-volt"
        style={{ scaleX: reduce ? 0 : p }}
        transition={{ duration: 0.15, ease: "linear" }}
      />
    </div>
  );
}
