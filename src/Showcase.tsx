import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import home from "./content/home.json";
import credits from "./content/credits.json";
import { cn } from "./lib/utils";

const img = (file: string) => "/img/" + file + ".webp";
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function Credit({ file, what = "Build" }: { file: string; what?: string }) {
  if (!credits.files.includes(file)) return null;
  return <>{what} by <a href={credits.url} target="_blank" rel="noreferrer" className="text-zinc-50 underline decoration-brand underline-offset-4">{credits.name}</a>.</>;
}

/** Pictures on top of each other: the chosen one fades in. The others load once the page is ready, so a click shows them at once. */
function Stack({ files, at, alt, ratio, eager = false }: { files: string[]; at: number; alt: string; ratio: string; eager?: boolean }) {
  const [all, setAll] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAll(true), 1200); return () => clearTimeout(t); }, []);
  return (
    <div className={cn("relative w-full", ratio)}>
      {files.map((f, i) => (all || i === at) && (
        <img key={f} src={img(f)} alt={i === at ? alt : ""} aria-hidden={i === at ? undefined : true} fetchPriority={eager && i === at ? "high" : undefined} decoding="async"
          className={cn("absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none", i === at ? "opacity-100" : "opacity-0")} />
      ))}
    </div>
  );
}

export function Covers() {
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || reduced()) return;
    const t = setInterval(() => { if (!document.hidden) setAt((n) => (n + 1) % home.covers.length); }, 5000);
    return () => clearInterval(t);
  }, [held]);
  const now = home.covers[at];
  return (
    <div onMouseEnter={() => setHeld(true)} onFocus={() => setHeld(true)} onTouchStart={() => setHeld(true)}>
      <figure className="shot">
        <Stack files={home.covers.map((c) => c.file)} at={at} alt={now.label + ", rendered in BUP"} ratio="aspect-[2/1]" eager />
      </figure>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-400"><span className="text-zinc-50">{now.label}.</span> {now.note}. <Credit file={now.file} /></p>
        <div className="flex gap-2" role="group" aria-label="Renders made with BUP">
          {home.covers.map((c, i) => (
            <button key={c.file} type="button" aria-label={"Show " + c.label} aria-pressed={i === at} onClick={() => { setHeld(true); setAt(i); }} className="overflow-hidden rounded-md border border-zinc-800 opacity-60 transition hover:opacity-100 aria-pressed:border-brand aria-pressed:opacity-100">
              <img src={img(c.file + "_s")} alt="" width={76} height={38} className="block h-[38px] w-[76px] object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Swap() {
  const [at, setAt] = useState(1);
  const now = home.themes[at];
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-12">
      <div className="lg:col-start-2 lg:self-end">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">Swap every block. Keep the build.</h2>
        <p className="mt-4 text-zinc-400">Pick a theme and BUP rebuilds the whole schematic in it. Every stair, slab and wall keeps its place. Try it here:</p>
      </div>
      <div className="shot lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center"><Stack files={home.themes.map((t) => t.file)} at={at} alt={"A floating castle in the " + now.label + " theme"} ratio="aspect-[4/3]" /></div>
      <div className="lg:col-start-2">
        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Theme">
          {home.themes.map((t, i) => (
            <button key={t.file} type="button" role="radio" aria-checked={i === at} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}
              onKeyDown={(e) => {
                const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
                if (!step) return;
                e.preventDefault();
                const next = (i + step + home.themes.length) % home.themes.length;
                setAt(next);
                (e.currentTarget.parentElement!.children[next] as HTMLElement).focus();
              }}
              className="flex h-11 items-center gap-2.5 rounded-lg border border-zinc-800 px-3 text-left text-sm text-zinc-300 transition-colors hover:border-zinc-600 aria-checked:border-brand aria-checked:bg-brand/10 aria-checked:text-zinc-50">
              <span aria-hidden="true" className="flex shrink-0 overflow-hidden rounded-[3px]">{t.blocks.map((c) => <i key={c} className="block h-4 w-2" style={{ background: c }} />)}</span>
              <span className="truncate">{t.label}</span>
            </button>
          ))}
          <Link to="/wiki/palette-swapper" className="flex h-11 items-center px-3 text-sm text-zinc-400 hover:text-zinc-50">and 21 more</Link>
        </div>
        <ul className="mt-6 grid gap-2 text-sm text-zinc-300">
          {["Change single blocks where you want something else", "Save all 27 themes as schematics in one go", "Export for the game version your buyers use"].map((t) => <li key={t} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brand" />{t}</li>)}
        </ul>
        <Link to="/wiki/theme-pack" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-50 underline decoration-brand underline-offset-4">Turn one build into a theme pack<ArrowRight className="size-4" /></Link>
      </div>
    </div>
  );
}

export function Looks() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">12 looks. One click.</h2>
        <p className="max-w-sm text-zinc-400">Each one sets the light, the colours and the background. Change anything you like after that.</p>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {home.looks.map(([file, name]) => (
          <li key={file} className="shot relative">
            <img src={img("look_" + file)} alt={"The same castle in the " + name + " look"} width={960} height={640} loading="lazy" decoding="async" className="block h-auto w-full" />
            <span className="absolute bottom-2 left-2 rounded bg-zinc-950/80 px-2 py-0.5 text-xs text-zinc-50">{name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-zinc-400"><Credit file="look_showcase" what="Castle" /></p>
    </div>
  );
}

export function More() {
  const card = "shot flex flex-col bg-zinc-900/40", body = "p-6";
  return (
    <div className="grid gap-4 md:grid-cols-6">
      <figure className={cn(card, "md:col-span-6")}>
        <img src={img("behind")} alt="The word BUILDERS in large letters behind a space themed build" width={1920} height={1080} loading="lazy" className="block aspect-[16/9] w-full object-cover object-top md:aspect-[2/1]" />
        <figcaption className={cn(body, "sm:flex sm:items-baseline sm:gap-6")}><h3 className="shrink-0 text-xl font-semibold tracking-[-0.02em]">Text behind your build</h3><p className="mt-1.5 text-sm text-zinc-400 sm:mt-0">Your store name, the build's name or a sale, with the build standing in front. Add your logo and title too, and save it all as a brand kit.</p></figcaption>
      </figure>
      <figure className={cn(card, "md:col-span-4")}>
        <img src={img("convert_c")} alt="Six schematics converted to Axiom blueprints, each with a small picture" width={1400} height={700} loading="lazy" className="block aspect-[2/1] w-full object-cover object-left-top" />
        <figcaption className={body}><h3 className="text-xl font-semibold tracking-[-0.02em]">Schematics to Axiom blueprints</h3><p className="mt-1.5 text-sm text-zinc-400">Convert a whole folder at once, and back again. Every blueprint gets its own picture for the library. <Credit file="convert_c" what="Victorian inn and Starfall castle" /></p></figcaption>
      </figure>
      <figure className={cn(card, "md:col-span-2")}>
        <div className="flex flex-1 justify-center overflow-hidden bg-zinc-900 px-10 pt-8"><img src={img("p_render")} alt="BUP rendering a build on a phone" width={780} height={1560} loading="lazy" className="block h-[300px] w-full max-w-[240px] rounded-t-2xl border border-b-0 border-zinc-700 object-cover object-top md:h-0 md:min-h-full" /></div>
        <figcaption className={body}><h3 className="text-xl font-semibold tracking-[-0.02em]">Render on the go</h3><p className="mt-1.5 text-sm text-zinc-400">The whole app works on your phone.</p></figcaption>
      </figure>
    </div>
  );
}

export function Faq() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
      <div><h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Good to know</h2><p className="mt-3 text-zinc-400">Everything else is in the <Link to="/wiki" className="text-zinc-50 underline decoration-brand underline-offset-4">wiki</Link>.</p></div>
      <div className="divide-y divide-zinc-800 border-y border-zinc-800">
        {home.faq.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden="true" className="ml-auto text-xl font-light text-zinc-500 transition-transform group-open:rotate-45">+</span></summary>
            <p className="max-w-[60ch] pb-5 text-zinc-400">{f.a}{f.to && <> <Link to={f.to} className="text-zinc-50 underline decoration-brand underline-offset-4">{f.link}</Link></>}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
