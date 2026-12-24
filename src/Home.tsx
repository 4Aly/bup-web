import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import Features from "./Features";
import Download from "./Download";
import Pricing from "./Pricing";
import home from "./content/home.json";
import BlockRain from "./BlockRain";
import BlockWord from "./BlockWord";
import { gsap, useSmoothScroll } from "./motion";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";

const fade = (i: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] as const } });

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  useSmoothScroll();
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from("[data-cta]", { y: 40, opacity: 0, scale: 0.97, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "#cta", start: "top 80%" } });
    gsap.to("[data-glow]", { y: 120, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true } });
  }, { scope: root });

  return (
    <div ref={root} className="relative">
      <div data-glow className="glow dots pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />

      <section className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 pb-10 pt-20 text-center sm:pt-28">
        <motion.div {...fade(0)}>
          <Badge className="gap-2">
            <span className="twinkle size-1.5 bg-brand" /> {home.hero.badge} <ArrowRight className="size-3" />
          </Badge>
        </motion.div>
        <motion.h1 {...fade(1)} className="text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-7xl">
          <span className="sr-only">{home.hero.titleLead} {home.hero.titleWord}</span><span aria-hidden="true">{home.hero.titleLead}<BlockWord text={home.hero.titleWord} /></span>
        </motion.h1>
        <motion.p {...fade(2)} className="max-w-xl text-lg text-zinc-400">
          {home.hero.text}
        </motion.p>
        <motion.div {...fade(3)} className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><a href={home.hero.cta.href}>{home.hero.cta.label}</a></Button>
          <Button asChild size="lg" variant="outline"><a href={home.hero.cta2.href}>{home.hero.cta2.label}</a></Button>
        </motion.div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto mt-6 max-w-5xl overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 shadow-2xl shadow-black/40"
      >
        <img src="/shots/render.png" alt="A Minecraft castle rendered in the BUP workspace" width={1457} height={853} className="w-full" loading="lazy" />
      </motion.div>

      <section id="features" className="pt-32">
        <Features />
      </section>

      <section className="pt-16">
        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40">
            <img src="/shots/tools.png" alt="The palette swapper re-theming a build into mud and jungle blocks" width={1457} height={853} className="w-full" loading="lazy" />
            <figcaption className="border-t border-zinc-800 px-4 py-3 text-sm text-zinc-400">Palette swapper — the same build in 27 themes.</figcaption>
          </figure>
          <figure className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40">
            <img src="/shots/app.png" alt="The BUP home screen with the getting-started checklist" width={1457} height={853} className="w-full" loading="lazy" />
            <figcaption className="border-t border-zinc-800 px-4 py-3 text-sm text-zinc-400">Simple by default, ready the moment it opens.</figcaption>
          </figure>
        </div>
      </section>

      <section id="download" className="pt-32">
        <Download />
      </section>

      <section id="pricing" className="pt-32">
        <Pricing />
      </section>

      <section id="cta" className="pt-32">
        <div data-cta className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 px-6 pb-48 pt-20">
          <BlockRain />
          <div className="relative z-10 mx-auto grid max-w-lg justify-items-center gap-6 text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{home.cta.title}</h2>
            <p className="max-w-md text-zinc-400">{home.cta.text}</p>
            <Button asChild size="lg"><a href={home.cta.href}>{home.cta.label}</a></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
