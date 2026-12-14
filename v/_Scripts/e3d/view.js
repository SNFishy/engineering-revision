// Engineering 3D models (three.js). Drag to orbit, scroll to zoom, sliders change the model.
//   Gallery:        await dv.view("_Scripts/e3d")
//   Chapter strip:  await dv.view("_Scripts/e3d", {ch: 22, strip: true})
//   One model:      await dv.view("_Scripts/e3d", {id: "piston"})
if (typeof dv !== "undefined") {
  const inp = input || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  if (!window.erE3D) {
    const base = new URL("v/_Scripts/e3d/controls.js", location.href).href;
    const mod = await import(base);
    const THREE = mod.THREE, OrbitControls = mod.OrbitControls;
    const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    const C = { steel: 0xb8c0cc, dark: 0x3a4250, alu: 0xd9dee6, gold: 0xf5c542, red: 0xfb464c, blue: 0x4c9bff, green: 0x44cf6e, teal: 0x2dd4bf, orange: 0xfb923c, violet: 0xa78bfa, copper: 0xd08a52, concrete: 0x9aa1a8, wood: 0xa97a4a, black: 0x1d2128, white: 0xeeeeee };
    const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, metalness: 0.35, roughness: 0.45 }, o));
    const glass = c => M(c, { transparent: true, opacity: 0.18, depthWrite: false, metalness: 0, roughness: 0.1, side: THREE.DoubleSide });
    const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
    const box = (w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
    const cyl = (r1, r2, h, m, x, y, z, seg = 40) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m, x, y, z);
    const sph = (r, m, x, y, z) => mesh(new THREE.SphereGeometry(r, 32, 16), m, x, y, z);
    const tor = (R, r, m, x, y, z, arc = Math.PI * 2) => mesh(new THREE.TorusGeometry(R, r, 16, 64, arc), m, x, y, z);
    const group = (...k) => { const g = new THREE.Group(); k.forEach(o => o && g.add(o)); return g; };
    // a rod between two points
    const rod = (a, b, r, m) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); const o = cyl(r, r, L, m, 0, 0, 0, 16); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); return o; };
    const setRod = (o, a, b) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); o.scale.set(1, L / o.geometry.parameters.height, 1); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); };
    const arrow = (dir, origin, len, col) => new THREE.ArrowHelper(dir.clone().normalize(), origin, len, col, Math.min(0.35 * len, 0.6), Math.min(0.2 * len, 0.35));
    const line = (pts, col, dashed) => { const g = new THREE.BufferGeometry().setFromPoints(pts); const l = new THREE.Line(g, dashed ? new THREE.LineDashedMaterial({ color: col, dashSize: 0.15, gapSize: 0.1 }) : new THREE.LineBasicMaterial({ color: col })); if (dashed) l.computeLineDistances(); return l; };
    const gear = (teeth, r, w, m) => {
      const s = new THREE.Shape(), ro = r + 0.12 * r * 20 / teeth * 1.2, ri = r - 0.1 * r * 20 / teeth * 1.2;
      for (let i = 0; i < teeth; i++) { const a = (i / teeth) * Math.PI * 2, da = Math.PI * 2 / teeth; const p = [[ri, a], [ro, a + da * 0.2], [ro, a + da * 0.5], [ri, a + da * 0.7]]; p.forEach(([rr, aa], k) => (i === 0 && k === 0 ? s.moveTo : s.lineTo).call(s, rr * Math.cos(aa), rr * Math.sin(aa))); }
      const h = new THREE.Path(); h.absarc(0, 0, r * 0.18, 0, Math.PI * 2, true); s.holes.push(h);
      const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 4 }); g.translate(0, 0, -w / 2); return mesh(g, m);
    };
    const circ2 = (P, r1, Q, r2, pick) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.hypot(dx, dy); const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a)); const mx = P[0] + a * dx / d, my = P[1] + a * dy / d; const s1 = [mx + h * dy / d, my - h * dx / d], s2 = [mx - h * dy / d, my + h * dx / d]; return pick(s1, s2) ? s1 : s2; };
    const spring = (R, r, turns, len, m) => { const pts = []; for (let i = 0; i <= turns * 40; i++) { const t = i / 40; pts.push(V3(R * Math.cos(t * Math.PI * 2), (t / turns) * len, R * Math.sin(t * Math.PI * 2))); } return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 40, r, 10, false), m); };
    const colorScale = v => { const c = new THREE.Color(); c.setHSL(0.66 - 0.66 * Math.max(0, Math.min(1, v)), 0.85, 0.55); return c; };

    // ------------------------------------------------------------------ the models
    const L = [];
    const add = o => L.push(o);

    add({ id: "piston", name: "Four-stroke piston engine", field: "mech", ch: [1, 10, 11], icon: "⚙️", cam: [7, 4, 9],
      desc: "One cylinder of a reciprocating aircraft engine, cut away. The crankshaft turns twice per cycle: intake, compression, power, exhaust. Watch the valves open in turn while the connecting rod turns the piston's up-and-down motion into rotation.",
      params: [{ k: "rpm", label: "Speed", min: 0.2, max: 3, step: 0.1, v: 1 }],
      parts: [["Piston", "Slides in the cylinder; the gas force acts on its crown."], ["Connecting rod", "Links the piston pin to the crankpin."], ["Crankshaft", "Turns reciprocating motion into rotation."], ["Intake valve (blue)", "Opens on the intake stroke."], ["Exhaust valve (red)", "Opens on the exhaust stroke."], ["Spark plug", "Fires near top dead centre before the power stroke."]],
      build(s) {
        const r = 0.6, l = 2.2, bore = 1.4;
        s.add(cyl(bore / 2 + 0.08, bore / 2 + 0.08, 3.2, glass(C.alu), 0, 3.0, 0));
        const head = box(1.9, 0.4, 1.9, M(C.dark), 0, 4.8, 0); s.add(head);
        const plug = group(cyl(0.08, 0.08, 0.6, M(C.white), 0, 5.2, 0), cyl(0.14, 0.14, 0.2, M(C.steel), 0, 5.0, 0)); s.add(plug);
        const vi = group(cyl(0.05, 0.05, 1, M(C.steel), 0, 0.5, 0), cyl(0.25, 0.05, 0.08, M(C.blue), 0, 0, 0)); vi.position.set(-0.4, 4.5, 0); s.add(vi);
        const ve = group(cyl(0.05, 0.05, 1, M(C.steel), 0, 0.5, 0), cyl(0.25, 0.05, 0.08, M(C.red), 0, 0, 0)); ve.position.set(0.4, 4.5, 0); s.add(ve);
        const piston = group(cyl(bore / 2, bore / 2, 0.8, M(C.alu)), tor(bore / 2, 0.03, M(C.dark), 0, 0.25, 0), tor(bore / 2, 0.03, M(C.dark), 0, 0.1, 0)); piston.children[1].rotation.x = piston.children[2].rotation.x = Math.PI / 2; s.add(piston);
        const crank = new THREE.Group(); s.add(crank);
        const web = box(0.3, 1.6, 0.9, M(C.steel), 0, 0, 0); web.position.set(0, 0.3, 0.35); crank.add(web);
        const web2 = web.clone(); web2.position.z = -0.35; crank.add(web2);
        const main = cyl(0.25, 0.25, 2.4, M(C.steel)); main.rotation.x = Math.PI / 2; crank.add(main);
        const pin = cyl(0.2, 0.2, 0.9, M(C.gold)); pin.rotation.x = Math.PI / 2; pin.position.y = r; crank.add(pin);
        const cw = cyl(0.8, 0.8, 0.25, M(C.dark), 0, 0, 0, 40, ); cw.rotation.x = Math.PI / 2; cw.position.set(0, -0.35, 0.75); cw.scale.set(1, 1, 0.6); crank.add(cw);
        const conrod = rod(V3(0, 0, 0), V3(0, 1, 0), 0.13, M(C.steel)); s.add(conrod);
        const glow = sph(0.25, M(C.orange, { emissive: C.orange, emissiveIntensity: 2, transparent: true, opacity: 0.8 }), 0, 4.4, 0); s.add(glow);
        const label = { t: 0 };
        return { parts: { "Piston": [piston], "Connecting rod": [conrod], "Crankshaft": [crank], "Intake valve (blue)": [vi], "Exhaust valve (red)": [ve], "Spark plug": [plug] },
          update(dt, p) {
            label.t += dt * p.rpm * 2.5; const th = label.t % (Math.PI * 4);
            crank.rotation.z = -th;
            const cp = V3(r * Math.sin(th), r * Math.cos(th), 0);
            const y = cp.y + Math.sqrt(l * l - cp.x * cp.x);
            piston.position.set(0, y + 0.6, 0);
            setRod(conrod, cp, V3(0, y + 0.5, 0));
            const stroke = Math.floor(th / Math.PI); // 0 intake 1 compression 2 power 3 exhaust
            vi.position.y = 4.5 - (stroke === 0 ? 0.25 * Math.sin(th % Math.PI) : 0);
            ve.position.y = 4.5 - (stroke === 3 ? 0.25 * Math.sin(th % Math.PI) : 0);
            glow.visible = stroke === 2 && (th % Math.PI) < 0.9; glow.scale.setScalar(1 + 2 * ((th % Math.PI)));
            return ["Intake", "Compression", "Power", "Exhaust"][stroke] + " stroke";
          } };
      } });

    add({ id: "radial", name: "Radial engine", field: "mech", ch: [1], icon: "✳️", cam: [0, 2, 10],
      desc: "A five-cylinder radial: the cylinders sit in a star around one crankpin. A master rod drives the crank and the other pistons ride on articulating rods. Odd numbers of cylinders give an even firing order (1-3-5-2-4).",
      params: [{ k: "rpm", label: "Speed", min: 0.2, max: 3, step: 0.1, v: 1 }],
      parts: [["Cylinders", "Air-cooled, with fins, arranged radially."], ["Crankcase", "Holds the single-throw crankshaft."], ["Master rod", "The rod for cylinder 1, coupled to the crankpin."], ["Propeller shaft", "Drives the propeller."]],
      build(s) {
        const n = 5, cyls = [], pistons = [], rods = [];
        s.add(cyl(1.3, 1.3, 1.1, M(C.dark)).rotateX(Math.PI / 2));
        const shaft = cyl(0.2, 0.2, 3, M(C.steel), 0, 0, 1.5); shaft.rotation.x = Math.PI / 2; s.add(shaft);
        const hub = cyl(0.35, 0.35, 0.3, M(C.gold), 0, 0, 2.8); hub.rotation.x = Math.PI / 2; s.add(hub);
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2, g = new THREE.Group(); g.rotation.z = -a;
          const c = cyl(0.5, 0.5, 2.0, glass(C.alu), 0, 2.4, 0); g.add(c);
          for (let k = 0; k < 7; k++) { const f = cyl(0.72, 0.72, 0.05, M(C.steel, { transparent: true, opacity: 0.5 }), 0, 1.7 + k * 0.22, 0); g.add(f); }
          g.add(box(0.9, 0.3, 0.9, M(C.dark), 0, 3.5, 0));
          const p = cyl(0.45, 0.45, 0.5, M(C.alu), 0, 2, 0); g.add(p); pistons.push(p);
          const rd = rod(V3(0, 0, 0), V3(0, 1, 0), 0.07, M(i ? C.steel : C.gold)); s.add(rd); rods.push(rd);
          s.add(g); cyls.push(g);
        }
        const st = { t: 0 };
        return { parts: { "Cylinders": cyls, "Crankcase": [s.children[0]], "Master rod": [rods[0]], "Propeller shaft": [shaft, hub] },
          update(dt, p) {
            st.t += dt * p.rpm * 3; const th = st.t, r = 0.45, l = 1.6;
            const cp = V3(r * Math.sin(th), r * Math.cos(th), 0.2);
            hub.rotation.y = th;
            for (let i = 0; i < n; i++) {
              const a = (i / n) * Math.PI * 2, ax = V3(Math.sin(a), Math.cos(a), 0);
              const along = cp.dot(ax), perp = cp.clone().sub(ax.clone().multiplyScalar(along)).length();
              const y = along + Math.sqrt(l * l - perp * perp);
              pistons[i].position.y = y + 0.1;
              setRod(rods[i], cp, ax.clone().multiplyScalar(y).setZ(0.2));
            }
          } };
      } });

    add({ id: "propeller", name: "Variable-pitch propeller", field: "mech", ch: [7], icon: "🌀", cam: [6, 3, 6],
      desc: "A three-blade propeller. Each blade is twisted: the blade angle is largest near the hub and smallest at the tip, so every section meets the air at a similar angle of attack. Change the pitch to see the blades rotate in the hub, as a constant-speed propeller does.",
      params: [{ k: "pitch", label: "Blade angle (°)", min: 10, max: 60, step: 1, v: 25 }, { k: "rpm", label: "Speed", min: 0, max: 3, step: 0.1, v: 0.6 }],
      parts: [["Blades", "Aerofoil sections with twist along their length."], ["Hub and spinner", "Holds the blades and the pitch-change mechanism."], ["Thrust arrow", "Thrust acts forward along the shaft."]],
      build(s) {
        const rotor = new THREE.Group(); s.add(rotor);
        const spinner = mesh(new THREE.SphereGeometry(0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M(C.red)); spinner.rotation.x = Math.PI / 2; spinner.scale.set(1, 1.6, 1); rotor.add(spinner);
        const blades = [];
        for (let i = 0; i < 3; i++) {
          const arm = new THREE.Group(); arm.rotation.z = (i / 3) * Math.PI * 2; rotor.add(arm);
          const b = new THREE.Group(); arm.add(b); blades.push(b);
          const N = 12;
          for (let k = 0; k < N; k++) { const t = k / (N - 1), seg = box(0.55 - 0.3 * t, 0.36, 0.07, M(C.dark, { metalness: 0.6 }), 0, 0.6 + t * 2.7, 0); seg.userData.twist = 25 * (1 - t); b.add(seg); }
        }
        const th = arrow(V3(0, 0, 1), V3(0, 0, 0.8), 2, C.gold); s.add(th);
        const st = { t: 0 };
        return { parts: { "Blades": blades, "Hub and spinner": [spinner], "Thrust arrow": [th] },
          update(dt, p) { st.t += dt * p.rpm * 6; rotor.rotation.z = st.t; for (const b of blades) for (const seg of b.children) seg.rotation.y = THREE.MathUtils.degToRad(p.pitch + seg.userData.twist - 12); th.setLength(0.5 + p.pitch / 20 * p.rpm, 0.4, 0.25); return `Blade angle at 75% radius ≈ ${Math.round(p.pitch - 6)}°`; } };
      } });

    add({ id: "venturi", name: "Carburettor venturi", field: "mech", ch: [2, 3], icon: "💨", cam: [5, 2, 6],
      desc: "Air speeds up through the narrow throat of the venturi, so its pressure falls (Bernoulli). The low pressure at the discharge nozzle draws fuel from the float chamber. The throttle valve downstream sets how much mixture reaches the engine.",
      params: [{ k: "flow", label: "Airflow", min: 0.2, max: 2, step: 0.1, v: 1 }, { k: "throttle", label: "Throttle opening (°)", min: 0, max: 90, step: 1, v: 60 }],
      parts: [["Venturi", "The narrowing that speeds the air up."], ["Float chamber", "Keeps fuel at a constant level."], ["Throttle valve", "A butterfly valve that controls mixture flow."], ["Air particles", "Faster dots mean faster air."]],
      build(s) {
        const prof = []; for (let i = 0; i <= 40; i++) { const y = -2.5 + i * 0.125; prof.push(new THREE.Vector2(0.9 - 0.45 * Math.exp(-y * y * 1.5), y)); }
        const tube = mesh(new THREE.LatheGeometry(prof, 48), glass(C.alu)); tube.rotation.z = Math.PI / 2; s.add(tube);
        const fc = group(box(1, 1.2, 1, glass(C.blue), 0, -1.7, 0), box(0.95, 0.7, 0.95, M(C.orange, { transparent: true, opacity: 0.6 }), 0, -1.95, 0)); s.add(fc);
        s.add(cyl(0.05, 0.05, 1.3, M(C.copper), 0, -0.85, 0));
        const thr = cyl(0.85, 0.85, 0.04, M(C.steel), 1.8, 0, 0); thr.rotation.z = Math.PI / 2; s.add(thr);
        const dots = []; const dm = M(C.teal, { emissive: C.teal, emissiveIntensity: 0.8 });
        for (let i = 0; i < 70; i++) { const d = sph(0.04, dm, 0, 0, 0); d.userData = { x: -2.5 + Math.random() * 5, a: Math.random() * Math.PI * 2, r: Math.random() }; s.add(d); dots.push(d); }
        const fuel = []; for (let i = 0; i < 12; i++) { const d = sph(0.035, M(C.orange, { emissive: C.orange }), 0, 0, 0); d.userData = { k: Math.random() }; s.add(d); fuel.push(d); }
        return { parts: { "Venturi": [tube], "Float chamber": [fc], "Throttle valve": [thr], "Air particles": dots },
          update(dt, p) {
            thr.rotation.x = THREE.MathUtils.degToRad(90 - p.throttle);
            const open = Math.sin(THREE.MathUtils.degToRad(p.throttle)), q = p.flow * (0.2 + 0.8 * open);
            for (const d of dots) { const u = d.userData, R = 0.9 - 0.45 * Math.exp(-u.x * u.x * 1.5); u.x += dt * q * 1.2 * (0.81 / (R * R)); if (u.x > 2.5) u.x = -2.5; d.position.set(u.x, Math.cos(u.a) * u.r * R * 0.85, Math.sin(u.a) * u.r * R * 0.85); }
            for (const d of fuel) { const u = d.userData; u.k += dt * q * 0.8; if (u.k > 1) u.k = 0; d.position.set(u.k * 1.5 * q, -0.2 + u.k * 0.2, 0); d.visible = q > 0.15; }
            return `Throat speed ≈ ${(q * 3.2).toFixed(1)}× inlet · pressure drop ∝ v²`;
          } };
      } });

    add({ id: "turbine", name: "Gas turbine (turbofan)", field: "mech", ch: [1, 3, 9], icon: "✈️", cam: [7, 3, 7],
      desc: "Air enters the fan; most bypasses the core and gives most of the thrust. The core air is squeezed by the compressor stages, burned with fuel in the combustion chamber, and expands through the turbine, which drives the fan and compressor on concentric shafts.",
      params: [{ k: "rpm", label: "N1 speed", min: 0, max: 3, step: 0.1, v: 1 }],
      parts: [["Fan", "Large first stage; most air bypasses the core."], ["Compressor", "Stages of blades that raise pressure."], ["Combustor", "Fuel burns at constant pressure."], ["Turbine", "Extracts work to drive the compressor and fan."], ["Nacelle", "Cowling around the engine."]],
      build(s) {
        const nac = cyl(1.6, 1.4, 5, glass(C.alu), 0, 0, 0, 48); nac.rotation.z = Math.PI / 2; s.add(nac);
        const rotor = new THREE.Group(); s.add(rotor);
        const stage = (x, R, n, col, w = 0.08) => { const g = new THREE.Group(); g.position.x = x; for (let i = 0; i < n; i++) { const b = box(w, R, 0.25, M(col, { metalness: 0.7 }), 0, R / 2 + 0.2, 0); b.rotation.y = 0.5; const a = new THREE.Group(); a.rotation.x = (i / n) * Math.PI * 2; a.add(b); g.add(a); } return g; };
        const fan = stage(-2.1, 1.3, 18, C.steel, 0.1); rotor.add(fan);
        const comp = new THREE.Group(); for (let k = 0; k < 6; k++) comp.add(stage(-1.3 + k * 0.28, 0.6 - k * 0.05, 22, C.alu)); rotor.add(comp);
        const turb = new THREE.Group(); for (let k = 0; k < 3; k++) turb.add(stage(1.3 + k * 0.3, 0.55 + k * 0.08, 26, C.orange)); rotor.add(turb);
        const sh = cyl(0.18, 0.18, 4.5, M(C.dark)); sh.rotation.z = Math.PI / 2; rotor.add(sh);
        const comb = tor(0.55, 0.22, M(C.red, { emissive: C.red, emissiveIntensity: 0.6 }), 0.55, 0, 0); comb.rotation.y = Math.PI / 2; s.add(comb);
        const core = cyl(0.85, 0.7, 3.6, glass(C.steel), 0.4, 0, 0); core.rotation.z = Math.PI / 2; s.add(core);
        const cone = mesh(new THREE.ConeGeometry(0.4, 1, 32), M(C.dark), 3.0, 0, 0); cone.rotation.z = -Math.PI / 2; s.add(cone);
        return { parts: { "Fan": [fan], "Compressor": [comp], "Combustor": [comb], "Turbine": [turb], "Nacelle": [nac] }, update(dt, p) { rotor.rotation.x += dt * p.rpm * 8; comb.material.emissiveIntensity = 0.3 + 0.5 * p.rpm; } };
      } });

    add({ id: "gears", name: "Spur gear pair", field: "mech", ch: [5, 7], icon: "⚙️", cam: [0, 1, 9],
      desc: "Two meshing spur gears. The gear ratio is the ratio of tooth counts: the bigger gear turns more slowly but with more torque. Starter motors and propeller reduction gearboxes use the same idea.",
      params: [{ k: "t1", label: "Driver teeth", min: 10, max: 30, step: 1, v: 12 }, { k: "t2", label: "Driven teeth", min: 10, max: 48, step: 1, v: 36 }, { k: "rpm", label: "Speed", min: 0, max: 2, step: 0.1, v: 0.6 }],
      parts: [["Driver (gold)", "Input gear."], ["Driven (blue)", "Output gear."]],
      build(s, p0) {
        let g1, g2, k = "";
        const st = { a: 0 };
        const rebuild = p => { if (g1) { s.remove(g1); s.remove(g2); } const m = 0.12; g1 = gear(p.t1, p.t1 * m / 2 * 1.0, 0.5, M(C.gold)); g2 = gear(p.t2, p.t2 * m / 2, 0.5, M(C.blue)); const d = (p.t1 + p.t2) * m / 2 * 1.04; g1.position.x = -d / 2 - 0.0; g2.position.x = d / 2; s.add(g1, g2); k = p.t1 + "/" + p.t2; };
        rebuild(p0);
        return { parts: { "Driver (gold)": () => [g1], "Driven (blue)": () => [g2] },
          update(dt, p) { if (k !== p.t1 + "/" + p.t2) rebuild(p); st.a += dt * p.rpm * 2; g1.rotation.z = st.a; g2.rotation.z = -st.a * p.t1 / p.t2 + Math.PI / p.t2; return `Ratio ${p.t2}:${p.t1} = ${(p.t2 / p.t1).toFixed(2)} · output speed ×${(p.t1 / p.t2).toFixed(2)}, torque ×${(p.t2 / p.t1).toFixed(2)}`; } };
      } });

    add({ id: "sparkplug", name: "Spark plug and magneto field", field: "mech", ch: [4], icon: "⚡", cam: [3, 2, 4],
      desc: "A spark plug: a centre electrode insulated by ceramic and a ground electrode on the threaded shell. The magneto's high-tension pulse jumps the gap and ignites the mixture. Aircraft engines use two plugs per cylinder from two independent magnetos.",
      params: [{ k: "gap", label: "Electrode gap (mm)", min: 0.3, max: 1.2, step: 0.05, v: 0.6 }],
      parts: [["Ceramic insulator", "Stops the high voltage shorting to the shell."], ["Shell and thread", "Screws into the cylinder head; earthed."], ["Electrodes", "The spark jumps between them."]],
      build(s) {
        const ins = group(cyl(0.28, 0.28, 1.6, M(C.white, { metalness: 0, roughness: 0.3 }), 0, 1.3, 0), cyl(0.12, 0.12, 0.3, M(C.steel), 0, 2.2, 0)); s.add(ins);
        const shell = group(cyl(0.45, 0.45, 0.4, M(C.steel), 0, 0.4, 0, 6)); const th = spring(0.32, 0.04, 9, 0.9, M(C.steel)); th.position.y = -0.7; shell.add(th); shell.add(cyl(0.3, 0.3, 0.9, M(C.dark), 0, -0.25, 0)); s.add(shell);
        const ce = cyl(0.05, 0.05, 0.3, M(C.copper), 0, -0.85, 0); s.add(ce);
        const ge = box(0.08, 0.08, 0.5, M(C.steel), 0, -1.1, 0.0); s.add(ge);
        const spark = cyl(0.03, 0.03, 0.1, M(C.blue, { emissive: 0x99ccff, emissiveIntensity: 3 }), 0, -1.0, 0); s.add(spark);
        const st = { t: 0 };
        return { parts: { "Ceramic insulator": [ins], "Shell and thread": [shell], "Electrodes": [ce, ge] },
          update(dt, p) { st.t += dt; const g = p.gap / 1000 * 300; ge.position.y = -1.0 - g - 0.04; spark.scale.y = g / 0.1; spark.position.y = -1.0 - g / 2; spark.visible = (st.t % 0.6) < 0.08; return `Breakdown voltage rises roughly in proportion to the gap: ~${Math.round(8 + 14 * p.gap)} kV at ${p.gap} mm (pressure dependent)`; } };
      } });

    // ---------------------------------------------------------------- civil
    add({ id: "beam", name: "Simply supported beam under load", field: "civil", ch: [13, 14, 15], icon: "📏", cam: [0, 2.5, 10],
      desc: "A beam on a pin and a roller carrying a uniformly distributed load. The colours show bending stress at the extreme fibres (red = highest), largest at midspan where M = wL²/8. The deflected shape is exaggerated; real midspan deflection is 5wL⁴/384EI.",
      params: [{ k: "w", label: "Load w (kN/m)", min: 0, max: 40, step: 1, v: 15 }, { k: "L", label: "Span L (m)", min: 3, max: 10, step: 0.5, v: 6 }],
      parts: [["Beam", "Coloured by bending moment."], ["Pin support", "Resists vertical and horizontal force."], ["Roller support", "Resists vertical force only."], ["Load arrows", "The UDL."]],
      build(s) {
        const N = 40, g = new THREE.BoxGeometry(8, 0.5, 0.6, N, 1, 1); const cols = new Float32Array(g.attributes.position.count * 3); g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
        const base = g.attributes.position.array.slice();
        const beam = mesh(g, M(0xffffff, { vertexColors: true, metalness: 0.1 })); s.add(beam);
        const pin = mesh(new THREE.ConeGeometry(0.35, 0.6, 3), M(C.steel), -4, -0.6, 0); s.add(pin);
        const rol = group(mesh(new THREE.ConeGeometry(0.35, 0.5, 3), M(C.steel), 0, 0, 0), cyl(0.12, 0.12, 0.6, M(C.dark), -0.15, -0.35, 0), cyl(0.12, 0.12, 0.6, M(C.dark), 0.15, -0.35, 0)); rol.children[1].rotation.x = rol.children[2].rotation.x = Math.PI / 2; rol.position.set(4, -0.55, 0); s.add(rol);
        const arrows = []; for (let i = 0; i <= 10; i++) { const a = arrow(V3(0, -1, 0), V3(-4 + i * 0.8, 1.6, 0), 1.0, C.red); s.add(a); arrows.push(a); }
        s.add(box(9, 0.1, 2, M(C.concrete), 0, -1.25, 0));
        return { parts: { "Beam": [beam], "Pin support": [pin], "Roller support": [rol], "Load arrows": arrows },
          update(dt, p) {
            const pos = g.attributes.position, sc = p.w / 40;
            for (let i = 0; i < pos.count; i++) { const x0 = base[i * 3], y0 = base[i * 3 + 1], u = (x0 + 4) / 8; const def = 16 / 5 * (u - 2 * u ** 3 + u ** 4) * sc * 0.8; pos.setY(i, y0 - def); const m = 4 * u * (1 - u); const c = colorScale(m * sc * 1.2); cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
            pos.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals();
            arrows.forEach((a, i) => { const u = i / 10; a.position.y = 1.6 - 16 / 5 * (u - 2 * u ** 3 + u ** 4) * sc * 0.8; a.setLength(0.3 + sc * 1.2, 0.25, 0.15); a.visible = p.w > 0; });
            const R = p.w * p.L / 2, Mx = p.w * p.L * p.L / 8;
            return `Reactions ${R.toFixed(1)} kN each · M<sub>max</sub> = wL²/8 = ${Mx.toFixed(1)} kN·m · V<sub>max</sub> = ${R.toFixed(1)} kN`;
          } };
      } });

    add({ id: "truss", name: "Pratt truss bridge", field: "civil", ch: [13, 17, 18], icon: "🌉", cam: [0, 3, 11],
      desc: "A Pratt truss under a point load at a chosen panel point. Members are pin-jointed, so each carries only axial force. Red members are in tension, blue in compression and grey are zero-force members; thickness shows the size of the force (method of joints).",
      params: [{ k: "node", label: "Load position (panel point)", min: 1, max: 5, step: 1, v: 3 }, { k: "P", label: "Load P (kN)", min: 10, max: 200, step: 10, v: 100 }],
      parts: [["Top chord", "In compression under gravity load."], ["Bottom chord", "In tension."], ["Diagonals", "In a Pratt truss they slope towards midspan and carry tension."], ["Verticals", "Mostly compression."]],
      build(s) {
        const n = 6, w = 1.4, h = 1.6, x0 = -n * w / 2; const bot = [], top = [];
        for (let i = 0; i <= n; i++) bot.push(V3(x0 + i * w, 0, 0)); for (let i = 1; i < n; i++) top.push(V3(x0 + i * w, h, 0));
        const members = []; const addM = (a, b, kind) => { const m = rod(a, b, 0.06, M(C.steel)); m.userData = { a, b, kind }; s.add(m); members.push(m); };
        for (let i = 0; i < n; i++) addM(bot[i], bot[i + 1], "bottom");
        for (let i = 0; i < n - 2; i++) addM(top[i], top[i + 1], "top");
        addM(bot[0], top[0], "end"); addM(bot[n], top[n - 2], "end");
        for (let i = 1; i < n; i++) addM(bot[i], top[i - 1], "vertical");
        for (let i = 1; i < n / 2; i++) addM(top[i - 1], bot[i + 1], "diag"); for (let i = n / 2; i < n - 1; i++) addM(top[i], bot[i - 1], "diag");
        [...bot, ...top].forEach(p => s.add(sph(0.1, M(C.dark), p.x, p.y, p.z)));
        s.add(mesh(new THREE.ConeGeometry(0.3, 0.5, 3), M(C.steel), x0, -0.35, 0)); s.add(mesh(new THREE.ConeGeometry(0.3, 0.5, 3), M(C.teal), -x0, -0.35, 0));
        const ar = arrow(V3(0, -1, 0), V3(0, 2, 0), 1.5, C.gold); s.add(ar);
        // solve by method of joints (stiffness-free since determinate): use simple 2D direct stiffness with equal EA
        const nodes = [...bot, ...top], idx = p => nodes.indexOf(p);
        const solve = (node, P) => {
          const nd = nodes.length * 2, K = Array.from({ length: nd }, () => new Float64Array(nd)), F = new Float64Array(nd);
          for (const m of members) { const i = idx(m.userData.a), j = idx(m.userData.b), dx = m.userData.b.x - m.userData.a.x, dy = m.userData.b.y - m.userData.a.y, Lm = Math.hypot(dx, dy), c = dx / Lm, sn = dy / Lm, k = 1 / Lm; const kk = [[c * c, c * sn], [c * sn, sn * sn]]; const D = [i * 2, i * 2 + 1, j * 2, j * 2 + 1]; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) K[D[a]][D[b]] += k * kk[a % 2][b % 2] * ((a < 2) === (b < 2) ? 1 : -1); m.userData.cs = [c, sn, Lm]; }
          F[node * 2 + 1] = -P;
          const fixed = new Set([0, 1, n * 2 + 1]), free = [...Array(nd).keys()].filter(d => !fixed.has(d));
          const A = free.map(r => free.map(c => K[r][c])), b = free.map(r => F[r]);
          for (let c = 0; c < A.length; c++) { let pr = c; for (let r = c + 1; r < A.length; r++) if (Math.abs(A[r][c]) > Math.abs(A[pr][c])) pr = r; [A[c], A[pr]] = [A[pr], A[c]]; [b[c], b[pr]] = [b[pr], b[c]]; for (let r = 0; r < A.length; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < A.length; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; } }
          const u = new Float64Array(nd); free.forEach((d, k) => u[d] = b[k] / A[k][k]);
          for (const m of members) { const i = idx(m.userData.a), j = idx(m.userData.b), [c, sn, Lm] = m.userData.cs; m.userData.N = ((u[j * 2] - u[i * 2]) * c + (u[j * 2 + 1] - u[i * 2 + 1]) * sn) / Lm; }
        };
        let key = "";
        return { parts: { "Top chord": members.filter(m => m.userData.kind === "top"), "Bottom chord": members.filter(m => m.userData.kind === "bottom"), "Diagonals": members.filter(m => m.userData.kind === "diag"), "Verticals": members.filter(m => m.userData.kind === "vertical") },
          update(dt, p) {
            const k = p.node + "/" + p.P; if (k === key) return null; key = k;
            solve(p.node, p.P); ar.position.set(bot[p.node].x, 2.0, 0); ar.setLength(0.6 + p.P / 120, 0.3, 0.2);
            const mx = Math.max(...members.map(m => Math.abs(m.userData.N))) || 1;
            for (const m of members) { const N = m.userData.N, r = Math.abs(N) / mx; m.material = M(Math.abs(N) < 1e-6 * mx ? 0x777e8a : N > 0 ? C.red : C.blue); m.scale.x = m.scale.z = 0.5 + 2 * r; }
            const RA = p.P * (n - p.node) / n; return `R<sub>A</sub> = ${RA.toFixed(1)} kN, R<sub>B</sub> = ${(p.P - RA).toFixed(1)} kN · red tension, blue compression`;
          } };
      } });

    add({ id: "ibeam", name: "Steel I-beam: stress across the section", field: "civil", ch: [14, 20], icon: "🏗️", cam: [5, 3, 6],
      desc: "A universal beam in bending. Stress varies linearly from compression at the top flange to tension at the bottom, through zero at the neutral axis (σ = My/I). The flanges sit far from the neutral axis, which is why an I-section is so efficient.",
      params: [{ k: "M", label: "Moment M (kN·m)", min: 0, max: 300, step: 10, v: 150 }],
      parts: [["Flanges", "Carry most of the bending stress."], ["Web", "Carries most of the shear."], ["Stress arrows", "Length ∝ σ = My/I."]],
      build(s) {
        const L = 5, b = 1.2, tf = 0.16, d = 2, tw = 0.1, mat = M(C.steel, { metalness: 0.6 });
        const tfl = box(L, tf, b, mat, 0, d / 2 - tf / 2, 0), bfl = box(L, tf, b, mat, 0, -d / 2 + tf / 2, 0), web = box(L, d - 2 * tf, tw, mat, 0, 0, 0); s.add(tfl, bfl, web);
        const arrs = []; for (let i = 0; i <= 10; i++) { const y = -d / 2 + i * d / 10; const a = arrow(V3(1, 0, 0), V3(L / 2, y, 0), 0.5, C.red); s.add(a); arrs.push(a); }
        s.add(line([V3(-L / 2 - 0.3, 0, 0), V3(L / 2 + 1.6, 0, 0)], 0xf5c542, true));
        return { parts: { "Flanges": [tfl, bfl], "Web": [web], "Stress arrows": arrs },
          update(dt, p) {
            arrs.forEach((a, i) => { const y = -1 + i / 5, v = y * p.M / 150; a.setDirection(V3(Math.sign(v) || 1, 0, 0)); a.setLength(Math.max(0.01, Math.abs(v) * 1.2), 0.18, 0.12); a.setColor(v > 0 ? C.blue : C.red); a.visible = Math.abs(v) > 0.02; });
            const I = 3.2e-4, ymax = 0.25, sig = p.M * 1e3 * ymax / I / 1e6; return `For a 500 mm deep section with I = 3.2×10⁸ mm⁴: σ<sub>max</sub> = My/I ≈ ${sig.toFixed(0)} N/mm² (blue compression top, red tension bottom)`;
          } };
      } });

    add({ id: "column", name: "Euler buckling of a column", field: "civil", ch: [14, 20], icon: "🏛️", cam: [5, 2, 7],
      desc: "A slender pin-ended column under axial load. Below the Euler critical load P<sub>cr</sub> = π²EI/L² it stays straight; at P<sub>cr</sub> it bows sideways. Fixing the ends changes the effective length and the mode shape.",
      params: [{ k: "P", label: "Load as % of P_cr", min: 0, max: 110, step: 1, v: 60 }, { k: "mode", label: "End fixity (1 pinned, 2 fixed, 3 cantilever)", min: 1, max: 3, step: 1, v: 1 }],
      parts: [["Column", "Bends sideways at buckling."], ["Load arrow", "Axial load P."]],
      build(s) {
        const H = 5, g = new THREE.CylinderGeometry(0.12, 0.12, H, 16, 40); const base = g.attributes.position.array.slice();
        const col = mesh(g, M(C.steel)); s.add(col);
        s.add(box(1.4, 0.2, 1.4, M(C.concrete), 0, -H / 2 - 0.1, 0));
        const top = box(0.8, 0.12, 0.8, M(C.dark), 0, H / 2 + 0.06, 0); s.add(top);
        const ar = arrow(V3(0, -1, 0), V3(0, H / 2 + 1.8, 0), 1.6, C.red); s.add(ar);
        return { parts: { "Column": [col], "Load arrow": [ar] },
          update(dt, p) {
            const pos = g.attributes.position, a = p.P < 100 ? 0.02 * p.P / (100 - p.P + 1) : 0.9 + 0.1 * Math.sin(Date.now() / 300);
            for (let i = 0; i < pos.count; i++) { const y = base[i * 3 + 1], u = (y + H / 2) / H; const sh = p.mode === 1 ? Math.sin(Math.PI * u) : p.mode === 2 ? (1 - Math.cos(2 * Math.PI * u)) / 2 : 1 - Math.cos(Math.PI * u / 2); pos.setX(i, base[i * 3] + a * sh); }
            pos.needsUpdate = true; g.computeVertexNormals();
            const tx = p.mode === 3 ? a : p.mode === 2 ? 0 : 0; top.position.x = tx; ar.position.x = tx;
            const K = [1, 0.5, 2][p.mode - 1]; return `Effective length L<sub>e</sub> = ${K}L · P<sub>cr</sub> = π²EI/(${K}L)² · ${p.P >= 100 ? "BUCKLED" : "stable"}`;
          } };
      } });

    add({ id: "portal", name: "Portal frame sway", field: "civil", ch: [16, 18, 19], icon: "🏠", cam: [0, 3, 10],
      desc: "A fixed-base portal frame under a horizontal wind load at eaves level. The rigid joints transfer moment between beam and columns, so the frame resists sway by bending; deflection is exaggerated. Indeterminate frames like this are solved with slope-deflection or stiffness methods.",
      params: [{ k: "H", label: "Wind load H (kN)", min: 0, max: 50, step: 1, v: 20 }],
      parts: [["Columns", "Fixed at the base, bend in double curvature."], ["Rafter / beam", "Rigidly connected at the knees."]],
      build(s) {
        const mk = () => { const g = new THREE.CylinderGeometry(0.1, 0.1, 4, 12, 30); return [g, g.attributes.position.array.slice()]; };
        const [g1, b1] = mk(), [g2, b2] = mk(); const c1 = mesh(g1, M(C.steel), -3, 2, 0), c2 = mesh(g2, M(C.steel), 3, 2, 0); s.add(c1, c2);
        const beam = box(6.2, 0.25, 0.25, M(C.steel), 0, 4, 0); s.add(beam);
        s.add(box(8, 0.1, 2, M(C.concrete), 0, -0.05, 0));
        const ar = arrow(V3(1, 0, 0), V3(-5, 4, 0), 1.5, C.teal); s.add(ar);
        return { parts: { "Columns": [c1, c2], "Rafter / beam": [beam] },
          update(dt, p) {
            const d = p.H / 50 * 0.6;
            for (const [g, b] of [[g1, b1], [g2, b2]]) { const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const u = (b[i * 3 + 1] + 2) / 4; pos.setX(i, b[i * 3] + d * (3 * u * u - 2 * u ** 3)); } pos.needsUpdate = true; g.computeVertexNormals(); }
            beam.position.x = d; ar.position.x = -5 + d; ar.setLength(0.4 + p.H / 30, 0.3, 0.2);
            return `Each column takes H/2 = ${(p.H / 2).toFixed(1)} kN shear · base moment ≈ Hh/4 = ${(p.H * 4 / 4).toFixed(1)} kN·m (fixed base, rigid beam)`;
          } };
      } });

    add({ id: "rcbeam", name: "Reinforced concrete beam", field: "civil", ch: [19, 20], icon: "🧱", cam: [5, 2, 6],
      desc: "A reinforced concrete beam shown see-through. Concrete is strong in compression but weak in tension, so steel bars sit near the bottom (tension face). Links (stirrups) resist shear and hold the bars in place. Cover protects the steel from fire and corrosion.",
      params: [{ k: "bars", label: "Number of tension bars", min: 2, max: 5, step: 1, v: 3 }],
      parts: [["Concrete", "Carries compression above the neutral axis."], ["Tension bars", "Main longitudinal reinforcement."], ["Links", "Shear reinforcement."], ["Top bars", "Hanger bars that hold the links."]],
      build(s) {
        const conc = box(5, 1.2, 0.6, M(C.concrete, { transparent: true, opacity: 0.25, depthWrite: false, metalness: 0 })); s.add(conc);
        let bars = [], key = 0; const topb = [-0.18, 0.18].map(z => { const b = cyl(0.04, 0.04, 4.9, M(C.copper), 0, 0.48, z); b.rotation.z = Math.PI / 2; s.add(b); return b; });
        const links = []; for (let i = 0; i < 17; i++) { const g = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.02, 1.0, 0.42)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: C.gold })); l.position.x = -2.4 + i * 0.3; s.add(l); links.push(l); }
        return { parts: { "Concrete": [conc], "Tension bars": () => bars, "Links": links, "Top bars": topb },
          update(dt, p) { if (key === p.bars) return null; key = p.bars; bars.forEach(b => s.remove(b)); bars = []; for (let i = 0; i < p.bars; i++) { const z = -0.2 + (p.bars === 1 ? 0.2 : 0.4 * i / (p.bars - 1)); const b = cyl(0.07, 0.07, 4.9, M(C.copper), 0, -0.45, z); b.rotation.z = Math.PI / 2; s.add(b); bars.push(b); } const As = p.bars * Math.PI * 10 * 10; return `${p.bars} H20 bars: A<sub>s</sub> = ${Math.round(As)} mm² · M<sub>Rd</sub> ≈ 0.87 f<sub>yk</sub> A<sub>s</sub> z ≈ ${(0.87 * 500 * As * 495 / 1e6).toFixed(0)} kN·m for d = 550 mm, z ≈ 0.9d`; } };
      } });

    // ---------------------------------------------------------------- electrical
    add({ id: "resistor", name: "Resistor and colour code", field: "elec", ch: [21, 22, 24], icon: "🟫", cam: [0, 1.5, 5],
      desc: "A through-hole carbon-film resistor. The first two bands are digits, the third is the multiplier and the fourth the tolerance. Change the value to see the bands update.",
      params: [{ k: "d1", label: "1st digit", min: 1, max: 9, step: 1, v: 4 }, { k: "d2", label: "2nd digit", min: 0, max: 9, step: 1, v: 7 }, { k: "m", label: "Multiplier (10^n)", min: 0, max: 6, step: 1, v: 3 }],
      parts: [["Body", "Ceramic core with a carbon film."], ["Bands", "Digit, digit, multiplier, tolerance."], ["Leads", "Tinned copper wire."]],
      build(s) {
        const COL = [0x111111, 0x7a4a1a, 0xd02020, 0xff8c1a, 0xf5e31a, 0x2a9d2a, 0x2a5bd7, 0x8a2be2, 0x888888, 0xffffff];
        const body = mesh(new THREE.CapsuleGeometry(0.35, 1.4, 8, 24), M(0xd9c39a, { metalness: 0 })); body.rotation.z = Math.PI / 2; s.add(body);
        const leads = [-1, 1].map(sg => { const l = cyl(0.03, 0.03, 1.4, M(C.steel), sg * 1.75, 0, 0); l.rotation.z = Math.PI / 2; s.add(l); return l; });
        const bands = [-0.5, -0.25, 0, 0.55].map(x => { const b = cyl(0.37, 0.37, 0.12, M(0x111111, { metalness: 0 }), x, 0, 0); b.rotation.z = Math.PI / 2; s.add(b); return b; });
        bands[3].material = M(0xd4af37, { metalness: 0.8 });
        return { parts: { "Body": [body], "Bands": bands, "Leads": leads },
          update(dt, p) { [p.d1, p.d2, p.m].forEach((v, i) => bands[i].material.color.setHex(COL[v])); const R = (p.d1 * 10 + p.d2) * 10 ** p.m; const f = R >= 1e6 ? (R / 1e6) + " MΩ" : R >= 1e3 ? (R / 1e3) + " kΩ" : R + " Ω"; return `${f} ±5% (gold)`; } };
      } });

    add({ id: "capacitor", name: "Parallel-plate capacitor", field: "elec", ch: [33, 36], icon: "🔋", cam: [4, 2, 5],
      desc: "Two plates separated by a dielectric. Charging moves electrons from one plate to the other, creating an electric field between them (arrows). C = ε₀ε<sub>r</sub>A/d: bigger plates, a smaller gap or a better dielectric all increase capacitance.",
      params: [{ k: "d", label: "Gap d (mm)", min: 0.5, max: 3, step: 0.1, v: 1.5 }, { k: "er", label: "Dielectric ε_r", min: 1, max: 10, step: 0.5, v: 4 }, { k: "V", label: "Voltage (V)", min: 0, max: 12, step: 0.5, v: 9 }],
      parts: [["Plates", "Conducting plates of area A."], ["Dielectric", "Insulator that raises C."], ["Field lines", "E = V/d between the plates."]],
      build(s) {
        const p1 = box(2.4, 0.06, 2.4, M(C.red), 0, 0.75, 0), p2 = box(2.4, 0.06, 2.4, M(C.blue), 0, -0.75, 0); s.add(p1, p2);
        const di = box(2.3, 1.4, 2.3, glass(C.violet)); s.add(di);
        const fl = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const a = arrow(V3(0, -1, 0), V3(-1 + i * 0.5, 0.7, -1 + j * 0.5), 1.4, C.gold); s.add(a); fl.push(a); }
        const ch = []; for (let i = 0; i < 24; i++) { const sgn = i % 2 ? 1 : -1; const c = sph(0.05, M(sgn > 0 ? C.red : C.blue, { emissive: sgn > 0 ? C.red : C.blue }), -1.1 + (i >> 1) * 0.2, sgn * 0.82, 1.15); s.add(c); ch.push(c); }
        return { parts: { "Plates": [p1, p2], "Dielectric": [di], "Field lines": fl },
          update(dt, p) {
            const h = p.d / 1.5 * 0.75; p1.position.y = h; p2.position.y = -h; di.scale.y = (2 * h - 0.1) / 1.4; di.material.opacity = 0.05 + p.er / 40;
            fl.forEach(a => { a.position.y = h - 0.05; a.setLength(2 * h - 0.1, 0.2, 0.1); a.visible = p.V > 0; });
            ch.forEach((c, i) => { c.position.y = (i % 2 ? 1 : -1) * (h + 0.07); c.visible = (i >> 1) < Math.round(12 * p.V / 12); });
            const Cf = 8.854e-12 * p.er * 0.01 / (p.d / 1000); return `For A = 100 cm²: C = ${(Cf * 1e12).toFixed(0)} pF · Q = CV = ${(Cf * p.V * 1e9).toFixed(2)} nC · E = V/d = ${(p.V / p.d).toFixed(1)} kV/m`;
          } };
      } });

    add({ id: "solenoid", name: "Solenoid and magnetic field", field: "elec", ch: [34, 35], icon: "🧲", cam: [0, 3, 7],
      desc: "A coil carrying current makes a magnetic field like a bar magnet's: strong and uniform inside, closing round the outside. B = μ₀nI inside. An iron core multiplies the field, which is how relays, solenoid valves and inductors work. The dots show current flow.",
      params: [{ k: "I", label: "Current I (A)", min: 0, max: 5, step: 0.1, v: 2 }, { k: "core", label: "Iron core (0 off, 1 on)", min: 0, max: 1, step: 1, v: 0 }],
      parts: [["Coil", "Insulated copper wire."], ["Core", "Soft iron concentrates the flux."], ["Field lines", "Out of N, into S."]],
      build(s) {
        const coil = spring(0.6, 0.06, 14, 3.2, M(C.copper, { metalness: 0.8 })); coil.rotation.z = -Math.PI / 2; coil.position.x = -1.6; s.add(coil);
        const core = cyl(0.45, 0.45, 3.8, M(C.dark, { metalness: 0.7 })); core.rotation.z = Math.PI / 2; s.add(core);
        const lines = [], L0 = []; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const pts = []; for (let i = 0; i <= 64; i++) { const t = i / 64 * Math.PI * 2; const R = 1.3 + 0.35 * (k % 3); pts.push(V3(2.6 * Math.cos(t) * (1 + 0.1 * (k % 3)), R * Math.sin(t) * Math.cos(a) * 1.2 + 0, R * Math.sin(t) * Math.sin(a) * 1.2)); } const l = line(pts, C.teal); s.add(l); lines.push(l); }
        const dots = []; for (let i = 0; i < 30; i++) { const d = sph(0.05, M(C.gold, { emissive: C.gold }), 0, 0, 0); d.userData.u = i / 30; s.add(d); dots.push(d); }
        const N = sph(0.14, M(C.red), 1.9, 0, 0), S = sph(0.14, M(C.blue), -1.9, 0, 0); s.add(N, S);
        return { parts: { "Coil": [coil], "Core": [core], "Field lines": lines },
          update(dt, p) {
            core.visible = !!p.core; const B = 4e-7 * Math.PI * (14 / 0.32) * p.I * (p.core ? 1000 : 1);
            lines.forEach(l => { l.material.opacity = Math.min(1, 0.15 + p.I / 3 * (p.core ? 1.5 : 0.7)); l.material.transparent = true; });
            dots.forEach(d => { d.userData.u = (d.userData.u + dt * p.I * 0.05) % 1; const t = d.userData.u * 14 * Math.PI * 2; d.position.set(-1.6 + d.userData.u * 3.2, 0.6 * Math.cos(t), 0.6 * Math.sin(t)); d.visible = p.I > 0; });
            return `n = 14 turns over 32 cm · B = μ₀μ<sub>r</sub>nI ≈ ${B >= 0.01 ? B.toFixed(3) + " T" : (B * 1000).toFixed(3) + " mT"}${p.core ? " (μ<sub>r</sub> ≈ 1000)" : ""}`;
          } };
      } });

    add({ id: "circuit", name: "Series and parallel circuit", field: "elec", ch: [25, 26, 27], icon: "💡", cam: [0, 5, 6],
      desc: "A battery with two lamps. In series the same current flows through both and the voltage divides; in parallel each lamp gets the full voltage and the currents add. Dot speed shows current; lamp brightness shows power.",
      params: [{ k: "mode", label: "0 series · 1 parallel", min: 0, max: 1, step: 1, v: 0 }, { k: "V", label: "Battery (V)", min: 1, max: 12, step: 0.5, v: 6 }],
      parts: [["Battery", "EMF source."], ["Lamps", "Each 12 Ω."], ["Current", "Moving charge (conventional direction)."]],
      build(s) {
        const bat = group(cyl(0.3, 0.3, 1, M(C.dark), 0, 0, 0), cyl(0.1, 0.1, 0.15, M(C.steel), 0, 0.57, 0)); bat.rotation.z = Math.PI / 2; bat.position.set(-2.5, 0.3, 0); s.add(bat);
        const lampA = sph(0.3, M(0xfff3b0, { emissive: 0xffd34d, emissiveIntensity: 0, transparent: true, opacity: 0.85 }), 0, 0.3, -1.5), lampB = lampA.clone(); lampB.material = lampA.material.clone(); s.add(lampA, lampB);
        let wires = [], path = [], dots = [];
        let mode = -1;
        const build2 = m => {
          wires.forEach(w => s.remove(w)); dots.forEach(d => s.remove(d)); wires = []; dots = [];
          const P = (x, z) => V3(x, 0.3, z);
          path = m === 0 ? [P(-2.5, 0), P(-2.5, -1.5), P(0, -1.5), P(2.5, -1.5), P(2.5, 1.5), P(0, 1.5), P(-2.5, 1.5), P(-2.5, 0)] : [P(-2.5, 0), P(-2.5, -1.5), P(0, -1.5), P(2.5, -1.5), P(2.5, 1.5), P(-2.5, 1.5), P(-2.5, 0)];
          lampA.position.set(0, 0.3, -1.5); lampB.position.set(m === 0 ? 0 : 0, 0.3, m === 0 ? 1.5 : 0);
          for (let i = 0; i < path.length - 1; i++) { const w = rod(path[i], path[i + 1], 0.03, M(C.copper)); s.add(w); wires.push(w); }
          if (m === 1) { const w1 = rod(P(-1.2, -1.5), P(-1.2, 0), 0.03, M(C.copper)), w2 = rod(P(1.2, -1.5), P(1.2, 0), 0.03, M(C.copper)), w3 = rod(P(-1.2, 0), P(1.2, 0), 0.03, M(C.copper)); s.add(w1, w2, w3); wires.push(w1, w2, w3); }
          const curve = new THREE.CurvePath(); for (let i = 0; i < path.length - 1; i++) curve.add(new THREE.LineCurve3(path[i], path[i + 1])); wires.curve = curve;
          for (let i = 0; i < 40; i++) { const d = sph(0.05, M(C.gold, { emissive: C.gold }), 0, 0, 0); d.userData.u = i / 40; s.add(d); dots.push(d); }
        };
        return { parts: { "Battery": [bat], "Lamps": [lampA, lampB], "Current": () => dots },
          update(dt, p) {
            if (mode !== p.mode) { mode = p.mode; build2(mode); }
            const R = 12, I = mode === 0 ? p.V / (2 * R) : 2 * p.V / R, Pl = mode === 0 ? (p.V / 2) ** 2 / R : p.V * p.V / R;
            [lampA, lampB].forEach(l => l.material.emissiveIntensity = Pl / 4);
            dots.forEach(d => { d.userData.u = (d.userData.u + dt * I * 0.15) % 1; { const q = wires.curve.getPointAt(Math.min(0.999, d.userData.u)); if (q) d.position.copy(q); } });
            return mode === 0 ? `Series: R<sub>total</sub> = 24 Ω, I = ${I.toFixed(2)} A, each lamp ${(p.V / 2).toFixed(1)} V, ${Pl.toFixed(2)} W` : `Parallel: R<sub>total</sub> = 6 Ω, I = ${I.toFixed(2)} A total, each lamp ${p.V} V, ${Pl.toFixed(2)} W`;
          } };
      } });

    add({ id: "transformer", name: "Transformer", field: "elec", ch: [34, 31], icon: "🔌", cam: [0, 3, 7],
      desc: "Two coils on a laminated iron core. Alternating current in the primary makes a changing flux that links the secondary and induces a voltage. V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>. It only works with AC (a changing field).",
      params: [{ k: "np", label: "Primary turns", min: 4, max: 20, step: 1, v: 16 }, { k: "ns", label: "Secondary turns", min: 2, max: 20, step: 1, v: 4 }, { k: "Vp", label: "Primary (V rms)", min: 12, max: 240, step: 12, v: 240 }],
      parts: [["Core", "Laminated to cut eddy currents."], ["Primary", "Input coil."], ["Secondary", "Output coil."], ["Flux path", "Alternating magnetic flux."]],
      build(s) {
        const cm = M(C.dark, { metalness: 0.7 });
        const core = group(box(0.5, 3, 0.5, cm, -1.5, 0, 0), box(0.5, 3, 0.5, cm, 1.5, 0, 0), box(3.5, 0.5, 0.5, cm, 0, 1.25, 0), box(3.5, 0.5, 0.5, cm, 0, -1.25, 0)); s.add(core);
        let pc, sc, key = "";
        const flux = []; for (let i = 0; i < 24; i++) { const d = sph(0.06, M(C.teal, { emissive: C.teal }), 0, 0, 0); d.userData.u = i / 24; s.add(d); flux.push(d); }
        const loop = new THREE.CatmullRomCurve3([V3(-1.5, -1.25, 0.3), V3(-1.5, 1.25, 0.3), V3(1.5, 1.25, 0.3), V3(1.5, -1.25, 0.3)], true, "catmullrom", 0);
        const st = { t: 0 };
        return { parts: { "Core": [core], "Primary": () => [pc], "Secondary": () => [sc], "Flux path": flux },
          update(dt, p) {
            const k = p.np + "/" + p.ns; if (k !== key) { key = k; if (pc) s.remove(pc, sc); pc = spring(0.42, 0.05, p.np, 2, M(C.copper, { metalness: 0.8 })); pc.position.set(-1.5, -1, 0); sc = spring(0.42, 0.05, p.ns, 2, M(C.red, { metalness: 0.6 })); sc.position.set(1.5, -1, 0); s.add(pc, sc); }
            st.t += dt; const ph = Math.sin(st.t * 3);
            flux.forEach(d => { d.userData.u = (d.userData.u + dt * 0.2 * ph + 1) % 1; d.position.copy(loop.getPointAt(d.userData.u)); });
            return `V<sub>s</sub> = V<sub>p</sub> × N<sub>s</sub>/N<sub>p</sub> = ${(p.Vp * p.ns / p.np).toFixed(1)} V (${p.ns < p.np ? "step-down" : p.ns > p.np ? "step-up" : "isolation"})`;
          } };
      } });

    add({ id: "cell", name: "Lead-acid cell cutaway", field: "elec", ch: [31], icon: "🔋", cam: [4, 3, 5],
      desc: "One cell of a lead-acid battery: lead dioxide positive plates and spongy lead negative plates in sulphuric acid, kept apart by separators. Each cell gives about 2.1 V, so a 12 V battery has six cells in series. Plates in parallel raise the capacity (A·h), not the voltage.",
      params: [{ k: "cells", label: "Cells in series", min: 1, max: 6, step: 1, v: 6 }],
      parts: [["Positive plates (PbO₂)", "Brown."], ["Negative plates (Pb)", "Grey."], ["Electrolyte", "Dilute sulphuric acid."], ["Case", "Polypropylene."]],
      build(s) {
        let cellsG = [], key = 0;
        return { parts: { "Positive plates (PbO₂)": () => cellsG.flatMap(g => g.userData.pos), "Negative plates (Pb)": () => cellsG.flatMap(g => g.userData.neg), "Electrolyte": () => cellsG.map(g => g.userData.el), "Case": () => cellsG.map(g => g.userData.case) },
          update(dt, p) {
            if (key === p.cells) return null; key = p.cells; cellsG.forEach(g => s.remove(g)); cellsG = [];
            for (let c = 0; c < p.cells; c++) { const g = new THREE.Group(); g.position.x = (c - (p.cells - 1) / 2) * 1.1; const cs = box(1, 2, 1.6, glass(C.white)); const el = box(0.95, 1.6, 1.55, M(C.blue, { transparent: true, opacity: 0.15, depthWrite: false })); el.position.y = -0.15; g.add(cs, el); g.userData = { pos: [], neg: [], el, case: cs }; for (let k = 0; k < 5; k++) { const pl = box(0.85, 1.4, 0.04, M(k % 2 ? 0x6b3e1e : 0x8a8f99), 0, -0.2, -0.6 + k * 0.3); g.add(pl); (k % 2 ? g.userData.pos : g.userData.neg).push(pl); } s.add(g); cellsG.push(g); }
            return `${p.cells} × 2.1 V = ${(p.cells * 2.1).toFixed(1)} V nominal`;
          } };
      } });

    // ---------------------------------------------------------------- robotics
    add({ id: "arm2r", name: "2R planar robot arm", field: "robo", ch: [38, 40, 41, 42], icon: "🦾", cam: [0, 1, 8],
      desc: "A two-link planar arm. Forward kinematics: x = L₁cosθ₁ + L₂cos(θ₁+θ₂), y = L₁sinθ₁ + L₂sin(θ₁+θ₂). The gold trace is the path of the end-effector; the workspace is the ring between |L₁−L₂| and L₁+L₂. When θ₂ = 0 or 180° the arm is at a singularity.",
      params: [{ k: "t1", label: "θ₁ (°)", min: -180, max: 180, step: 1, v: 30 }, { k: "t2", label: "θ₂ (°)", min: -170, max: 170, step: 1, v: 60 }, { k: "auto", label: "Animate (0/1)", min: 0, max: 1, step: 1, v: 1 }],
      parts: [["Link 1", "Length 2 units."], ["Link 2", "Length 1.5 units."], ["Joints", "Revolute (R) joints."], ["Workspace", "Reachable ring."]],
      build(s) {
        const L1 = 2, L2 = 1.5;
        const ring = mesh(new THREE.RingGeometry(L1 - L2, L1 + L2, 64), M(C.teal, { transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false })); s.add(ring);
        const j1 = new THREE.Group(); s.add(j1); const l1 = box(L1, 0.22, 0.22, M(C.orange), L1 / 2, 0, 0); j1.add(l1, cyl(0.2, 0.2, 0.35, M(C.dark)).rotateX(Math.PI / 2));
        const j2 = new THREE.Group(); j2.position.x = L1; j1.add(j2); const l2 = box(L2, 0.18, 0.18, M(C.blue), L2 / 2, 0, 0.12); j2.add(l2, cyl(0.17, 0.17, 0.45, M(C.dark)).rotateX(Math.PI / 2));
        const ee = sph(0.12, M(C.gold, { emissive: C.gold }), L2, 0, 0.12); j2.add(ee);
        s.add(box(0.8, 0.3, 0.8, M(C.dark), 0, -0.35, 0).rotateX(Math.PI / 2));
        const trail = [], tl = line([V3(0, 0, 0), V3(0, 0, 0)], C.gold); s.add(tl);
        const st = { t: 0 };
        return { parts: { "Link 1": [l1], "Link 2": [l2], "Joints": [j1.children[1], j2.children[1]], "Workspace": [ring] },
          update(dt, p) {
            st.t += dt; let a = p.t1, b = p.t2; if (p.auto) { a = 60 * Math.sin(st.t * 0.7) + 20; b = 70 * Math.sin(st.t * 1.1) + 40; }
            j1.rotation.z = THREE.MathUtils.degToRad(a); j2.rotation.z = THREE.MathUtils.degToRad(b);
            const r = THREE.MathUtils.degToRad, x = L1 * Math.cos(r(a)) + L2 * Math.cos(r(a + b)), y = L1 * Math.sin(r(a)) + L2 * Math.sin(r(a + b));
            trail.push(V3(x, y, 0.12)); if (trail.length > 300) trail.shift(); tl.geometry.dispose(); tl.geometry = new THREE.BufferGeometry().setFromPoints(trail);
            const det = L1 * L2 * Math.sin(r(b));
            return `θ₁ = ${a.toFixed(0)}°, θ₂ = ${b.toFixed(0)}° → (x, y) = (${x.toFixed(2)}, ${y.toFixed(2)}) · det J = L₁L₂sinθ₂ = ${det.toFixed(2)}${Math.abs(det) < 0.2 ? " (near singular)" : ""}`;
          } };
      } });

    add({ id: "arm6", name: "6-axis industrial arm", field: "robo", ch: [37, 38, 40, 44], icon: "🤖", cam: [6, 5, 6],
      desc: "A six-revolute-joint serial arm (6R), the common industrial layout: waist, shoulder, elbow, then a spherical wrist of three intersecting axes. Six joints give six degrees of freedom: any position and orientation in the workspace. Move each joint to see the chain.",
      params: [1, 2, 3, 4, 5, 6].map((i, k) => ({ k: "q" + i, label: `Joint ${i} (°)`, min: -170, max: 170, step: 1, v: [20, -30, 60, 0, 40, 0][k] })),
      parts: [["Base and waist (J1)", "Rotates about the vertical."], ["Upper arm (J2)", "Shoulder pitch."], ["Forearm (J3)", "Elbow pitch."], ["Wrist (J4–J6)", "Three intersecting axes."], ["Gripper", "End-effector."]],
      build(s) {
        const m1 = M(C.orange), m2 = M(C.dark);
        s.add(cyl(0.9, 1.0, 0.4, m2, 0, 0.2, 0));
        const J1 = new THREE.Group(); J1.position.y = 0.4; s.add(J1); J1.add(cyl(0.6, 0.6, 0.8, m1, 0, 0.4, 0));
        const J2 = new THREE.Group(); J2.position.y = 1.0; J1.add(J2); J2.add(cyl(0.35, 0.35, 0.9, m2).rotateX(Math.PI / 2)); J2.add(box(0.45, 2.4, 0.45, m1, 0, 1.2, 0));
        const J3 = new THREE.Group(); J3.position.y = 2.4; J2.add(J3); J3.add(cyl(0.3, 0.3, 0.8, m2).rotateX(Math.PI / 2)); J3.add(box(0.36, 0.36, 2.0, m1, 0, 0, 1.0));
        const J4 = new THREE.Group(); J4.position.z = 2.0; J3.add(J4); J4.add(cyl(0.22, 0.22, 0.4, m2).rotateX(Math.PI / 2));
        const J5 = new THREE.Group(); J5.position.z = 0.25; J4.add(J5); J5.add(sph(0.22, m2));
        const J6 = new THREE.Group(); J6.position.z = 0.25; J5.add(J6); J6.add(cyl(0.18, 0.18, 0.2, M(C.steel)).rotateX(Math.PI / 2));
        const g1 = box(0.08, 0.1, 0.45, M(C.steel), 0.15, 0, 0.3), g2 = box(0.08, 0.1, 0.45, M(C.steel), -0.15, 0, 0.3); J6.add(g1, g2);
        const ax = new THREE.AxesHelper(0.7); ax.position.z = 0.5; J6.add(ax);
        return { parts: { "Base and waist (J1)": [J1.children[0]], "Upper arm (J2)": [J2.children[1]], "Forearm (J3)": [J3.children[1]], "Wrist (J4–J6)": [J4.children[0], J5.children[0], J6.children[0]], "Gripper": [g1, g2] },
          update(dt, p) { const r = THREE.MathUtils.degToRad; J1.rotation.y = r(p.q1); J2.rotation.x = r(p.q2); J3.rotation.x = r(p.q3); J4.rotation.z = r(p.q4); J5.rotation.x = r(p.q5); J6.rotation.z = r(p.q6); const w = new THREE.Vector3(); J6.getWorldPosition(w); return `End-effector at (${w.x.toFixed(2)}, ${w.y.toFixed(2)}, ${w.z.toFixed(2)}) · Grübler: 6 links + ground, 6 R joints → 6 DoF`; } };
      } });

    add({ id: "frames", name: "Rotation and coordinate frames", field: "robo", ch: [39, 40], icon: "🧭", cam: [4, 3, 5],
      desc: "A fixed frame {s} (thin axes) and a body frame {b} (thick, coloured x red, y green, z blue). Rotate about each axis to build R = Rot(z,α)·Rot(y,β)·Rot(x,γ). The columns of R are the body axes written in the fixed frame. Translation p places the origin of {b}.",
      params: [{ k: "a", label: "Yaw α about z (°)", min: -180, max: 180, step: 1, v: 30 }, { k: "b", label: "Pitch β about y (°)", min: -90, max: 90, step: 1, v: 20 }, { k: "g", label: "Roll γ about x (°)", min: -180, max: 180, step: 1, v: 0 }, { k: "px", label: "p_x", min: -2, max: 2, step: 0.1, v: 1 }],
      parts: [["Fixed frame {s}", "World axes."], ["Body frame {b}", "Attached to the moving body."], ["Body", "A block fixed in {b}."]],
      build(s) {
        const fs = new THREE.AxesHelper(2.5); s.add(fs);
        const B = new THREE.Group(); s.add(B);
        const ax = (d, c) => { const a = arrow(d, V3(0, 0, 0), 1.6, c); a.line.material.linewidth = 3; return a; };
        B.add(ax(V3(1, 0, 0), C.red), ax(V3(0, 1, 0), C.green), ax(V3(0, 0, 1), C.blue));
        const body = box(1, 0.5, 0.3, M(C.violet, { transparent: true, opacity: 0.6 })); B.add(body);
        return { parts: { "Fixed frame {s}": [fs], "Body frame {b}": B.children.slice(0, 3), "Body": [body] },
          update(dt, p) {
            const r = THREE.MathUtils.degToRad; B.rotation.set(0, 0, 0); B.quaternion.setFromEuler(new THREE.Euler(r(p.g), r(p.b), r(p.a), "ZYX")); B.position.set(p.px, 0, 0); B.updateMatrix();
            const e = B.matrix.elements, f = v => (Math.abs(v) < 5e-3 ? 0 : v).toFixed(2);
            // three.js stores Y-up; show R in the model's own axes
            return `R = [[${f(e[0])}, ${f(e[4])}, ${f(e[8])}], [${f(e[1])}, ${f(e[5])}, ${f(e[9])}], [${f(e[2])}, ${f(e[6])}, ${f(e[10])}]] · p = (${p.px}, 0, 0)`;
          } };
      } });

    add({ id: "diffdrive", name: "Differential-drive robot", field: "robo", ch: [49, 45], icon: "🚗", cam: [0, 7, 6],
      desc: "Two driven wheels and a castor. Equal wheel speeds drive straight; unequal speeds turn. v = r(ω<sub>R</sub>+ω<sub>L</sub>)/2 and ω = r(ω<sub>R</sub>−ω<sub>L</sub>)/d. It cannot move sideways: a nonholonomic constraint.",
      params: [{ k: "wl", label: "Left wheel ω_L (rad/s)", min: -6, max: 6, step: 0.5, v: 4 }, { k: "wr", label: "Right wheel ω_R (rad/s)", min: -6, max: 6, step: 0.5, v: 5 }],
      parts: [["Chassis", "Carries battery and electronics."], ["Drive wheels", "Independently driven."], ["Castor", "Passive support."], ["Path", "Odometry trace."]],
      build(s) {
        s.add(mesh(new THREE.PlaneGeometry(14, 14).rotateX(-Math.PI / 2), M(0x20252f, { metalness: 0 })));
        const bot = new THREE.Group(); s.add(bot);
        const ch = cyl(0.6, 0.6, 0.25, M(C.teal), 0, 0.3, 0); bot.add(ch); bot.add(box(0.3, 0.1, 0.1, M(C.gold), 0.45, 0.45, 0));
        const wl = cyl(0.25, 0.25, 0.1, M(C.black), 0, 0.25, -0.7), wr = cyl(0.25, 0.25, 0.1, M(C.black), 0, 0.25, 0.7); wl.rotation.x = wr.rotation.x = Math.PI / 2; bot.add(wl, wr);
        const cs = sph(0.1, M(C.steel), -0.45, 0.1, 0); bot.add(cs);
        const trail = [], tl = line([V3(0, 0, 0), V3(0, 0, 0)], C.gold); s.add(tl);
        const st = { x: 0, z: 0, th: 0 }; const r = 0.25, d = 1.4;
        return { parts: { "Chassis": [ch], "Drive wheels": [wl, wr], "Castor": [cs], "Path": [tl] },
          update(dt, p) {
            const v = r * (p.wr + p.wl) / 2, w = r * (p.wr - p.wl) / d;
            st.th += w * dt; st.x += v * Math.cos(st.th) * dt; st.z -= v * Math.sin(st.th) * dt;
            if (Math.hypot(st.x, st.z) > 6.5) { st.x = 0; st.z = 0; trail.length = 0; }
            bot.position.set(st.x, 0, st.z); bot.rotation.y = st.th; wl.rotation.y = 0; wl.rotateY(0);
            trail.push(V3(st.x, 0.02, st.z)); if (trail.length > 600) trail.shift(); tl.geometry.dispose(); tl.geometry = new THREE.BufferGeometry().setFromPoints(trail);
            const R = Math.abs(w) < 1e-6 ? Infinity : v / w;
            return `v = ${v.toFixed(2)} m/s · ω = ${w.toFixed(2)} rad/s · turn radius ${isFinite(R) ? Math.abs(R).toFixed(2) + " m" : "∞ (straight)"}`;
          } };
      } });

    add({ id: "fourbar", name: "Four-bar linkage", field: "robo", ch: [38, 43], icon: "🔗", cam: [0, 1, 8],
      desc: "The simplest closed chain: ground, crank, coupler and rocker joined by four revolute joints. Grübler gives 3(4−1−4) + 4 = 1 degree of freedom, so one motor drives it. Grashof's rule (s + l ≤ p + q) says whether the crank can turn fully.",
      params: [{ k: "c", label: "Coupler length", min: 2.2, max: 4, step: 0.1, v: 3 }, { k: "spd", label: "Speed", min: 0, max: 3, step: 0.1, v: 1 }],
      parts: [["Crank", "Driven link."], ["Coupler", "Floating link; the gold point traces a coupler curve."], ["Rocker", "Oscillates."], ["Ground", "Fixed link."]],
      build(s, p0) {
        const A = [-1.5, 0], D = [1.5, 0], a = 1, b = 2.5;
        const g = rod(V3(...A, 0), V3(...D, 0), 0.06, M(C.dark)); s.add(g);
        const cr = rod(V3(0, 0, 0), V3(0, 1, 0), 0.08, M(C.orange)), co = rod(V3(0, 0, 0), V3(0, 1, 0), 0.07, M(C.blue)), ro = rod(V3(0, 0, 0), V3(0, 1, 0), 0.08, M(C.green)); s.add(cr, co, ro);
        const pt = sph(0.1, M(C.gold, { emissive: C.gold }), 0, 0, 0); s.add(pt);
        const trail = [], tl = line([V3(0, 0, 0), V3(0, 0, 0)], C.gold); s.add(tl);
        [A, D].forEach(q => s.add(sph(0.12, M(C.steel), q[0], q[1], 0)));
        const st = { t: 0 }; let lastc = p0.c;
        return { parts: { "Crank": [cr], "Coupler": [co, pt], "Rocker": [ro], "Ground": [g] },
          update(dt, p) {
            if (p.c !== lastc) { trail.length = 0; lastc = p.c; }
            st.t += dt * p.spd; const B = [A[0] + a * Math.cos(st.t), A[1] + a * Math.sin(st.t)];
            const Cc = circ2(B, p.c, D, b, (u, v) => u[1] > v[1]);
            setRod(cr, V3(...A, 0), V3(...B, 0)); setRod(co, V3(...B, 0), V3(...Cc, 0)); setRod(ro, V3(...D, 0), V3(...Cc, 0));
            const mid = V3((B[0] + Cc[0]) / 2, (B[1] + Cc[1]) / 2, 0), n = V3(-(Cc[1] - B[1]), Cc[0] - B[0], 0).normalize().multiplyScalar(0.8); pt.position.copy(mid.add(n));
            trail.push(pt.position.clone()); if (trail.length > 400) trail.shift(); tl.geometry.dispose(); tl.geometry = new THREE.BufferGeometry().setFromPoints(trail);
            const Ls = [3, a, p.c, b].sort((x, y) => x - y); return `Links: ground 3, crank 1, coupler ${p.c}, rocker 2.5 · Grashof: s + l = ${(Ls[0] + Ls[3]).toFixed(1)} ${Ls[0] + Ls[3] <= Ls[1] + Ls[2] ? "≤" : ">"} p + q = ${(Ls[1] + Ls[2]).toFixed(1)}`;
          } };
      } });

    add({ id: "gripper", name: "Two-finger gripper and friction cone", field: "robo", ch: [48], icon: "✊", cam: [3, 2, 4],
      desc: "A parallel-jaw gripper squeezing a block. Each contact can push with any force inside its friction cone, half-angle tan⁻¹μ. The grasp holds the block against gravity if the cones can together supply an upward force: here μN at each finger must exceed half the weight.",
      params: [{ k: "mu", label: "Friction μ", min: 0.1, max: 1, step: 0.05, v: 0.5 }, { k: "N", label: "Grip force N (N)", min: 0, max: 40, step: 1, v: 20 }],
      parts: [["Fingers", "Parallel jaws."], ["Object", "1.5 kg block."], ["Friction cones", "Allowed contact forces."]],
      build(s) {
        const blk = box(0.8, 0.8, 0.8, M(C.violet), 0, 0, 0); s.add(blk);
        const f1 = box(0.15, 1, 0.5, M(C.steel), -0.48, 0, 0), f2 = box(0.15, 1, 0.5, M(C.steel), 0.48, 0, 0); s.add(f1, f2, box(1.4, 0.2, 0.5, M(C.dark), 0, 0.6, 0));
        const mk = sg => { const c = mesh(new THREE.ConeGeometry(0.5, 1.2, 32, 1, true), M(C.gold, { transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false })); c.rotation.z = sg * Math.PI / 2; c.position.x = sg * -0.4 - sg * 0.6 * -1; return c; };
        const c1 = mk(-1), c2 = mk(1); c1.position.x = -0.4 + 0.6; c2.position.x = 0.4 - 0.6; s.add(c1, c2);
        const wt = arrow(V3(0, -1, 0), V3(0, -0.4, 0), 1, C.red); s.add(wt);
        return { parts: { "Fingers": [f1, f2], "Object": [blk], "Friction cones": [c1, c2] },
          update(dt, p) {
            const ang = Math.atan(p.mu); [c1, c2].forEach(c => c.scale.set(Math.tan(ang) / 0.42, 1, Math.tan(ang) / 0.42));
            const W = 1.5 * 9.81, ok = 2 * p.mu * p.N >= W; blk.position.y = ok ? 0 : -0.3 * (1 - 2 * p.mu * p.N / W); blk.material.color.setHex(ok ? C.violet : C.red);
            return `Cone half-angle ${THREE.MathUtils.radToDeg(ang).toFixed(0)}° · 2μN = ${(2 * p.mu * p.N).toFixed(1)} N vs weight ${W.toFixed(1)} N → ${ok ? "holds" : "slips"}`;
          } };
      } });

    // ---------------------------------------------------------------- CAD
    add({ id: "extrude", name: "Sketch → extrude and revolve", field: "cad", ch: [50, 51, 52, 54], icon: "📐", cam: [4, 4, 6],
      desc: "The two basic features. An extrusion sweeps a closed 2D sketch straight along its normal; a revolve spins it about an axis. Slide the amount to watch the solid grow from the sketch, just like the feature preview in SOLIDWORKS.",
      params: [{ k: "mode", label: "0 extrude · 1 revolve", min: 0, max: 1, step: 1, v: 0 }, { k: "amt", label: "Depth / angle (%)", min: 1, max: 100, step: 1, v: 70 }],
      parts: [["Sketch", "Closed profile on a plane."], ["Feature", "The solid it makes."]],
      build(s) {
        const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(2, 0); sh.lineTo(2, 0.4); sh.lineTo(0.8, 0.4); sh.lineTo(0.8, 1.6); sh.lineTo(1.4, 1.6); sh.lineTo(1.4, 2); sh.lineTo(0, 2); sh.lineTo(0, 0);
        const pts = sh.getPoints(); const sk = line(pts.map(p => V3(p.x, p.y, 0)), C.gold); s.add(sk);
        s.add(new THREE.GridHelper(6, 12, 0x3a4250, 0x2a3040));
        let solid = null, key = "";
        return { parts: { "Sketch": [sk], "Feature": () => solid ? [solid] : [] },
          update(dt, p) {
            const k = p.mode + "/" + p.amt; if (k === key) return null; key = k; if (solid) { s.remove(solid); solid.geometry.dispose(); }
            if (p.mode === 0) solid = mesh(new THREE.ExtrudeGeometry(sh, { depth: 3 * p.amt / 100, bevelEnabled: false }), M(C.blue, { transparent: true, opacity: 0.85 }));
            else solid = mesh(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q.x, q.y)), 64, 0, Math.PI * 2 * p.amt / 100), M(C.blue, { transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
            s.add(solid); return p.mode === 0 ? `Boss-Extrude, Blind, depth ${(30 * p.amt / 100).toFixed(1)} mm` : `Revolved Boss/Base, ${Math.round(3.6 * p.amt)}° about the vertical axis`;
          } };
      } });

    add({ id: "bolt", name: "Hexagonal bolt and nut", field: "cad", ch: [57, 71], icon: "🔩", cam: [3, 2, 4],
      desc: "A hex bolt modelled as in the NJIT project: a polygon sketch extruded for the head, a chamfer, a cylindrical shank and a cosmetic or modelled helical thread. Metric threads are named by diameter and pitch, e.g. M10×1.5.",
      params: [{ k: "d", label: "Nominal diameter (mm)", min: 6, max: 20, step: 2, v: 10 }, { k: "nut", label: "Nut position", min: 0, max: 1, step: 0.01, v: 0.4 }],
      parts: [["Head", "Hexagonal, across-flats ≈ 1.5d."], ["Shank and thread", "Helical thread of pitch P."], ["Nut", "Matching internal thread."]],
      build(s) {
        let g = null, key = 0, head, shank, nut, thr;
        return { parts: { "Head": () => [head], "Shank and thread": () => [shank, thr], "Nut": () => [nut] },
          update(dt, p) {
            if (key !== p.d) { key = p.d; if (g) s.remove(g); g = new THREE.Group(); s.add(g); const r = p.d / 20, P = { 6: 1, 8: 1.25, 10: 1.5, 12: 1.75, 14: 2, 16: 2, 18: 2.5, 20: 2.5 }[p.d] / 20;
              head = cyl(r * 1.7, r * 1.7, r * 1.3, M(C.steel, { metalness: 0.8 }), 0, 0, 0, 6); head.position.y = 2.2; g.add(head);
              shank = cyl(r * 0.85, r * 0.85, 3, M(C.steel, { metalness: 0.8 }), 0, 0.6, 0); g.add(shank);
              thr = spring(r * 0.9, r * 0.08, Math.round(2 / (P * 1.0)), 2, M(C.alu, { metalness: 0.8 })); thr.position.y = -0.9; g.add(thr);
              const ns = new THREE.Shape(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; (i ? ns.lineTo : ns.moveTo).call(ns, 1.7 * r * Math.cos(a), 1.7 * r * Math.sin(a)); } const hole = new THREE.Path(); hole.absarc(0, 0, r, 0, Math.PI * 2, true); ns.holes.push(hole);
              nut = mesh(new THREE.ExtrudeGeometry(ns, { depth: r * 1.6, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }), M(C.gold, { metalness: 0.8 })); nut.rotation.x = Math.PI / 2; g.add(nut); g.userData.P = P; }
            nut.position.y = -0.6 + 1.6 * p.nut; nut.rotation.z = p.nut * 30;
            return `M${p.d}×${(g.userData.P * 20).toFixed(2)} · head across flats ≈ ${(1.5 * p.d).toFixed(0)} mm · tap drill ≈ ${(p.d - g.userData.P * 20).toFixed(1)} mm`;
          } };
      } });

    add({ id: "spring", name: "Helical compression spring", field: "cad", ch: [64], icon: "🌀", cam: [3, 2, 5],
      desc: "A helix swept with a circular profile, as in the NJIT spring project. Compress it to see the pitch shrink. Spring rate k = Gd⁴/(8D³n): thicker wire or fewer coils make it stiffer.",
      params: [{ k: "n", label: "Active coils n", min: 4, max: 14, step: 1, v: 8 }, { k: "c", label: "Compression (%)", min: 0, max: 60, step: 1, v: 0 }, { k: "dw", label: "Wire diameter d (mm)", min: 1, max: 4, step: 0.5, v: 2 }],
      parts: [["Coils", "Swept circle along a helix."], ["End plates", "Squared and ground ends sit flat."]],
      build(s) {
        let sp = null, key = ""; const pl1 = cyl(1.2, 1.2, 0.08, M(C.dark), 0, -0.05, 0), pl2 = cyl(1.2, 1.2, 0.08, M(C.dark), 0, 3, 0); s.add(pl1, pl2);
        return { parts: { "Coils": () => [sp], "End plates": [pl1, pl2] },
          update(dt, p) {
            const k = p.n + "/" + p.c + "/" + p.dw; if (k === key) return null; key = k; if (sp) s.remove(sp);
            const len = 3 * (1 - p.c / 100); sp = spring(0.8, p.dw * 0.05, p.n, len, M(C.teal, { metalness: 0.8 })); s.add(sp); pl2.position.y = len + 0.05;
            const G = 79e3, D = 16, kk = G * p.dw ** 4 / (8 * D ** 3 * p.n); return `D = 16 mm, d = ${p.dw} mm, n = ${p.n}: k = Gd⁴/8D³n = ${kk.toFixed(2)} N/mm · free length 30 mm → force ${(kk * 30 * p.c / 100).toFixed(1)} N`;
          } };
      } });

    add({ id: "pulley", name: "Stepped pulley on a shaft", field: "cad", ch: [54, 55, 56, 53], icon: "🛞", cam: [4, 3, 5],
      desc: "A stepped pulley (revolved feature) keyed to a shaft and carried in bearing supports, as in the NJIT pulley, shaft and bearing support projects. The belt speed is the same on both pulleys, so speed ratio = diameter ratio.",
      params: [{ k: "step", label: "Belt on step (1–3)", min: 1, max: 3, step: 1, v: 2 }, { k: "rpm", label: "Speed", min: 0, max: 3, step: 0.1, v: 1 }],
      parts: [["Stepped pulley", "Three diameters on one hub."], ["Shaft", "With keyway."], ["Bearing supports", "Hold the shaft."], ["Belt", "V-belt."]],
      build(s) {
        const rot = new THREE.Group(); s.add(rot);
        const ds = [1.2, 0.9, 0.6]; const pul = new THREE.Group(); ds.forEach((r, i) => { const c = cyl(r, r, 0.35, M([C.blue, C.teal, C.violet][i], { metalness: 0.5 }), 0, i * 0.4 - 0.4, 0); c.rotation.x = 0; pul.add(c); }); pul.rotation.z = Math.PI / 2; rot.add(pul);
        const sh = cyl(0.15, 0.15, 4, M(C.steel, { metalness: 0.8 })); sh.rotation.z = Math.PI / 2; rot.add(sh);
        const sup = [-1.6, 1.6].map(x => { const g = group(box(0.3, 1.6, 1, M(C.dark), 0, -0.8, 0), box(0.8, 0.2, 1.4, M(C.dark), 0, -1.6, 0)); g.position.x = x; s.add(g); return g; });
        const p2 = cyl(0.9, 0.9, 0.35, M(C.alu), 0, -3.2, 0); p2.rotation.z = Math.PI / 2; s.add(p2);
        let belt = null, key = 0; const st = { t: 0 };
        return { parts: { "Stepped pulley": [pul], "Shaft": [sh], "Bearing supports": sup, "Belt": () => [belt] },
          update(dt, p) {
            if (key !== p.step) { key = p.step; if (belt) s.remove(belt); const r = ds[p.step - 1], x = (p.step - 1) * 0.4 - 0.4; p2.position.x = x; const curve = new THREE.CatmullRomCurve3([V3(x, r, 0), V3(x, 0, r + 0.02), V3(x, -r, 0), V3(x, -3.2 - 0.9, 0), V3(x, -3.2, 0.92), V3(x, -3.2 + 0.9, 0), V3(x, 0, -r - 0.02)], true); belt = mesh(new THREE.TubeGeometry(curve, 100, 0.06, 8, true), M(C.black)); s.add(belt); }
            st.t += dt * p.rpm * 3; rot.rotation.x = st.t; p2.rotation.x = st.t * ds[p.step - 1] / 0.9;
            return `Driven speed = driver × ${ds[p.step - 1] * 50}/${0.9 * 50} = ×${(ds[p.step - 1] / 0.9).toFixed(2)}`;
          } };
      } });

    add({ id: "jansen", name: "Jansen walking mechanism", field: "cad", ch: [75, 43], icon: "🦿", cam: [0, -0.5, 9],
      desc: "Theo Jansen's linkage, the NJIT motion-study project: one crank drives eleven bars per leg and the foot traces a flat-bottomed path, so the body moves level. Two legs, 180° out of phase, are shown mirrored about the crank.",
      params: [{ k: "spd", label: "Crank speed", min: 0, max: 3, step: 0.1, v: 1 }],
      parts: [["Crank", "The only driven link (m = 15)."], ["Leg links", "Rigid bars pinned together."], ["Foot path", "Flat stance, raised swing."]],
      build(s) {
        const k = 1 / 30, A = [-38, -7.8];
        const legs = [1, -1].map(side => { const bars = []; for (let i = 0; i < 11; i++) { const b = rod(V3(0, 0, 0), V3(0, 1, 0), 0.05, M(i < 2 ? C.orange : C.steel)); s.add(b); bars.push(b); } const foot = sph(0.09, M(C.gold, { emissive: C.gold }), 0, 0, 0); s.add(foot); const tr = [], tl = line([V3(0, 0, 0), V3(0, 0, 0)], C.gold); s.add(tl); return { side, bars, foot, tr, tl }; });
        const crank = rod(V3(0, 0, 0), V3(0, 1, 0), 0.07, M(C.red)); s.add(crank);
        s.add(sph(0.12, M(C.dark), 0, 0, 0), sph(0.12, M(C.dark), A[0] * k, A[1] * k, 0), sph(0.12, M(C.dark), -A[0] * k, A[1] * k, 0));
        const st = { t: 0 };
        return { parts: { "Crank": [crank], "Leg links": legs.flatMap(l => l.bars), "Foot path": legs.map(l => l.tl) },
          update(dt, p) {
            st.t += dt * p.spd * 2;
            const Cr = [15 * Math.cos(st.t), 15 * Math.sin(st.t)];
            setRod(crank, V3(0, 0, 0.1), V3(Cr[0] * k, Cr[1] * k, 0.1));
            for (const L of legs) {
              const sg = L.side, Ap = [sg * A[0], A[1]], z = sg * 0.2;
              const Cm = [sg * Cr[0], Cr[1]].map((v, i) => i === 0 ? v : v); const Cx = sg === 1 ? Cr : [-Cr[0] * -1 * -1, Cr[1]];
              const X = [Cr[0] * sg, Cr[1]]; // mirror the whole linkage
              const mir = q => [q[0] * sg, q[1]];
              const Cq = mir(Cr), Am = A;
              const D = circ2(sg === 1 ? Cr : [-Cr[0], Cr[1]], 50, Am, 41.5, (u, v) => u[1] > v[1]);
              const E = circ2(sg === 1 ? Cr : [-Cr[0], Cr[1]], 61.9, Am, 39.3, (u, v) => u[1] < v[1]);
              const F = circ2(Am, 40.1, D, 55.8, (u, v) => u[0] < v[0]);
              const G = circ2(F, 39.4, E, 36.7, (u, v) => u[0] < v[0]);
              const H = circ2(G, 65.7, E, 49, (u, v) => u[1] < v[1]);
              const crs = sg === 1 ? Cr : [-Cr[0], Cr[1]];
              const P3 = q => V3(mir(q)[0] * k, q[1] * k, z);
              const pairs = [[crs, D], [crs, E], [Am, D], [Am, E], [Am, F], [D, F], [F, G], [E, G], [G, H], [E, H], [Am, Am]];
              pairs.forEach((pr, i) => { if (i === 10) { L.bars[i].visible = false; return; } setRod(L.bars[i], P3(pr[0]), P3(pr[1])); });
              L.foot.position.copy(P3(H)); L.tr.push(P3(H)); if (L.tr.length > 240) L.tr.shift(); L.tl.geometry.dispose(); L.tl.geometry = new THREE.BufferGeometry().setFromPoints(L.tr);
            }
            return "Crank m = 15, links a–l from Jansen's 'holy numbers' (a = 38, b = 41.5, … l = 7.8)";
          } };
      } });

    add({ id: "drone", name: "Quadcopter drone assembly", field: "cad", ch: [69, 70, 72], icon: "🚁", cam: [4, 3, 4],
      desc: "The NJIT drone assembly: a central body, four arm sub-assemblies with motors and propellers. Adjacent propellers spin in opposite directions so their reaction torques cancel. Use explode to separate the sub-assemblies, as in an exploded view.",
      params: [{ k: "explode", label: "Explode (%)", min: 0, max: 100, step: 1, v: 0 }, { k: "rpm", label: "Prop speed", min: 0, max: 3, step: 0.1, v: 1.5 }],
      parts: [["Body", "Main plate and battery."], ["Arm sub-assemblies", "Arms with motor mounts."], ["Motors", "Brushless outrunners."], ["Propellers", "CW and CCW pairs."]],
      build(s) {
        const body = group(box(1.2, 0.2, 1.2, M(C.dark)), box(0.8, 0.3, 0.5, M(C.orange), 0, 0.25, 0)); s.add(body);
        const arms = [], motors = [], props = [];
        for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, g = new THREE.Group(); g.rotation.y = a; s.add(g); const arm = box(1.8, 0.1, 0.18, M(C.steel), 1.3, 0, 0); g.add(arm); arms.push(arm); const mo = cyl(0.18, 0.18, 0.25, M(C.red), 2.15, 0.15, 0); g.add(mo); motors.push(mo); const pr = new THREE.Group(); pr.position.set(2.15, 0.32, 0); pr.add(box(1.3, 0.02, 0.12, M(C.black)), box(0.12, 0.02, 1.3, M(C.black, { transparent: true, opacity: 0 }))); g.add(pr); props.push(pr); g.userData = { arm, mo, pr }; }
        const st = { t: 0 };
        return { parts: { "Body": [body], "Arm sub-assemblies": arms, "Motors": motors, "Propellers": props },
          update(dt, p) {
            st.t += dt * p.rpm * 15; const e = p.explode / 100;
            props.forEach((pr, i) => { pr.rotation.y = (i % 2 ? 1 : -1) * st.t; pr.position.y = 0.32 + e * 1.2; });
            motors.forEach(m => m.position.y = 0.15 + e * 0.6); arms.forEach(a => a.position.x = 1.3 + e * 0.8);
            props.forEach(pr => pr.position.x = 2.15 + e * 0.8); motors.forEach(m => m.position.x = 2.15 + e * 0.8);
            return e > 0 ? "Exploded view: body → arms → motors → propellers" : "Props 1 and 3 spin one way, 2 and 4 the other: net yaw torque zero in a hover";
          } };
      } });

    add({ id: "housing", name: "Shelled housing with draft", field: "cad", ch: [63, 58, 77], icon: "📦", cam: [4, 4, 5],
      desc: "A housing made with Extrude, Fillet and Shell, as in the NJIT reinforced housing. Shell removes the inside to a uniform wall thickness, leaving one face open. Draft angles on the walls let a moulded part release from the tool.",
      params: [{ k: "t", label: "Wall thickness (mm)", min: 1, max: 6, step: 0.5, v: 2 }, { k: "draft", label: "Draft (°)", min: 0, max: 8, step: 0.5, v: 2 }],
      parts: [["Outer body", "Extruded and filleted."], ["Ribs", "Stiffen the walls."]],
      build(s) {
        let g = null, key = ""; let outer, ribs = [];
        return { parts: { "Outer body": () => [outer], "Ribs": () => ribs },
          update(dt, p) {
            const k = p.t + "/" + p.draft; if (k === key) return null; key = k; if (g) s.remove(g); g = new THREE.Group(); s.add(g);
            const W = 3, D = 2, H = 1.2, t = p.t / 10, dr = Math.tan(THREE.MathUtils.degToRad(p.draft)) * H;
            const mkShape = (w, d) => { const sh = new THREE.Shape(); const r = 0.25; sh.moveTo(-w / 2 + r, -d / 2); sh.lineTo(w / 2 - r, -d / 2); sh.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r); sh.lineTo(w / 2, d / 2 - r); sh.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2); sh.lineTo(-w / 2 + r, d / 2); sh.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); sh.lineTo(-w / 2, -d / 2 + r); sh.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2); return sh; };
            const sh = mkShape(W, D); const hole = mkShape(W - 2 * t, D - 2 * t); sh.holes.push(new THREE.Path(hole.getPoints()));
            const geo = new THREE.ExtrudeGeometry(sh, { depth: H, bevelEnabled: false, curveSegments: 8 }); geo.rotateX(-Math.PI / 2);
            const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); const sc = 1 - (y / H) * dr / (W / 2); pos.setX(i, pos.getX(i) * sc); pos.setZ(i, pos.getZ(i) * (1 - (y / H) * dr / (D / 2))); } geo.computeVertexNormals();
            outer = mesh(geo, M(C.blue, { metalness: 0.2, side: THREE.DoubleSide })); g.add(outer);
            const base = mesh(new THREE.ExtrudeGeometry(mkShape(W, D), { depth: t, bevelEnabled: false }).rotateX(-Math.PI / 2), M(C.blue, { metalness: 0.2 })); g.add(base);
            ribs = [-0.6, 0, 0.6].map(x => box(0.06, H * 0.7, D - 2 * t, M(C.teal), x, H * 0.35, 0)); ribs.forEach(r => g.add(r));
            return `Shell ${p.t} mm, draft ${p.draft}° (≥1–2° is typical for injection moulding)`;
          } };
      } });

    add({ id: "hook", name: "Lifting hook (FEA colours)", field: "cad", ch: [66, 17], icon: "🪝", cam: [0, 0, 6],
      desc: "A lifting hook like the NJIT project, with simulated von Mises stress colours: red at the inside of the curve, where bending and direct stress add. A static study needs material, fixtures (the shank), loads (the sling) and a mesh.",
      params: [{ k: "F", label: "Load (kN)", min: 0, max: 50, step: 1, v: 20 }],
      parts: [["Shank", "Fixed in the study."], ["Hook", "Curved beam: highest stress on the inner face."]],
      build(s) {
        const g = new THREE.TorusGeometry(1, 0.28, 24, 80, Math.PI * 1.5); const cols = new Float32Array(g.attributes.position.count * 3); g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
        const hook = mesh(g, M(0xffffff, { vertexColors: true })); hook.rotation.z = Math.PI / 2; s.add(hook);
        const shank = cyl(0.25, 0.25, 1.8, M(C.steel), -1, 0.9 + 0.0, 0); shank.position.set(0, 1.9, 0); s.add(shank);
        const tip = sph(0.28, M(C.steel), 0, 0, 0); s.add(tip);
        const ar = arrow(V3(0, -1, 0), V3(0, -0.4, 0), 1, C.gold); s.add(ar);
        let lastF = -1;
        return { parts: { "Shank": [shank], "Hook": [hook] },
          update(dt, p) {
            if (p.F === lastF) return null; lastF = p.F; const pos = g.attributes.position, v = new THREE.Vector3();
            for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const r = Math.hypot(v.x, v.y), ang = Math.atan2(v.y, v.x); const inner = (1.28 - r) / 0.56; const bend = Math.sin(Math.min(Math.PI, Math.max(0, ang + 0.2))); const val = (0.15 + 0.85 * inner * (0.4 + 0.6 * bend)) * p.F / 40; const c = colorScale(val); cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
            g.attributes.color.needsUpdate = true; ar.setLength(0.3 + p.F / 50, 0.25, 0.15);
            return `Peak von Mises ≈ ${(p.F * 6.5).toFixed(0)} MPa on the inner face (illustrative) · factor of safety vs 350 MPa yield = ${p.F ? (350 / (p.F * 6.5)).toFixed(2) : "∞"}`;
          } };
      } });

    // ------------------------------------------------------------------ viewer
    const FIELD = { mech: ["⚙️", "Mechanical & Aerospace"], civil: ["🏗️", "Civil & Structural"], elec: ["⚡", "Electrical & Electronics"], robo: ["🤖", "Robotics"], cad: ["📐", "CAD"] };
    const open = (el, m) => {
      el.innerHTML = "";
      const wrap = el.createDiv({ cls: "e3-view" });
      const stage = wrap.createDiv({ cls: "e3-stage" });
      const side = wrap.createDiv({ cls: "e3-side" });
      const W = () => stage.clientWidth || 600, H = () => stage.clientHeight || 420;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setSize(W(), H()); renderer.shadowMap.enabled = true;
      stage.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(42, W() / H(), 0.05, 200); cam.position.set(...(m.cam || [5, 3, 6]));
      const ctl = new OrbitControls(cam, renderer.domElement); ctl.enableDamping = true; ctl.target.set(0, 0, 0);
      scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x20242c, 1.4));
      const dl = new THREE.DirectionalLight(0xffffff, 2.2); dl.position.set(5, 8, 6); dl.castShadow = true; scene.add(dl);
      const fill = new THREE.DirectionalLight(0x88aaff, 0.6); fill.position.set(-6, 2, -4); scene.add(fill);
      const root = new THREE.Group(); scene.add(root);
      const P = Object.fromEntries((m.params || []).map(q => [q.k, q.v]));
      const inst = m.build(root, P);
      // centre the model
      const bb = new THREE.Box3().setFromObject(root); const ctr = bb.getCenter(new THREE.Vector3()); if (isFinite(ctr.x)) ctl.target.copy(ctr);
      side.innerHTML = `<div class="e3-k">${FIELD[m.field][0]} ${FIELD[m.field][1]} · ch ${m.ch.join(", ")}</div><div class="e3-t">${esc(m.name)}</div><div class="e3-d">${m.desc}</div>`;
      const read = side.createDiv({ cls: "e3-read" });
      const ps = side.createDiv({ cls: "e3-params" });
      for (const q of m.params || []) {
        const row = ps.createDiv({ cls: "e3-p" });
        row.innerHTML = `<label>${esc(q.label)} <b>${q.v}</b></label>`;
        const r = row.createEl("input", { attr: { type: "range", min: q.min, max: q.max, step: q.step } }); r.value = q.v;
        r.oninput = () => { P[q.k] = Number(r.value); row.querySelector("b").textContent = r.value; };
      }
      const pl = side.createDiv({ cls: "e3-parts" }); pl.createDiv({ cls: "e3-k", text: "Parts · tap to highlight" });
      let hl = null;
      for (const [nm, tx] of m.parts || []) {
        const b = pl.createDiv({ cls: "e3-part" }); b.innerHTML = `<b>${esc(nm)}</b><span>${esc(tx)}</span>`;
        b.onclick = () => {
          const was = hl === nm; hl = was ? null : nm;
          pl.querySelectorAll(".e3-part").forEach(x => x.classList.toggle("is-on", !was && x === b));
          root.traverse(o => { if (o.material && o.material.emissive && o.userData._em != null) { o.material.emissive.setHex(o.userData._em); o.material.emissiveIntensity = o.userData._ei; delete o.userData._em; } });
          if (!was) { let objs = inst.parts && inst.parts[nm]; if (typeof objs === "function") objs = objs(); (objs || []).forEach(ob => ob && ob.traverse(o => { if (o.material && o.material.emissive) { if (!o.material.userData.cloned) { o.material = o.material.clone(); o.material.userData.cloned = 1; } o.userData._em = o.material.emissive.getHex(); o.userData._ei = o.material.emissiveIntensity; o.material.emissive.setHex(0xf5c542); o.material.emissiveIntensity = 0.55; } })); }
        };
      }
      const tools = side.createDiv({ cls: "e3-tools" });
      const reset = tools.createEl("button", { cls: "ot-btn", text: "↺ Reset view" }); reset.onclick = () => { cam.position.set(...(m.cam || [5, 3, 6])); ctl.target.copy(ctr); };
      const pause = tools.createEl("button", { cls: "ot-btn", text: "⏸ Pause" }); let paused = false; pause.onclick = () => { paused = !paused; pause.textContent = paused ? "▶ Play" : "⏸ Pause"; };
      const chl = tools.createEl("button", { cls: "ot-btn", text: `Chapter ${m.ch[0]} →` }); chl.onclick = () => app.workspace.openLinkText(`${String(m.ch[0]).padStart(2, "0")} Source Notes`, "", false);
      let last = performance.now(), live = true, vis = true, txt = "";
      const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; }); io.observe(stage);
      const ro = new ResizeObserver(() => { renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); }); ro.observe(stage);
      const loop = now => {
        if (!live) return;
        if (!document.body.contains(stage)) { live = false; renderer.dispose(); io.disconnect(); ro.disconnect(); return; }
        requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (!vis) return;
        if (!paused && inst.update) { const t = inst.update(dt, P); if (t && t !== txt) { txt = t; read.innerHTML = t; } }
        ctl.update(); renderer.render(scene, cam);
      };
      requestAnimationFrame(loop);
      return { stop: () => { live = false; } };
    };
    window.erE3D = { L, open, FIELD };
  }
  const E = window.erE3D;
  const box = dv.container.createDiv({ cls: "e3" });
  if (inp.strip) {
    const ms = E.L.filter(m => m.ch.includes(inp.ch));
    if (!ms.length) { box.remove(); } else {
      const row = box.createDiv({ cls: "e3-strip" }); row.createSpan({ cls: "e3-sl", text: "3D for this chapter" });
      const view = box.createDiv();
      let cur = null;
      for (const m of ms) { const c = row.createEl("button", { cls: "e3-chip" }); c.innerHTML = `<span>${m.icon}</span>${esc(m.name)}`; c.onclick = () => { row.querySelectorAll(".e3-chip").forEach(x => x.classList.toggle("is-on", x === c && cur !== m)); if (cur === m) { view.innerHTML = ""; cur = null; return; } cur = m; E.open(view, m); }; }
    }
  } else if (inp.id) {
    const m = E.L.find(x => x.id === inp.id); if (m) E.open(box, m);
  } else {
    let f = localStorage.getItem("er-e3-f") || "all";
    const bar = box.createDiv({ cls: "ot-panel ot-row e3-bar" });
    const view = box.createDiv({ cls: "e3-main" });
    const grid = box.createDiv({ cls: "e3-grid" });
    let curId = localStorage.getItem("er-e3-m") || E.L[0].id;
    const show = id => { curId = id; localStorage.setItem("er-e3-m", id); E.open(view, E.L.find(m => m.id === id) || E.L[0]); drawGrid(); view.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
    const drawBar = () => { bar.innerHTML = ""; for (const k of ["all", ...Object.keys(E.FIELD)]) { const b = bar.createEl("button", { cls: "ot-chip" + (f === k ? " is-on" : "") }); b.innerHTML = k === "all" ? `All <span>${E.L.length}</span>` : `${E.FIELD[k][0]} ${E.FIELD[k][1].split(" ")[0]} <span>${E.L.filter(m => m.field === k).length}</span>`; b.onclick = () => { f = k; localStorage.setItem("er-e3-f", k); drawBar(); drawGrid(); }; } };
    const drawGrid = () => { grid.innerHTML = ""; for (const m of E.L.filter(m => f === "all" || m.field === f)) { const t = grid.createDiv({ cls: "e3-tile" + (m.id === curId ? " is-on" : "") }); t.innerHTML = `<span class="e3-ic">${m.icon}</span><div><b>${esc(m.name)}</b><small>${E.FIELD[m.field][1]} · ch ${m.ch.join(", ")}</small></div>`; t.onclick = () => show(m.id); } };
    drawBar(); show(curId);
  }
}
