// Wiki pages from Markdown to HTML. Used by the page itself and by tools/postbuild.mjs, which writes the same text into real files for search engines.
import { Marked } from "marked";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const plain = (s) => s.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*`]/g, "");
export const slugOf = (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The headings of a page: { id, text, level }. The same words twice get -2, -3 behind them. */
export function headingsOf(md) {
  const seen = {};
  return [...md.matchAll(/^(##|###) (.+)$/gm)].map(([, marks, text]) => {
    const id = slugOf(text), n = (seen[id] = (seen[id] ?? 0) + 1);
    return { id: n > 1 ? id + "-" + n : id, text: plain(text), level: marks.length };
  });
}

/** Words only, for the search. */
export const textOf = (md) => plain(md.replace(/^:::.*$/gm, "").replace(/^\|? ?-{3}.*$/gm, "").replace(/^#+ |^> |^\d+\. |^- /gm, "").replace(/\|/g, " ")).replace(/\s+/g, " ").trim();

/** credits: whose build is in which picture. A row of pictures gets one line below it, a single one gets it in its caption. */
export function wikiHtml(md, sizes = {}, credits = { files: [] }) {
  const heads = headingsOf(md);
  let next = 0, inRow = false;
  const by = (href) => credits.files.includes(href.split("/").pop().replace(/\.webp$/, ""));
  const credit = `Build by <a href="${esc(credits.url ?? "")}" target="_blank" rel="noreferrer">${esc(credits.name ?? "")}</a>`;
  const figure = ({ href, text }) => {
    const [w, h] = sizes[href.split("/").pop()] ?? [];
    return `<figure><a href="${esc(href)}" data-zoom aria-label="Enlarge: ${esc(text)}"><img src="${esc(href)}" alt="${esc(text)}"${w ? ` width="${w}" height="${h}"` : ""} loading="lazy" decoding="async" /></a><figcaption>${esc(text)}${!inRow && by(href) ? ". " + credit : ""}</figcaption></figure>`;
  };
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        if (depth < 2 || depth > 3) return `<h${depth}>${inner}</h${depth}>`;
        const { id } = heads[next++];
        return `<h${depth} id="${id}"><a href="#${id}">${inner}</a></h${depth}>`;
      },
      paragraph({ tokens }) {
        if (tokens.every((t) => t.type === "image" || (t.type === "text" && !t.text.trim()))) return tokens.filter((t) => t.type === "image").map(figure).join("");
        return `<p>${this.parser.parseInline(tokens)}</p>`;
      },
      link({ href, tokens }) {
        return `<a href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noreferrer"' : ""}>${this.parser.parseInline(tokens)}</a>`;
      },
      table(token) {
        const cell = (c, tag) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`;
        return `<div class="wiki-table"><table><thead><tr>${token.header.map((c) => cell(c, "th")).join("")}</tr></thead><tbody>${token.rows.map((r) => `<tr>${r.map((c) => cell(c, "td")).join("")}</tr>`).join("")}</tbody></table></div>`;
      },
    },
  });
  // :::grid ... ::: puts the pictures inside it next to each other
  return md.split(/^:::(\w+)\n([\s\S]*?)^:::\s*$/gm).map((part, i) => {
    if (i % 3 === 1) return `<div class="wiki-${part}">`;
    inRow = i % 3 === 2;
    const html = marked.parse(part);
    return inRow ? html + "</div>" + ([...part.matchAll(/\]\(([^)]+)\)/g)].some((m) => by(m[1])) ? `<p class="wiki-credit">${credit}</p>` : "") : html;
  }).join("");
}
