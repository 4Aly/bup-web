import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "./motion";
import { colorUrl } from "./tileUrls";

const ROWS = 11;

function rasterize(text: string): boolean[][] {
  const cv = document.createElement("canvas");
  const ctx = cv.getContext("2d", { willReadFrequently: true })!;
  const size = 15;
  ctx.font = "700 " + size + "px 'Geist Variable', system-ui, sans-serif";
  const w = Math.ceil(ctx.measureText(text).width) + 2;
  cv.width = w;
  cv.height = size + 4;
  ctx.font = "700 " + size + "px 'Geist Variable', system-ui, sans-serif";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#fff";
  ctx.fillText(text, 1, size - 1);
  const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
  const rows: boolean[][] = [];
  for (let y = 0; y < cv.height; y++) {
    const r: boolean[] = [];
    for (let x = 0; x < cv.width; x++) r.push(d[(y * cv.width + x) * 4 + 3] > 120);
    rows.push(r);
  }
  const used = rows.map((r) => r.some(Boolean));
  const top = used.indexOf(true);
  const bottom = used.lastIndexOf(true);
  const cropped = rows.slice(top, bottom + 1);
  const left = Math.min(...cropped.map((r) => (r.indexOf(true) < 0 ? 999 : r.indexOf(true))));
  const right = Math.max(...cropped.map((r) => r.lastIndexOf(true)));
  return cropped.map((r) => r.slice(left, right + 1));
}

export default function BlockWord({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const [grid, setGrid] = useState<boolean[][] | null>(null);
  const url = useMemo(() => colorUrl("#70b919"), []);

  useEffect(() => {
    let alive = true;
    document.fonts.load("700 15px 'Geist Variable'").then(() => alive && setGrid(rasterize(text)));
    return () => {
      alive = false;
    };
  }, [text]);

  useEffect(() => {
    if (!grid || !root.current) return;
    const cells = root.current.querySelectorAll<HTMLElement>("[data-cell]");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cols = grid[0].length;
    const tween = gsap.fromTo(
      cells,
      { y: () => -(500 + Math.random() * 900), rotation: () => (Math.random() - 0.5) * 220, opacity: 0, scale: 1.15 },
      {
        y: 0,
        rotation: 0,
        opacity: 1,
        scale: 1,
        duration: 1.05,
        ease: "bounce.out",
        delay: 0.35,
        stagger: (i) => ((i % cols) / cols) * 0.9 + Math.random() * 0.35,
        overwrite: true,
      },
    );
    return () => {
      tween.kill();
    };
  }, [grid]);

  const rows = grid?.length ?? ROWS;
  const cols = grid?.[0].length ?? 40;
  return (
    <span
      ref={root}
      aria-hidden="true"
      className="relative mx-auto mt-3 grid w-fit"
      style={{ gridTemplateColumns: "repeat(" + cols + ", 0.125em)", gridAutoRows: "0.125em", height: rows * 0.125 + "em", width: cols * 0.125 + "em", filter: "drop-shadow(0 0 18px rgba(112,185,25,0.35))" }}
    >
      {grid?.flatMap((r, y) =>
        r.map((on, x) =>
          on ? (
            <i
              data-cell
              key={x + "-" + y}
              className="block"
              style={{ gridColumn: x + 1, gridRow: y + 1, backgroundImage: "url(" + url + ")", backgroundSize: "100% 100%", imageRendering: "pixelated", boxShadow: "inset 0 0 0 0.007em rgba(0,0,0,0.35), inset 0 0.012em 0 rgba(255,255,255,0.22)", filter: "brightness(" + (0.92 + ((x * 7 + y * 13) % 9) / 50) + ")" }}
            />
          ) : null,
        ),
      )}
    </span>
  );
}
