import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Film, Palette, Box, LayoutGrid, SlidersHorizontal, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { gsap } from "./motion";
import { SpotlightCard } from "./components/ui/spotlight-card";
import features from "./content/features.json";

const ICONS: Record<string, LucideIcon> = {
  film: Film,
  palette: Palette,
  box: Box,
  grid: LayoutGrid,
  sliders: SlidersHorizontal,
  zap: Zap,
};

export default function Features() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from("[data-feature]", { y: 40, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });

  return (
    <div ref={root} className="grid gap-10">
      <div className="grid gap-3">
        <p className="text-sm font-medium text-brand">{features.eyebrow}</p>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{features.title}</h2>
        <p className="max-w-lg text-zinc-400">{features.text}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.items.map((f) => {
          const Icon = ICONS[f.icon] ?? Box;
          return (
            <div key={f.title} data-feature>
              <SpotlightCard className="h-full p-6">
                <span className="flex size-10 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-brand">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{f.text}</p>
              </SpotlightCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}
