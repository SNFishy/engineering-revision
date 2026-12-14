// Book-based chapters: summaries written from the five free textbooks, with chapter/page references.
// FAA-H-8083-32B (Powerplant), Rajan (Intermediate Structural Analysis & Design), Kuphaldt (Lessons in Electric Circuits Vol I),
// Lynch & Park (Modern Robotics), Moon (Introduction to CAD Using SOLIDWORKS, NJIT).

ER.addNotes("mech", [
{ id: "faa-piston", title: "Piston engines: construction and power (FAA)", sub: "FAA Powerplant Handbook ch. 1, pp. 1-1 to 1-36", trainers: ["m-plank", "m-bhp", "m-displacement", "m-otto"], md: String.raw`
> [!info] Source
> FAA *Aviation Maintenance Technician Handbook: Powerplant* (FAA-H-8083-32B), chapter 1. The handbook uses US customary units (lb, ft, in, hp), so these notes do too.

## What an aircraft engine must be (pp. 1-1 to 1-3)
High power for its weight, good fuel economy, durability and reliability, smooth operation over a wide speed range, and compactness so it fits in a streamlined nacelle. Choosing a powerplant is a trade-off between all of these.

## Engine layouts (pp. 1-3 to 1-5)
| Type | Notes |
|---|---|
| Inline | cylinders in one row; small frontal area; usually liquid cooled |
| Opposed (O-type) | two banks facing each other across the crankcase; the standard light-aircraft engine; flat, low vibration, air cooled |
| V-type | two banks in a V; more power in a compact length |
| Radial | cylinders around the crankcase in one or two rows; high power, large frontal area; uses a master-and-articulated rod assembly |

## Main parts (pp. 1-5 to 1-23)
- **Crankcase**: the foundation; holds the crankshaft bearings and carries the cylinders. Accessory section drives magnetos, pumps and generators through accessory gear trains.
- **Crankshaft**: turns reciprocating motion into rotation. Counterweights balance it statically; **dynamic dampers** (pendulum weights) reduce torsional vibration from the power pulses.
- **Connecting rods**: plain rods (opposed and inline engines), fork-and-blade (V engines), master-and-articulated (radials, with knuckle pins).
- **Pistons and rings**: compression rings seal the gas; oil control rings regulate the oil film on the cylinder wall; an oil scraper ring returns excess oil to the crankcase.
- **Cylinders**: an aluminium-alloy head (with cooling fins and the valves) screwed and shrunk onto a steel barrel.
- **Valves and valve train**: camshaft (or cam ring on radials) → tappets/lifters (solid or hydraulic) → push rods → rocker arms → valves, closed by springs. Exhaust valves run hottest and are often sodium-filled for cooling.
- **Bearings**: plain bearings for most crankshaft and rod loads, ball bearings for thrust, roller bearings for heavy radial loads.
- **Propeller reduction gearing**: lets the engine run at its efficient high rpm while the propeller turns slowly enough to keep its tips subsonic.

## Operating cycles (pp. 1-25 to 1-27)
Four-stroke (intake, compression, power, exhaust), two-stroke, rotary and diesel cycles. Valve timing is set in crankshaft degrees; **valve overlap** near top centre helps scavenge exhaust gas.

## Work and horsepower (pp. 1-27 to 1-28)
Work = force × distance (ft-lb). One horsepower = **33,000 ft-lb per minute** = 550 ft-lb per second (James Watt's working horse).

## Piston displacement and compression ratio (pp. 1-28 to 1-29)
$$V_{cyl} = \tfrac{\pi}{4}d^2 \times \text{stroke}, \qquad V_{total} = V_{cyl} \times n$$
The handbook's example: a 14-cylinder engine with 5.5 in bore and 5.5 in stroke displaces about 1,829 in³.

Compression ratio = cylinder volume at bottom centre ÷ volume at top centre (140 in³ ÷ 20 in³ = 7:1). The pressure just before ignition is roughly **manifold pressure × compression ratio** (30 inHg × 7 = 210 inHg). Too high and you get **pre-ignition** (charge lights before the spark) or **detonation** (charge explodes after the spark), which can destroy an engine.

## Indicated horsepower: PLANK (p. 1-30)
$$\text{ihp} = \frac{P\,L\,A\,N\,K}{33{,}000}$$
- $P$: indicated mean effective pressure (psi)
- $L$: stroke (ft)
- $A$: piston area (in²)
- $N$: power strokes per minute per cylinder = rpm ÷ 2 for a four-stroke
- $K$: number of cylinders

## Brake horsepower and the Prony brake (pp. 1-31 to 1-32)
Torque = scale force × arm length. Work per revolution = $2\pi \times$ torque, so
$$\text{bhp} = \frac{2\pi \times \text{torque (lb-ft)} \times \text{rpm}}{33{,}000}$$
Example in the handbook: 200 lb on a 3.18 ft arm at 3,000 rpm ≈ 363 bhp. The same power can come from more torque at lower rpm or less torque at higher rpm.

**Friction horsepower** = ihp − bhp: the power lost to friction, pumping and driving accessories, about 10–15% of ihp on modern engines.

## Efficiencies (pp. 1-33 to 1-36)
- **Thermal efficiency**: power out ÷ heat energy in the fuel. Most piston engines turn only about a quarter to a third of the fuel's energy into work.
- **Mechanical efficiency** = bhp ÷ ihp (often around 90%).
- **Volumetric efficiency**: actual charge drawn in ÷ the charge that would fill the displacement at ambient conditions. Superchargers can push it above 100%.
- **Propulsive efficiency**: thrust horsepower ÷ bhp, which depends on the propeller.
`},
{ id: "faa-fuel", title: "Fuel systems and carburetion (FAA)", sub: "FAA Powerplant Handbook ch. 2, pp. 2-1 to 2-46", trainers: ["m-afr", "m-sfc", "m-venturi"], md: String.raw`
> [!info] Source
> FAA *Powerplant Handbook*, chapter 2: fuel system requirements, carburettors, fuel injection and turbine fuel controls.

## What the fuel system must do (pp. 2-1 to 2-2)
Deliver clean fuel at the right pressure and flow in every attitude and altitude, including manoeuvres and climbs. **Vapour lock**: fuel boils in the lines (heat, low pressure, high-volatility fuel), the vapour blocks flow and the engine starves. Boost pumps pressurise the lines to prevent it.

## Air–fuel mixtures (pp. 2-3 to 2-5)
Mixture ratios are by **weight**, because air volume changes with temperature and pressure.

| Mixture | Air:fuel (by weight) | Fuel:air ratio |
|---|---|---|
| Rich limit that still burns | 8:1 | 0.125 |
| Maximum power (about) | 12:1 | 0.083 |
| **Best power** range | | 0.0725 – 0.080 |
| Stoichiometric (chemically correct) | 15:1 | 0.067 |
| **Best economy** range (cruise) | | 0.060 – 0.065 |
| Lean limit that still burns | 16:1 | 0.0625 |

- The stoichiometric mixture burns hottest.
- Richer than stoichiometric, the extra fuel adds working mass and cools the charge; power is greatest around 0.0725–0.080.
- Leaner than stoichiometric, power and temperature fall, but fuel used per horsepower falls faster, down to best economy.
- Mixtures are **rich at idle** (to make up for exhaust dilution during valve overlap) and **rich at full power** (extra fuel cools the cylinders and prevents detonation), but **lean in cruise** to save fuel.

**Specific fuel consumption** measures economy:
$$\text{SFC} = \frac{\text{fuel flow (lb/h)}}{\text{horsepower}}$$

## Carburettor principles (pp. 2-5 to 2-8)
A **venturi** speeds up the incoming air, lowering its pressure (Bernoulli). The pressure difference between the float chamber (near atmospheric) and the venturi throat pushes fuel out of the discharge nozzle in proportion to airflow. Carburettor systems: main metering, idling, accelerating pump (squirts fuel when the throttle opens quickly), mixture control, economiser/power enrichment.

## Carburettor icing (pp. 2-8 to 2-9)
1. **Fuel evaporation (refrigeration) ice**: evaporating fuel chills the air; can form at carburettor air temperatures up to about 100 °F and humidity well below 100%.
2. **Throttle ice**: forms behind a partly closed throttle where the pressure drops; rarely above about 38 °F.
3. **Impact ice**: snow, sleet or supercooled water hitting surfaces below 32 °F.

Carburettor heat (warm air from around the exhaust) prevents or removes ice, at the cost of some power.

## Mixture control and fuel injection (pp. 2-18 to 2-27)
- **Manual mixture control** lets the pilot lean as air density falls with altitude. **Automatic mixture control (AMC)** uses an aneroid bellows to do it automatically.
- **Fuel injection** meters fuel by airflow and sprays it into each intake port. Advantages: no refrigeration icing, better fuel distribution between cylinders, quicker throttle response and more precise mixture control.

## Turbine engine fuel systems (pp. 2-33 to 2-46)
The fuel control must schedule fuel flow against airflow at every condition, including fast accelerations and decelerations:
- Too much fuel for the airflow: turbine overtemperature, **compressor stall** or **rich blowout**.
- Too little: **lean flameout**.
Fuel nozzles must atomise the fuel for quick ignition and clean burning. Fuel controls are **hydromechanical**, **hydromechanical/electronic** hybrids, or **FADEC** (Full Authority Digital Engine Control), where the electronic engine control (EEC) meters fuel purely from sensor inputs. Turboprops share thrust control between fuel flow and propeller blade angle.
`},
{ id: "faa-ignition", title: "Ignition and engine electrical systems (FAA)", sub: "FAA Powerplant Handbook ch. 4, pp. 4-1 to 4-69", trainers: ["m-sparks"], md: String.raw`
> [!info] Source
> FAA *Powerplant Handbook*, chapter 4.

## Requirements (p. 4-1)
Deliver a high-voltage spark to each spark plug, in firing order, a set number of crankshaft degrees **before top dead centre**, with enough voltage to jump the gap in every condition. Systems are **magneto** systems or **FADEC** electronic ignition; magnetos can be single or dual (one rotating magnet feeding two magnetos in one housing).

## How a magneto works (pp. 4-1 to 4-12)
A magneto is a self-contained, engine-driven AC generator using a **permanent magnet**, so the engine keeps running with the aircraft's electrical system off. Three circuits:
1. **Magnetic circuit**: the rotating magnet and pole shoes. Flux through the coil core reverses as the magnet turns; at the **neutral position** (45° from full register on a 4-pole magnet) no flux passes through the core.
2. **Primary circuit**: a few turns of heavy wire, breaker points and a capacitor (condenser). When the points open at the right moment (the **E-gap** position), primary current stops suddenly.
3. **Secondary circuit**: thousands of turns of fine wire. The collapsing field induces a very high voltage, sent through the distributor to the correct plug.

**High-tension** systems send the high voltage through shielded ignition leads (most common today). **Low-tension** systems send low voltage to a transformer coil at each plug, avoiding high-voltage leakage at altitude. Dual magnetos give redundancy and two flame fronts per cylinder for faster, more complete burning.

## Spark plugs (pp. 4-24 to 4-43)
Each plug in a cylinder at 2,100 rpm must fire about 17 times a second, at over 3,000 °F, against gas pressures up to about 2,000 psi and up to about 20,000 V.
- Parts: centre electrode, aluminium-oxide ceramic **insulator** (also conducts heat away), steel outer shell with a copper gasket.
- **Heat range**: how well the plug passes combustion heat to the cylinder head. Hot plugs (long insulator nose) for cool-running engines; cold plugs (short nose) for hot-running, high-compression engines.
- **Reach**: length of the threaded part; must match the cylinder head.
- **Massive electrodes** (nickel alloy) are cheaper; **fine-wire** iridium or platinum electrodes last longer and allow a hotter spark.
- Inspection: lead, carbon and oil fouling, gap erosion, insulator cracks; plugs are rotated top to bottom between inspections to even out wear.

## Magneto timing (pp. 4-26 to 4-33)
Internal timing sets the points to open at the E-gap; engine timing sets the magneto to fire at the specified degrees before TDC on the No. 1 cylinder's compression stroke, using timing lights and timing discs.

## Turbine engine ignition (pp. 4-43 to 4-46)
Gas turbines only need ignition to start (and as a precaution in heavy rain, icing, take-off and landing). They use **high-energy capacitor-discharge exciters** feeding igniter plugs, producing very hot sparks. The energy stored is dangerous: allow exciters to discharge before working on them.

## Powerplant wiring (pp. 4-47 to 4-69)
Wire is sized for current and voltage drop, bundles are laced or tied and clamped clear of hot or moving parts, splices are kept out of bundles where possible, terminal lugs are crimped with the correct tool, and connectors and conduit protect against vibration, moisture and chafing.
`},
{ id: "faa-lube", title: "Lubrication and cooling (FAA)", sub: "FAA Powerplant Handbook ch. 6, pp. 6-1 to 6-38", trainers: ["m-heat"], md: String.raw`
> [!info] Source
> FAA *Powerplant Handbook*, chapter 6.

## Friction (p. 6-1)
- **Sliding friction**: surfaces sliding (plain bearings).
- **Rolling friction**: balls or rollers between races (antifriction bearings); less than sliding.
- **Wiping friction**: between gear teeth, with very high local pressures.

## What engine oil does (pp. 6-1 to 6-2)
1. Reduces friction by keeping surfaces apart with an oil film.
2. **Cushions** shock loads (crankshaft and rod bearings on the power stroke).
3. **Cools**: oil can carry up to about **half** of the heat removed from a piston engine, dumping it through the oil cooler.
4. **Seals** between piston rings and cylinder walls.
5. **Cleans**: dispersant additives hold particles in suspension until the filter traps them.
6. **Prevents corrosion** by coating parts, which is one reason engines left unused for long periods corrode.

## Oil properties (pp. 6-2 to 6-4, 6-18)
**Viscosity** (resistance to flow) is the most important property. Others: viscosity index (how little viscosity changes with temperature), flash point, fire point, pour point and specific gravity. Piston engines use mineral or ashless-dispersant oils; turbines use **synthetic** oils that cope with very high bearing temperatures.

## Lubrication systems (pp. 6-4 to 6-31)
- **Wet sump**: oil stored in the crankcase sump (many light opposed engines, some turbines).
- **Dry sump**: oil kept in a separate tank, with **scavenge pumps** returning it from the engine; used on radials, aerobatic engines and most turbines.
- Components: pressure pump and relief valve, filters (with bypass), oil cooler with thermostatic control, pressure and temperature gauges. Turbine systems can be pressure-regulated or variable-pressure.
- Maintenance: change oil and filters at set intervals, cut filters open and inspect for metal, and use spectrometric oil analysis to spot wear early.

## Cooling (pp. 6-32 to 6-38)
Even efficient piston engines waste 60–70% of the fuel's energy. Roughly a quarter becomes useful power, about half leaves with the exhaust, and the rest soaks into the engine, carried away by oil and cooling air. Too much heat causes detonation, weakens parts and breaks down lubrication.
- **Air-cooled engines** use deep **cooling fins** (multiplying surface area many times), **baffles** to force air through the fins, and **cowl flaps** to control airflow. Cylinders are replaced if too much fin area is broken off.
- **Cylinder head temperature (CHT)** is monitored; open cowl flaps on the ground and in climbs, close them in cruise and descent.
- Some light-aircraft diesels are **liquid cooled** with water jackets and radiators.
- **Turbine engines** use secondary airflow (air not used for combustion) to cool the combustor liner, turbine blades and casing.
`},
{ id: "faa-props", title: "Propellers (FAA)", sub: "FAA Powerplant Handbook ch. 7, pp. 7-1 to 7-34", trainers: ["m-geopitch", "m-prop"], md: String.raw`
> [!info] Source
> FAA *Powerplant Handbook*, chapter 7.

## Thrust, work and efficiency (pp. 7-2 to 7-5)
Work = thrust × distance; power = thrust × velocity (**thrust horsepower**). The engine supplies brake horsepower; the propeller turns it into thrust horsepower with some loss:
$$\eta_{prop} = \frac{\text{thp}}{\text{bhp}}$$
Propeller efficiency ranges from about 50% to 87%, depending on how much the propeller slips.

## Pitch, slip and blade angle
- **Blade angle**: angle between the blade chord and the plane of rotation.
- **Geometric pitch**: how far the propeller would advance in one revolution with no slip:
$$GP = 2\pi R \tan(\text{blade angle at the 75\% station})$$
- **Effective pitch**: how far it actually advances. **Slip** = geometric pitch − effective pitch.
- Blades are twisted airfoils measured at **stations** (inches from the hub centre). The **shank** is the thick part near the hub, the **butt** fits in the hub, the **tip** is the last 6 inches.

## Forces on a spinning propeller
- **Centrifugal force**: the largest; tries to pull blades out of the hub.
- **Torque bending**: air resistance bends blades opposite to the direction of rotation.
- **Thrust bending**: thrust bends blades forward.
- **Aerodynamic twisting moment**: tends to increase blade angle.
- **Centrifugal twisting moment**: tends to decrease blade angle (and is larger than the aerodynamic moment).

## Types of propeller (pp. 7-6 to 7-17)
Fixed-pitch, ground-adjustable, two-position, controllable-pitch, **constant-speed**, feathering and reversing propellers.

### Constant-speed propellers and the governor
The governor, geared to the engine, holds rpm constant by changing blade angle:
- **Overspeed** (rpm above setting): blades go to a **higher** angle, loading the engine and slowing it.
- **Underspeed**: blades go to a **lower** angle, unloading the engine.
- Governor oil pressure (boosted to about 300 psi) moves the pitch mechanism; it works against counterweights (flyweights on the blades), springs, air charge or aerodynamic moments that drive the blades towards high pitch.

### Feathering and reversing
Multi-engine aircraft need **feathering** propellers: after an engine failure, blades turn to about 90° (edge-on to the airflow), stopping windmilling and cutting drag. **Reversing** propellers go to negative angles to give braking thrust on landing; turboprops also use a **beta range** for ground handling.

## Inspection and maintenance (pp. 7-20 to 7-30)
Check for nicks, cracks and corrosion (small nicks are dressed out because they become fatigue cracks), check track and balance (static and dynamic), and overhaul at the manufacturer's intervals. Vibration problems are traced to imbalance, blade track errors or loose mountings.

## Turboprop propeller control (pp. 7-30 to 7-34)
On turboprops such as the PT6 with Hartzell propellers, the power lever, propeller lever and condition lever work together: the propeller governor controls rpm in flight, and the power lever controls blade angle directly in the beta and reverse ranges on the ground.
`},
{ id: "faa-fire", title: "Fire protection, removal and overhaul (FAA)", sub: "FAA Powerplant Handbook ch. 8–10", trainers: ["m-firequiz"], md: String.raw`
> [!info] Source
> FAA *Powerplant Handbook*, chapters 8 (engine removal and replacement), 9 (engine fire protection) and 10 (engine maintenance and operation).

## Why engines are removed (ch. 8)
- **Time limits**: manufacturers set a **time between overhaul (TBO)**; some turbine parts (discs, blades, liners) have mandatory life limits.
- **Sudden stoppage or propeller strike**: can crack crankshafts or gears; requires inspection or removal.
- Metal in the oil, low compression, excessive oil consumption, or unrepairable damage.
Removal involves disconnecting electrical, fuel, hydraulic, air and control connections and the engine mounts, then hoisting with approved slings. Stored engines are **preserved** with corrosion-preventive oil, desiccant plugs and sealed covers, and inspected regularly.

## Fire protection (ch. 9)
A **fire zone** is an area designated to need fire detection and/or extinguishing. Fixed fire protection is required on multi-engine turbine aircraft, turbocharged multi-engine piston aircraft, engines not visible from the flight deck, commuter and transport category aircraft, and APU compartments.

Causes of turbine fires and overheats are **thermodynamic** (cooling airflow upset by ice, excess bleed or faulty controls) or **mechanical** (thrown blades puncturing cases and fluid lines).

### Detection
Overheat detectors, rate-of-temperature-rise detectors and flame (optical) detectors protect engines. Smoke and carbon monoxide detectors suit cargo holds and cabins instead. An ideal detection system gives no false warnings, fast and accurate location of a fire, and a clear indication that it is out. Continuous-loop detectors run around the nacelle; thermal switches and thermocouples watch spot areas.

### Extinguishing
- Part 23 commuter aircraft need at least a **one-shot** system; Part 25 transport aircraft need **two discharges** for each engine zone.
- **High rate of discharge (HRD)** systems empty in 1–2 seconds through open-ended tubes.
- **Halon 1301** is the main agent: effective, low toxicity, non-corrosive. It depletes ozone, so only recycled stock is used while replacements are developed.
- **CO₂** is common in ground (ramp) extinguishers; on discharge it cools to about −110 °F and forms dry-ice snow.
- Bottles are fired by electrically detonated cartridges (squibs); discharge indicators show whether a bottle has been fired.

## Overhaul and troubleshooting (ch. 10)
Overhaul steps: **disassembly → visual inspection → cleaning → structural inspection** (magnetic particle, dye penetrant, eddy current) **→ dimensional inspection** (wear against limits) **→ repair or replace → reassembly → test**.

Troubleshooting tools include **cylinder compression tests** (differential pressure test, comparing leakage past rings and valves), cold cylinder checks, borescope inspection of turbine combustion sections, and checks of EGT and tachometer systems. Engines are rated for take-off, maximum continuous and cruise power, and turbine engines are calibrated on test cells to confirm thrust and temperatures.
`},
]);

