import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const json = (f) => JSON.parse(fs.readFileSync(path.join(root, "src/content", f), "utf8"));
const s = { ...json("settings.json"), legal: json("legal.json"), plans: json("pricing.json").plans };
const read = (f) => fs.readFileSync(path.join(root, "src/content/legal", f + ".md"), "utf8").trim();
const wiki = json("wiki.json").flatMap((g) => g.pages);
const guide = (p) => fs.readFileSync(path.join(root, "src/content/wiki", p.slug + ".md"), "utf8").replace(/^:::.*$\n?/gm, "").replace(/^!\[.*$\n?/gm, "").trim();
const pub = path.join(root, "public");
const base = process.env.SITE_URL || s.url;
const today = new Date().toISOString().slice(0, 10);

const pages = [
  { path: "/", priority: "1.0" },
  { path: s.app.path, priority: "0.9" },
  { path: "/wiki", priority: "0.8" },
  ...wiki.map((p) => ({ path: "/wiki/" + p.slug, priority: "0.6" })),
  ...s.legal.map((l) => ({ path: "/legal/" + l.slug, priority: "0.3" })),
];

fs.writeFileSync(
  path.join(pub, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map((p) => "  <url><loc>" + base + p.path + "</loc><lastmod>" + today + "</lastmod><priority>" + p.priority + "</priority></url>").join("\n") +
    "\n</urlset>\n",
);

fs.writeFileSync(path.join(pub, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + base + "/sitemap.xml\n");

const plans = s.plans.map((p) => "- " + p.name + ": " + p.price + (p.period ? " " + p.period : "") + ". " + p.text + " Includes " + p.features.join(", ").toLowerCase() + ".").join("\n");

const llms =
  "# " + s.name + "\n\n> " + s.full + ". " + s.tagline + "\n\n" +
  "BUP is a web app for Minecraft builders. It runs in the browser at " + base + s.app.path + " with nothing to install. It is made for commercial builders: it renders builds into store images, swaps all blocks of a build to one of 27 themes, and converts between schematics and Axiom blueprints. Rendering happens on the visitor's own graphics card (WebGPU, in Chrome, Edge or a recent phone), and textures are read from their own copy of Minecraft. No files are uploaded.\n\n" +
  "## Pages\n\n- [Home](" + base + "/): what BUP is and the plans.\n- [App](" + base + s.app.path + "): BUP itself.\n" +
  "\n## Wiki\n\n" + wiki.map((p) => "- [" + p.title + "](" + base + "/wiki/" + p.slug + "): " + p.text).join("\n") + "\n\n## Legal\n\n" +
  s.legal.map((l) => "- [" + l.label + "](" + base + "/legal/" + l.slug + ")").join("\n") +
  "\n\n## Plans\n\n" + plans + "\n\n## Full text\n\n- [llms-full.txt](" + base + "/llms-full.txt)\n";
fs.writeFileSync(path.join(pub, "llms.txt"), llms);

const full =
  "# " + s.name + " (" + s.full + ")\n\n" + s.tagline + "\n\nBUP is an independent project and not an official Minecraft product.\n\n## Plans\n\n" + plans +
  "\n\n---\n\n" + wiki.map((p) => "# " + p.title + "\n\n" + p.text + "\n\n" + guide(p).replace(/^#/gm, "##")).join("\n\n---\n\n") +
  "\n\n---\n\n" + ["privacy", "terms", "eula"].map(read).join("\n\n---\n\n") + "\n";
fs.writeFileSync(path.join(pub, "llms-full.txt"), full);

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const ld = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: s.name, alternateName: s.full, url: base, logo: base + "/icon-512.png" },
    { "@type": "WebSite", name: s.name, url: base },
    { "@type": "WebApplication", name: s.name, applicationCategory: "MultimediaApplication", operatingSystem: "Any", browserRequirements: "Requires a browser with WebGPU, such as Chrome or Edge", url: base + s.app.path, offers: s.plans.filter((p) => p.price.startsWith("$")).map((p) => ({ "@type": "Offer", name: p.name, price: p.price.slice(1), priceCurrency: "USD" })) },
  ],
});
// Discord and others keep a preview picture by its address, so a new picture needs a new one.
const card = base + "/og.png?v=" + createHash("sha256").update(fs.readFileSync(path.join(pub, "og.png"))).digest("hex").slice(0, 8);
const head =
  '    <link rel="canonical" href="' + base + '/" />\n' +
  '    <meta property="og:type" content="website" />\n    <meta property="og:site_name" content="' + s.name + '" />\n    <meta property="og:title" content="' + s.name + " | " + s.full + '" />\n' +
  '    <meta property="og:description" content="' + s.tagline + '" />\n    <meta property="og:url" content="' + base + '/" />\n    <meta property="og:image" content="' + card + '" />\n' +
  '    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:image" content="' + card + '" />\n' +
  '    <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />\n' +
  "    <script type=\"application/ld+json\">" + ld + "</script>\n";
const cleaned = html.replace(/    <link rel="canonical"[\s\S]*?<\/script>\n/, "");
const cleanedText = cleaned.replace(/(<meta name="description" content=")[^"]*/, "$1" + s.description);
fs.writeFileSync(path.join(root, "index.html"), cleanedText.replace("  </head>", head + "  </head>"));
console.log("seo files written for " + base);
