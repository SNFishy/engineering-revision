// Airframe & Aircraft Systems trainers (FAA Aviation Maintenance Technician Handbook: Airframe, FAA-H-8083-31B).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  const QSTRUCT = [
    ["The five major stresses on aircraft structure are tension, compression, torsion, bending and…", "shear", "fatigue", "creep", "corrosion", "Bending is a mix of tension and compression."],
    ["A monocoque fuselage carries loads mainly in its…", "skin", "longerons", "trusses", "floor beams", "Semi-monocoque adds stringers, longerons and formers."],
    ["Stringers and longerons run…", "lengthwise along the fuselage", "around the fuselage", "spanwise in the wing", "vertically", "Formers and bulkheads run around it."],
    ["The main spanwise members of a wing are the…", "spars", "ribs", "stringers", "formers", "Ribs give the aerofoil shape and pass loads to the spars."],
    ["A wing with internal bracing and no external struts is…", "cantilever", "semi-cantilever", "monocoque", "truss", "Struts make it semi-cantilever."],
    ["The empennage is the…", "tail section", "engine mount", "landing gear", "cockpit", "Fin, rudder, stabiliser and elevator."],
    ["Station numbers locate points along the fuselage measured from the…", "datum", "nose wheel", "wing root", "firewall", "Butt lines measure left/right, water lines up/down."],
    ["A nacelle is a…", "streamlined enclosure for an engine", "control surface", "fuel tank", "landing gear door", "Its firewall separates the engine from the airframe."],
    ["Primary flight controls are…", "ailerons, elevator and rudder", "flaps and slats", "spoilers and trim tabs", "speed brakes", "Secondary controls include flaps, slats, spoilers and tabs."],
    ["Ailerons control movement about the…", "longitudinal axis (roll)", "lateral axis (pitch)", "vertical axis (yaw)", "datum", "The elevator controls pitch and the rudder yaw."],
  ];
  const QRIG = [
    ["Dihedral improves…", "lateral (roll) stability", "pitch stability", "yaw control", "stall speed", "A sideslip raises the low wing's angle of attack."],
    ["A trim tab moves…", "opposite to the control surface it trims", "the same way as the surface", "only on the ground", "with the flaps", "Its air load holds the main surface deflected."],
    ["Adverse yaw is caused by…", "extra drag on the down-going aileron's wing", "the rudder", "the propeller", "the flaps", "Differential or Frise ailerons reduce it."],
    ["Wing washout means the tip has…", "a lower angle of incidence than the root", "a higher angle than the root", "more camber", "no ailerons", "So the root stalls first and ailerons keep working."],
    ["Cable tension in control systems is checked with a…", "tensiometer", "manometer", "micrometer", "torque wrench", "Temperature affects the correct tension."],
    ["Helicopter collective pitch changes…", "the pitch of all main rotor blades together", "the tail rotor only", "cyclic tilt", "engine speed only", "Cyclic tilts the rotor disc."],
    ["Dissymmetry of lift in forward flight is corrected by…", "blade flapping", "a bigger engine", "the tail rotor", "trim tabs", "The advancing blade flaps up, cutting its angle of attack."],
    ["Torque reaction in a single-rotor helicopter is countered by the…", "tail rotor (anti-torque)", "collective", "main rotor brake", "skids", "Pedals change tail-rotor pitch."],
  ];
  const QFAB = [
    ["Most modern fabric-covered aircraft use…", "polyester fabric", "cotton", "linen", "silk", "Polyester doesn't rot and is approved in STC processes."],
    ["Fabric strength is checked with a…", "punch tester", "dye penetrant", "eddy current probe", "borescope", "Fabric below 70% of new strength must be replaced."],
    ["Polyester fabric is tautened by…", "heat shrinking with an iron", "water", "nitrate dope only", "stretching by hand", "Calibrated irons shrink it to tension."],
    ["Rib stitching attaches fabric to the…", "wing ribs", "spars", "fuselage formers", "ailerons only", "It keeps the fabric from ballooning in flight."],
    ["Fabric must be protected from…", "ultraviolet light", "cold", "humidity only", "vibration", "UV degrades fabric; aluminium-pigmented coats block it."],
  ];
  const QMETAL = [
    ["2024-T3 aluminium is commonly used for…", "fuselage skins", "engine exhausts", "firewalls", "landing gear axles", "Strong and fatigue-resistant; often Alclad."],
    ["Alclad is aluminium alloy with a…", "thin pure-aluminium coating for corrosion protection", "steel core", "paint layer", "titanium coating", "The pure layer is anodic to the core."],
    ["The 'AD' rivet (2117-T4) is popular because it…", "can be driven as received, without heat treatment", "is the strongest rivet", "is made of steel", "needs icebox storage", "DD (2024) rivets must be kept cold."],
    ["Rivet edge distance is normally at least…", "2 × the rivet diameter", "1 × the diameter", "4 × the diameter", "half the diameter", "Minimum pitch is usually 3D."],
    ["A bend allowance accounts for…", "the length of metal in the bend", "the springback", "the material hardness", "the rivet length", "BA = (π/180)(R + ½T)θ."],
    ["Setback is the distance from the mold line to the…", "bend tangent line", "rivet line", "edge", "neutral axis", "For 90° bends SB = R + T."],
    ["Relief holes at intersecting bends prevent…", "cracking", "corrosion", "rivet failure", "galvanic action", "They stop stress concentrating at the corner."],
    ["A Cherrymax is an example of a…", "blind rivet", "solid rivet", "Hi-Lok", "screw", "Used where only one side can be reached."],
  ];
  const QWELD = [
    ["The hottest part of an oxy-acetylene flame is the…", "tip of the inner cone", "outer envelope", "base of the torch", "feather", "About 3100 °C to 3500 °C."],
    ["A neutral flame has…", "equal oxygen and acetylene", "excess acetylene", "excess oxygen", "no oxygen", "Used for most welding."],
    ["TIG welding uses a…", "non-consumable tungsten electrode with inert gas", "consumable flux-coated rod", "oxy-acetylene flame", "laser", "Gas Tungsten Arc Welding, good for aluminium and stainless."],
    ["Acetylene should not be used above…", "15 psi", "100 psi", "1 psi", "200 psi", "It becomes unstable at higher pressures."],
    ["Brazing differs from welding because the…", "base metal is not melted", "filler is steel", "temperature is lower than soldering", "joint is mechanical", "Filler melts above 800 °F but below the base metal's melting point."],
  ];
  const QWOOD = [
    ["The standard wood for aircraft structures is…", "Sitka spruce", "oak", "balsa", "pine", "It sets the reference for strength and weight."],
    ["Maximum slope of grain allowed in aircraft spruce is about…", "1 in 15", "1 in 2", "1 in 100", "1 in 5", "Steeper slope weakens the wood."],
    ["A scarf joint is used to…", "splice wood with a long tapered glue joint", "join metal to wood", "attach fabric", "drain water", "Typical slope 10–12 : 1."],
    ["Dry rot and decay in wood show up as…", "soft, discoloured or crumbling wood", "hard shiny spots", "green paint", "loose rivets", "Probe suspect areas."],
  ];
  const QCOMP = [
    ["A composite consists of a…", "fibre reinforcement in a matrix", "metal alloy", "single material", "foam only", "Fibres carry load; the matrix binds and transfers it."],
    ["Carbon fibre in contact with aluminium causes…", "galvanic corrosion of the aluminium", "the carbon to rust", "nothing", "stronger joints", "Use an isolating fibreglass ply or sealant."],
    ["The tap test detects…", "delamination and disbonds", "cracks in steel", "fuel leaks", "paint thickness", "A dull sound means separation."],
    ["Prepreg materials are…", "fibres already impregnated with resin", "dry fibres", "metal sheets", "foams", "They are stored frozen to slow curing."],
    ["Honeycomb sandwich structures give…", "high stiffness for low weight", "high weight", "low stiffness", "fire protection only", "Thin skins far apart on a light core."],
    ["Warp direction of a fabric runs…", "parallel to the selvage edge", "across the roll", "at 45°", "randomly", "Fill (weft) fibres run across it."],
    ["Vacuum bagging during a repair…", "applies even pressure while the resin cures", "removes paint", "cools the part", "tests for leaks only", "It also draws out air and excess resin."],
  ];
  const QPAINT = [
    ["Before painting aluminium, the surface is usually treated with…", "conversion coating (e.g. Alodine) and primer", "oil", "wax", "water only", "Improves adhesion and corrosion resistance."],
    ["Zinc chromate and epoxy primers are used to…", "inhibit corrosion", "add colour", "polish", "remove old paint", "Primer is the corrosion-protection layer."],
    ["Orange peel in a paint finish is caused by…", "poor atomisation or wrong gun distance", "too much primer", "cold metal only", "sanding", "Adjust pressure, distance and thinning."],
    ["Registration marks (N-numbers) must be…", "a minimum height set by the regulations", "any size", "on the wings only", "removed for flight", "Generally at least 12 in on most aircraft."],
  ];
  const QELEC = [
    ["Aircraft DC generators and alternators are controlled by a…", "voltage regulator", "fuse", "circuit breaker", "battery", "It varies field current to hold voltage."],
    ["A circuit breaker protects…", "the wiring from overheating", "the pilot", "the battery from discharge", "the generator brushes", "It trips on overcurrent and can be reset."],
    ["Wire size is chosen to limit…", "voltage drop and heating", "colour", "weight only", "cost only", "Charts give allowable length for each gauge and current."],
    ["A larger AWG number means a…", "thinner wire", "thicker wire", "longer wire", "shielded wire", "AWG 10 is thicker than AWG 20."],
    ["Bonding jumpers are fitted to…", "give a low-resistance electrical path between parts", "hold panels on", "carry fuel", "insulate parts", "They reduce static and radio noise and help lightning protection."],
    ["Nickel-cadmium batteries can suffer…", "thermal runaway", "sulphation only", "no faults", "freezing at 20 °C", "High charging current and heat feed each other."],
    ["An inverter converts…", "DC to AC", "AC to DC", "AC to higher AC", "mechanical to electrical", "A rectifier does AC to DC."],
  ];
  const QINSTR = [
    ["The pitot-static system feeds the…", "airspeed indicator, altimeter and VSI", "fuel gauge", "tachometer", "compass", "Only the ASI uses pitot pressure."],
    ["An altimeter is an aneroid barometer that measures…", "static pressure", "dynamic pressure", "temperature", "airspeed", "Set to local pressure (QNH) for altitude."],
    ["A blocked static port with a clear pitot makes the altimeter…", "freeze at one reading", "read too high always", "read zero", "spin", "Static pressure is trapped."],
    ["Gyroscopic instruments rely on…", "rigidity in space and precession", "magnetism", "pressure difference", "centrifugal force only", "Attitude and heading indicators use rigidity; turn coordinators use precession."],
    ["The magnetic compass shows errors from…", "variation and deviation", "humidity", "pitot pressure", "the gyro", "A compass correction card covers deviation."],
    ["A thermocouple measures temperature from…", "the voltage at a junction of two dissimilar metals", "resistance change in a liquid", "pressure", "light", "Used for EGT and CHT."],
    ["Glass cockpit displays use an AHRS, which replaces…", "mechanical gyros", "the pitot tube", "the engine", "the battery", "Solid-state sensors give attitude and heading."],
  ];
  const QNAV = [
    ["VOR stations transmit in the…", "VHF band (108–117.95 MHz)", "HF band", "UHF band only", "LF band", "Line-of-sight range."],
    ["An ILS localiser gives…", "lateral guidance to the runway centreline", "vertical guidance", "distance", "weather", "The glideslope gives vertical guidance."],
    ["A transponder replies to…", "secondary surveillance radar interrogations", "VOR signals", "GPS satellites", "ATIS", "It sends the squawk code and altitude."],
    ["An ELT transmits on…", "406 MHz (and 121.5 MHz homing)", "118 MHz", "1090 MHz", "2 MHz", "Emergency locator transmitter."],
    ["ADS-B Out broadcasts the aircraft's…", "GPS position, altitude and velocity", "fuel quantity", "engine data", "weather radar image", "Received by ATC and other aircraft."],
    ["Antennas should be mounted with a good…", "ground plane", "paint finish", "fuel line nearby", "heat source", "Usually the aircraft skin."],
  ];
  const QHYD = [
    ["Pascal's law in hydraulics means pressure is…", "transmitted equally in all directions", "lost in pipes", "multiplied by flow", "only felt at the pump", "F = pA lets small forces lift big loads."],
    ["Most transport-aircraft hydraulic fluid is…", "phosphate-ester (e.g. Skydrol)", "mineral oil (red)", "water", "vegetable oil", "Fire-resistant but attacks some paints and seals."],
    ["Mixing hydraulic fluid types can…", "damage seals", "improve performance", "have no effect", "cool the system", "Seals are matched to a fluid type."],
    ["An accumulator…", "stores fluid under pressure and damps surges", "filters the fluid", "cools the fluid", "drains the system", "Usually a gas-charged bladder or piston."],
    ["A relief valve…", "limits maximum system pressure", "sets flow direction", "stores fluid", "measures pressure", "It protects the system from overpressure."],
    ["A check valve allows flow…", "in one direction only", "in both directions", "only at high pressure", "only when hot", "Also called a non-return valve."],
    ["An engine-driven hydraulic pump that varies its output to hold pressure is a…", "variable-displacement pump", "gear pump", "hand pump", "centrifugal pump", "Pistons change stroke via a swash plate."],
  ];
  const QGEAR = [
    ["Oleo-pneumatic shock struts absorb landing loads with…", "oil forced through an orifice and compressed nitrogen", "springs only", "rubber discs", "air only", "Oil damps; gas acts as a spring."],
    ["A shimmy damper is fitted to the…", "nose wheel steering", "main gear brakes", "tail skid", "flaps", "It stops fast oscillation of the nose wheel."],
    ["An anti-skid system…", "releases brake pressure when a wheel starts to skid", "locks the wheels", "steers the aircraft", "deploys spoilers", "It compares wheel speed with aircraft speed."],
    ["Tyre pressure should be checked…", "with the tyre cold", "right after landing", "only once a year", "with the tyre hot", "Hot tyres read high."],
    ["Fusible plugs in wheels…", "melt to release pressure if the brakes overheat", "inflate the tyre", "show tread wear", "lock the wheel", "Prevents a tyre burst."],
    ["Landing gear position is shown by…", "three green lights when down and locked", "a red light when down", "the fuel gauge", "the ASI", "Red or amber usually means in transit."],
  ];
  const QFUEL = [
    ["Avgas 100LL is dyed…", "blue", "red", "green", "clear", "Jet fuel is clear to straw coloured."],
    ["Fuel tanks are vented to…", "keep tank pressure near ambient", "cool the fuel", "drain water", "add oxygen", "A blocked vent can collapse a tank or stop fuel flow."],
    ["Water in fuel collects at the…", "lowest point (sumps)", "top of the tank", "vent", "filler cap", "Drain sumps before flight."],
    ["Fuel jettison systems let a large aircraft…", "dump fuel to reach a safe landing weight", "refuel in flight", "cool the engines", "balance the wings only", "Landing weight limits are lower than take-off limits."],
    ["Jet fuel freezing point matters because…", "fuel can gel at high altitude", "it raises octane", "it evaporates", "it changes colour", "Fuel heaters and temperature limits manage it."],
    ["A crossfeed valve allows…", "any engine to draw from any tank", "fuel dumping", "refuelling", "tank venting", "Used to balance fuel or after an engine failure."],
  ];
  const QICE = [
    ["Pneumatic de-icing boots work by…", "inflating to crack ice off the leading edge", "heating the wing", "spraying alcohol", "vibrating", "Ice is broken off and blown away."],
    ["Thermal anti-icing on jets usually uses…", "hot bleed air from the engine", "electric blankets only", "fluid", "exhaust gas", "It prevents ice from forming."],
    ["Pitot tubes are protected by…", "electric heaters", "boots", "wipers", "fluid", "Pitot heat stops the probe icing over."],
    ["Rain repellent and wipers keep…", "windshields clear", "pitot tubes clear", "engines dry", "fuel warm", "Some windows use hydrophobic coatings."],
    ["Ground de-icing fluid Type IV is designed to…", "give long holdover times before take-off", "melt ice in flight", "clean windows", "cool brakes", "It is thicker and stays on until rotation."],
  ];
  const QCABIN = [
    ["Pressurisation keeps cabin altitude at about…", "8000 ft or less", "20 000 ft", "sea level always", "35 000 ft", "The outflow valve controls cabin pressure."],
    ["The outflow valve controls…", "cabin pressure by letting air out", "oxygen flow", "temperature only", "engine power", "More closed means a lower cabin altitude."],
    ["An air-cycle machine cools air by…", "expanding it through a turbine", "freon compression", "adding water", "heating it", "The packs on jets are air-cycle machines."],
    ["Vapour-cycle air conditioning uses a…", "refrigerant, compressor, condenser and evaporator", "turbine", "bleed air only", "ram air only", "Like a domestic fridge."],
    ["Hypoxia is…", "a lack of oxygen in body tissues", "too much nitrogen", "carbon monoxide poisoning", "motion sickness", "Above 10 000–12 500 ft oxygen is needed."],
    ["Differential pressure is the difference between…", "cabin and outside pressure", "two engines", "fuel and oil", "pitot and static", "Structure limits the maximum differential."],
  ];
  const QFIRE = [
    ["Fire detection loops work by sensing a change in…", "resistance or capacitance with heat", "fuel flow", "air pressure only", "light", "Continuous-loop systems cover the whole zone."],
    ["Halon in engine fire extinguishers is being replaced because it…", "harms the ozone layer", "is too heavy", "is toxic to metal", "freezes", "Alternatives are being adopted."],
    ["A Class B fire involves…", "flammable liquids", "wood and paper", "electrical equipment", "metals", "Class C is electrical, Class D metals."],
    ["Engine fire handles typically…", "shut off fuel, hydraulics and bleed, and arm the extinguishers", "start the APU", "open the cowl", "lower the gear", "Then the bottles are discharged."],
    ["A thermal switch detector triggers when…", "a set temperature is reached at one spot", "smoke is seen", "pressure drops", "voltage rises", "Spot-type detectors."],
    ["Lavatory smoke detectors and waste-bin extinguishers are…", "required on transport aircraft", "optional", "only on cargo aircraft", "for crew only", "Required after accidents with lavatory fires."],
  ];

  ER.addTrainers("airframe", [
    { id: "af-struct", name: "Aircraft structures", desc: "Stresses, fuselage and wing parts.", gen: quiz(QSTRUCT) },
    { id: "af-rig", name: "Controls and rigging", desc: "Stability, controls, helicopters.", gen: quiz(QRIG) },
    { id: "af-fabric", name: "Fabric covering", desc: "Materials and inspection.", gen: quiz(QFAB) },
    { id: "af-metal", name: "Sheet metal and rivets", desc: "Alloys, rivets, bends.", gen: quiz(QMETAL) },
    { id: "af-bend", name: "Bend allowance", desc: "BA and setback for sheet metal.", gen() {
      const T = pick([0.020, 0.025, 0.032, 0.040, 0.050, 0.063]), R = pick([0.0625, 0.125, 0.1875, 0.25]), th = pick([45, 60, 90, 120]), k = pick(["ba", "sb"]);
      const BA = (Math.PI / 180) * (R + T / 2) * th;
      if (k === "ba" || th !== 90) return { q: `Bend allowance for ${T} in sheet, ${R} in bend radius, ${th}° bend (inches)?`, a: BA, unit: "in", tol: { abs: 0.002 }, ex: `BA = (π/180)(R + ½T)θ = 0.01745 × (${R} + ${T / 2}) × ${th} = ${fix(BA, 4)} in` };
      return { q: `Setback for a 90° bend in ${T} in sheet with a ${R} in radius (inches)?`, a: R + T, unit: "in", tol: { abs: 0.001 }, ex: `SB = K(R + T); K = 1 at 90°: ${fix(R + T, 4)} in` };
    } },
    { id: "af-rivet", name: "Rivet layout", desc: "Edge distance, pitch, number of rivets.", gen() {
      const d = pick([3, 4, 5, 6, 8]), k = pick(["ed", "pitch", "n"]);
      if (k === "ed") return { q: `Minimum edge distance for a ${d}/32 in rivet at 2D (inches)?`, a: 2 * d / 32, unit: "in", tol: { abs: 0.002 }, ex: `2 × ${d}/32 = ${fix(2 * d / 32, 4)} in` };
      if (k === "pitch") return { q: `Minimum rivet pitch for a ${d}/32 in rivet at 3D (inches)?`, a: 3 * d / 32, unit: "in", tol: { abs: 0.002 }, ex: `3 × ${d}/32 = ${fix(3 * d / 32, 4)} in` };
      const L = rf(3, 12, 1), p = 3 * d / 32, n = Math.floor((L - 4 * d / 32) / p) + 1;
      return { q: `How many ${d}/32 in rivets fit in one row along a ${L} in seam with 2D edge distance at each end and 3D pitch?`, a: n, tol: { abs: 0.1 }, ex: `Usable length ${fix(L - 4 * d / 32, 3)} in ÷ pitch ${fix(p, 4)} in → ${n - 1} gaps, so ${n} rivets.` };
    } },
    { id: "af-weld", name: "Welding", desc: "Flames, TIG, brazing.", gen: quiz(QWELD) },
    { id: "af-wood", name: "Wood structures", desc: "Spruce, grain, scarf joints.", gen: quiz(QWOOD) },
    { id: "af-comp", name: "Composites", desc: "Fibres, resins, repairs.", gen: quiz(QCOMP) },
    { id: "af-paint", name: "Painting and finishing", desc: "Primers, defects, markings.", gen: quiz(QPAINT) },
    { id: "af-elec", name: "Aircraft electrical systems", desc: "Generation, protection, wiring.", gen: quiz(QELEC) },
    { id: "af-wire", name: "Wiring calculations", desc: "Voltage drop and loads.", gen() {
      const k = pick(["drop", "load", "bus"]);
      if (k === "drop") { const I = ri(5, 60), L = ri(5, 60), r = pick([["AWG 20", 0.0101], ["AWG 16", 0.0040], ["AWG 12", 0.0016], ["AWG 10", 0.0010], ["AWG 8", 0.00064]]); const Vd = I * r[1] * L * 2; return { q: `${I} A flows ${L} ft out and ${L} ft back on ${r[0]} wire (${r[1]} Ω/ft). Voltage drop?`, a: Vd, unit: "V", ex: `V = IR = ${I} × ${r[1]} × ${2 * L} = ${sig(Vd)} V` }; }
      if (k === "load") { const V = pick([14, 28]), P = ri(20, 900); return { q: `A ${P} W load on a ${V} V bus draws what current?`, a: P / V, unit: "A", ex: `I = P/V = ${P}/${V} = ${sig(P / V)} A` }; }
      const n = ri(3, 6), loads = Array.from({ length: n }, () => ri(2, 25)); return { q: `Loads of ${loads.join(", ")} A on one bus. Total current?`, a: loads.reduce((a, b) => a + b, 0), unit: "A", ex: `Add them: ${loads.reduce((a, b) => a + b, 0)} A` };
    } },
    { id: "af-instr", name: "Aircraft instruments", desc: "Pitot-static, gyros, compass.", gen: quiz(QINSTR) },
    { id: "af-nav", name: "Communication and navigation", desc: "VOR, ILS, transponders, ELTs.", gen: quiz(QNAV) },
    { id: "af-hyd", name: "Hydraulics and pneumatics", desc: "Fluids, pumps, valves.", gen: quiz(QHYD) },
    { id: "af-hydcalc", name: "Hydraulic calculations", desc: "F = pA, and actuator volume.", gen() {
      const p = pick([1000, 1500, 3000, 5000]), d = pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), A = Math.PI * d * d / 4, k = pick(["F", "V"]);
      if (k === "F") return { q: `Force from a ${d} in bore actuator at ${p} psi (lb)?`, a: p * A, unit: "lb", ex: `F = pA = ${p} × π × ${d}²/4 = ${sig(p * A)} lb` };
      const s = rf(2, 20, 1); return { q: `Fluid volume to extend a ${d} in bore actuator by ${s} in (cubic inches)?`, a: A * s, unit: "in³", ex: `V = A × stroke = ${sig(A)} × ${s} = ${sig(A * s)} in³` };
    } },
    { id: "af-gear", name: "Landing gear", desc: "Struts, brakes, tyres.", gen: quiz(QGEAR) },
    { id: "af-fuel", name: "Fuel systems", desc: "Fuels, tanks, valves.", gen: quiz(QFUEL) },
    { id: "af-fuelcalc", name: "Fuel weight", desc: "Gallons, litres and pounds.", gen() {
      const k = pick(["avgas", "jet", "l"]);
      if (k === "avgas") { const g = ri(10, 120); return { q: `Weight of ${g} US gal of avgas at 6 lb/gal?`, a: g * 6, unit: "lb", ex: `${g} × 6 = ${g * 6} lb` }; }
      if (k === "jet") { const g = ri(100, 5000); return { q: `Weight of ${g} US gal of Jet A at 6.7 lb/gal?`, a: g * 6.7, unit: "lb", ex: `${g} × 6.7 = ${sig(g * 6.7)} lb` }; }
      const L = ri(200, 20000); return { q: `Mass of ${L} L of Jet A-1 (density 0.8 kg/L)?`, a: L * 0.8, unit: "kg", ex: `${L} × 0.8 = ${sig(L * 0.8)} kg` };
    } },
    { id: "af-ice", name: "Ice and rain protection", desc: "Boots, bleed air, heaters.", gen: quiz(QICE) },
    { id: "af-cabin", name: "Cabin environment", desc: "Pressurisation, air conditioning, oxygen.", gen: quiz(QCABIN) },
    { id: "af-fire", name: "Fire protection", desc: "Detection and extinguishing.", gen: quiz(QFIRE) },
  ]);
})();
