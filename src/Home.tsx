import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useGSAP } from "@gsap/react";
import Launch from "./Launch";
import Pricing from "./Pricing";
import home from "./content/home.json";
import BlockRain from "./BlockRain";
import BlockWord from "./BlockWord";
import { Covers, Faq, Looks, More, Swap } from "./Showcase";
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

      <section className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 pb-10 pt-14 text-center sm:pt-20">
        <motion.div {...fade(0)}><Badge>{home.hero.badge}</Badge></motion.div>
        <motion.h1 {...fade(1)} className="text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-6xl">
          <span className="sr-only">{home.hero.titleLead} {home.hero.titleWord}</span><span aria-hidden="true">{home.hero.titleLead}<BlockWord text={home.hero.titleWord} /></span>
        </motion.h1>
        <motion.p {...fade(2)} className="max-w-xl text-lg text-zinc-400">{home.hero.text}</motion.p>
        <motion.div {...fade(3)} className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="brand"><a href={home.hero.cta.href}>{home.hero.cta.label}</a></Button>
          <Button asChild size="lg" variant="outline"><Link to={home.hero.cta2.href}>{home.hero.cta2.label}</Link></Button>
        </motion.div>
      </section>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }} className="relative"><Covers /></motion.div>

      <section id="features" className="pt-24 sm:pt-32"><Swap /></section>
      <section id="looks" className="pt-24 sm:pt-32"><Looks /></section>
      <section id="more" className="pt-8"><More /></section>
      <section id="start" className="pt-24 sm:pt-32"><Launch /></section>
      <section id="pricing" className="pt-24 sm:pt-32"><Pricing /></section>
      <section id="faq" className="pt-24 sm:pt-32"><Faq /></section>

      <section id="cta" className="pt-24 sm:pt-32">
        <div data-cta className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 px-6 pb-44 pt-16">
          <BlockRain />
          <div className="relative z-10 mx-auto grid max-w-lg justify-items-center gap-5 text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{home.cta.title}</h2>
            <p className="max-w-md text-zinc-400">{home.cta.text}</p>
            <Button asChild size="lg" variant="brand"><a href={home.cta.href}>{home.cta.label}</a></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
