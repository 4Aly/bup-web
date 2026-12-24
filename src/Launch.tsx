import { ArrowRight, Check, Info } from "lucide-react";
import { Button } from "./components/ui/button";
import settings from "./content/settings.json";
import launch from "./content/launch.json";

export default function Launch() {
  return (
    <div className="grid gap-8">
      <div className="grid gap-3">
        <p className="text-sm font-medium text-brand">{launch.eyebrow}</p>
        <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{launch.title}</h2>
        <p className="max-w-lg text-zinc-400">{launch.text}</p>
      </div>
      <div className="grid gap-8 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
        <div className="grid gap-4">
          <ul className="grid gap-2 text-sm text-zinc-300">
            {launch.requirements.map((r) => (
              <li key={r} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brand" />{r}</li>
            ))}
          </ul>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
            <Info className="mt-0.5 size-4 shrink-0 text-zinc-600" />{launch.note}
          </p>
        </div>
        <div className="grid justify-items-center gap-3">
          <Button asChild size="lg">
            <a href={settings.app.path}>Open BUP<ArrowRight className="size-4" /></a>
          </Button>
          <p className="text-center text-xs text-zinc-500">{settings.app.note}</p>
        </div>
      </div>
    </div>
  );
}
