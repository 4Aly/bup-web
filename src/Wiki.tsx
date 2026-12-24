import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronDown, Search, X } from "lucide-react";
import groups from "./content/wiki.json";
import sizes from "./content/wiki-images.json";
import credits from "./content/credits.json";
import settings from "./content/settings.json";
import { headingsOf, textOf, wikiHtml } from "./wikiMarkdown.mjs";

const FILES = import.meta.glob<string>("./content/wiki/*.md", { query: "?raw", import: "default", eager: true });
const PAGES = groups.flatMap((g) => g.pages.map((p) => ({ ...p, group: g.group, md: FILES[`./content/wiki/${p.slug}.md`] ?? "" })));
type Page = (typeof PAGES)[number];
const INDEX = PAGES.map((page) => {
  const heads = headingsOf(page.md);
  return { page, heads, words: textOf(page.md) };
});

interface Hit { page: Page; to: string; under: string }
/** Pages with every word of the search in them, best first: in the title, then in a heading, then in the text. */
function find(query: string): Hit[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const all = (s: string) => words.every((w) => s.toLowerCase().includes(w));
  return INDEX.flatMap(({ page, heads, words: body }) => {
    const to = "/wiki/" + page.slug;
    if (all(page.title)) return [{ score: 0, page, to, under: page.text }];
    const head = heads.find((h) => all(h.text));
    if (head) return [{ score: 1, page, to: to + "#" + head.id, under: head.text }];
    if (!all(page.title + " " + page.text + " " + body)) return [];
    const at = Math.max(0, body.toLowerCase().indexOf(words[0]) - 40);
    return [{ score: 2, page, to, under: (at ? "…" : "") + body.slice(at, at + 110) + "…" }];
  }).sort((a, b) => a.score - b.score).slice(0, 8);
}

function SearchBox({ autoFocus = false }: { autoFocus?: boolean }) {
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const go = useNavigate();
  const hits = useMemo(() => find(query), [query]);
  const open = query.trim().length > 0;
  const choose = (h: Hit) => { setQuery(""); void go(h.to); };
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
      <input
        type="text" role="combobox" aria-label="Search the wiki" aria-expanded={open} aria-controls="wiki-hits" aria-activedescendant={open && hits[at] ? "wiki-hit-" + at : undefined}
        placeholder="Search the wiki" value={query} autoFocus={autoFocus} autoComplete="off" spellCheck={false}
        onChange={(e) => { setQuery(e.target.value); setAt(0); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setAt((n) => (hits.length ? (n + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length : 0)); }
          if (e.key === "Enter" && hits[at]) choose(hits[at]);
          if (e.key === "Escape") setQuery("");
        }}
        className="h-11 w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pl-9 pr-10 text-base text-zinc-50 outline-none transition-colors placeholder:text-zinc-500 focus:border-brand sm:text-sm"
      />
      {open && <button type="button" aria-label="Clear the search" onClick={() => setQuery("")} className="absolute right-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center text-zinc-500 hover:text-zinc-50"><X className="size-4" /></button>}
      {open && (
        <ul id="wiki-hits" role="listbox" aria-label="Results" className="absolute inset-x-0 top-full z-30 mt-2 max-h-[60vh] overflow-y-auto rounded-lg border border-zinc-800 bg-zinc-950 p-1 shadow-2xl shadow-black/60">
          {hits.map((h, i) => (
            <li key={h.page.slug} id={"wiki-hit-" + i} role="option" aria-selected={i === at}>
              <Link to={h.to} tabIndex={-1} onClick={() => setQuery("")} onMouseEnter={() => setAt(i)} className={"block rounded-md px-3 py-2 " + (i === at ? "bg-zinc-900" : "")}>
                <span className="block text-sm font-medium text-zinc-50">{h.page.title}</span>
                <span className="block truncate text-xs text-zinc-400">{h.under}</span>
              </Link>
            </li>
          ))}
          {!hits.length && <li className="px-3 py-4 text-sm text-zinc-400">Nothing found. Ask us on <a className="text-brand underline underline-offset-4" href={settings.contact[0].href} target="_blank" rel="noreferrer">Discord</a>.</li>}
        </ul>
      )}
    </div>
  );
}

