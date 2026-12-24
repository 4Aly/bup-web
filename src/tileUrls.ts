import { colorTile, makeTiles } from "./textures";

let cache: Record<string, string> | null = null;
const colors = new Map<string, string>();
let seed = 500;

export function tileUrls(): Record<string, string> {
  if (!cache) {
    const tiles = makeTiles();
    cache = {};
    for (const [k, t] of Object.entries(tiles)) cache[k] = (t.image as HTMLCanvasElement).toDataURL();
  }
  return cache;
}

export function colorUrl(hex: string): string {
  let u = colors.get(hex);
  if (!u) {
    u = (colorTile(hex, seed++).image as HTMLCanvasElement).toDataURL();
    colors.set(hex, u);
  }
  return u;
}
