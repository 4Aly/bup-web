import fs from "node:fs";
import { parse } from "./nbt.mjs";

const [src, out] = process.argv.slice(2);
const nbt = parse(src);
const palette = nbt.palette;
const DIRS = { north: 0, south: 1, east: 2, west: 3 };

function kind(name) {
  const n = name.replace("minecraft:", "");
  if (/^(air|cave_air|void_air|structure_void|jigsaw|water)$/.test(n)) return null;
  if (/(sign|button|pressure_plate|lever|banner|trapdoor|door|carpet|ladder|vine|torch_head|skull|head|rail|tripwire|chain|bell|lectern|candle|flower_pot|pot|cobweb|bed|fire$|moss_carpet|glow_lichen|sculk_vein|azalea$|fern|grass$|tall_grass|rose|dandelion|poppy|mushroom$)/.test(n) && !/lantern/.test(n)) return null;
  let type = "stone";
  if (/dark_oak_(planks|stairs|slab|fence|fence_gate)/.test(n)) type = "darkplanks";
  else if (/dark_oak_(log|wood)|stripped_dark_oak/.test(n)) type = "darklog";
  else if (/spruce/.test(n)) type = /log|wood/.test(n) ? "darklog" : "spruce";
  else if (/birch/.test(n)) type = "birch";
  else if (/(oak|jungle|acacia|mangrove|cherry|bamboo)_/.test(n) || /barrel|chest|crafting|loom|bookshelf|composter|fletching|cartography|smithing|lectern/.test(n)) type = /log|wood/.test(n) ? "log" : "planks";
  else if (/mossy_stone_brick/.test(n)) type = "mossy";
  else if (/stone_brick|chiseled_stone|cracked_stone/.test(n)) type = "brick";
  else if (/cobblestone/.test(n) && /mossy/.test(n)) type = "mossy";
  else if (/cobblestone|cobbled/.test(n)) type = "cobble";
  else if (/deepslate|blackstone|basalt/.test(n)) type = "roof";
  else if (/leaves|azalea_leaves|moss_block/.test(n)) type = "leaves";
  else if (/glass/.test(n)) type = "glass";
  else if (/lantern|torch|glowstone|shroomlight|campfire|candle/.test(n)) type = "lamp";
  else if (/^(dirt|coarse_dirt|podzol|rooted_dirt|mud|farmland|dirt_path)$/.test(n)) type = "dirt";
  else if (/grass_block/.test(n)) type = "grass";
  else if (/sand/.test(n)) type = "sand";
  else if (/wool|terracotta|concrete/.test(n)) type = "planks";
  let shape = "full";
  if (/_slab$/.test(n)) shape = "slab";
  else if (/_stairs$/.test(n)) shape = "stairs";
  else if (/_fence$|_wall$|iron_bars|_pane$/.test(n)) shape = "post";
  return { type, shape };
}

const types = [];
const typeIdx = (t) => {
  let i = types.indexOf(t);
  if (i < 0) types.push(t), (i = types.length - 1);
  return i;
};

const blocks = [];
const unknown = new Set();
for (const b of nbt.blocks) {
  const p = palette[b.state];
  const k = kind(p.Name);
  if (!k) {
    if (p.Name !== "minecraft:air" && p.Name !== "minecraft:structure_void" && p.Name !== "minecraft:jigsaw") unknown.add(p.Name);
    continue;
  }
  const [x, y, z] = b.pos;
  const t = typeIdx(k.type);
  const props = p.Properties || {};
  if (k.shape === "full") blocks.push(x, y, z, t, 0);
  else if (k.shape === "post") blocks.push(x, y, z, t, 3);
  else if (k.shape === "slab") blocks.push(x, y, z, t, props.type === "top" ? 2 : props.type === "double" ? 0 : 1);
  else {
    const top = props.half === "top";
    blocks.push(x, y, z, t, top ? 2 : 1);
    blocks.push(x, y, z, t, (top ? 14 : 10) + (DIRS[props.facing] ?? 0));
  }
}

fs.writeFileSync(out, JSON.stringify({ size: nbt.size, types, blocks }));
console.log("size", nbt.size.join("x"), "types", types.join(","), "entries", blocks.length / 5);
console.log("skipped", [...unknown].map((u) => u.replace("minecraft:", "")).join(" "));
