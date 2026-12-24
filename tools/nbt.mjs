import fs from "node:fs";
import zlib from "node:zlib";
export function parse(file) {
  const buf = zlib.gunzipSync(fs.readFileSync(file));
  let p = 0;
  const rd = {
    1: () => buf.readInt8(p++), 2: () => { const v = buf.readInt16BE(p); p += 2; return v; }, 3: () => { const v = buf.readInt32BE(p); p += 4; return v; },
    4: () => { const v = buf.readBigInt64BE(p); p += 8; return Number(v); }, 5: () => { const v = buf.readFloatBE(p); p += 4; return v; }, 6: () => { const v = buf.readDoubleBE(p); p += 8; return v; },
    7: () => { const n = buf.readInt32BE(p); p += 4; const a = buf.subarray(p, p + n); p += n; return a; },
    8: () => { const n = buf.readUInt16BE(p); p += 2; const s = buf.toString("utf8", p, p + n); p += n; return s; },
    9: () => { const t = buf.readInt8(p++); const n = buf.readInt32BE(p); p += 4; const a = []; for (let i = 0; i < n; i++) a.push(rd[t]()); return a; },
    10: () => { const o = {}; for (;;) { const t = buf.readInt8(p++); if (t === 0) break; const n = rd[8](); o[n] = rd[t](); } return o; },
    11: () => { const n = buf.readInt32BE(p); p += 4; const a = []; for (let i = 0; i < n; i++) { a.push(buf.readInt32BE(p)); p += 4; } return a; },
    12: () => { const n = buf.readInt32BE(p); p += 4; const a = []; for (let i = 0; i < n; i++) { a.push(Number(buf.readBigInt64BE(p))); p += 8; } return a; },
  };
  const t = buf.readInt8(p++); rd[8](); return rd[t]();
}
