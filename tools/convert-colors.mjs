import fs from "node:fs";
import { parse } from "./nbt.mjs";

const [src, outBin, outJson] = process.argv.slice(2);
const nbt = parse(src);
const palette = nbt.palette;
const DIRS = { north: 0, south: 1, east: 2, west: 3 };

const DYE = { white: "#e9ecec", orange: "#f07613", magenta: "#bd44b3", light_blue: "#3aafd9", yellow: "#f8c627", lime: "#70b919", pink: "#ed8dac", gray: "#3e4447", light_gray: "#8e8e86", cyan: "#158991", purple: "#792aac", blue: "#35399d", brown: "#724728", green: "#546d1b", red: "#a12722", black: "#141519" };

function mix(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

function color(n) {
  const dye = Object.keys(DYE).sort((a, b) => b.length - a.length).find((d) => n.startsWith(d + "_"));
  if (dye) {
    if (/glazed_terracotta/.test(n)) return DYE[dye];
    if (/terracotta/.test(n)) return mix(DYE[dye], "#6b4a3a", 0.5);
    if (/glass/.test(n)) return "glass";
    if (/(concrete|wool|carpet|concrete_powder|shulker|candle)/.test(n)) return DYE[dye];
  }
  if (/^terracotta$/.test(n)) return "#985e43";
  if (/(lantern|torch|glowstone|shroomlight|sea_lantern|campfire|lava|redstone_lamp)/.test(n)) return /sea_lantern/.test(n) ? "lamp:#cfe9e6" : /shroomlight/.test(n) ? "lamp:#f09a3d" : "lamp:#ffd98a";
  if (/glass/.test(n)) return "glass";
  const table = [
    [/smooth_red_sandstone|cut_red_sandstone|red_sandstone/, "#b5612b"], [/chiseled_red_sandstone/, "#c06a30"], [/sandstone/, "#dccd9b"],
    [/quartz/, "#ece6df"], [/dark_prismarine/, "#355f50"], [/prismarine_brick/, "#5e9c8d"], [/prismarine/, "#63a897"],
    [/warped_(planks|slab|stairs|fence|trapdoor)/, "#2b6c5d"], [/warped_(hyphae|stem)|stripped_warped/, "#2a8c7a"],
    [/crimson_(planks|slab|stairs|fence|trapdoor)/, "#7d3150"], [/crimson_(hyphae|stem)|stripped_crimson/, "#7a2d4d"],
    [/acacia_(planks|slab|stairs|fence|trapdoor|door)/, "#a85a32"], [/acacia/, "#b05d3b"],
    [/birch/, "#c8b87b"], [/mangrove/, "#773636"], [/cherry_leaves/, "#e8a0c0"], [/cherry/, "#e3b2b0"], [/jungle_leaves/, "#3f8a2c"], [/jungle/, "#a07a50"],
    [/dark_oak/, "#3e2a15"], [/spruce/, "#6b4a2a"], [/oak|bookshelf|barrel|chest|crafting|note_block/, "#a07f4c"], [/bamboo/, "#92a53a"],
    [/moss_block|moss_carpet/, "#5a7a2f"], [/azalea|leaves/, "#4b9a36"], [/amethyst/, "#8a62c4"], [/end_stone/, "#dfe0a6"], [/basalt/, "#4a4a50"],
    [/calcite/, "#e0e0dc"], [/purpur/, "#a97aa9"], [/hay/, "#c9a01c"], [/melon/, "#8a9b2a"], [/clay/, "#9ea4b0"], [/diorite/, "#a9a9a9"],
    [/andesite/, "#888888"], [/deepslate/, "#4b4b50"], [/ice/, "#8cb4ff"], [/iron_block|iron_bars|chain/, "#d8d8d8"], [/gold/, "#f5d442"],
    [/oxidized_cut_copper|oxidized_copper/, "#53a58b"], [/coral/, "#a39f98"], [/bone/, "#e3e0cc"], [/chorus/, "#5c3d5e"],
    [/red_mushroom/, "#c33333"], [/brown_mushroom/, "#8a6a4a"], [/mushroom_stem/, "#d6d2c8"], [/netherite|ancient_debris/, "#4a3f3d"],
    [/^sand$/, "#e4d6a0"], [/^(dirt|coarse_dirt|rooted_dirt|podzol|mud)$/, "#7a5230"], [/^grass_block$/, "grass"], [/stone|ore|cobble/, "#7d7d7d"],
  ];
  for (const [re, c] of table) if (re.test(n)) return c;
  return "#7d7d7d";
}

function shapeOf(n) {
  if (/_slab$/.test(n)) return "slab";
  if (/_stairs$/.test(n)) return "stairs";
  if (/_fence$|_wall$|iron_bars|_pane$|^chain$/.test(n)) return "post";
  return "full";
}

const SKIP = /^(air|cave_air|void_air|structure_void|jigsaw|structure_block|water|tall_grass|short_grass|grass|fern|large_fern|poppy|dandelion|vine|ladder|cobweb|azalea|flowering_azalea|[a-z_]*banner|[a-z_]*sign|[a-z_]*button|[a-z_]*pressure_plate|[a-z_]*trapdoor|[a-z_]*door|[a-z_]*carpet|[a-z_]*fence_gate|lever|[a-z_]*rail|bell|lectern|candle|flower_pot|[a-z_]*head|[a-z_]*skull|fire|glow_lichen|sculk_vein|[a-z_]*_bed|moss_carpet|[a-z_]*tulip|[a-z_]*orchid|allium|[a-z_]*coral|[a-z_]*coral_fan|kelp|seagrass|lily_pad|sweet_berry_bush|hanging_roots|spore_blossom|big_dripleaf|small_dripleaf|[a-z_]*vines?|[a-z_]*_plant|sugar_cane|bamboo_sapling|dead_bush|snow|[a-z_]*lichen)$/;

const [W, H, D] = nbt.size;
const grid = new Uint8Array(W * H * D);
const idx = (x, y, z) => (y * D + z) * W + x;
const cells = [];
for (const b of nbt.blocks) {
  const n = palette[b.state].Name.replace("minecraft:", "");
  if (SKIP.test(n) || /^(carpet)$/.test(n)) continue;
  const c = color(n);
  const s = shapeOf(n);
  cells.push({ b, n, c, s, props: palette[b.state].Properties || {} });
  if (s === "full" && c !== "glass") grid[idx(b.pos[0], b.pos[1], b.pos[2])] = 1;
}
const solid = (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < W && y < H && z < D && grid[idx(x, y, z)] === 1;

const types = [];
const typeIdx = (t) => {
  let i = types.indexOf(t);
  if (i < 0) types.push(t), (i = types.length - 1);
  return i;
};
const out = [];
const push = (x, y, z, t, s) => out.push(x, y, z, t, s);
let minY = Infinity;
for (const { b } of cells) minY = Math.min(minY, b.pos[1]);
for (const { b, c, s, props } of cells) {
  const [x, y, z] = b.pos;
  if (s === "full" && solid(x + 1, y, z) && solid(x - 1, y, z) && solid(x, y + 1, z) && solid(x, y - 1, z) && solid(x, y, z + 1) && solid(x, y, z - 1)) continue;
  const t = typeIdx(c);
  if (s === "full") push(x, y, z, t, 0);
  else if (s === "post") push(x, y, z, t, 3);
  else if (s === "slab") push(x, y, z, t, props.type === "top" ? 2 : props.type === "double" ? 0 : 1);
  else {
    const top = props.half === "top";
    push(x, y, z, t, top ? 2 : 1);
    push(x, y, z, t, (top ? 14 : 10) + (DIRS[props.facing] ?? 0));
  }
}
const arr = new Int16Array(out);
fs.writeFileSync(outBin, Buffer.from(arr.buffer));
const counts = {};
for (const b of nbt.blocks) {
  const n = palette[b.state].Name.replace("minecraft:", "");
  if (/^(air|cave_air|void_air|structure_void|jigsaw|structure_block)$/.test(n)) continue;
  const pretty = n.replace(/_/g, " ").replace(/^./, (s) => s.toUpperCase());
  counts[pretty] = (counts[pretty] || 0) + 1;
}
const materials = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 40);
fs.writeFileSync(outJson, JSON.stringify({ size: nbt.size, types, count: out.length / 5, materials }));
console.log("size", nbt.size.join("x"), "types", types.length, "entries", out.length / 5, "bytes", arr.byteLength);