ER.addNotes("civil", [
{ id: "rajan-classical", title: "Deflections and classical indeterminate analysis (Rajan)", sub: "Rajan ch. 4–5: virtual work, force method, slope-deflection", trainers: ["c-unitload", "c-slopedef"], md: String.raw`
> [!info] Source
> S. D. Rajan, *Intermediate Structural Analysis & Design*, 3rd ed., chapters 4 and 5. Rajan works in US units (kips, ft, in) and to US codes.

## Beam deflection equation (§4.1)
$$EI\frac{d^2v}{dx^2} = M(x)$$
Integrating twice with boundary conditions gives slope and deflection anywhere. Fine for single spans, tedious for anything bigger.

## Energy principles and virtual work (§4.2–4.3)
External virtual work = internal virtual work. Apply a **unit load** at the point and in the direction of the deflection you want, find the internal moments $m(x)$ it causes, and combine with the real moments $M(x)$:

**Beams and frames** (bending dominates):
$$\Delta = \int_0^L \frac{m\,M}{EI}\,dx$$
Use a unit **moment** instead to find a rotation.

**Trusses** (axial force only):
$$\Delta = \sum \frac{n\,N\,L}{A\,E}$$
where $n$ are member forces from the unit load and $N$ from the real loads. Tabulate member by member.

> [!tip] Sign of the unit load
> It doesn't matter whether you apply the unit load up or down. A negative answer just means the deflection is the other way.

## The force method (§5.1)
For a structure indeterminate to degree $n$:
1. Remove $n$ redundants to leave a stable, determinate **primary structure**.
2. Find the displacement at each redundant caused by the real loads.
3. Find the flexibility coefficients: displacement at each redundant caused by a unit value of each redundant.
4. Write compatibility equations (the real structure has zero gap at each support) and solve for the redundants.
5. Get everything else by equilibrium.

## Slope-deflection method (§5.2)
The force method solves **statically** indeterminate structures with forces as unknowns. Slope-deflection, published by George Maney in 1915, treats **kinematically** indeterminate structures: joint rotations and displacements are the unknowns. For member AB:
$$M_{AB} = \frac{2EI}{L}\left(2\theta_A + \theta_B - 3\psi\right) + FEM_{AB}$$
where $\psi = \Delta/L$ is the chord rotation (sidesway) and $FEM_{AB}$ is the fixed-end moment. Write joint equilibrium ($\sum M = 0$ at each free joint) and solve for the rotations. Frames with sidesway need an extra shear (storey) equilibrium equation.

| Load on a fixed-fixed span | FEM at each end |
|---|---|
| UDL $w$ | $wL^2/12$ |
| Central point load $P$ | $PL/8$ |
| Point load at $a$ from A ($b = L - a$) | $Pab^2/L^2$ at A, $Pa^2b/L^2$ at B |

Slope-deflection is the hand-calculation ancestor of the stiffness method: same unknowns, same idea, organised as matrices in chapter 6.
`},
{ id: "rajan-matrix", title: "Matrix and computer-based structural analysis (Rajan)", sub: "Rajan ch. 3, 6, 7 and 9: codes, stiffness method, modelling, FEA", trainers: ["c-trussk", "c-lrfd"], md: String.raw`
> [!info] Source
> S. D. Rajan, *Intermediate Structural Analysis & Design*, chapters 3.6, 6, 7 and 9.

## US design codes (§3.6)
| Material / topic | Code |
|---|---|
| Steel | AISC *Steel Construction Manual* (LRFD), AISI for cold-formed steel |
| Concrete | ACI 318 |
| Masonry | TMS 402/602 |
| Wood | NDS (National Design Specification) |
| Loads | **ASCE 7**, International Building Code (IBC) |
| Bridges | AASHTO LRFD |

**LRFD** (load and resistance factor design) factors the loads up and the resistance down: $\phi R_n \ge \sum \gamma_i Q_i$. Common ASCE 7 combinations: $1.4D$ and $1.2D + 1.6L + 0.5(L_r \text{ or } S \text{ or } R)$. (The Eurocode equivalent is $1.35G_k + 1.5Q_k$.)

## The direct stiffness method (§6.2)
Every member has a stiffness matrix relating its end forces to end displacements. For a 2D truss member with length $L$, area $A$, modulus $E$, and direction cosines $c = \cos\theta$, $s = \sin\theta$:
$$k = \frac{AE}{L}\begin{bmatrix} c^2 & cs & -c^2 & -cs \\ cs & s^2 & -cs & -s^2 \\ -c^2 & -cs & c^2 & cs \\ -cs & -s^2 & cs & s^2 \end{bmatrix}$$
Steps:
1. Number nodes and degrees of freedom (2 per truss node, 3 per frame node).
2. Build each member's $k$ in global coordinates.
3. **Assemble** into the structure stiffness matrix $K$.
4. Apply supports (remove fixed DOF).
5. Solve $K d = F$ for the unknown displacements.
6. Recover reactions and member forces: axial force $= \frac{AE}{L}[\,-c\ -s\ \ c\ \ s\,]\,d$.

Frames add bending: a beam element has $\frac{12EI}{L^3}$, $\frac{6EI}{L^2}$, $\frac{4EI}{L}$ and $\frac{2EI}{L}$ terms. Advanced topics: internal hinges, skew (inclined) supports, support settlements and thermal loads (§6.5).

## Modelling a structure for software (§7.3–7.4)
1. Choose consistent units.
2. Set up the coordinate system (one node at the origin; Y in the gravity direction if self-weight is included).
3. Number nodes and elements from 1.
4. Tabulate materials (material groups: E, thermal coefficient).
5. Tabulate cross-sections (property groups: area, second moment of area).
6. Tabulate nodes (coordinates, fixities, loads) and elements (start node, end node, material and property group).

## Basic checks (§7.5)
- **Consistent units** in system and magnitude (feet to inches, kips to pounds).
- **Stability** before entering data: proper supports, internal and external stability for trusses. An unstable truss gives a singular stiffness matrix.
- **Nodal fixities** match the real supports and internal hinges.
- Members have the right **material and property groups**.
- Sanity-check the results against simple hand calculations and equilibrium of reactions.

## Beyond linear static analysis (§7.7)
**Modal analysis** finds natural frequencies and mode shapes. **Buckling analysis** finds the load factor at which the structure becomes unstable. Chapter 9 shows how to program the finite element method yourself, using object-oriented classes for nodes, elements, nodal responses and element responses.
`},
]);

