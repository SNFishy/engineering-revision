// Additive Manufacturing trainers (OpenStax, Additive Manufacturing Essentials).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  const QFUND = [
    ["Additive manufacturing builds parts by…", "adding material layer by layer", "cutting away material", "casting in a mould", "forging", "Subtractive machining removes material instead."],
    ["How many AM process categories does ISO/ASTM 52900 define?", "7", "3", "12", "5", "Binder jetting, DED, material extrusion, material jetting, powder bed fusion, sheet lamination, vat photopolymerisation."],
    ["Fused filament fabrication (FFF) is an example of…", "material extrusion", "powder bed fusion", "vat photopolymerisation", "binder jetting", "A heated nozzle lays down thermoplastic."],
    ["Stereolithography (SLA) cures…", "liquid photopolymer resin with light", "metal powder with a laser", "filament with heat", "paper with glue", "Vat photopolymerisation."],
    ["Laser powder bed fusion is widely used for…", "metal parts", "paper models", "food", "concrete", "Selective laser melting of metal powder."],
    ["Directed energy deposition (DED) is good for…", "repairing and adding features to large metal parts", "tiny resin parts", "plastics only", "sheet lamination", "Powder or wire fed into a melt pool."],
    ["A key advantage of AM is…", "complex geometry with little extra cost", "the cheapest mass production", "no post-processing ever", "perfect surface finish", "Complexity is almost free; volume is not."],
    ["The STL file format describes a part as…", "a mesh of triangles", "a set of G-code moves", "a photo", "a material list", "3MF is a richer modern alternative."],
    ["Slicing converts a 3D model into…", "layers and toolpaths", "a mesh", "a drawing", "a material", "The slicer writes machine instructions."],
    ["Binder jetting…", "glues powder with a liquid binder, then sinters", "melts powder with a laser", "extrudes plastic", "cuts paper", "Parts usually need sintering or infiltration."],
  ];
  const QMAT = [
    ["PLA is a…", "biodegradable thermoplastic common in FFF", "metal alloy", "ceramic", "photopolymer resin", "Easy to print, low heat resistance."],
    ["Ti-6Al-4V is popular in AM because it is…", "strong, light and biocompatible", "cheap", "magnetic", "a plastic", "Aerospace and medical implants."],
    ["Powder flowability matters because it…", "affects how evenly each layer spreads", "changes the colour", "sets the laser power", "is irrelevant", "Spherical powders flow best."],
    ["Anisotropy in AM parts means…", "properties differ with build direction", "the part is uniform", "the part is transparent", "no residual stress", "Layers are often weaker in Z."],
    ["Residual stress in metal AM comes from…", "repeated heating and cooling of layers", "the slicer", "the powder colour", "low laser power only", "Heat treatment relieves it."],
    ["Hot isostatic pressing (HIP) is used to…", "close internal porosity", "colour parts", "remove supports", "slice the model", "High pressure and temperature."],
  ];
  const QDFAM = [
    ["Support structures are needed for…", "overhangs beyond the self-supporting angle", "every part", "vertical walls", "no parts", "Typically overhangs beyond about 45°."],
    ["Topology optimisation…", "removes material where it carries little load", "adds material everywhere", "chooses colours", "makes STL files", "AM can build the organic shapes it produces."],
    ["Lattice structures are used to…", "save weight while keeping stiffness", "increase weight", "make parts opaque", "speed up slicing only", "Also good for energy absorption."],
    ["Part consolidation means…", "combining many parts into one printed part", "splitting a part", "painting", "heat treatment", "Fewer joints and fasteners."],
    ["Build orientation affects…", "strength, surface finish, supports and build time", "nothing", "only colour", "only cost of powder", "Choose it early in design."],
    ["Minimum feature size is limited by…", "the process resolution (nozzle, laser spot, layer)", "the CAD software", "the part's colour", "gravity only", "Thin walls and small holes may not form."],
    ["Escape holes are needed in hollow parts made by…", "powder or resin processes", "machining", "forging", "casting", "Trapped powder or resin must get out."],
  ];
  const QQUAL = [
    ["Qualification of an AM part shows that…", "the part reliably meets its requirements", "the printer works", "the CAD is finished", "the material is cheap", "Process, material and part are all controlled."],
    ["Certification differs from qualification because it…", "is formal approval by an authority or body", "is done by the designer only", "has no paperwork", "is the same thing", "e.g. aviation authorities."],
    ["CT scanning of AM parts finds…", "internal porosity and defects", "surface colour", "weight", "laser power", "Non-destructive inspection."],
    ["In-situ monitoring watches…", "the build while it happens", "only the finished part", "the CAD model", "the invoice", "Melt-pool cameras, layer imaging."],
    ["Witness coupons are…", "test specimens printed alongside the part", "invoices", "support structures", "slicer settings", "Tested to represent the build."],
    ["A digital thread links…", "design, build and inspection data for a part", "only CAD files", "cables", "paper drawings", "Traceability from design to service."],
    ["Cybersecurity matters in AM because…", "altered files can create weakened parts", "printers are noisy", "powder is expensive", "slicing is slow", "Protect file integrity."],
  ];
  const QBIZ = [
    ["AM is usually most cost-effective for…", "low volumes, complex or custom parts", "millions of simple parts", "raw materials", "very large flat sheets", "Unit cost stays flat with volume."],
    ["Spare parts on demand reduce…", "inventory and warehouse costs", "design time", "material strength", "safety", "Print parts when needed, near where needed."],
    ["Machine utilisation affects AM part cost because…", "machine time is often the largest cost", "powder is free", "labour is zero", "energy is the only cost", "Pack builds to use each run fully."],
    ["Post-processing in AM includes…", "support removal, heat treatment and machining", "only painting", "slicing", "file conversion", "It can be a large share of cost."],
  ];

  ER.addTrainers("mfg", [
    { id: "mf-fund", name: "AM processes", desc: "The seven process families and basics.", gen: quiz(QFUND) },
    { id: "mf-time", name: "Build time", desc: "Layers and print time estimates.", gen() {
      const h = ri(10, 300), t = pick([0.05, 0.1, 0.15, 0.2, 0.3]), s = ri(10, 120), k = pick(["n", "t"]);
      const n = Math.ceil(h / t);
      if (k === "n") return { q: `How many layers to build a ${h} mm tall part at ${t} mm layers?`, a: n, ex: `${h}/${t} = ${n} layers` };
      return { q: `A ${h} mm part at ${t} mm layers, ${s} s per layer. Build time (hours)?`, a: n * s / 3600, unit: "h", ex: `${n} layers × ${s} s = ${sig(n * s / 3600)} h` };
    } },
    { id: "mf-mass", name: "Material use", desc: "Part mass and cost.", gen() {
      const V = ri(5, 800), m = pick([["PLA", 1.24, 25], ["ABS", 1.04, 25], ["nylon", 1.14, 60], ["Ti-6Al-4V", 4.43, 400], ["316L steel", 8.0, 80], ["AlSi10Mg", 2.67, 120]]), infill = pick([1, 0.2, 0.4, 0.6]), k = pick(["m", "c"]);
      const mass = V * m[1] * (m[1] > 2 ? 1 : infill);
      if (k === "m") return { q: `Mass of a ${V} cm³ ${m[0]} part (density ${m[1]} g/cm³${m[1] > 2 ? "" : `, ${infill * 100}% infill`})?`, a: mass, unit: "g", ex: `m = V × ρ${m[1] > 2 ? "" : " × infill"} = ${sig(mass)} g` };
      return { q: `${m[0]} costs £${m[2]}/kg. Material cost for ${sig(mass)} g?`, a: mass / 1000 * m[2], unit: "£", tol: { abs: 0.02 }, ex: `${sig(mass / 1000)} kg × £${m[2]} = £${fix(mass / 1000 * m[2], 2)}` };
    } },
    { id: "mf-mat", name: "AM materials", desc: "Polymers, metals and properties.", gen: quiz(QMAT) },
    { id: "mf-dfam", name: "Design for AM", desc: "Supports, lattices, orientation.", gen: quiz(QDFAM) },
    { id: "mf-qual", name: "Qualification and digital thread", desc: "Inspection, certification, data.", gen: quiz(QQUAL) },
    { id: "mf-biz", name: "AM business", desc: "Costs and when AM pays.", gen: quiz(QBIZ) },
    { id: "mf-cost", name: "Break-even", desc: "AM vs moulding cost.", gen() {
      const tool = ri(5, 60) * 1000, cm = rf(1, 10, 2), ca = rf(8, 60, 2);
      return { q: `Moulding: £${tool} tooling + £${cm}/part. AM: £${ca}/part, no tooling. Break-even quantity?`, a: tool / (ca - cm), tol: { abs: 1 }, ex: `N = tooling/(AM − moulding) = ${tool}/(${fix(ca - cm, 2)}) = ${sig(tool / (ca - cm))} parts. Below this, AM is cheaper.` };
    } },
  ]);
})();
