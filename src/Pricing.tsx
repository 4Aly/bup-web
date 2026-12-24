import { useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "./motion";
import { SpotlightCard } from "./components/ui/spotlight-card";
import { Button } from "./components/ui/button";
import { cn } from "./lib/utils";
import pricing from "./content/pricing.json";
import settings from "./content/settings.json";

export default function Pricing() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from("[data-plan]", { y: 48, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });

  return (
    <div ref={root} className="grid gap-10">
      <div className="grid gap-3">
        <p className="text-sm font-medium text-brand">{pricing.eyebrow}</p>
        <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{pricing.title}</h2>
        <p className="max-w-lg text-zinc-400">{pricing.text}</p>
      </div>
      <div className="mx-auto grid w-full max-w-3xl gap-4 sm:grid-cols-2">
        {pricing.plans.map((p) => (
          <div key={p.name} data-plan className="relative pt-3">
            {p.recommended && <span className="absolute left-4 top-0 z-10 rounded-md border border-brand/50 bg-zinc-950 px-2 py-0.5 text-[11px] font-medium text-brand">Recommended</span>}
            <SpotlightCard className={cn("h-full p-6", p.recommended && "border-brand/40")}>
              <h3 className="text-xl font-semibold tracking-tight"><span className="text-brand">{p.name}</span></h3>
              <p className="mt-2 min-h-10 text-sm text-zinc-400">{p.text}</p>
              <p className="mt-6 text-3xl font-semibold tracking-tight">{p.price}<span className="ml-1 text-sm font-normal text-zinc-500">{p.period}</span></p>
              <ul className="mt-6 grid gap-2 text-sm text-zinc-300">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brand" />{f}</li>
                ))}
              </ul>
              <div className="mt-auto pt-8">{(() => {
                const href = p.href || settings.app.path;
                const internal = href.startsWith("#") || href.startsWith("/");
                return (
                  <Button asChild variant={p.recommended ? "default" : "outline"} className="w-full">
                    <a href={href} {...(internal ? {} : { target: "_blank", rel: "noreferrer" })}>{p.cta}<ArrowRight className="size-4" /></a>
                  </Button>
                );
              })()}</div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </div>
  );
}
