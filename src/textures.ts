import * as THREE from "three";

type RGB = [number, number, number];
type Painter = (x: number, y: number, r: () => number) => RGB | [number, number, number, number];

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function hex(c: string): RGB {
  const n = parseInt(c.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}

function pick(palette: string[], r: () => number): RGB {
  return hex(palette[Math.floor(r() * palette.length)]);
}

function bright(c: RGB, f: number): RGB {
  return [Math.min(255, c[0] * f), Math.min(255, c[1] * f), Math.min(255, c[2] * f)];
}

function draw(seed: number, painter: Painter): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 16;
  const ctx = cv.getContext("2d")!;
  const img = ctx.createImageData(16, 16);
  const r = rng(seed);
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const c = painter(x, y, r);
      const i = (y * 16 + x) * 4;
      img.data[i] = c[0];
      img.data[i + 1] = c[1];
      img.data[i + 2] = c[2];
      img.data[i + 3] = c.length === 4 ? c[3] : 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

const GRASS = ["#5fa83a", "#6bb544", "#58a034", "#74bf4c", "#4f9630"];
const DIRT = ["#7a5230", "#6e4a2b", "#85592f", "#664326", "#8a6038"];
const STONE = ["#8a8a8a", "#7d7d7d", "#939393", "#767676", "#858585"];

function bricks(seed: number, base: string[], mortar: string, moss = 0): HTMLCanvasElement {
  return draw(seed, (x, y, r) => {
    const row = Math.floor(y / 4);
    const off = row % 2 === 0 ? 0 : 4;
    const mortarLine = y % 4 === 3 || (x + off) % 8 === 7;
    if (mortarLine) return bright(hex(mortar), 0.9 + r() * 0.2);
    if (moss && r() < moss) return pick(["#4d7a3a", "#5a8a42", "#3f6a30"], r);
    return pick(base, r);
  });
}

export function colorTile(hexColor: string, seed: number): THREE.CanvasTexture {
  const base = hex(hexColor);
  const cv = draw(seed, (x, y, r) => {
    const speck = r() < 0.08 ? 0.82 : r() < 0.1 ? 1.12 : 1;
    const band = (y % 8 === 7 ? 0.93 : 1) * (x % 8 === 7 && y > 3 ? 0.96 : 1);
    return bright(base, (0.93 + r() * 0.14) * speck * band);
  });
  const tex = new THREE.CanvasTexture(cv);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestMipmapLinearFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export type Tiles = Record<string, THREE.CanvasTexture>;

export function makeTiles(): Tiles {
  const t: Record<string, HTMLCanvasElement> = {};
  t.grass_top = draw(1, (_x, _y, r) => pick(GRASS, r));
  t.dirt = draw(2, (_x, _y, r) => pick(DIRT, r));
  t.grass_side = draw(3, (x, y, r) => {
    const edge = 3 + ((x * 7 + 3) % 3) - 1;
    if (y < edge) return pick(GRASS, r);
    return pick(DIRT, r);
  });
  t.stone = draw(4, (_x, _y, r) => pick(STONE, r));
  t.cobble = draw(5, (x, y, r) => {
    const cell = (Math.floor(x / 5) * 3 + Math.floor(y / 5) * 7) % 3;
    const base = hex(STONE[cell]);
    const edge = x % 5 === 4 || y % 5 === 4;
    return edge ? bright(base, 0.62 + r() * 0.1) : bright(base, 0.92 + r() * 0.16);
  });
  t.brick = bricks(6, ["#8e8e8e", "#9a9a9a", "#848484", "#929292"], "#5c5c5c");
  t.mossy = bricks(7, ["#8e8e8e", "#9a9a9a", "#848484", "#929292"], "#4a5a42", 0.28);
  t.planks = draw(8, (x, y, r) => {
    const board = Math.floor(y / 4);
    const seam = y % 4 === 3;
    const base = hex(["#b58b55", "#a97f4b", "#bc925c", "#a27646"][board % 4]);
    return seam ? bright(base, 0.7) : bright(base, 0.94 + r() * 0.1 + ((x + board * 5) % 7 === 0 ? -0.06 : 0));
  });
  t.spruce = draw(9, (_x, y, r) => {
    const board = Math.floor(y / 4);
    const seam = y % 4 === 3;
    const base = hex(["#6b4a2a", "#614225", "#744f2d", "#5a3c21"][board % 4]);
    return seam ? bright(base, 0.7) : bright(base, 0.94 + r() * 0.1);
  });
  t.log_side = draw(10, (x, _y, r) => {
    const base = hex(["#6b5130", "#5f4829", "#76593a", "#5a4326"][x % 4]);
    return bright(base, 0.92 + r() * 0.14);
  });
  t.log_top = draw(11, (x, y, r) => {
    const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5));
    const ring = Math.floor(d) % 3 === 0;
    const base = hex(ring ? "#8f6c3f" : "#b58b55");
    return d > 6.6 ? bright(hex("#5f4829"), 0.95 + r() * 0.1) : bright(base, 0.95 + r() * 0.1);
  });
  t.leaves = draw(12, (_x, _y, r) => {
    if (r() < 0.14) return [0, 0, 0, 0];
    return pick(["#3f8a2c", "#4b9a36", "#357a24", "#58a840", "#2f6e20"], r);
  });
  t.glass = draw(13, (x, y) => {
    const edge = x === 0 || y === 0 || x === 15 || y === 15;
    const shine = (x === 2 && y > 1 && y < 7) || (y === 2 && x > 1 && x < 7);
    if (edge) return [214, 238, 248, 235];
    if (shine) return [255, 255, 255, 190];
    return [190, 225, 245, 60];
  });
  t.lamp = draw(14, (x, y, r) => {
    const frame = x === 0 || y === 0 || x === 15 || y === 15;
    const cross = x === 7 || x === 8 || y === 7 || y === 8;
    if (frame) return hex("#7a5a2a");
    return cross ? hex("#ffd98a") : bright(hex("#ffc45a"), 0.94 + r() * 0.12);
  });
  t.sand = draw(15, (_x, _y, r) => pick(["#e4d6a0", "#dccd96", "#eadda9", "#d6c78a"], r));
  t.roof = draw(16, (x, y, r) => {
    const row = Math.floor(y / 4);
    const off = row % 2 === 0 ? 0 : 4;
    const edge = y % 4 === 3 || (x + off) % 8 === 7;
    const base = hex(["#4a525a", "#444c54", "#505860", "#3e464e"][(Math.floor((x + off) / 8) + row) % 4]);
    return edge ? bright(base, 0.62) : bright(base, 0.94 + r() * 0.1);
  });
  t.water = draw(17, (x, y, r) => {
    const w = Math.sin(x * 0.8 + y * 0.5) * 0.06 + Math.sin(y * 1.1 - x * 0.3) * 0.05;
    return bright(hex("#2f78b8"), 1 + w + (r() - 0.5) * 0.08);
  });

  t.darklog_side = draw(18, (x, _y, r) => {
    const base = hex(["#4a3622", "#3f2d1b", "#523b25", "#392818"][x % 4]);
    return bright(base, 0.92 + r() * 0.14);
  });
  t.darklog_top = draw(19, (x, y, r) => {
    const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5));
    const ring = Math.floor(d) % 3 === 0;
    return d > 6.6 ? bright(hex("#392818"), 0.95 + r() * 0.1) : bright(hex(ring ? "#5a4128" : "#6b4d30"), 0.95 + r() * 0.1);
  });
  t.darkplanks = draw(20, (_x, y, r) => {
    const board = Math.floor(y / 4);
    const seam = y % 4 === 3;
    const base = hex(["#43301b", "#3b2a17", "#4a3620", "#36261a"][board % 4]);
    return seam ? bright(base, 0.7) : bright(base, 0.94 + r() * 0.1);
  });
  t.birch = draw(21, (_x, y, r) => {
    const board = Math.floor(y / 4);
    const seam = y % 4 === 3;
    const base = hex(["#d6c48f", "#cdbb85", "#dccb97", "#c8b67e"][board % 4]);
    return seam ? bright(base, 0.75) : bright(base, 0.94 + r() * 0.1);
  });

  const out: Tiles = {};
  for (const [k, cv] of Object.entries(t)) {
    const tex = new THREE.CanvasTexture(cv);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestMipmapLinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    if (k === "water") {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.minFilter = THREE.NearestFilter;
    }
    out[k] = tex;
  }
  return out;
}
