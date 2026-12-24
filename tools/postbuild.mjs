// GitHub Pages serves 404.html for any path it does not find as a file. This site routes in the browser, so an unknown
// path falls back to the app. The pages that exist get a real file each, with their own title, description and text:
// search engines and link previews then see the right page, without a "not found" answer.
import fs from "node:fs";
import path from "node:path";
import { wikiHtml } from "../src/wikiMarkdown.mjs";
import { Marked } from "marked";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const content = (f) => fs.readFileSync(path.join(root, "src/content", f), "utf8");
const json = (f) => JSON.parse(content(f));
const base = process.env.SITE_URL || json("settings.json").url;
const index = fs.readFileSync(path.join(dist, "index.html"), "utf8");
fs.writeFileSync(path.join(dist, "404.html"), index);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
function page(route, title, text, body) {
  const put = (html, re, value) => {
    if (!re.test(html)) throw new Error("postbuild: index.html has no " + re);
    return html.replace(re, (_, a, b) => a + value + b);
  };
  let html = put(index, /(<title>)[^<]*(<\/title>)/, esc(title));
  html = put(html, /(<meta property="og:title" content=")[^"]*(")/, esc(title));
  html = put(html, /(<meta name="description" content=")[^"]*(")/, esc(text));
  html = put(html, /(<meta property="og:description" content=")[^"]*(")/, esc(text));
  html = put(html, /(<link rel="canonical" href=")[^"]*(")/, base + route);
  html = put(html, /(<meta property="og:url" content=")[^"]*(")/, base + route);
  html = put(html, /(<div id="root"><\/div>)()/, "<noscript>" + body + "</noscript>");
  // /wiki/x is served from wiki/x.html without a redirect
  const file = path.join(dist, route + ".html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const groups = json("wiki.json"), sizes = json("wiki-images.json"), credits = json("credits.json");
let count = 0;
for (const p of groups.flatMap((g) => g.pages)) {
  page("/wiki/" + p.slug, p.title + " | BUP wiki", p.text, `<h1>${esc(p.title)}</h1>` + wikiHtml(content(`wiki/${p.slug}.md`), sizes, credits));
  count++;
}
const list = groups.map((g) => `<h2>${esc(g.group)}</h2><ul>${g.pages.map((p) => `<li><a href="/wiki/${p.slug}">${esc(p.title)}</a>: ${esc(p.text)}</li>`).join("")}</ul>`).join("");
page("/wiki", "Wiki | BUP", "Steps and guides for everything BUP can do: rendering, looks, resource covers, palette swapping and blueprints.", "<h1>BUP wiki</h1>" + list);
fs.copyFileSync(path.join(dist, "wiki.html"), path.join(dist, "wiki", "index.html"));          // the folder of the same name may win
const md = new Marked();
for (const l of json("legal.json")) {
  const file = path.join(root, "src/content/legal", l.slug + ".md");
  page("/legal/" + l.slug, l.label + " | BUP", l.label + " for BUP, the Builders Utility Program.", fs.existsSync(file) ? md.parse(fs.readFileSync(file, "utf8")) : `<h1>${esc(l.label)}</h1>`);
  count++;
}
console.log(`postbuild: 404.html and ${count + 1} pages`);
