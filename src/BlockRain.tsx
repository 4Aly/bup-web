import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "./motion";
import { colorUrl } from "./tileUrls";

const COLORS = ["#70b919", "#70b919", "#70b919", "#546d1b", "#546d1b", "#8e8e86", "#3e4447", "#158991", "#f8c627"];
const COLS = 28;

function heights() {
  let s = 7;
  const r = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  return Array.from({ length: COLS }, (_, i) => 1 + Math.round(2.2 * (0.5 + 0.5 * Math.sin(i * 0.55)) + r() * 1.4));
}

export default function BlockRain() {
  const root = useRef<HTMLDivElement>(null);
  const hs = useRef(heights()).current;
  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const blocks = gsap.utils.toArray<HTMLElement>("[data-b]", root.current);
      const tl = gsap.timeline({ paused: true });
      blocks.forEach((b) => {
        const col = Number(b.dataset.col);
        const row = Number(b.dataset.row);
        tl.fromTo(b, { y: -520 - Math.random() * 200, opacity: 0, rotation: (Math.random() - 0.5) * 60 }, { y: 0, opacity: 1, rotation: 0, duration: 2.2, ease: "bounce.out" }, (col / COLS) * 2.4 + row * 0.5 + Math.random() * 0.3);
      });
      ScrollTrigger.create({ animation: tl, trigger: root.current!.parentElement, start: "top 70%", once: true, onEnter: () => tl.play() });
    },
    { scope: root },
  );
  return (
    <div ref={root} className="pointer-events-none absolute inset-x-0 bottom-0 flex h-44 items-end justify-center overflow-hidden" aria-hidden="true">
      <div className="flex items-end">
        {hs.map((h, col) => (
          <div key={col} className="flex flex-col-reverse">
            {Array.from({ length: h }).map((_, row) => {
              const c = COLORS[(col * 3 + row * 5) % COLORS.length];
              return <i data-b data-col={col} data-row={row} key={row} className="block size-9 sm:size-11" style={{ backgroundImage: "url(" + colorUrl(c) + ")", backgroundSize: "100% 100%", imageRendering: "pixelated", boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.3)" }} />;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