ER.addNotes("elec", [
{ id: "lec-safety", title: "Electrical safety (Lessons in Electric Circuits)", sub: "Kuphaldt Vol I ch. 3, pp. 77–117", trainers: ["e-shock"], md: String.raw`
> [!info] Source
> T. R. Kuphaldt, *Lessons in Electric Circuits*, Vol I (DC), chapter 3. The book puts safety straight after the basics on purpose: it makes voltage, current and resistance matter.

## Current is what hurts (pp. 78–86)
Current through tissue heats it (burns), and it upsets the nerve signals that control muscles, including the heart. Electricity can make muscles clench so a victim **cannot let go** of a conductor, and it can throw the heart into **fibrillation**, where it quivers instead of pumping.

Approximate effects, from the book's shock data (adult men; women are lower):

| Effect | DC | 60 Hz AC | 10 kHz AC |
|---|---|---|---|
| Slight sensation | 1.0 mA | 0.4 mA | 7 mA |
| Threshold of perception | 5.2 mA | 1.1 mA | 12 mA |
| Painful, muscle control kept | 62 mA | 9 mA | 55 mA |
| Painful, **can't let go** | 76 mA | 16 mA | 75 mA |
| Severe pain, difficulty breathing | 90 mA | 23 mA | 94 mA |
| Possible heart fibrillation (3 s) | 500 mA | 100 mA | |

Low-frequency AC (mains) is the most dangerous: tens of milliamps can be fatal.

## Shock current path (pp. 80–86)
Current needs a complete path. A bird on one power line is safe because there is no voltage between its feet. You are at risk when your body bridges two points at different voltages, often a live conductor and earth. Hand-to-hand or hand-to-foot paths cross the chest and heart.

## Ohm's law, again (pp. 86–93)
$I = V/R$ for the body too. Dry skin may be tens to hundreds of kΩ, but wet or broken skin, sweat and good contact area drop body resistance to around 1 kΩ or less. At 230 V that is over 200 mA. This is why "it's only low voltage" is not the whole story, and why wet conditions are so dangerous.

## Safe practices (pp. 93–100)
- **Isolate, lock out and tag out** before working, then **prove dead** with a tested meter.
- Work one-handed near live equipment where possible; stand on insulating surfaces; remove jewellery.
- Beware stored energy: capacitors stay charged after power is removed.
- Emergency: don't touch a victim still in contact; break the circuit first, then call for help and start CPR if needed.

## Safe circuit design (pp. 100–106)
Earth (ground) exposed metal so faults trip protection instead of making the case live. Use fuses and breakers for overcurrent, **GFCI/RCD** devices to trip on small earth-leakage currents (milliamps), double insulation, and isolation transformers.

## Safe meter use (pp. 106–116)
Use meters rated for the circuit's voltage and category, check them on a known source before and after testing, never measure current by putting an ammeter across a voltage source, and keep fingers behind the probe guards.
`},
{ id: "lec-signals", title: "Instrumentation, batteries and conductors (Lessons in Electric Circuits)", sub: "Kuphaldt Vol I ch. 9–12, pp. 301–438", trainers: ["e-420", "e-batteries", "e-awg"], md: String.raw`
> [!info] Source
> T. R. Kuphaldt, *Lessons in Electric Circuits*, Vol I: ch. 9 (instrumentation signals), 10 (network analysis), 11 (batteries) and 12 (conductors and insulators).

## Analogue instrument signals (ch. 9, pp. 301–310)
Industry first sent measurements as **3–15 psi** air pressure signals, then as voltages, and now mostly as **4–20 mA** current loops.
- A **live zero** (3 psi or 4 mA for 0%) means a broken wire or dead transmitter (0 mA) is obvious, not mistaken for a real 0% reading.
- **Current** signals are used because a series loop has the same current everywhere, so wire resistance and connections don't change the reading (unlike voltage signals).
- Conversion: $\text{percent} = \dfrac{I - 4}{16}\times100\%$, so 12 mA = 50%.
- A 250 Ω resistor turns 4–20 mA into 1–5 V for an input card.

## Sensors in ch. 9 (pp. 309–328)
**Tachogenerators** give a voltage proportional to speed. **Thermocouples** make a small voltage at a junction of two dissimilar metals that depends on temperature difference, so they need reference (cold) junction compensation. **Strain gauges** change resistance when stretched and are read with Wheatstone bridges.

## Network analysis (ch. 10, pp. 329–390)
Branch current, **mesh current** and **node voltage** methods, plus Millman's theorem, superposition, Thévenin, Norton, maximum power transfer and **Δ–Y conversion** (for bridge networks that are neither series nor parallel). Δ to Y: $R_a = \dfrac{R_{ab}R_{ac}}{R_{ab}+R_{bc}+R_{ac}}$.

## Batteries (ch. 11, pp. 391–408)
- A cell's voltage comes from its chemistry (about 1.2 V NiMH/NiCd, 1.5 V alkaline, 2 V lead-acid, 3.6–3.7 V lithium-ion).
- **Series** cells add voltage; **parallel** cells add capacity (amp-hours) and current capability.
- **Amp-hour rating**: ideally a 100 Ah battery gives 1 A for 100 h, but high discharge rates give less capacity, so ratings quote a discharge time (e.g. the 20-hour rate).
- Internal resistance makes terminal voltage sag under load.

## Conductors and insulators (ch. 12, pp. 409–438)
- **Wire gauge (AWG)**: bigger number = thinner wire. Every 3 gauges roughly halves the cross-sectional area (and doubles the resistance).
- **Ampacity**: the current a conductor can carry without overheating its insulation; depends on insulation type and whether the wire is in free air or bundled.
- **Fuses** are deliberately weak links that melt on overcurrent, protecting the wiring, rated by current, voltage and breaking capacity.
- **Specific resistance** (resistivity) gives $R = \rho L/A$.
- **Temperature coefficient**: $R = R_{ref}[1 + \alpha(T - T_{ref})]$; copper $\alpha \approx 0.004$ /°C.
- **Superconductors** have zero resistance below a critical temperature.
- **Insulator breakdown voltage**: every insulator conducts if the voltage per unit thickness is high enough (dielectric strength).
`},
]);

