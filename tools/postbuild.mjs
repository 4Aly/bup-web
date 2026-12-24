// GitHub Pages serves 404.html for any path it does not find as a file. This site routes in the
// browser, so a deep link like /legal/terms must fall back to the app. Copying index.html to
// 404.html makes GitHub Pages hand those paths to the app, which then shows the right page.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve(import.meta.dirname, "..", "dist");
fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "404.html"));
console.log("postbuild: wrote dist/404.html");
