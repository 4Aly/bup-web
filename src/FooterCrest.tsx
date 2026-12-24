import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

const WORD = "BUP";

function arc(i: number, n: number) {
  const deg = (i - (n - 1) / 2) * 2.6;
  const rise = 1.15 * (1 - Math.cos((deg * Math.PI) / 180));
  return { transform: "translateY(" + rise.toFixed(3) + "em) rotate(" + deg + "deg)" };
}
function drift(i: number) {
  return {
    "--dur": (3.2 + ((i * 7) % 5) * 0.55).toFixed(2) + "s",
    "--delay": (((i * 3) % 7) * 0.19).toFixed(2) + "s",
    "--amp": (0.03 + ((i * 5) % 4) * 0.014).toFixed(3) + "em",
    "--tilt": (i % 2 === 1 ? 1 : -1) * (0.5 + ((i * 11) % 3) * 0.45) + "deg",
  } as CSSProperties;
}

export default function FooterCrest() {
  const box = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sea = box.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!sea || !cv || !ctx) return;
    const letters = [...(word.current?.querySelectorAll<HTMLElement>(".foot__letter") ?? [])];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const style = getComputedStyle(document.documentElement);
    const top = style.getPropertyValue("--sea-top").trim() || "#6fc4f5";
    const mid = style.getPropertyValue("--sea-mid").trim() || "#2a6b99";
    const foam = style.getPropertyValue("--sea-foam").trim() || "rgba(190, 228, 255, 0.55)";
    let w = 0, h = 0, dpr = 1, visible = false, xs: number[] = [], deep = "#0a0e1a", frame = 0;

    const fit = () => {
      const r = sea.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      deep = getComputedStyle(sea.closest("footer")!).backgroundColor || deep;
      letters.forEach((el) => (el.style.transform = ""));
      xs = letters.map((el) => { const q = el.getBoundingClientRect(); return (q.left + q.width / 2 - r.left) / w; });
    };
    const surf = (x: number, t: number) =>
      0.36 + 0.085 * Math.sin(x * 5.2 + t * 0.55) + 0.045 * Math.sin(x * 11.3 - t * 0.8 + 1.3) + 0.018 * Math.sin(x * 23.0 + t * 1.4 + 0.4);

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const step = 6;
      const pts: [number, number][] = [];
      for (let x = -step; x <= w + step; x += step) pts.push([x, surf(x / w, t) * h]);
      const g = ctx.createLinearGradient(0, h * 0.18, 0, h);
      g.addColorStop(0, top); g.addColorStop(0.35, mid); g.addColorStop(0.8, deep); g.addColorStop(1, deep);
      ctx.beginPath(); ctx.moveTo(pts[0][0], h);
      for (const [x, y] of pts) ctx.lineTo(x, y);
      ctx.lineTo(w + step, h); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = foam; ctx.lineWidth = 1.5; ctx.stroke();
      for (let i = 0; i < letters.length; i++) {
        const dy = (surf(xs[i], t) - 0.36) * h * 0.55;
        const slope = ((surf(xs[i] + 0.004, t) - surf(xs[i] - 0.004, t)) / 0.008) * (h / w);
        letters[i].style.transform = "translate3d(0," + dy.toFixed(2) + "px,0) rotate(" + (Math.atan(slope) * 57.3 * 0.5).toFixed(2) + "deg)";
      }
    };
    const loop = (ms: number) => {
      if (!visible) return;
      draw(ms / 1000);
      frame = requestAnimationFrame(loop);
    };

    fit();
    addEventListener("resize", fit);
    sea.classList.add("is-live");
    if (still) {
      draw(0);
      return () => removeEventListener("resize", fit);
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) frame = requestAnimationFrame(loop);
    });
    io.observe(sea);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("resize", fit);
    };
  }, []);

  return (
    <div className="foot__crest" aria-hidden="true">
      <span className="foot__word" ref={word}>
        {WORD.split("").map((ch, i) => (
          <span key={i} style={arc(i, WORD.length)}>
            <span className="foot__letter" style={drift(i)}>{ch}</span>
          </span>
        ))}
      </span>
      <span className="foot__sea" ref={box}>
        <canvas className="foot__gl" ref={canvas} />
        <svg className="foot__wave" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="footSea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--sea-top)" />
              <stop offset="35%" stopColor="var(--sea-mid)" />
              <stop offset="75%" stopColor="var(--color-paper)" />
              <stop offset="100%" stopColor="var(--color-paper)" />
            </linearGradient>
          </defs>
          <path fill="url(#footSea)" d="M0,74 C150,36 320,32 470,62 C620,92 760,104 900,84 C1020,67 1120,52 1200,58 L1200,200 L0,200 Z" />
        </svg>
      </span>
    </div>
  );
}