ER.addNotes("robo", [
{ id: "mr-advanced", title: "Product of exponentials, dynamics and control (Modern Robotics)", sub: "Lynch & Park ch. 4, 5, 8, 9 and 11", trainers: ["r-timescale", "r-manip"], md: String.raw`
> [!info] Source
> K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control*. Chapter references are to the free preprint.

## Product of exponentials (ch. 4)
Instead of DH parameters, Lynch & Park describe each joint by its **screw axis** $\mathcal{S}_i$ (a 6-vector: rotation axis plus linear part) with the robot at its zero position, where the end-effector frame is $M$. Forward kinematics is then
$$T(\theta) = e^{[\mathcal{S}_1]\theta_1} e^{[\mathcal{S}_2]\theta_2}\cdots e^{[\mathcal{S}_n]\theta_n} M$$
No special frame attachment rules are needed, and the same formula works in the space frame or the body frame. Robots are often described for software in **URDF** (Universal Robot Description Format): an XML file listing links (mass, inertia, geometry) and joints (type, axis, limits).

## Jacobian, statics and manipulability (ch. 5)
- The **space Jacobian** and **body Jacobian** map joint rates to the end-effector twist.
- Statics: $\tau = J^T \mathcal{F}$, where $\mathcal{F}$ is the wrench (moment and force) at the end-effector.
- **Singularities**: the Jacobian loses rank.
- **Manipulability ellipsoid**: the shape of achievable end-effector velocities for unit joint speeds. A round ellipsoid is good; a flat one means the arm is near a singularity. A common measure is $\sqrt{\det(JJ^T)}$.

## Inverse kinematics (ch. 6)
Analytic solutions exist for many 6R arms with spherical wrists. Otherwise use **Newton–Raphson**: guess $\theta$, compute the error twist, update $\theta \leftarrow \theta + J^\dagger \mathcal{V}_{err}$ (pseudoinverse), repeat until the error is small.

## Closed chains (ch. 7)
Parallel mechanisms (Stewart platforms, delta robots) have loops. Their inverse kinematics is often easy (each leg separately) while forward kinematics is hard, the reverse of serial arms.

## Dynamics (ch. 8)
$$\tau = M(\theta)\ddot\theta + c(\theta,\dot\theta) + g(\theta)$$
derived either by the **Lagrangian** method (kinetic minus potential energy) or by recursive **Newton–Euler** (efficient for computation). The mass matrix $M(\theta)$ is symmetric and positive definite.

## Trajectory generation (ch. 9)
A trajectory is a path $\theta(s)$ plus a **time scaling** $s(t)$, with $s$ going from 0 to 1.
- **Cubic** time scaling with zero start and end velocity: $s(t) = \frac{3t^2}{T^2} - \frac{2t^3}{T^3}$; peak velocity $\frac{3}{2T}$ at $t = T/2$.
- **Quintic** also zeroes start and end acceleration (smoother).
- **Trapezoidal** velocity profiles: constant acceleration, cruise, constant deceleration.

## Robot control (ch. 11)
- **Motion control**: PID on joint errors, often with **computed torque** (feedforward from the dynamic model) so the feedback only fixes small errors.
- **Force control**: regulate the force applied to the environment.
- **Hybrid motion–force control**: control motion in some directions and force in others (e.g. wiping a table).
- **Impedance control**: make the robot behave like a chosen spring–damper–mass, so contact is safe and compliant.
`},
{ id: "mr-mobile", title: "Motion planning, grasping and wheeled robots (Modern Robotics)", sub: "Lynch & Park ch. 10, 12 and 13", trainers: ["r-holonomic", "r-friccone"], md: String.raw`
> [!info] Source
> K. M. Lynch and F. C. Park, *Modern Robotics*, chapters 10 (motion planning), 12 (grasping and manipulation) and 13 (wheeled mobile robots).

## Motion planning (ch. 10)
Find a collision-free path from start to goal in **configuration space**, where obstacles become C-space obstacles (the arm's shape is "grown" into them).
- **Complete** planners always find a path if one exists; **resolution complete** ones do so at a given grid resolution; **probabilistically complete** ones do so with probability approaching 1 as they run longer.
- **Grid search with A\***: expands nodes in order of cost-so-far + heuristic estimate to the goal. With an admissible heuristic (never overestimates, e.g. straight-line distance) it finds the optimal grid path.
- **Sampling methods**: **PRM** (probabilistic roadmap: sample many free configurations, connect neighbours, search the graph) and **RRT** (rapidly-exploring random tree: grow a tree towards random samples). Good in high-dimensional C-spaces.
- **Virtual potential fields**: goal attracts, obstacles repel; simple and fast but can get stuck in local minima.
- Paths are then smoothed and time-scaled.

## Grasping and manipulation (ch. 12)
- Contact with friction coefficient $\mu$ can push within a **friction cone** of half-angle $\tan^{-1}\mu$ around the contact normal.
- **Form closure**: the fingers' geometry alone stops all motion (no friction needed); in the plane at least 4 frictionless point contacts are needed, in 3D at least 7.
- **Force closure**: the contacts, with friction, can resist any external wrench. Two soft fingers with friction can force-close a planar object if the line between contacts lies inside both friction cones.
- Manipulation also includes pushing, sliding, rolling and throwing.

## Wheeled mobile robots (ch. 13)
- **Omnidirectional** robots (omni wheels, **mecanum wheels**) can move in any direction instantly: their chassis velocity is $\dot q = (\dot\phi, \dot x, \dot y)$ and wheel speeds are a linear function of it, $u = H(0)\,\mathcal{V}_b$.
- **Nonholonomic** robots (differential drive, car-like) have a velocity constraint: they cannot slide sideways. They can still reach any pose, but by manoeuvring (like parallel parking).
- **Unicycle model**: $\dot x = v\cos\phi$, $\dot y = v\sin\phi$, $\dot\phi = \omega$. A differential drive with wheel radius $r$ and half-track $d$: $v = \frac{r}{2}(u_R + u_L)$, $\omega = \frac{r}{2d}(u_R - u_L)$.
- **Odometry** integrates wheel encoder data; errors grow without bound, so robots fuse it with other sensors.
- **Mobile manipulation**: an arm on a mobile base; plan base and arm motion together using a combined Jacobian.
`},
]);

