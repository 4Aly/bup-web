import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import launch from "./content/launch.json";
import settings from "./content/settings.json";
import { Button } from "./components/ui/button";

export default function Launch() {
  return (
    <div>
      <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{launch.title}</h2>
      <ol className="mt-8 grid gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 md:grid-cols-3">
        {launch.steps.map((s, i) => (
          <li key={s.title} className="bg-zinc-950 p-6">
            <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-md bg-brand/15 text-sm font-semibold text-brand">{i + 1}</span>
            <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em]">{s.title}</h3>
            <p className="mt-1.5 text-sm text-zinc-400">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="mb-2 text-sm font-medium">What you need</p>
          <ul className="grid gap-2 text-sm text-zinc-400">
            {launch.requirements.map((r) => <li key={r} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brand" />{r}</li>)}
          </ul>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="brand"><a href={settings.app.path}>Open BUP<ArrowRight className="size-4" /></a></Button>
          <Button asChild variant="outline"><Link to="/wiki/first-render">Step-by-step guide</Link></Button>
        </div>
      </div>
    </div>
  );
}
