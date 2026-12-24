import { Download as DownloadIcon, Check, ShieldAlert } from "lucide-react";
import { Button } from "./components/ui/button";
import settings from "./content/settings.json";
import download from "./content/download.json";

export default function Download() {
  const d = settings.download;
  return (
    <div className="grid gap-8">
      <div className="grid gap-3">
        <p className="text-sm font-medium text-brand">{download.eyebrow}</p>
        <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{download.title}</h2>
        <p className="max-w-lg text-zinc-400">{download.text}</p>
      </div>
      <div className="grid gap-8 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
        <div className="grid gap-4">
          <ul className="grid gap-2 text-sm text-zinc-300">
            {download.requirements.map((r) => (
              <li key={r} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brand" />{r}</li>
            ))}
          </ul>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-zinc-600" />{download.note}
          </p>
        </div>
        <div className="grid justify-items-center gap-3">
          <Button asChild size="lg">
            <a href={d.url} target="_blank" rel="noreferrer"><DownloadIcon className="size-4" />Download for Windows</a>
          </Button>
          <p className="text-center text-xs text-zinc-500">v{d.version} · {d.size}<br />{d.os}</p>
        </div>
      </div>
    </div>
  );
}