function PageList({ slug }: { slug: string }) {
  return (
    <>
      {groups.map((g) => (
        <div key={g.group} className="mb-6 last:mb-0">
          <p className="mb-1.5 text-xs font-medium text-zinc-50">{g.group}</p>
          <ul className="border-l border-zinc-800">
            {g.pages.map((p) => (
              <li key={p.slug}>
                <Link to={"/wiki/" + p.slug} aria-current={p.slug === slug ? "page" : undefined} className="-ml-px block border-l border-transparent py-1.5 pl-3 text-sm leading-snug text-zinc-400 transition-colors hover:text-zinc-50 aria-[current=page]:border-brand aria-[current=page]:font-medium aria-[current=page]:text-brand">{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function Index() {
  return (
    <div className="pt-14 sm:pt-20">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">BUP wiki</h1>
        <p className="mb-6 mt-4 text-lg text-zinc-400">Steps for everything BUP can do. New here? Start with <Link to="/wiki/first-render" className="text-zinc-50 underline decoration-brand underline-offset-4">your first render</Link>.</p>
        <SearchBox />
      </div>
      <div className="mt-14 grid gap-12">
        {groups.map((g) => (
          <section key={g.group} aria-label={g.group}>
            <h2 className="mb-4 text-xl font-semibold tracking-[-0.02em]">{g.group}</h2>
            <ul className="grid gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2">
              {g.pages.map((p, i) => (
                <li key={p.slug} className={"bg-zinc-950 " + (i === g.pages.length - 1 && g.pages.length % 2 ? "sm:col-span-2" : "")}>
                  <Link to={"/wiki/" + p.slug} className="group flex h-full items-start gap-4 p-5 transition-colors hover:bg-zinc-900/70">
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium text-zinc-50">{p.title}</span>
                      <span className="mt-1 block text-sm text-zinc-400">{p.text}</span>
                    </span>
                    <ArrowRight className="mt-1 size-4 shrink-0 text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/** The heading being read, for the list on the right. */
function useReading(ids: string[]) {
  const [now, setNow] = useState(ids[0] ?? "");
  useEffect(() => {
    const look = () => {
      let found = ids[0] ?? "";
      for (const id of ids) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 140) found = id; }
      setNow(found);
    };
    look();
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, [ids]);
  return now;
}

function Article({ page }: { page: Page }) {
  const go = useNavigate();
  const zoom = useRef<HTMLDialogElement>(null);
  const [big, setBig] = useState<{ src: string; alt: string } | null>(null);
  const html = useMemo(() => wikiHtml(page.md, sizes as Record<string, number[]>, credits), [page]);
  const heads = useMemo(() => headingsOf(page.md).filter((h) => h.level === 2), [page]);
  const reading = useReading(useMemo(() => heads.map((h) => h.id), [heads]));
  const i = PAGES.indexOf(page), before = PAGES[i - 1], after = PAGES[i + 1];

  // opened with a #heading in the address: this page loads later than the site around it
  useEffect(() => { if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant", block: "start" }); }, []);

  /** Links in the text open without loading the site again, and pictures open large. */
  const click = (e: MouseEvent) => {
    const a = (e.target as Element).closest("a"), href = a?.getAttribute("href");
    if (!a || !href || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    if (a.hasAttribute("data-zoom")) { e.preventDefault(); setBig({ src: href, alt: a.querySelector("img")?.alt ?? "" }); zoom.current?.showModal(); return; }
    if (/^#/.test(href) || (/^\//.test(href) && !href.startsWith("/app/"))) { e.preventDefault(); void go(href); }
  };

  return (
    <div className="grid gap-x-12 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] xl:grid-cols-[210px_minmax(0,1fr)_170px]">
      <aside className="hidden lg:block">
        <nav aria-label="Wiki pages" className="wiki-side sticky top-14 -ml-1 max-h-[calc(100vh-3.5rem)] overflow-y-auto pb-10 pl-1 pt-2"><PageList slug={page.slug} /></nav>
      </aside>
      <div className="min-w-0">
        <div className="mb-8 grid gap-3">
          <SearchBox />
          <details key={page.slug} className="group rounded-lg border border-zinc-800 bg-zinc-900/60 lg:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center px-3 text-sm text-zinc-300 [&::-webkit-details-marker]:hidden">All pages<ChevronDown className="ml-auto size-4 text-zinc-500 transition-transform group-open:rotate-180" /></summary>
            <nav aria-label="Wiki pages" className="border-t border-zinc-800 p-4"><PageList slug={page.slug} /></nav>
          </details>
        </div>
        <article>
          <p className="text-sm text-zinc-400"><Link to="/wiki" className="hover:text-zinc-50">Wiki</Link> <span aria-hidden="true" className="text-zinc-600">/</span> {page.group}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{page.title}</h1>
          <p className="mt-3 text-lg text-zinc-400">{page.text}</p>
          <div className="wiki" onClick={click} dangerouslySetInnerHTML={{ __html: html }} />
        </article>
        <nav aria-label="Previous and next page" className="mt-14 grid gap-3 sm:grid-cols-2">
          {before ? <Link to={"/wiki/" + before.slug} className="flex items-center gap-3 rounded-lg border border-zinc-800 p-4 transition-colors hover:border-zinc-600"><ArrowLeft className="size-4 shrink-0 text-zinc-500" /><span><span className="block text-xs text-zinc-500">Previous</span><span className="text-sm font-medium">{before.title}</span></span></Link> : <span className="max-sm:hidden" />}
          {after && <Link to={"/wiki/" + after.slug} className="flex items-center justify-end gap-3 rounded-lg border border-zinc-800 p-4 text-right transition-colors hover:border-zinc-600"><span><span className="block text-xs text-zinc-500">Next</span><span className="text-sm font-medium">{after.title}</span></span><ArrowRight className="size-4 shrink-0 text-zinc-500" /></Link>}
        </nav>
        <p className="mt-8 text-sm text-zinc-400">Still stuck? <a className="text-zinc-50 underline decoration-brand underline-offset-4" href={settings.contact[0].href} target="_blank" rel="noreferrer">Ask on Discord</a>.</p>
      </div>
      <aside className="hidden xl:block">
        {heads.length > 1 && (
          <nav aria-label="On this page" className="sticky top-14 pt-2">
            <p className="mb-2 text-xs font-medium text-zinc-50">On this page</p>
            <ul className="grid gap-1.5">
              {heads.map((h) => <li key={h.id}><Link to={"#" + h.id} aria-current={h.id === reading ? "location" : undefined} className="block text-[13px] leading-snug text-zinc-500 transition-colors hover:text-zinc-50 aria-[current=location]:text-brand">{h.text}</Link></li>)}
            </ul>
          </nav>
        )}
      </aside>
      <dialog ref={zoom} aria-label={big?.alt} onClick={() => zoom.current?.close()} onClose={() => setBig(null)} className="wiki-zoom">
        {big && <img src={big.src} alt={big.alt} />}
        <button type="button" aria-label="Close" className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-zinc-950/80 text-zinc-50"><X className="size-5" /></button>
      </dialog>
    </div>
  );
}

export default function Wiki() {
  const { slug } = useParams();
  const page = PAGES.find((p) => p.slug === slug);
  useEffect(() => {
    document.title = (page ? page.title + " | BUP wiki" : "Wiki | BUP");
    return () => { document.title = "BUP | Builders Utility Program"; };
  }, [page]);
  if (slug && !page) return <Navigate to="/wiki" replace />;
  return page ? <Article key={page.slug} page={page} /> : <Index />;
}