ER.addNotes("cad", [
{ id: "njit-sw", title: "The SOLIDWORKS environment and modelling principles (NJIT handbook)", sub: "Moon, Introduction to CAD Using SOLIDWORKS, front matter and ch. 1–4", trainers: ["k-swui"], md: String.raw`
> [!info] Source
> S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS: A Structured Approach to Parametric Modeling and Design Intent* (NJIT Open Textbook, 2026, CC BY-NC-SA). Uses SOLIDWORKS 2025.

## Three guiding principles (Preface)
1. **Design intent over geometry creation**: structure models so they behave predictably when changed.
2. **Constraint discipline over sketching speed**: fully defined sketches and controlled feature relationships make robust models.
3. **System-level thinking over isolated parts**: engineering design runs from components to assemblies to documentation.

The book's point is that students who learn only commands struggle when models fail to rebuild; students who understand relationships, constraints and feature logic build skills that transfer between CAD packages.

## The interface (ch. 1)
- **New document**: choose a Part, Assembly or Drawing template.
- **Menu bar** with quick-access tools and search; hovering over an icon shows a tooltip.
- **CommandManager**: a context-sensitive toolbar whose tabs (Features, Sketch, Surfaces, Evaluate…) change the tools shown. Right-click a tab to add more.
- **FeatureManager design tree**: the ordered history of planes, sketches and features. Everything you build appears here, and rolling back or editing items here is how you change the model.
- **Heads-up view toolbar**: zoom to fit, section views, display style (shaded, wireframe, hidden lines), view orientation.
- **Task pane**: Design Library (reusable parts and features), Toolbox, file explorer and view palette.
- Mouse: scroll to zoom, hold the middle button to rotate, Ctrl + middle button to pan; Ctrl + 7 for the isometric view.

## First parts (ch. 2–4)
The support mount, shaft support bracket and shaft bearing support teach the core loop:
1. Pick the sketch plane deliberately (it sets the part's orientation in drawings and assemblies).
2. Sketch, add relations, dimension until **fully defined** (black).
3. Extrude bosses and cuts with the right end condition.
4. Use reference geometry (planes, axes) rather than fragile model edges.
5. Keep it simple: several simple features beat one complicated sketch.
6. Check what happens when you change a key dimension.

## Rotational parts and fasteners (ch. 5–6)
Pulleys, a stepped belt pulley and a shaft are built with **revolve** (base, then revolved cuts), symmetric extruded cuts (keyways), fillets and chamfers. The hexagonal bolt uses a **polygon** sketch for the head, a revolved cut to chamfer the head corners, and alignment to the origin so it mates cleanly later.

## Patterns and holes (ch. 7)
The reinforced mounting bracket adds the **Hole Wizard** (standard clearance, counterbored and tapped holes), linear and circular patterns, mirrors and symmetry relations, so a few parameters control the whole part.
`},
{ id: "njit-advanced", title: "Advanced features, assemblies and drawings (NJIT handbook)", sub: "Moon, ch. 8–27: sweeps, lofts, surfaces, top-down, motion, drawings, printing", trainers: ["k-swworkflow"], md: String.raw`
> [!info] Source
> S. Moon, *Introduction to CAD Using SOLIDWORKS* (NJIT), chapters 8–27.

## The project sequence
| Ch. | Project | What it teaches |
|---|---|---|
| 8 | Spatial tube frame | 3D sketch path, reference plane, **Pierce** relation, sweep |
| 9 | Luggage tag | the full design process: problem, concept, CAD, prototype |
| 10 | 3D-print preparation | STL export, slicing in PrusaSlicer |
| 11 | Product rendering | SOLIDWORKS Visualize: materials, lighting, cameras |
| 12 | Reinforced housing | **shell** and **rib** features |
| 13 | Helical compression spring | **helix** curve + sweep |
| 14 | Lofted solid | multi-profile **loft** with a 3D guide curve |
| 15 | Lifting hook | curved profiles, hybrid features |
| 16 | Diagonal support mount | sweep, rib and patterned cuts together |
| 17 | Roller support assembly | inserting parts, **mates**, materials, exploded view |
| 18–19 | Drone arm and main assembly | degrees of freedom, constraint control at system level |
| 20 | Toolbox and McMaster-Carr | standard fasteners and bought-in parts |
| 21 | Top-down assembly | designing parts **in context** with shared references |
| 22–23 | Assembly and part drawings | views, centre marks, imported dimensions, balloons, **BOM** |
| 24 | Jansen mechanism | **motion study**: motors, motion analysis |
| 25 | Curved support frame | sweep-based structural parts |
| 26 | Surface cover | surface modelling, trim, **knit**, **thicken** |
| 27 | Clutch diaphragm spring plate | hybrid surface–solid modelling, circular patterns |

## Sweeps and 3D paths (ch. 8, 13, 25)
A sweep needs a **profile** and a **path**. For a tube that follows a 3D path, draw the path as a 3D sketch, create a plane normal to the path's start, sketch the circular profile there, and add a **Pierce** relation so the profile's centre sits exactly where the path passes through the plane. A spring is a profile swept along a **helix** defined by pitch and number of turns (or height).

## Shell and rib (ch. 12)
Shell removes the inside of a solid, leaving a set wall thickness, ideal for enclosures and lightweight parts. Ribs add stiffness from a simple open sketch.

## Lofts (ch. 14)
Blend between profiles on different planes; **guide curves** control the shape between them. Match profile start points to stop twisting.

## Assemblies (ch. 17–21)
- Fix the first component; mate others to remove only the freedoms the real product doesn't have.
- Assign materials so mass properties are right.
- Build an **exploded view** configuration for instructions.
- Bring in standard hardware from the **Toolbox** or supplier catalogues instead of modelling it.
- **Bottom-up** suits standard parts; **top-down** (in-context) design builds new parts inside the assembly from existing geometry, so they update when the layout changes. Manage and save in-context parts carefully.

## Drawings (ch. 22–23)
Insert standard orthographic and isometric views, add centrelines and centre marks, **import model dimensions**, tidy the layout, add balloons and an automatic **bill of materials**, and export to PDF.

## Motion study (ch. 24)
The Jansen linkage (a walking mechanism) is assembled, then studied with **Motion Analysis** (full physics) instead of the simpler Animation. A temporary parallel mate sets the crank's start position and is then suppressed; a rotary **motor** on the crank (60 rpm = 1 rev/s) drives the linkage for a set end time, and the foot path and forces can be plotted.

## Surface modelling (ch. 26–27)
Some shapes are easier as surfaces: revolve and extrude surfaces, trim away unwanted regions, pattern surface bodies, **knit** them into one watertight surface, then **thicken** it to make a solid. Hybrid surface–solid modelling suits diaphragms, turbine discs and brake rotors.

## From concept to prototype (ch. 9–10)
The luggage-tag project shows common design-for-printing failures: an undersized slot with too little material around it, text too small to print cleanly, and walls too thin to carry load. Prepare prints by exporting STL, choosing orientation, layer height, infill and supports in the slicer, and checking the preview before printing.
`},
]);

