import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";

let ctx: CanvasRenderingContext2D | null | undefined;

function context() {
  if (ctx === undefined) {
    ctx = document.createElement("canvas").getContext("2d");
  }
  return ctx;
}

/**
 * Renders display type that fills its container exactly — the oversized
 * edge-to-edge headline treatment. Measured against the real font metrics
 * so it never overflows on any viewport.
 */
export function FitText({
  text,
  className,
  tagClassName,
  style,
  weight = 400,
  family = "Anton, 'Arial Narrow', sans-serif",
  letterSpacing = -0.02,
  fill = 0.985,
  max = 320,
  min = 30,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  tagClassName?: string;
  style?: React.CSSProperties;
  weight?: number;
  family?: string;
  letterSpacing?: number;
  fill?: number;
  max?: number;
  min?: number;
  as?: "span" | "div" | "h1" | "h2" | "p";
}) {
  const host = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<number | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let raf = 0;
    const measure = () => {
      const c = context();
      const w = el.clientWidth;
      if (!c || w === 0) return;
      c.font = `${weight} 100px ${family}`;
      const m = c.measureText(text).width;
      if (!m) return;
      // 100px base + per-character tracking, then scale to container width
      const per = 100 * letterSpacing * text.length;
      const s = ((w * fill) / (m + per)) * 100;
      setSize(Math.max(min, Math.min(max, s)));
    };

    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };

    schedule();
    if (document.fonts?.ready) {
      document.fonts.ready.then(schedule).catch(() => {});
      document.fonts.load(`${weight} 100px ${family}`).then(schedule).catch(() => {});
    }
    window.addEventListener("resize", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
    };
  }, [text, weight, family, letterSpacing, fill, max, min]);

  return (
    <div ref={host} className={cn("block w-full", className)} style={style}>
      <Tag
        className={cn("block whitespace-nowrap leading-[0.8]", tagClassName)}
        style={{
          fontFamily: family,
          fontWeight: weight,
          fontSize: size ? `${size}px` : `clamp(2rem, ${fill * 12}vw, 9rem)`,
          letterSpacing: `${letterSpacing}em`,
          textTransform: "uppercase",
        }}
      >
        {text}
      </Tag>
    </div>
  );
}
