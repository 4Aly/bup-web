import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { marked } from "marked";
import privacy from "./content/legal/privacy.md?raw";
import terms from "./content/legal/terms.md?raw";
import eula from "./content/legal/eula.md?raw";
import credits from "./content/credits.json";
import legal from "./content/legal.json";

const DOCS: Record<string, string> = { privacy, terms, eula };

const ITEMS = [
  { name: "React and React Router", by: "Meta and Remix", license: "MIT License", text: "Interface libraries.", url: "https://react.dev" },
  { name: "Geist", by: "Vercel", license: "SIL Open Font License 1.1", text: "Typeface, served through Fontsource.", url: "https://fontsource.org/fonts/geist" },
  { name: "Block Palettes", by: "blockpalettes.com", license: "Minecraft assets belong to Mojang Studios", text: "The six palettes and their block textures in the palette builder come from Block Palettes.", url: "https://www.blockpalettes.com" },
];

function Credits() {
  return (
    <>
      <p className="text-sm font-medium text-brand">Legal</p>
      <h1>Credits and licenses</h1>
      <p className="muted">BUP is built on open source work. Thank you to everyone below.</p>

      <h2>Open source</h2>
      <div className="credits">
        {ITEMS.map((i) => (
          <a className="card" key={i.name} href={i.url} target="_blank" rel="noreferrer">
            <h3>{i.name}</h3>
            <p className="muted">{i.text}</p>
            <p className="meta">{i.by} · {i.license}</p>
          </a>
        ))}
      </div>

      <h2>Builds</h2>
      <p className="muted">
        {credits.builds.join(", ").replace(/, ([^,]*)$/, " and $1")} are builds by <a className="text-zinc-50 underline decoration-brand underline-offset-4" href={credits.url} target="_blank" rel="noreferrer">{credits.name}</a>, shown in renders and screenshots on this site.
      </p>

      <h2>Block textures</h2>
      <p className="muted">Block textures on this site come from the palettes listed above. They belong to Mojang Studios.</p>

      <h2 id="trademarks">Trademarks</h2>
      <p className="muted">
        BUP is an independent project. It is not affiliated with, endorsed by or sponsored by Mojang Studios, Microsoft or Minecraft. Minecraft is a trademark of Mojang Studios.
      </p>
    </>
  );
}

export default function Legal() {
  const { slug } = useParams();
  useEffect(() => {
    const l = legal.find((p) => p.slug === slug)?.label;
    document.title = (l ? l + " | " : "") + "BUP";
    return () => { document.title = "BUP | Builders Utility Program"; };
  }, [slug]);
  if (!slug) return <Navigate to="/legal/privacy" replace />;
  const md = DOCS[slug];
  if (!md && slug !== "credits") return <Navigate to="/legal/privacy" replace />;
  return (
    <div className="legal">
      <nav className="legal-tabs" aria-label="Legal">
        {legal.map((p) => (
          <Link key={p.slug} to={"/legal/" + p.slug} aria-current={p.slug === slug ? "page" : undefined}>{p.label}</Link>
        ))}
      </nav>
      {md ? <div className="md" dangerouslySetInnerHTML={{ __html: marked.parse(md, { async: false }) as string }} /> : <Credits />}
    </div>
  );
}