// Questions from the books
ER.addQuestions("mech", [
{ q: "One horsepower is…", choices: ["33,000 ft-lb per minute", "550 ft-lb per minute", "746 ft-lb per second", "3,300 ft-lb per minute"], a: 0, ex: "FAA Powerplant Handbook p. 1-28: 33,000 ft-lb/min, or 550 ft-lb/s." },
{ q: "In the PLANK formula, N is…", choices: ["Power strokes per minute (rpm ÷ 2 for four-stroke)", "Number of cylinders", "Engine rpm", "Number of valves"], a: 0 },
{ q: "Friction horsepower is…", choices: ["ihp − bhp", "bhp − ihp", "bhp ÷ ihp", "thp − bhp"], a: 0 },
{ q: "Which engine layout uses a master-and-articulated rod assembly?", choices: ["Radial", "Opposed", "Inline", "V-type"], a: 0 },
{ q: "The stoichiometric air:fuel ratio for gasoline is about…", choices: ["15:1", "12:1", "8:1", "20:1"], a: 0, ex: "FAA p. 2-4: 0.067 lb fuel per lb air." },
{ q: "Mixtures are leanest during…", choices: ["Cruise", "Idle", "Take-off", "Full power climb"], a: 0 },
{ q: "Which carburettor ice can form at up to about 100 °F?", choices: ["Fuel evaporation (refrigeration) ice", "Throttle ice", "Impact ice", "None"], a: 0 },
{ q: "Too much fuel for the airflow in a gas turbine can cause…", choices: ["Rich blowout or compressor stall", "Lean flameout", "Vapour lock", "Magneto drop"], a: 0 },
{ q: "FADEC stands for…", choices: ["Full Authority Digital Engine Control", "Fuel And Delivery Electronic Control", "Fixed Air-Driven Electric Controller", "Final Approach Digital Engine Computer"], a: 0 },
{ q: "A magneto keeps working with the aircraft's master switch off because it uses…", choices: ["A permanent magnet", "The battery", "The alternator", "A capacitor bank"], a: 0 },
{ q: "A 'cold' spark plug is used in…", choices: ["Hot-running, high-compression engines", "Cool-running engines", "Turbines only", "Idle conditions"], a: 0 },
{ q: "Gas turbines use ___ ignition systems.", choices: ["High-energy capacitor-discharge", "Low-tension magneto", "Battery points", "Glow plug only"], a: 0 },
{ q: "Oil can carry up to about ___ of the heat removed from a piston engine.", choices: ["50%", "5%", "90%", "10%"], a: 0 },
{ q: "The most important property of engine oil is…", choices: ["Viscosity", "Colour", "Flash point", "Density"], a: 0 },
{ q: "A dry-sump system stores oil…", choices: ["In a separate tank, with scavenge pumps", "In the crankcase", "In the propeller hub", "In the fuel tank"], a: 0 },
{ q: "Cowl flaps are normally opened…", choices: ["On the ground and in climbs", "In cruise", "In descent", "Never"], a: 0 },
{ q: "Propeller slip is…", choices: ["Geometric pitch − effective pitch", "Effective − geometric pitch", "Blade angle − AoA", "Thrust − drag"], a: 0 },
{ q: "When a constant-speed propeller overspeeds, the governor…", choices: ["Increases blade angle", "Decreases blade angle", "Feathers the propeller", "Cuts the fuel"], a: 0 },
{ q: "Which force on a propeller is largest?", choices: ["Centrifugal force", "Thrust bending", "Torque bending", "Aerodynamic twisting moment"], a: 0 },
{ q: "Centrifugal twisting moment tends to ___ blade angle.", choices: ["Decrease", "Increase", "Not change", "Reverse"], a: 0 },
{ q: "A feathered propeller has blades at about…", choices: ["90°", "0°", "45°", "−15°"], a: 0 },
{ q: "The main agent in aircraft engine fire extinguishing systems is…", choices: ["Halon 1301", "Water", "Foam", "Dry powder"], a: 0 },
{ q: "Part 25 transport aircraft need ___ fire extinguisher discharges per engine zone.", choices: ["Two", "One", "Three", "Four"], a: 0 },
{ q: "TBO stands for…", choices: ["Time between overhaul", "Total brake output", "Turbine blade operation", "Throttle body opening"], a: 0 },
]);

