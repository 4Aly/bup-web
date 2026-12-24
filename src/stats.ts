// Anonymous visit counts, sent to BUP's own counter (github.com/4Aly/bup-admin). Shares its random number with the app at /app/.
// Off while stats.json names no counter, when the browser asks not to be tracked, and when switched off in the app's settings.
import config from "./content/stats.json";

const hex = (bytes: number) => [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
function kept(store: Storage, key: string, bytes: number) {
  const had = store.getItem(key);
  if (had && had.length === bytes * 2) return had;
  const made = hex(bytes);
  store.setItem(key, made);
  return made;
}

export function track(type: "page_view" | "subscribe_click", path = location.pathname) {
  try {
    const n = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (!config.api || n.doNotTrack === "1" || n.globalPrivacyControl || localStorage.getItem("bup.stats") === "off") return;
    const from = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    const ref = new URLSearchParams(location.search).get("utm_source") ?? (from === location.hostname ? "" : from);
    const body = JSON.stringify({ visitor: kept(localStorage, "bup.visitor", 16), session: kept(sessionStorage, "bup.session", 4), ref, events: [{ type, props: { path } }] });
    void fetch(`${config.api}/e`, { method: "POST", body, keepalive: true, credentials: "omit", referrerPolicy: "no-referrer" }).catch(() => undefined);
  } catch {
    // storage is blocked: nothing is counted
  }
}
