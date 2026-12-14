// CAD trainers.
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  ER.addTrainers("cad", [
    { id: "k-modeltype", name: "Modelling approaches", desc: "Parametric, direct, surface, mesh.", gen: quiz([
      ["Which approach stores a feature history driven by dimensions?", "Parametric (history-based)", "Direct modelling", "Mesh modelling", "Raster drawing"],
      ["Which approach pushes and pulls faces with no history tree?", "Direct modelling", "Parametric", "Generative design", "2D drafting"],
      ["Which representation is made of triangles only?", "Mesh (e.g. STL)", "B-rep solid", "NURBS surface", "Sketch"],
      ["Car body panels and consumer products with flowing shapes are usually built with…", "Surface (NURBS) modelling", "Mesh modelling", "2D drafting only", "Spreadsheets"],
      ["A B-rep solid model describes a part by…", "Its bounding faces, edges and vertices", "Pixels", "Triangles only", "Point clouds"],
      ["Generative design means…", "Software proposes shapes from loads, constraints and goals", "Drawing freehand", "Scanning an object", "Copying a part"],
      ["The main advantage of parametric modelling is…", "Changing a dimension updates the whole model predictably", "No planning needed", "Smallest file size", "It works without sketches"],
    ]) },
    { id: "k-units", name: "Units and precision", desc: "mm, inches and model units.", gen() {
      const k = pick(["in2mm", "mm2in", "scale"]);
      if (k === "in2mm") { const x = pick([0.125, 0.25, 0.375, 0.5, 0.75, 1, 1.5, 2.5, 3.25]); return { q: `A drawing gives ${x} in. In millimetres?`, a: x * 25.4, unit: "mm", ex: `${x} × 25.4 = ${sig(x * 25.4, 4)} mm` }; }
      if (k === "mm2in") { const x = pick([3, 5, 6, 8, 10, 12, 20, 50, 100]); return { q: `Convert ${x} mm to inches.`, a: x / 25.4, unit: "in", tol: { abs: 0.002 }, ex: `${x}/25.4 = ${fix(x / 25.4, 4)} in` }; }
      const s = pick([10, 25.4, 1000]), v = ri(2, 120); return { q: `A part modelled in the wrong units comes out ${s === 25.4 ? "25.4" : s} times too big. A hole that should be ${v} mm measures how much in the bad model?`, a: v * s, unit: "mm", ex: `${v} × ${s} = ${sig(v * s)} mm. Always check document units before you start (mm vs inches vs metres).` };
    } },
    { id: "k-sketchdof", name: "Sketch degrees of freedom", desc: "Count DoF left in a 2D sketch.", gen() {
      const ents = [["line", 4], ["circle", 3], ["point", 2], ["arc", 5]];
      const items = Array.from({ length: ri(1, 3) }, () => pick(ents));
      const cons = [["horizontal", 1], ["vertical", 1], ["length dimension", 1], ["radius dimension", 1], ["coincident (point on point)", 2], ["fix/anchor a point", 2], ["tangent", 1], ["equal", 1]];
      const used = Array.from({ length: ri(1, 4) }, () => pick(cons));
      const dof = items.reduce((a, b) => a + b[1], 0) - used.reduce((a, b) => a + b[1], 0);
      if (dof < 0) return this.gen();
      return { q: `A 2D sketch has: ${items.map(i => "a " + i[0]).join(", ")}. Constraints added: ${used.map(c => c[0]).join(", ")}. Assuming every constraint removes its usual DoF and none conflict, how many DoF remain?`, a: dof, tol: { abs: 0 }, ex: `Entity DoF: line 4, circle 3, point 2, arc 5 → ${items.reduce((a, b) => a + b[1], 0)}. Removed: ${used.map(c => c[1]).join(" + ")} = ${used.reduce((a, b) => a + b[1], 0)}. Left: ${dof}. A fully defined sketch has 0.` };
    } },
    { id: "k-constraint", name: "Pick the constraint", desc: "Which relation captures the intent?", gen: quiz([
      ["Keep two lines at 90° to each other:", "Perpendicular", "Parallel", "Coincident", "Tangent"],
      ["Make two holes always the same size:", "Equal", "Concentric", "Collinear", "Fix"],
      ["Keep a line smoothly joined to an arc:", "Tangent", "Perpendicular", "Midpoint", "Horizontal"],
      ["Centre two circles on the same point:", "Concentric", "Equal", "Tangent", "Symmetric"],
      ["Mirror two features about a centreline:", "Symmetric", "Parallel", "Collinear", "Coradial"],
      ["Put a point exactly in the middle of a line:", "Midpoint", "Coincident", "Fix", "Equal"],
      ["Lock a sketch entity in place:", "Fix (anchor)", "Horizontal", "Tangent", "Equal"],
      ["Keep two edges on the same infinite line:", "Collinear", "Parallel", "Equal", "Concentric"],
      ["A black (SOLIDWORKS) sketch means…", "Fully defined", "Under defined", "Over defined", "Broken"],
      ["A blue (SOLIDWORKS) sketch means…", "Under defined", "Fully defined", "Over defined", "Construction geometry"],
      ["Red/yellow sketch geometry usually means…", "Over defined or conflicting", "Fully defined", "Construction", "Hidden"],
    ]) },
    { id: "k-circlegeom", name: "Sketch geometry maths", desc: "Bolt circles, polygons and chords.", gen() {
      const k = pick(["pcd", "hex", "chord"]);
      if (k === "pcd") { const D = rs(40, 200, 10), n = pick([3, 4, 5, 6, 8]), c = pick(["x", "y"]); const i = ri(1, n - 1); const a = 360 / n * i; const v = c === "x" ? D / 2 * Math.cos(rad(a)) : D / 2 * Math.sin(rad(a)); return { q: `${n} holes are equally spaced on a ${D} mm pitch circle centred at the origin; hole 1 is at 0°. ${c}-coordinate of hole ${i + 1} (anticlockwise)?`, a: v, unit: "mm", tol: { abs: 0.02 }, ex: `Angle = ${fix(a, 2)}°; ${c} = r ${c === "x" ? "cos" : "sin"}θ = ${fix(v, 3)} mm` }; }
      if (k === "hex") { const af = pick([8, 10, 13, 17, 19, 24]); return { q: `A hexagon is ${af} mm across the flats. Distance across the corners?`, a: af / Math.cos(rad(30)), unit: "mm", ex: `Across corners = AF / cos 30° = ${fix(af / Math.cos(rad(30)), 3)} mm (used for the bolt head polygon in the NJIT hex bolt chapter)` }; }
      const R = rs(20, 100, 5), th = pick([30, 45, 60, 90, 120]); return { q: `Chord length of an arc of radius ${R} mm subtending ${th}°?`, a: 2 * R * Math.sin(rad(th / 2)), unit: "mm", ex: `c = 2R sin(θ/2) = ${fix(2 * R * Math.sin(rad(th / 2)), 3)} mm` };
    } },
    { id: "k-extrude", name: "Extrude volume", desc: "Area × depth, minus cuts.", gen() {
      const L = rs(20, 150, 5), W = rs(10, 100, 5), H = rs(5, 50, 5), n = ri(0, 4), d = pick([4, 5, 6, 8, 10]);
      const V = L * W * H - n * Math.PI * d * d / 4 * H;
      return { q: `A ${L} × ${W} mm rectangle is extruded ${H} mm${n ? `, then ${n} through-hole${n > 1 ? "s" : ""} of Ø${d} mm ${n > 1 ? "are" : "is"} cut` : ""}. Volume?`, a: V / 1000, unit: "cm³", ex: `Block ${L * W * H} mm³${n ? ` − ${n} × π×${d}²/4×${H} = ${sig(n * Math.PI * d * d / 4 * H)} mm³` : ""} → ${sig(V)} mm³ = ${sig(V / 1000)} cm³` };
    } },
    { id: "k-revolve", name: "Revolve volume", desc: "Pappus and stepped shafts.", gen() {
      if (Math.random() < 0.5) {
        const steps = Array.from({ length: ri(2, 4) }, () => [rs(10, 60, 2), rs(10, 80, 5)]);
        const V = steps.reduce((s, [d, l]) => s + Math.PI * d * d / 4 * l, 0);
        return { q: `A stepped shaft is revolved from a profile with sections (diameter × length): ${steps.map(([d, l]) => `Ø${d} × ${l}`).join(", ")} mm. Volume?`, a: V / 1000, unit: "cm³", ex: `Σ πd²L/4 = ${sig(V)} mm³ = ${sig(V / 1000)} cm³` };
      }
      const a = rs(5, 30, 1), R = rs(a + 10, 120, 5); const V = 2 * Math.PI * R * Math.PI * a * a;
      return { q: `A circle of radius ${a} mm, whose centre is ${R} mm from the axis, is revolved 360° to make a torus (O-ring). Volume? (Pappus: V = 2πR × area)`, a: V / 1000, unit: "cm³", ex: `V = 2π×${R} × π×${a}² = ${sig(V)} mm³` };
    } },
    { id: "k-shell", name: "Shell", desc: "Wall thickness and remaining volume.", gen() {
      const L = rs(40, 200, 10), W = rs(30, 150, 10), H = rs(20, 80, 5), t = pick([1.5, 2, 2.5, 3]), open = Math.random() < 0.6;
      const inner = (L - 2 * t) * (W - 2 * t) * (H - (open ? t : 2 * t));
      return { q: `A ${L} × ${W} × ${H} mm block is shelled to ${t} mm walls${open ? " with the top face removed (open box)" : " with no face removed (hollow)"}. Volume of material left?`, a: (L * W * H - inner) / 1000, unit: "cm³", ex: `Cavity = ${L - 2 * t} × ${W - 2 * t} × ${H - (open ? t : 2 * t)} = ${sig(inner)} mm³; material = ${sig(L * W * H - inner)} mm³` };
    } },
    { id: "k-pattern", name: "Patterns", desc: "Instance counts and spacing.", gen() {
      const k = pick(["lin", "circ", "grid"]);
      if (k === "lin") { const n = ri(3, 12), s = rs(5, 40, 5); return { q: `A linear pattern has ${n} instances at ${s} mm spacing. Distance from the first to the last instance?`, a: (n - 1) * s, unit: "mm", tol: { abs: 0 }, ex: `(n − 1) × spacing = ${n - 1} × ${s} = ${(n - 1) * s} mm` }; }
      if (k === "circ") { const n = pick([3, 4, 5, 6, 8, 10, 12]); return { q: `A circular pattern spreads ${n} equal instances over 360°. Angle between neighbours?`, a: 360 / n, unit: "°", ex: `360/${n} = ${sig(360 / n)}°` }; }
      const a = ri(2, 6), b = ri(2, 6), skip = ri(0, 2); return { q: `A ${a} × ${b} grid pattern of holes, with ${skip} instance${skip === 1 ? "" : "s"} skipped. How many holes?`, a: a * b - skip, tol: { abs: 0 }, ex: `${a} × ${b} − ${skip} = ${a * b - skip}` };
    } },
    { id: "k-featurepick", name: "Pick the feature", desc: "Which feature builds this shape?", gen: quiz([
      ["A spring or thread-like coil:", "Helix + sweep", "Extrude", "Shell", "Chamfer"],
      ["A shaft, pulley or bottle body:", "Revolve", "Loft", "Rib", "Draft"],
      ["A smooth transition between a square and a circle on different planes:", "Loft", "Revolve", "Extrude", "Fillet"],
      ["A bent tube following a path:", "Sweep", "Revolve", "Shell", "Pattern"],
      ["A hollow enclosure with constant wall thickness:", "Shell", "Extrude cut", "Loft", "Mirror"],
      ["A thin stiffening web inside a housing:", "Rib", "Chamfer", "Revolve", "Dome"],
      ["Round off a sharp edge:", "Fillet", "Chamfer", "Draft", "Shell"],
      ["Angle a sharp edge at 45°:", "Chamfer", "Fillet", "Loft", "Rib"],
      ["Tapered faces so a moulded part releases:", "Draft", "Shell", "Fillet", "Mirror"],
      ["A standard counterbored or tapped hole:", "Hole Wizard", "Revolve cut", "Loft cut", "Sweep"],
    ]) },
    { id: "k-draft", name: "Draft angles", desc: "Taper offset for moulded parts.", gen() {
      const h = rs(10, 100, 5), a = pick([0.5, 1, 1.5, 2, 3, 5]);
      if (Math.random() < 0.6) return { q: `A ${h} mm tall wall has ${a}° of draft. How much does the face move in (offset) from bottom to top?`, a: h * Math.tan(rad(a)), unit: "mm", tol: { abs: 0.01 }, ex: `offset = h tan θ = ${h} × tan ${a}° = ${fix(h * Math.tan(rad(a)), 3)} mm` };
      const w = rs(20, 100, 5); return { q: `A ${w} mm wide boss, ${h} mm tall, has ${a}° draft on both sides. Width at the top?`, a: w - 2 * h * Math.tan(rad(a)), unit: "mm", tol: { abs: 0.02 }, ex: `${w} − 2 × ${h} tan ${a}° = ${fix(w - 2 * h * Math.tan(rad(a)), 3)} mm` };
    } },
    { id: "k-equation", name: "Equations and global variables", desc: "Drive dimensions from parameters.", gen() {
      const L = rs(50, 300, 10), k = pick(["half", "holes", "wall"]);
      if (k === "half") return { q: `Equations: "Width" = "Length"/2 + 10. Length = ${L} mm. Width?`, a: L / 2 + 10, unit: "mm", tol: { abs: 0 }, ex: `${L}/2 + 10 = ${L / 2 + 10} mm` };
      if (k === "holes") { const s = pick([20, 25, 30, 40]); return { q: `Equation: "Holes" = int(("Length" − 20)/${s}) + 1. Length = ${L} mm. Number of holes?`, a: Math.floor((L - 20) / s) + 1, tol: { abs: 0 }, ex: `int(${L - 20}/${s}) + 1 = ${Math.floor((L - 20) / s) + 1}` }; }
      const t = pick([2, 3, 4]); return { q: `Global variable T = ${t}. Equations: outer = ${L}, inner = outer − 2*T. Inner size?`, a: L - 2 * t, unit: "mm", tol: { abs: 0 }, ex: `${L} − 2×${t} = ${L - 2 * t} mm. Change T once and every linked dimension updates.` };
    } },
    { id: "k-mass", name: "Mass properties", desc: "Volume × density, material choice.", gen() {
      const m = pick([["aluminium 6061", 2.70], ["steel", 7.85], ["ABS", 1.04], ["PLA", 1.24], ["brass", 8.5], ["titanium", 4.43]]), V = rf(5, 500, 1);
      if (Math.random() < 0.6) return { q: `A ${V} cm³ part is made of ${m[0]} (ρ = ${m[1]} g/cm³). Mass?`, a: V * m[1], unit: "g", ex: `m = ρV = ${sig(V * m[1])} g` };
      const m2 = pick([["aluminium", 2.7], ["ABS", 1.04]]); return { q: `A steel part (7.85 g/cm³) weighs ${fix(V * 7.85, 0)} g. What would it weigh in ${m2[0]} (${m2[1]} g/cm³)?`, a: +fix(V * 7.85, 0) / 7.85 * m2[1], unit: "g", ex: `Same volume: ${fix(V * 7.85, 0)} × ${m2[1]}/7.85 = ${sig(+fix(V * 7.85, 0) / 7.85 * m2[1])} g. Assign the right material or mass properties are wrong.` };
    } },
    { id: "k-intentquiz", name: "Design intent", desc: "Robust modelling choices.", gen: quiz([
      ["To keep a hole centred on a plate whatever its size, you should…", "Dimension or relate it to the plate's centre / midpoints", "Place it by eye", "Dimension it from one edge only", "Use a fixed relation"],
      ["Why sketch on the standard Front/Top/Right planes or reference planes rather than on model faces?", "Fewer broken references when faces change", "Faces are not allowed", "It renders faster", "It sets the material"],
      ["Which order is usually most robust?", "Main body, then cuts, then fillets and chamfers last", "Fillets first", "Cosmetic features first", "Holes before the body"],
      ["Mirror or pattern features instead of copying sketches because…", "Changes to the seed update every copy", "It is the only way", "It reduces mass", "It avoids drawings"],
      ["NJIT principle 1 is…", "Design intent over geometry creation", "Speed over accuracy", "Surfaces over solids", "Rendering over drawings"],
      ["NJIT principle 2 is…", "Constraint discipline over sketching speed", "Fewer features over more", "Imperial over metric", "Assemblies over parts"],
      ["NJIT principle 3 is…", "System-level thinking over isolated parts", "Parts over assemblies", "Drafting over modelling", "Mesh over B-rep"],
      ["A 'flexing' test of a model means…", "Changing key dimensions to see it rebuild correctly", "Bending the 3D print", "Running FEA", "Exporting to STL"],
    ]) },
    { id: "k-matedof", name: "Assembly DoF and mates", desc: "Freedoms removed by mates.", gen() {
      const mates = [["coincident (face to face)", 3], ["concentric (cylinder to cylinder)", 4], ["distance (face to face)", 3], ["parallel (faces)", 2], ["coincident (point to point)", 3], ["tangent (face to cylinder)", 1]];
      const used = Array.from({ length: ri(1, 2) }, () => pick(mates));
      const left = 6 - used.reduce((a, b) => a + b[1], 0);
      if (left < 0) return this.gen();
      return { q: `A floating part (6 DoF) gets these mates: ${used.map(m => m[0]).join(" and ")}. Assuming they are independent, how many DoF remain?`, a: left, tol: { abs: 0 }, ex: `Removes ${used.map(m => m[0].split(" ")[0] + " " + m[1]).join(", ")} → 6 − ${6 - left} = ${left}. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want.` };
    } },
    { id: "k-matepick", name: "Pick the mate", desc: "Mates for real mechanisms.", gen: quiz([
      ["A pin in a hole that should still spin:", "Concentric + coincident", "Fix", "Lock", "Parallel only"],
      ["Two gears that must turn together at their ratio:", "Gear mate", "Coincident", "Lock", "Width"],
      ["A part centred in a slot:", "Width mate", "Tangent", "Fix", "Angle"],
      ["A door limited to open 0–110°:", "Angle (limit) mate", "Lock", "Concentric only", "Coincident only"],
      ["A rack driven by a pinion:", "Rack and pinion mate", "Gear mate", "Lock", "Parallel"],
      ["A follower riding on a cam:", "Cam mate", "Lock", "Width", "Symmetric"],
      ["Two parts welded together in the assembly:", "Lock", "Concentric", "Tangent", "Gear"],
      ["The first part inserted in an assembly is usually…", "Fixed", "Floating", "Exploded", "Suppressed"],
    ]) },
    { id: "k-stackup", name: "Tolerance stack-up", desc: "Worst-case and RSS.", gen() {
      const n = ri(3, 5), parts = Array.from({ length: n }, () => [rs(5, 60, 5), pick([0.05, 0.1, 0.15, 0.2])]);
      const tot = parts.reduce((s, p) => s + p[0], 0), wc = parts.reduce((s, p) => s + p[1], 0), rss = Math.sqrt(parts.reduce((s, p) => s + p[1] ** 2, 0));
      const k = pick(["wc", "rss", "max"]);
      const list = parts.map(p => `${p[0]} ±${p[1]}`).join(", ");
      if (k === "wc") return { q: `Parts stacked end to end: ${list} mm. Worst-case tolerance on the total length (±)?`, a: wc, unit: "mm", tol: { abs: 0.001 }, ex: `Add the tolerances: ±${fix(wc, 3)} mm` };
      if (k === "rss") return { q: `Parts stacked end to end: ${list} mm. Statistical (RSS) tolerance on the total (±)?`, a: rss, unit: "mm", tol: { abs: 0.002 }, ex: `√(Σt²) = ±${fix(rss, 3)} mm. Smaller than worst case (±${fix(wc, 3)}).` };
      return { q: `Parts stacked end to end: ${list} mm. Maximum possible total length?`, a: tot + wc, unit: "mm", tol: { abs: 0.001 }, ex: `${tot} + ${fix(wc, 3)} = ${fix(tot + wc, 3)} mm` };
    } },
    { id: "k-interference", name: "Clearance or interference", desc: "Hole and shaft limits.", gen() {
      const d = pick([10, 12, 16, 20, 25, 30]), h = [0, rf(0.01, 0.05, 3)], s = [rf(-0.06, 0.03, 3), 0]; s[1] = +(s[0] + rf(0.005, 0.02, 3)).toFixed(3);
      const maxC = h[1] - s[0], minC = h[0] - s[1];
      const kind = minC >= 0 ? "Clearance" : maxC <= 0 ? "Interference" : "Transition";
      if (Math.random() < 0.5) return { q: `Hole Ø${d} +${h[1]}/0, shaft Ø${d} ${s[1] >= 0 ? "+" : ""}${s[1]}/${s[0] >= 0 ? "+" : ""}${s[0]} mm. What type of fit?`, choices: ["Clearance", "Transition", "Interference"], a: kind, keepOrder: true, ex: `Max clearance = ${fix(maxC, 3)} mm, min clearance = ${fix(minC, 3)} mm (negative = interference).` };
      return { q: `Hole Ø${d} +${h[1]}/0, shaft Ø${d} ${s[1] >= 0 ? "+" : ""}${s[1]}/${s[0] >= 0 ? "+" : ""}${s[0]} mm. Maximum clearance?`, a: maxC, unit: "mm", tol: { abs: 0.0005 }, ex: `Largest hole − smallest shaft = ${d + h[1]} − ${fix(d + s[0], 3)} = ${fix(maxC, 3)} mm` };
    } },
    { id: "k-projection", name: "Orthographic projection", desc: "First vs third angle, view placement.", gen: quiz([
      ["In third-angle projection the top (plan) view sits…", "Above the front view", "Below the front view", "To the left", "Anywhere"],
      ["In first-angle projection the top (plan) view sits…", "Below the front view", "Above the front view", "To the right", "Behind"],
      ["Which projection is standard in the USA?", "Third angle", "First angle", "Isometric", "Oblique"],
      ["Which projection is standard in most of Europe and ISO drawings?", "First angle", "Third angle", "Perspective", "Cabinet"],
      ["In third angle, the right-side view goes…", "To the right of the front view", "To the left of the front view", "Above", "Below"],
      ["Isometric axes are drawn at…", "30° to the horizontal", "45°", "60°", "90°"],
      ["A section view shows…", "The inside of a part as if cut, with hatching", "Only hidden lines", "A 3D render", "The BOM"],
      ["An auxiliary view is used to…", "Show the true shape of an inclined face", "List parts", "Add colour", "Show threads"],
    ]) },
    { id: "k-scale", name: "Drawing scales", desc: "Scaled and real sizes.", gen() {
      const sc = pick([[1, 2], [1, 5], [1, 10], [2, 1], [5, 1], [1, 20], [1, 50]]), real = rs(10, 2000, 10);
      if (Math.random() < 0.5) return { q: `At a scale of ${sc[0]}:${sc[1]}, how long is a ${real} mm feature on paper?`, a: real * sc[0] / sc[1], unit: "mm", ex: `${real} × ${sc[0]}/${sc[1]} = ${sig(real * sc[0] / sc[1])} mm` };
      const p = rf(5, 200, 1); return { q: `On a ${sc[0]}:${sc[1]} drawing a line measures ${p} mm. Real length?`, a: p * sc[1] / sc[0], unit: "mm", ex: `${p} × ${sc[1]}/${sc[0]} = ${sig(p * sc[1] / sc[0])} mm. Dimensions always show real size, never scaled size.` };
    } },
    { id: "k-linetype", name: "Line types", desc: "What each line on a drawing means.", gen: quiz([
      ["Thick continuous line:", "Visible outline", "Hidden edge", "Centre line", "Cutting plane"],
      ["Thin dashed line:", "Hidden edge", "Visible edge", "Centre line", "Dimension"],
      ["Thin chain line (long dash, short dash):", "Centre line / axis of symmetry", "Hidden edge", "Outline", "Hatching"],
      ["Chain line thick at the ends and turns, with arrows:", "Cutting plane for a section", "Centre line", "Phantom line", "Break line"],
      ["Thin continuous lines at 45° filling an area:", "Section hatching", "Hidden detail", "Centre lines", "Threads"],
      ["Thin long-dash double-dot line:", "Phantom (alternate position / adjacent part)", "Hidden edge", "Outline", "Dimension"],
      ["Thin freehand / zig-zag line:", "Break line", "Centre line", "Outline", "Section plane"],
    ]) },
    { id: "k-drawquiz", name: "Drawing practice", desc: "Dimensioning, title blocks and BOMs.", gen: quiz([
      ["Each dimension should appear…", "Once, in the view that shows it most clearly", "In every view", "Only on the isometric", "Twice for safety"],
      ["Dimensions should be placed…", "Outside the part outline where possible", "On hidden lines", "Inside small holes", "On the title block"],
      ["Chain dimensioning (end to end) causes…", "Tolerances to accumulate", "Smaller tolerances", "No effect", "Lower cost"],
      ["Baseline (datum) dimensioning…", "Avoids tolerance build-up by measuring from one datum", "Increases build-up", "Is not allowed", "Only for circles"],
      ["Balloons on an assembly drawing link to…", "Item numbers in the bill of materials", "Section views", "Revision history", "Notes"],
      ["The title block typically contains…", "Part name, number, scale, material, projection, author, revision", "The 3D model", "Only the date", "The BOM only"],
      ["A centre mark is added to…", "Holes and arcs", "Straight edges", "Hatching", "Notes"],
      ["The NJIT drawings chapters import dimensions from…", "The 3D model (model items)", "A spreadsheet", "Photos", "The slicer"],
      ["A revision table records…", "Changes made to the drawing over time", "Part masses", "Supplier prices", "Mate types"],
    ]) },
    { id: "k-limits", name: "Limits from tolerances", desc: "Max and min sizes.", gen() {
      const d = rf(5, 120, 1), k = pick(["bi", "uni"]);
      if (k === "bi") { const t = pick([0.05, 0.1, 0.2, 0.5]); const mx = Math.random() < 0.5; return { q: `A dimension reads ${d} ±${t} mm. ${mx ? "Upper" : "Lower"} limit?`, a: mx ? d + t : d - t, unit: "mm", tol: { abs: 0.0005 }, ex: `${d} ${mx ? "+" : "−"} ${t} = ${fix(mx ? d + t : d - t, 3)} mm; tolerance band ${fix(2 * t, 3)} mm` }; }
      const up = pick([0.02, 0.05, 0.1]), lo = pick([0, -0.02, -0.05]); return { q: `A dimension reads ${d} +${up}/${lo} mm. Total tolerance (band width)?`, a: up - lo, unit: "mm", tol: { abs: 0.0005 }, ex: `${up} − (${lo}) = ${fix(up - lo, 3)} mm` };
    } },
    { id: "k-fit", name: "ISO fits", desc: "H7/g6, H7/p6 and friends.", gen: quiz([
      ["H7/g6 is a…", "Close running (clearance) fit", "Press fit", "Transition fit", "Loose fit for castings"],
      ["H7/p6 is a…", "Light press (interference) fit", "Sliding fit", "Running fit", "Loose fit"],
      ["H7/k6 is a…", "Transition fit", "Clearance fit", "Heavy press fit", "Free running fit"],
      ["H7/h6 is a…", "Sliding / locational clearance fit", "Press fit", "Shrink fit", "Loose running fit"],
      ["In the hole-basis system, the hole's lower deviation is…", "Zero (H)", "Always negative", "Always positive", "The shaft's"],
      ["A capital letter (H, G) in a fit refers to the…", "Hole", "Shaft", "Surface finish", "Material"],
      ["The number in H7 is the…", "IT tolerance grade (smaller = tighter)", "Hole diameter", "Number of holes", "Hardness"],
      ["A bearing outer race pressed into a housing usually needs…", "An interference or transition fit", "A loose clearance fit", "No tolerance", "A thread"],
    ]) },
    { id: "k-gdt", name: "GD&T symbols", desc: "Geometric tolerances and datums.", gen: quiz([
      ["⏥ / a parallelogram symbol in a feature control frame means…", "Flatness", "Parallelism", "Position", "Profile"],
      ["⌖ (crosshair in a circle) means…", "Position", "Concentricity", "Circularity", "Runout"],
      ["// (two slanted lines) means…", "Parallelism", "Flatness", "Angularity", "Symmetry"],
      ["⊥ means…", "Perpendicularity", "Parallelism", "Position", "Straightness"],
      ["○ (circle) means…", "Circularity (roundness)", "Position", "Cylindricity", "Concentricity"],
      ["↗ (single arrow) means…", "Circular runout", "Total runout", "Angularity", "Profile"],
      ["Ⓜ after a tolerance means…", "Maximum material condition", "Metric", "Mean size", "Machined"],
      ["Datums A, B and C in a frame are…", "Primary, secondary and tertiary references", "Three equal tolerances", "Surface finishes", "Materials"],
      ["Which GD&T controls need no datum?", "Form controls (flatness, straightness, circularity, cylindricity)", "Position", "Parallelism", "Runout"],
      ["Position tolerance zones for holes are usually…", "Cylindrical (Ø zone)", "Square", "Spherical", "Flat"],
    ]) },
    { id: "k-thread", name: "Threads and holes", desc: "Tap drills, clearance holes and callouts.", gen() {
      const t = pick([[3, 0.5], [4, 0.7], [5, 0.8], [6, 1], [8, 1.25], [10, 1.5], [12, 1.75], [16, 2]]), k = pick(["tap", "clear", "callout"]);
      if (k === "tap") return { q: `Tap drill size for an M${t[0]} × ${t[1]} coarse thread? (tap drill ≈ D − P)`, a: t[0] - t[1], unit: "mm", tol: { abs: 0.01 }, ex: `${t[0]} − ${t[1]} = ${fix(t[0] - t[1], 2)} mm` };
      if (k === "clear") { const c = { 3: 3.4, 4: 4.5, 5: 5.5, 6: 6.6, 8: 9, 10: 11, 12: 13.5, 16: 17.5 }[t[0]]; return { q: `Medium clearance hole for an M${t[0]} bolt (ISO 273)?`, choices: [c, t[0], +(t[0] - t[1]).toFixed(2), t[0] + 3].map(String), a: String(c), ex: `M${t[0]} medium clearance = Ø${c} mm. Hole Wizard picks this for you.` }; }
      return quiz([
        [`What does "M${t[0]} × ${t[1]}" mean?`, `Metric thread, ${t[0]} mm major diameter, ${t[1]} mm pitch`, `${t[0]} threads per mm`, `${t[0]} mm long bolt`, "A machine screw of grade " + t[0]],
        ["A cosmetic thread in CAD…", "Shows the thread on drawings without modelling the helix", "Is a real helical cut", "Makes the part stronger", "Is only for 3D printing"],
        ["'1/4-20 UNC' means…", "1/4 in diameter, 20 threads per inch, coarse", "20 mm long", "1/4 mm pitch", "20 starts"],
        ["A counterbore is used to…", "Sink a socket-head screw below the surface", "Make a tapered seat", "Tap a thread", "Remove burrs"],
        ["A countersink is used for…", "Flat (countersunk) head screws", "Socket head screws", "Nuts", "Dowels"],
      ])();
    } },
    { id: "k-format", name: "File formats", desc: "STEP, STL, DXF, IGES and native files.", gen: quiz([
      ["Best neutral format to send an exact 3D solid to another CAD system:", "STEP", "STL", "DXF", "JPG"],
      ["Format most slicers use for 3D printing:", "STL (or 3MF)", "DWG", "PDF", "IGES"],
      ["2D format for laser cutters and CNC profiles:", "DXF", "STL", "STEP", "OBJ"],
      ["Which format loses feature history and exact curves (triangles only)?", "STL", "STEP", "Native SLDPRT", "Parasolid"],
      ["Native SOLIDWORKS part, assembly and drawing files end in…", ".sldprt, .sldasm, .slddrw", ".dwg, .dxf, .pdf", ".step, .stp, .igs", ".stl, .obj, .3mf"],
      ["An older neutral format mainly for surfaces:", "IGES", "3MF", "PNG", "CSV"],
      ["Which keeps colour, materials and multiple bodies for printing better than STL?", "3MF", "DXF", "IGES", "TXT"],
      ["BIM models are exchanged in…", "IFC", "STL", "G-code", "SVG"],
      ["Printers actually run…", "G-code from the slicer", "STEP", "SLDPRT", "DXF"],
    ]) },
    { id: "k-fea", name: "Simulation (FEA) basics", desc: "Mesh, loads, fixtures and results.", gen() {
      if (Math.random() < 0.4) { const sy = pick([250, 275, 350, 505]), vm = ri(40, 400); return { q: `FEA shows a peak von Mises stress of ${vm} MPa in a part with yield strength ${sy} MPa. Factor of safety?`, a: sy / vm, tol: { abs: 0.01 }, ex: `FoS = ${sy}/${vm} = ${fix(sy / vm, 2)}${sy / vm < 1 ? " (yields!)" : ""}` }; }
      return quiz([
        ["In FEA, 'fixtures' are…", "Boundary conditions that hold the part", "Loads", "Mesh elements", "Materials"],
        ["Refining the mesh near a stress concentration…", "Improves accuracy there", "Always makes results worse", "Changes the material", "Removes the load"],
        ["A stress that keeps rising as you refine the mesh at a sharp corner is likely…", "A singularity (not real)", "The true failure stress", "A material error", "A display bug"],
        ["Von Mises stress is compared with…", "Yield strength (ductile materials)", "Density", "Young's modulus", "Thermal conductivity"],
        ["Linear static FEA assumes…", "Small deformations and linear elastic material", "Plasticity", "Large rotations", "Dynamic loads"],
        ["Before trusting FEA you should…", "Check it against a hand calculation", "Accept the colours", "Use the coarsest mesh", "Ignore units"],
      ])();
    } },
    { id: "k-printprep", name: "3D print preparation", desc: "STL export and slicing (NJIT ch.10).", gen() {
      if (Math.random() < 0.4) { const lh = pick([0.1, 0.15, 0.2, 0.28]), H = rs(10, 120, 5); return { q: `A ${H} mm tall part printed at ${lh} mm layer height. How many layers?`, a: Math.ceil(H / lh), tol: { abs: 1 }, ex: `${H}/${lh} = ${fix(H / lh, 1)} → ${Math.ceil(H / lh)} layers. Thinner layers = smoother but slower.` }; }
      return quiz([
        ["When exporting STL, a finer resolution (smaller deviation/angle) gives…", "Smoother curves but bigger files", "Smaller files and smoother curves", "No change", "Coloured parts"],
        ["The NJIT handbook slices models in…", "PrusaSlicer", "Visualize", "Excel", "AutoCAD"],
        ["Which orientation usually prints a flat part best?", "Largest flat face on the bed", "Standing on its thinnest edge", "At 45° with supports everywhere", "Upside down on curves"],
        ["Slicer 'infill' controls…", "The internal fill density and pattern", "The outer colour", "The nozzle temperature", "The STL resolution"],
        ["Why check the STL for errors (non-manifold edges) before slicing?", "Broken meshes slice badly or fail", "It changes the material", "It adds supports", "It sets units"],
        ["Units mismatch on STL import (part 25.4× too small) usually means…", "The file was exported in inches but read as mm", "The printer is broken", "Infill is wrong", "Supports are missing"],
      ])();
    } },
    { id: "k-fieldtool", name: "CAD across the fields", desc: "Which tool for which discipline?", gen: quiz([
      ["Mechanical part and assembly design:", "SOLIDWORKS / Inventor / Fusion / Creo", "Revit", "KiCad", "Civil 3D"],
      ["Building information modelling (BIM) of a building:", "Revit / ArchiCAD", "KiCad", "SOLIDWORKS", "PrusaSlicer"],
      ["Roads, terrain and site grading:", "Civil 3D", "KiCad", "Blender", "Eagle"],
      ["Schematics and PCB layout:", "KiCad / Altium / Eagle", "Revit", "Civil 3D", "SketchUp"],
      ["Aircraft and automotive surfaces at large OEMs:", "CATIA / NX", "KiCad", "Excel", "Revit"],
      ["Robot simulation with URDF models:", "ROS (Gazebo / RViz)", "Revit", "Civil 3D", "AutoCAD LT"],
      ["Wiring harnesses and electrical cabinets:", "Electrical CAD (e.g. AutoCAD Electrical, EPLAN)", "Civil 3D", "Blender", "PrusaSlicer"],
      ["Free, browser-based parametric CAD for students:", "Onshape", "Revit", "Altium", "CATIA"],
    ]) },

    // ---------- NJIT SOLIDWORKS handbook trainers ----------
    { id: "k-swui", name: "SOLIDWORKS interface", desc: "Where things live in SOLIDWORKS (NJIT ch.1).", gen: quiz([
      ["The ordered history of planes, sketches and features is shown in the…", "FeatureManager design tree", "CommandManager", "Task pane", "Status bar"],
      ["The context-sensitive toolbar with Features / Sketch / Evaluate tabs is the…", "CommandManager", "FeatureManager", "Heads-up view toolbar", "Design Library"],
      ["Zoom to fit, display style and section view live on the…", "Heads-up view toolbar", "Task pane", "FeatureManager", "Menu bar only"],
      ["Reusable parts, Toolbox and the view palette are found in the…", "Task pane", "CommandManager", "Graphics area", "Status bar"],
      ["Rotate the view with the mouse by…", "Holding the middle button and dragging", "Scrolling", "Right-clicking", "Double-clicking"],
      ["Pan the view with…", "Ctrl + middle mouse button", "Shift + scroll", "Alt + left click", "Tab"],
      ["The shortcut for the isometric view is…", "Ctrl + 7", "Ctrl + 1", "Space", "F5"],
      ["The three document templates when starting are…", "Part, Assembly, Drawing", "Sketch, Surface, Solid", "STL, STEP, DXF", "Model, Render, Print"],
      ["The rollback bar in the FeatureManager lets you…", "Temporarily suppress features below it to edit earlier steps", "Delete the part", "Change units", "Export STL"],
      ["The NJIT book uses which SOLIDWORKS version?", "2025", "2010", "2018", "2030"],
    ]) },
    { id: "k-swworkflow", name: "NJIT project workflows", desc: "Features and steps in chapters 8–27.", gen: quiz([
      ["In the spatial tube frame (ch. 8), which relation locks the profile centre onto the 3D path?", "Pierce", "Coincident", "Tangent", "Merge"],
      ["The helical compression spring (ch. 13) is made with…", "A helix curve and a sweep", "A revolve", "A shell", "A loft only"],
      ["The reinforced housing (ch. 12) teaches…", "Shell and rib", "Loft and sweep", "Knit and thicken", "Gear mates"],
      ["The surface cover (ch. 26) is turned into a solid by…", "Knit, then thicken", "Extrude", "Revolve", "Shell"],
      ["The Jansen mechanism (ch. 24) is used to teach…", "Motion studies with a rotary motor", "Sheet metal", "Weldments", "Rendering"],
      ["Designing new parts inside the assembly using existing geometry (ch. 21) is…", "Top-down (in-context) design", "Bottom-up design", "Direct editing", "Reverse engineering"],
      ["Standard fasteners in ch. 20 come from…", "SOLIDWORKS Toolbox and McMaster-Carr", "Hand-modelled threads", "Scanning", "STL libraries"],
      ["Product rendering (ch. 11) uses…", "SOLIDWORKS Visualize", "PrusaSlicer", "Simulation", "eDrawings only"],
      ["To stop a loft twisting (ch. 14) you should…", "Match the profile start points / connectors", "Add more fillets", "Use thicker walls", "Change units"],
      ["The luggage tag project (ch. 9) walks through…", "The full design process from problem to prototype", "Only rendering", "FEA", "Sheet metal"],
      ["Assembly drawings (ch. 22) add item balloons and…", "An automatic bill of materials", "A G-code file", "A mesh", "A loft"],
      ["In the roller support assembly (ch. 17), what gives correct mass properties?", "Assigning materials to the parts", "Adding fillets", "Exploded views", "Section views"],
    ]) },
  ]);
})();