ER.addQuestions("civil", [
{ q: "The unit load method finds deflection of a beam using…", choices: ["∫ mM/EI dx", "∫ M/EI dx only", "Σ nNL/AE", "5wL⁴/384EI always"], a: 0 },
{ q: "Truss deflection by virtual work is…", choices: ["Σ nNL/AE", "∫ mM/EI dx", "PL³/48EI", "NL/AE only"], a: 0 },
{ q: "In the slope-deflection method the unknowns are…", choices: ["Joint rotations and displacements", "Redundant forces", "Member forces only", "Reactions only"], a: 0 },
{ q: "Fixed-end moment for a central point load P on a fixed-fixed beam is…", choices: ["PL/8", "PL/4", "PL/12", "PL/2"], a: 0 },
{ q: "In ASCE 7 LRFD, a basic gravity combination is…", choices: ["1.2D + 1.6L", "1.35G + 1.5Q", "D + L", "1.6D + 1.2L"], a: 0 },
{ q: "The US code for structural concrete is…", choices: ["ACI 318", "AISC", "NDS", "TMS 402"], a: 0 },
{ q: "An unstable truss gives a stiffness matrix that is…", choices: ["Singular", "Diagonal", "Symmetric and positive definite", "Identity"], a: 0 },
{ q: "How many DOF does a 2D truss node have in the stiffness method?", choices: ["2", "3", "1", "6"], a: 0 },
{ q: "Who published the slope-deflection method in 1915?", choices: ["George Maney", "Hardy Cross", "Euler", "Terzaghi"], a: 0 },
{ q: "Modal analysis finds…", choices: ["Natural frequencies and mode shapes", "Buckling loads only", "Member forces", "Soil pressure"], a: 0 },
]);

