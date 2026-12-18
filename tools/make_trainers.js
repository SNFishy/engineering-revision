// Bundle the trainer generators for the browser (v/_Scripts/etrain/lib.js) and
// pre-generate seeded instances for practice questions, papers and the question bank.
// usage: node tools/make_trainers.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const R = path.join(__dirname, "..");
const rd = p => fs.readFileSync(path.join(R, p), "utf8");

// helpers block of the old core (U.*), without storage/DOM parts
const core = rd("legacy/js/core.js");
const uStart = core.indexOf("  const U = ER.U = {};");
const uEnd = core.indexOf("  // ---------- storage ----------");
const helpers = core.slice(uStart, uEnd);

const bundle = `// EngRev trainer generators (built by tools/make_trainers.js). Defines window.ERT.
(function () {
  "use strict";
  if (window.ERT) return;
  const ER = window.ER = window.ER || {};
  ER.trainers = {};
  ER.addTrainers = (f, ts) => { ER.trainers[f] = (ER.trainers[f] || []).concat(ts.map(t => Object.assign({ field: f }, t))); };
  ER.mathify = s => s;
${helpers}
})();
${rd("legacy/js/figs.js")}
${["mech", "civil", "elec", "robo", "cad", "statics", "thermo", "aero", "airframe", "ac", "semi", "digital", "inst", "mfg", "stats"].map(f => rd(`legacy/trainers/${f}.js`)).join("\n")}
(function () {
  const ER = window.ER;
  const all = Object.keys(ER.trainers).flatMap(f => ER.trainers[f]);
  window.ERT = { ER, U: ER.U, all, byId: Object.fromEntries(all.map(t => [t.id, t])) };
})();
`;
fs.mkdirSync(path.join(R, "v/_Scripts/etrain"), { recursive: true });
fs.writeFileSync(path.join(R, "v/_Scripts/etrain/lib.js"), bundle);

// ---- run it in node with a seeded RNG
let seed = 1;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const M = Object.create(Math); M.random = rnd;
const ctx = { Math: M, console, document: { querySelector() { return null; }, querySelectorAll() { return []; } } };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(bundle, ctx);
const ERT = ctx.ERT, U = ERT.U;

const map = JSON.parse(rd("tools/trainer_map.json"));
const chOf = {};
for (const [n, ids] of Object.entries(map)) for (const id of ids) (chOf[id] = chOf[id] || []).push(+n);
const missing = ERT.all.filter(t => !chOf[t.id]).map(t => t.id);
if (missing.length) console.log("unmapped trainers:", missing.join(" "));
const bad = Object.values(map).flat().filter(id => !ERT.byId[id]);
if (bad.length) console.log("unknown ids in map:", [...new Set(bad)].join(" "));

const strip = s => String(s == null ? "" : s);
const fmt = (a, unit) => (typeof a === "number" ? U.sig(a, 4).replace(/×10<sup>(-?\d+)<\/sup>/, "×10^$1^") : strip(a)) + (unit ? " " + unit : "");
const toMd = s => strip(s).replace(/<sup>(.*?)<\/sup>/g, "^$1^").replace(/<sub>(.*?)<\/sub>/g, "~$1~").replace(/<br\s*\/?>/g, "\n").replace(/<\/?(b|strong)>/g, "**").replace(/<\/?(i|em)>/g, "*").replace(/<code>(.*?)<\/code>/g, "`$1`");
const out = [], index = [];
const PER = 12; // instances per trainer per chapter
for (const t of ERT.all) {
  index.push({ id: t.id, field: t.field, name: t.name, desc: t.desc || "", chapters: chOf[t.id] || [] });
  const chs = chOf[t.id] || [];
  chs.forEach((n, ci) => {
    seed = U.hash(t.id + ":" + n);
    const seen = new Set();
    for (let k = 0; k < PER * 3 && [...seen].length < PER; k++) {
      let it; try { it = t.gen(); } catch (e) { console.log("gen failed", t.id, e.message); break; }
      if (!it || !it.q) continue;
      const key = it.q; if (seen.has(key)) continue; seen.add(key);
      let ans, choices = null;
      if (it.choices) {
        const correct = typeof it.a === "number" && !it.aIsValue ? it.choices[it.a] : it.a;
        choices = it.choices.map(strip); ans = strip(correct);
        if (!choices.includes(ans)) choices.push(ans);
      } else if (it.accept) ans = strip(it.accept[0]);
      else ans = fmt(it.a, it.unit);
      out.push({ chapter: n, trainer: t.id, field: t.field, name: t.name, q: toMd(it.q), ans: toMd(ans), num: typeof it.a === "number" && !it.choices ? it.a : null, unit: it.unit || "", ex: toMd(it.ex || ""), fig: it.fig || "", choices: choices && choices.map(toMd) });
    }
  });
}
fs.writeFileSync(path.join(R, "tools/src/generated.json"), JSON.stringify(out));
fs.writeFileSync(path.join(R, "tools/src/trainers_index.json"), JSON.stringify(index, null, 1));
console.log("trainers", ERT.all.length, "instances", out.length, "mc", out.filter(o => o.choices).length);