ER.addQuestions("elec", [
{ q: "Roughly what 60 Hz AC current makes it impossible for a man to let go?", choices: ["16 mA", "1 mA", "100 mA", "500 mA"], a: 0, ex: "Lessons in Electric Circuits Vol I, ch. 3 shock data." },
{ q: "Why don't birds on a single power line get shocked?", choices: ["No voltage between their feet, so no current path", "Their feathers insulate them", "The line is DC", "They are too light"], a: 0 },
{ q: "Lockout/tagout means…", choices: ["Isolating and locking off energy sources before work", "Labelling cables", "Testing an RCD", "Switching to a spare circuit"], a: 0 },
{ q: "The 'live zero' of a 4–20 mA loop is…", choices: ["4 mA", "0 mA", "20 mA", "12 mA"], a: 0 },
{ q: "Why are current loops preferred to voltage signals?", choices: ["Wire resistance doesn't change the current in a series loop", "They use less power", "They are digital", "They need no power supply"], a: 0 },
{ q: "12 mA on a 4–20 mA loop represents…", choices: ["50%", "60%", "75%", "12%"], a: 0 },
{ q: "Cells in parallel increase…", choices: ["Capacity (Ah)", "Voltage", "Internal resistance", "Frequency"], a: 0 },
{ q: "In AWG, a bigger gauge number means…", choices: ["Thinner wire", "Thicker wire", "Longer wire", "Higher voltage rating"], a: 0 },
{ q: "Thermocouples need…", choices: ["Cold (reference) junction compensation", "A 4–20 mA supply only", "A Wheatstone bridge", "AC excitation"], a: 0 },
{ q: "Δ–Y conversion is useful for…", choices: ["Bridge networks that aren't series or parallel", "AC only", "Batteries", "Digital logic"], a: 0 },
]);

ER.addQuestions("robo", [
{ q: "The product of exponentials formula describes each joint by its…", choices: ["Screw axis", "DH parameters", "Motor constant", "Encoder count"], a: 0 },
{ q: "URDF is…", choices: ["An XML format describing a robot's links and joints", "A motor driver", "A path planner", "A type of joint"], a: 0 },
{ q: "A flat manipulability ellipsoid means the arm is…", choices: ["Near a singularity", "Very dexterous", "Overloaded", "Fully extended in all directions"], a: 0 },
{ q: "For parallel mechanisms, which is usually harder?", choices: ["Forward kinematics", "Inverse kinematics", "Both equally easy", "Neither exists"], a: 0 },
{ q: "A* search with an admissible heuristic finds…", choices: ["The optimal grid path", "Any path quickly but not optimal", "Only straight paths", "Paths in continuous space only"], a: 0 },
{ q: "RRT stands for…", choices: ["Rapidly-exploring random tree", "Robot reach test", "Recursive rotation transform", "Real-time robot trajectory"], a: 0 },
{ q: "Potential-field planners can fail because of…", choices: ["Local minima", "Too many samples", "Gimbal lock", "Encoder drift"], a: 0 },
{ q: "A differential-drive robot is…", choices: ["Nonholonomic (can't slide sideways)", "Omnidirectional", "Holonomic", "A parallel robot"], a: 0 },
{ q: "Force closure means the grasp can…", choices: ["Resist any external wrench using friction", "Hold without friction by geometry alone", "Only resist gravity", "Move the object freely"], a: 0 },
{ q: "Impedance control makes a robot behave like…", choices: ["A chosen spring–damper–mass", "A rigid position servo", "An open-loop system", "A stepper motor"], a: 0 },
]);

ER.addQuestions("cad", [
{ q: "The NJIT handbook's first guiding principle is…", choices: ["Design intent over geometry creation", "Speed over accuracy", "Render everything", "Use direct modelling"], a: 0 },
{ q: "In SOLIDWORKS, the ordered history of features is the…", choices: ["FeatureManager design tree", "CommandManager", "Task pane", "Heads-up toolbar"], a: 0 },
{ q: "The context-sensitive toolbar with tabs in SOLIDWORKS is the…", choices: ["CommandManager", "FeatureManager", "Design Library", "Property tab"], a: 0 },
{ q: "Which relation places a sweep profile exactly on a 3D path through its sketch plane?", choices: ["Pierce", "Coincident", "Tangent", "Merge"], a: 0 },
{ q: "A spring is modelled by sweeping a profile along a…", choices: ["Helix", "Spline", "Straight line", "Loft"], a: 0 },
{ q: "To turn knitted surfaces into a solid you use…", choices: ["Thicken", "Shell", "Draft", "Extrude cut"], a: 0 },
{ q: "Which motion study type gives full physics (forces, motors)?", choices: ["Motion Analysis", "Animation", "Basic Motion only", "Exploded view"], a: 0 },
{ q: "Designing a new part inside an assembly using existing geometry is…", choices: ["In-context (top-down) design", "Bottom-up design", "Reverse engineering", "Direct editing"], a: 0 },
{ q: "In SOLIDWORKS, Ctrl + 7 gives…", choices: ["Isometric view", "Front view", "Section view", "Zoom to fit"], a: 0 },
{ q: "Standard fasteners are best added from…", choices: ["Toolbox or supplier libraries", "Modelling each from scratch", "Surface tools", "The rendering tool"], a: 0 },
]);
