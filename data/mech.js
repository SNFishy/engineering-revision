// Mechanical & Aerospace: notes, question bank, flashcards.
ER.addNotes("mech", [
{ id: "statics", title: "Units, vectors and statics", sub: "Forces, moments, free-body diagrams, friction", trainers: ["m-resolve", "m-moment", "m-friction", "m-units"], md: String.raw`
## SI units and prefixes
Every calculation starts with consistent units. The SI base units you will use most are the metre (m), kilogram (kg), second (s), kelvin (K) and ampere (A). Derived units are built from them:

| Quantity | Unit | In base units |
|---|---|---|
| Force | newton, N | kg·m/s² |
| Pressure, stress | pascal, Pa | N/m² |
| Energy, work | joule, J | N·m |
| Power | watt, W | J/s |
| Torque, moment | newton-metre | N·m |

Prefixes: G = 10⁹, M = 10⁶, k = 10³, m = 10⁻³, µ = 10⁻⁶. A useful trick: **1 MPa = 1 N/mm²**, so stresses in N and mm come out directly in MPa.

> [!warning] Unit traps
> Convert mm to m before using metres elsewhere: 1 mm² = 10⁻⁶ m², 1 mm⁴ = 10⁻¹² m⁴. Most marks lost in mechanics are lost here.

## Vectors and resolving forces
A force has magnitude and direction. Resolve a force $F$ at angle $\theta$ to the horizontal into components:
$$F_x = F\cos\theta, \qquad F_y = F\sin\theta$$
To combine forces, add the components, then rebuild the resultant:
$$R = \sqrt{(\textstyle\sum F_x)^2 + (\sum F_y)^2}, \qquad \alpha = \tan^{-1}\frac{\sum F_y}{\sum F_x}$$

## Moments
The moment of a force about a point is force × perpendicular distance: $M = F d$. Take clockwise or anticlockwise as positive and stick to it. A **couple** is two equal, opposite, parallel forces; its moment is the same about every point.

## Equilibrium
A body is in static equilibrium when
$$\sum F_x = 0, \qquad \sum F_y = 0, \qquad \sum M = 0$$
In 2D this gives three equations, so you can solve for three unknowns.

### Free-body diagrams
1. Isolate the body and draw it alone.
2. Replace every support and contact with the force it exerts: pin = two components, roller = one force normal to the surface, fixed support = two forces plus a moment.
3. Add weights (at the centre of mass) and applied loads.
4. Take moments about a point where unknowns act, to remove them from the equation.

> [!tip] Choose the moment point well
> Taking moments about a support removes that support's reactions from the equation, so you are left with one unknown.

## Friction
Dry (Coulomb) friction resists sliding. Up to slipping, friction is whatever is needed for equilibrium, with a maximum of
$$F_{max} = \mu N$$
where $N$ is the normal reaction. On a slope of angle $\theta$ a block is about to slip when $\tan\theta = \mu_s$. Static $\mu_s$ is usually larger than kinetic $\mu_k$.

## Centre of mass and centroids
For a composite shape, $\bar{x} = \frac{\sum A_i x_i}{\sum A_i}$. The centroid matters for weights, for the neutral axis in bending, and for the centre of gravity of an aircraft, which must stay inside its certified limits.

> [!exam] Exam habit
> Always draw the free-body diagram first, label every force, state your sign convention, then write the three equilibrium equations.
`},
{ id: "stress", title: "Stress, strain and materials", sub: "Hooke's law, the stress-strain curve, factor of safety", trainers: ["m-stress", "m-strain", "m-thermal", "m-fos"], md: String.raw`
## Direct stress and strain
A bar of cross-sectional area $A$ carrying axial force $F$ has a **normal stress**
$$\sigma = \frac{F}{A}$$
Tension is positive, compression negative. The bar stretches by $\delta$ over original length $L$, giving **strain**
$$\varepsilon = \frac{\delta}{L}$$
which has no units (often quoted as a percentage or in microstrain, µε).

## Hooke's law and Young's modulus
In the elastic region stress is proportional to strain:
$$\sigma = E\varepsilon \quad\Rightarrow\quad \delta = \frac{FL}{AE}$$

| Material | E (GPa) | Typical yield (MPa) | Density (kg/m³) |
|---|---|---|---|
| Structural steel | 200–210 | 250–355 | 7850 |
| Aluminium alloy (2024, 7075) | 70–72 | 300–500 | 2700–2800 |
| Titanium (Ti-6Al-4V) | 110–114 | 830–880 | 4430 |
| CFRP (along fibres) | 70–200 | n/a (brittle) | 1550–1600 |
| Concrete (compression) | 25–40 | n/a | 2400 |

Aerospace cares about **specific stiffness** $E/\rho$ and **specific strength** $\sigma_y/\rho$, which is why aluminium, titanium and composites dominate airframes.

## Shear stress and Poisson's ratio
Shear stress is $\tau = F/A$ with the force parallel to the area (bolts, rivets, pins). Shear strain $\gamma$ relates to it through the shear modulus: $\tau = G\gamma$. A bolt in **double shear** has two shear planes, so $\tau = F/2A$.

Stretching a bar makes it thinner. **Poisson's ratio** $\nu = -\varepsilon_{lateral}/\varepsilon_{axial}$ is about 0.3 for metals, and $G = \frac{E}{2(1+\nu)}$.

## The stress-strain curve
- **Limit of proportionality**: end of the straight line.
- **Yield point**: permanent (plastic) deformation begins. For metals without a clear yield, use the 0.2% proof stress.
- **Ultimate tensile strength (UTS)**: the peak of the engineering curve.
- **Necking and fracture**: the bar thins locally and breaks.
- **Ductility**: elongation at break. Ductile metals give warning; brittle materials (cast iron, ceramics, glass) do not.
- **Toughness**: energy absorbed before fracture, the area under the curve.

## Thermal strain
A free bar heated by $\Delta T$ expands with $\varepsilon = \alpha\Delta T$. If it is held between rigid walls it cannot expand, and the stress becomes
$$\sigma = E\alpha\Delta T$$
Steel has $\alpha \approx 12\times10^{-6}$ /K, aluminium about $23\times10^{-6}$ /K. Engines and airframes need expansion allowances for exactly this reason.

## Factor of safety
$$\text{FoS} = \frac{\text{failure stress}}{\text{working stress}}$$
Aircraft structures are designed to carry **limit load** (the largest expected in service) with no permanent deformation, and **ultimate load = 1.5 × limit load** without failure.

> [!example] Worked example
> A 10 mm diameter steel rod carries 12 kN. $A = \pi(5)^2 = 78.5$ mm², so $\sigma = 12000/78.5 = 153$ MPa. With yield at 250 MPa, FoS = 250/153 = 1.63.
`},
{ id: "bending", title: "Bending, torsion and shafts", sub: "Second moment of area, bending stress, torque and power", trainers: ["m-bending", "m-secmom", "m-torsion", "m-shaftpower"], md: String.raw`
## Second moment of area
How well a section resists bending depends on its **second moment of area** $I$ about the neutral axis (the centroidal axis):

| Section | $I$ about centroid |
|---|---|
| Rectangle, width $b$, depth $d$ | $\dfrac{bd^3}{12}$ |
| Solid circle, diameter $D$ | $\dfrac{\pi D^4}{64}$ |
| Hollow circle | $\dfrac{\pi (D^4 - d^4)}{64}$ |

Depth is cubed, which is why beams are deep and I-sections put material far from the neutral axis. Use the **parallel axis theorem** to move $I$: $I = I_c + Ad^2$.

## The bending equation
$$\frac{M}{I} = \frac{\sigma}{y} = \frac{E}{R}$$
- $M$: bending moment at the section
- $y$: distance from the neutral axis (largest at the outer fibres)
- $R$: radius of curvature

Maximum bending stress is $\sigma_{max} = \dfrac{M y_{max}}{I} = \dfrac{M}{Z}$, where $Z = I/y_{max}$ is the **elastic section modulus**. For a rectangle $Z = bd^2/6$.

One face of the beam is in tension and the other in compression; stress is zero on the neutral axis.

## Torsion of circular shafts
$$\frac{T}{J} = \frac{\tau}{r} = \frac{G\theta}{L}$$
- $J$: polar second moment of area. Solid shaft $J = \pi D^4/32$. Hollow $J = \pi(D^4-d^4)/32$.
- $\tau$: shear stress, largest at the outer surface $r = D/2$.
- $\theta$: angle of twist in radians over length $L$.

Hollow shafts are lighter for the same stiffness because the material near the centre carries little stress. Propeller and turbine shafts are often hollow.

## Power transmission
$$P = T\omega, \qquad \omega = \frac{2\pi N}{60}$$
where $N$ is in rpm. A small shaft running fast can carry the same power as a big shaft running slowly, which is why gearboxes sit between turbines and propellers (turboprops) or fans (geared turbofans).

> [!example] Worked example
> An engine delivers 150 kW at 2700 rpm. $\omega = 2\pi(2700)/60 = 282.7$ rad/s, so $T = P/\omega = 531$ N·m.

## Combined loading
A shaft that bends and twists sees normal and shear stress together. The maximum principal stress is
$$\sigma_{1} = \frac{\sigma}{2} + \sqrt{\left(\frac{\sigma}{2}\right)^2 + \tau^2}$$
and the maximum shear stress is the square-root term alone. Ductile materials are checked with Tresca or von Mises criteria.

> [!tip] Stress concentrations
> Holes, keyways and sharp fillets raise local stress by a factor $K_t$ (often 2–3). Generous fillet radii in CAD are not cosmetic.
`},
{ id: "dynamics", title: "Dynamics, energy and machines", sub: "Motion, Newton's laws, work, power, gears", trainers: ["m-suvat", "m-energy", "m-gears", "m-momentum", "m-rotdyn"], md: String.raw`
## Kinematics (constant acceleration)
$$v = u + at, \quad s = ut + \tfrac12 at^2, \quad v^2 = u^2 + 2as, \quad s = \tfrac{(u+v)}{2}t$$
Projectiles: treat horizontal (constant velocity) and vertical (acceleration $g = 9.81$ m/s² down) separately.

## Newton's laws
1. A body stays at rest or in uniform motion unless a resultant force acts.
2. $F = ma$, or more generally force = rate of change of momentum.
3. Every action has an equal and opposite reaction. Jet and rocket thrust come from this: the engine pushes gas backwards, the gas pushes the engine forwards.

**Thrust** of a jet: $F = \dot m (v_{exit} - v_{inlet})$ (plus a pressure term if the nozzle is not fully expanded).

## Work, energy and power
- Work: $W = Fs\cos\theta$
- Kinetic energy: $E_k = \tfrac12 mv^2$; rotating: $E_k = \tfrac12 I\omega^2$
- Potential energy: $E_p = mgh$; spring: $E = \tfrac12 kx^2$
- Power: $P = W/t = Fv$
- Efficiency: $\eta = P_{out}/P_{in}$

Conservation of energy is often the fastest route: $E_{k1} + E_{p1} = E_{k2} + E_{p2} + \text{losses}$.

## Momentum and impulse
Momentum $p = mv$. Impulse $= F\Delta t = \Delta p$. In a collision with no external force, total momentum is conserved. A perfectly inelastic collision (bodies stick) loses the most kinetic energy.

## Rotational dynamics
| Linear | Rotational |
|---|---|
| $s$, $v$, $a$ | $\theta$, $\omega$, $\alpha$ |
| $m$ | $I$ (mass moment of inertia) |
| $F = ma$ | $T = I\alpha$ |
| $P = Fv$ | $P = T\omega$ |

For a solid disc $I = \tfrac12 mr^2$; for a thin ring $I = mr^2$. Flywheels store energy as $\tfrac12 I\omega^2$.

## Gears, pulleys and mechanical advantage
Gear ratio $= \dfrac{N_{driven}}{N_{driver}} = \dfrac{\omega_{in}}{\omega_{out}}$. Speed goes down by the ratio, torque goes up by the ratio (times efficiency):
$$T_{out} = T_{in} \times \text{ratio} \times \eta$$
An idler gear changes direction, not ratio. Compound trains multiply ratios. Reduction gearboxes on turboprops and turboshafts cut turbine speed (tens of thousands of rpm) to propeller or rotor speed (around 2000 rpm or a few hundred rpm).

## Circular motion
Centripetal acceleration $a = v^2/r = \omega^2 r$, so the force needed is $F = mv^2/r$. Turbine blades see enormous centripetal loads, which is why blade root design matters.
`},
{ id: "thermo", title: "Thermodynamics and engines", sub: "Gas laws, cycles, piston and gas-turbine engines", trainers: ["m-gaslaw", "m-carnot", "m-otto", "m-cr"], md: String.raw`
## Basic ideas
- **System**: the thing you analyse. Closed (fixed mass, e.g. gas in a cylinder) or open (flow through, e.g. a turbine).
- **Temperature** must be in kelvin in thermodynamic equations: $T(K) = T(°C) + 273.15$.
- **Heat** $Q$ and **work** $W$ are energy in transit.

## Ideal gas law
$$pV = mRT \qquad \text{or} \qquad \frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$$
For air, $R = 287$ J/kg·K and $\gamma = c_p/c_v = 1.4$.

| Process | Rule |
|---|---|
| Isothermal | $pV$ = constant |
| Isobaric | $V/T$ = constant |
| Isochoric | $p/T$ = constant |
| Adiabatic (isentropic) | $pV^\gamma$ = constant, $T_2/T_1 = (V_1/V_2)^{\gamma-1}$ |

## The laws of thermodynamics
- **First law**: energy is conserved. For a closed system $Q - W = \Delta U$. For steady flow, $\dot Q - \dot W = \dot m\,\Delta h$ (plus KE and PE changes).
- **Second law**: heat flows from hot to cold by itself; no engine turns all heat into work. The best possible efficiency between $T_H$ and $T_C$ is the **Carnot efficiency**
$$\eta_{Carnot} = 1 - \frac{T_C}{T_H}$$

## Reciprocating (piston) engines
The four strokes: **intake, compression, power, exhaust**. Spark-ignition engines follow the ideal **Otto cycle**, with efficiency depending only on compression ratio $r$:
$$\eta_{Otto} = 1 - \frac{1}{r^{\gamma-1}}$$
- **Compression ratio** $r = \dfrac{V_{swept} + V_{clearance}}{V_{clearance}}$
- **Displacement** = bore area × stroke × number of cylinders
- Aircraft piston engines are usually horizontally opposed, air-cooled, with dual magneto ignition for redundancy.
- **Detonation** (knock) limits compression ratio; higher-octane fuel resists it.
- Brake horsepower is measured at the shaft; indicated horsepower is from cylinder pressure. Mechanical efficiency = bhp/ihp.

## Gas-turbine engines
Work on the **Brayton cycle**: compression → constant-pressure combustion → expansion → exhaust. Ideal efficiency rises with pressure ratio $r_p$:
$$\eta_{Brayton} = 1 - \frac{1}{r_p^{(\gamma-1)/\gamma}}$$

| Type | How thrust or power is made | Typical use |
|---|---|---|
| Turbojet | all air through core, fast exhaust jet | early jets, missiles |
| Turbofan | big fan; most air bypasses the core | airliners (high bypass ratio) |
| Turboprop | turbine drives a propeller via gearbox | regional aircraft |
| Turboshaft | turbine drives a shaft | helicopters, APUs |

Main sections: inlet, compressor (axial or centrifugal), diffuser, combustor, turbine, exhaust nozzle. **Bypass ratio** = bypass air mass flow ÷ core air mass flow. A higher bypass ratio gives better propulsive efficiency and less noise.

> [!key] Why turbine inlet temperature matters
> Hotter turbine inlet temperature means higher thermal efficiency and specific thrust, which is why turbine blades are single-crystal nickel superalloys with internal cooling passages and thermal barrier coatings.

## Engine monitoring
Exhaust gas temperature (EGT), oil pressure and temperature, N1/N2 spool speeds, fuel flow and engine pressure ratio (EPR) are watched in the cockpit. Overtemperature events and foreign-object damage are major inspection triggers.
`},
{ id: "fluids", title: "Fluids and aerodynamics", sub: "Pressure, Bernoulli, Reynolds number, lift and drag", trainers: ["m-pressure", "m-bernoulli", "m-reynolds", "m-lift", "m-continuity", "m-mach"], md: String.raw`
## Fluid statics
Pressure in a fluid at depth $h$: $p = p_0 + \rho g h$. Pressure acts equally in all directions. **Buoyancy** (Archimedes): upthrust = weight of fluid displaced = $\rho_{fluid} V g$.

Gauge pressure is measured relative to atmosphere; absolute pressure includes it. Standard sea-level pressure is 101 325 Pa.

## Continuity
For steady incompressible flow, mass in = mass out:
$$\dot m = \rho A v = \text{constant} \quad\Rightarrow\quad A_1 v_1 = A_2 v_2$$
Narrow the pipe and the flow speeds up.

## Bernoulli's equation
Along a streamline, for steady, incompressible, inviscid flow:
$$p + \tfrac12\rho v^2 + \rho g z = \text{constant}$$
Faster flow means lower static pressure. **Dynamic pressure** is $q = \tfrac12\rho v^2$. A **pitot-static** tube measures total minus static pressure to give airspeed. A **venturi** uses the pressure drop in a throat (carburettors, flow meters).

## Viscosity and Reynolds number
$$Re = \frac{\rho v L}{\mu} = \frac{vL}{\nu}$$
It compares inertial to viscous forces. In pipes, flow is laminar below about 2300 and turbulent above about 4000. Over wings, the boundary layer starts laminar and transitions to turbulent.

## The atmosphere
In the International Standard Atmosphere (ISA) at sea level: $T = 15$ °C, $p = 101.325$ kPa, $\rho = 1.225$ kg/m³. Temperature falls about 6.5 °C per 1000 m up to the tropopause at 11 km. Thinner air means less lift and less engine power at altitude, which is why **density altitude** matters for take-off performance.

## Lift and drag
$$L = \tfrac12\rho v^2 S C_L, \qquad D = \tfrac12\rho v^2 S C_D$$
- $S$: wing area, $C_L$: lift coefficient (rises with angle of attack until the **stall**, typically 15–18°).
- Drag = **parasite drag** (form, skin friction, interference; grows with $v^2$) + **induced drag** (from making lift; falls as speed rises). Minimum total drag, and best lift-to-drag ratio, is where they are equal.
- **Aspect ratio** $AR = b^2/S$. High aspect ratio wings (gliders, airliners) have less induced drag.

## Compressibility and Mach number
$$M = \frac{v}{a}, \qquad a = \sqrt{\gamma R T}$$
At sea level $a \approx 340$ m/s. Above about Mach 0.3 air density changes noticeably. Near Mach 1, shock waves form and **wave drag** rises sharply; swept wings delay this.

> [!exam] Remember
> Lift depends on the square of speed. Double the speed and lift (and drag) go up four times.
`},
{ id: "flight", title: "Flight mechanics and aircraft structures", sub: "Four forces, load factor, turns, airframes, propellers", trainers: ["m-loadfactor", "m-wingload", "m-prop", "m-cg"], md: String.raw`
## The four forces
In straight and level flight at constant speed: **lift = weight** and **thrust = drag**. Climbing needs excess thrust (or power); descending trades height for speed.

## Load factor and turning
Load factor $n = L/W$. In a level turn at bank angle $\phi$:
$$n = \frac{1}{\cos\phi}$$
At 60° bank, $n = 2$: the wings carry twice the weight. Stall speed rises with $\sqrt{n}$:
$$V_{s,turn} = V_s\sqrt{n}$$
Turn radius $r = \dfrac{v^2}{g\tan\phi}$.

The **V-n diagram** shows the speeds and load factors an aircraft is certified for. Normal category aircraft: +3.8 to −1.52 g; utility: +4.4 g; aerobatic: +6 g.

## Stability and control
- **Longitudinal stability** (pitch): the centre of gravity must be ahead of the neutral point. Too far aft and the aircraft becomes unstable; too far forward and the elevator cannot raise the nose for landing.
- Elevator controls pitch, ailerons roll, rudder yaw. Flaps add lift and drag for slow flight; slats delay the stall.
- **Weight and balance**: CG = total moment ÷ total weight, where moment = weight × arm from the datum.

## Airframe structures
- **Truss**: tubes and wires (early aircraft, some light aircraft fuselages).
- **Monocoque**: the skin carries all loads (like an egg).
- **Semi-monocoque**: skin stiffened by frames, stringers and longerons. Used in almost all modern aircraft.
- Wings: spars carry bending, ribs give shape, the skin and stringers form a torsion box.
- Materials: aluminium alloys (2024 for fatigue-loaded skins, 7075 for strength), titanium near engines, CFRP composites (787, A350 are about 50% composite by weight).
- **Fatigue**: pressurised fuselages see one cycle per flight. Damage-tolerant design assumes cracks exist and inspects before they reach critical length.

## Propellers
A propeller blade is a rotating wing. Blade angle decreases from root to tip (twist) because the tip moves faster. **Fixed-pitch** propellers are a compromise; **constant-speed** propellers change pitch to hold rpm. Tip speed should stay below about Mach 0.85–0.9:
$$v_{tip} = \sqrt{(\pi D n)^2 + V^2}$$
where $n$ is in rev/s. **Feathering** turns blades edge-on to cut drag after an engine failure.

> [!tip] Propeller efficiency
> $\eta_{prop} = \dfrac{T V}{P_{shaft}}$, usually 0.8–0.88 in cruise for a good design.
`},
{ id: "vibration", title: "Vibration, fatigue and design", sub: "Natural frequency, resonance, S-N curves, the design process", trainers: ["m-natfreq", "m-fatigue"], md: String.raw`
## Simple harmonic motion
A mass $m$ on a spring of stiffness $k$ vibrates at
$$\omega_n = \sqrt{\frac{k}{m}}, \qquad f_n = \frac{1}{2\pi}\sqrt{\frac{k}{m}}$$
For a static deflection $\delta_{st}$ under its own weight, $f_n = \dfrac{1}{2\pi}\sqrt{g/\delta_{st}}$.

## Damping and resonance
Damping ratio $\zeta$: under-damped ($\zeta < 1$) oscillates and decays; critically damped ($\zeta = 1$) returns fastest without overshoot; over-damped ($\zeta > 1$) is slow. If forcing frequency matches $f_n$, amplitude grows: **resonance**. Engine mounts, rotor blades and propellers are tuned so running speeds avoid natural frequencies. Aircraft must be shown free from **flutter** (aero-elastic instability) up to beyond their maximum speed.

## Fatigue
Repeated stress below the UTS can still cause failure. An **S-N curve** plots stress amplitude against cycles to failure. Steels show an **endurance limit** (about half the UTS) below which life is effectively infinite; aluminium does not, so aluminium airframes have finite fatigue lives.

Fatigue cracks start at stress concentrations: holes, scratches, corrosion pits, sharp corners. **Miner's rule** sums damage from different stress levels: $\sum n_i/N_i = 1$ at failure.

## The design process
1. Define the need and specification (loads, life, mass, cost, regulations).
2. Generate concepts; choose with a weighted decision matrix.
3. Embodiment design: sizing calculations, material choice, CAD.
4. Detail design: drawings, tolerances, analysis (FEA, CFD).
5. Prototype, test, iterate.
6. Manufacture and support in service.

## Materials selection
Ashby charts plot properties (strength vs density, stiffness vs cost) so you can pick a material that maximises a performance index. A light, stiff tie favours high $E/\rho$; a light, stiff beam favours high $E^{1/2}/\rho$.

## Fasteners and joints
Bolts in tension: preload clamps the joint so external load mostly reduces clamp force rather than adding to bolt load. Aircraft use rivets (solid, blind), Hi-Loks and torque-controlled bolts with locking (safety wire, self-locking nuts, cotter pins).
`},
]);

ER.addQuestions("mech", [
{ q: "What is 1 MPa in N/mm²?", choices: ["1 N/mm²", "1000 N/mm²", "0.001 N/mm²", "10 N/mm²"], a: 0, ex: "1 MPa = 10⁶ N/m² = 10⁶ N / 10⁶ mm² = 1 N/mm²." },
{ q: "A pin support provides how many reaction components in 2D?", choices: ["2 forces", "1 force", "2 forces and a moment", "None"], a: 0, ex: "A pin stops movement in both directions but allows rotation." },
{ q: "A fixed (built-in) support provides…", choices: ["Two forces and a moment", "One force", "Two forces", "A moment only"], a: 0 },
{ q: "What does the area under a stress-strain curve represent?", choices: ["Toughness (energy per volume)", "Stiffness", "Hardness", "Yield strength"], a: 0 },
{ q: "Which property is the gradient of the elastic part of the stress-strain curve?", choices: ["Young's modulus", "Poisson's ratio", "UTS", "Ductility"], a: 0 },
{ q: "Poisson's ratio for most metals is about…", choices: ["0.3", "0.05", "0.5", "1.0"], a: 0 },
{ q: "Aircraft ultimate load is limit load multiplied by…", choices: ["1.5", "1.0", "2.0", "3.8"], a: 0, ex: "Structures carry limit load without permanent deformation and ultimate (1.5 × limit) without failure." },
{ q: "Doubling the depth of a rectangular beam increases I by a factor of…", choices: ["8", "2", "4", "16"], a: 0, ex: "I = bd³/12, so doubling d gives 2³ = 8." },
{ q: "Where is bending stress zero in a beam?", choices: ["On the neutral axis", "At the top fibre", "At the bottom fibre", "At the supports only"], a: 0 },
{ q: "In torsion of a solid shaft, shear stress is greatest…", choices: ["At the outer surface", "At the centre", "Uniform everywhere", "At mid-radius"], a: 0 },
{ q: "Why are hollow shafts used in aircraft?", choices: ["Better stiffness and strength per unit mass", "Cheaper to make", "Carry more bending", "They don't twist at all"], a: 0 },
{ q: "Power transmitted by a shaft is…", choices: ["P = Tω", "P = T/ω", "P = Fω", "P = Tω²"], a: 0 },
{ q: "In a gearbox with ratio 3:1 (reduction), output torque (ideal) is…", choices: ["3 × input torque", "Input torque ÷ 3", "Same as input", "9 × input"], a: 0 },
{ q: "What is the four-stroke order?", choices: ["Intake, compression, power, exhaust", "Compression, intake, power, exhaust", "Intake, power, compression, exhaust", "Power, exhaust, intake, compression"], a: 0 },
{ q: "The ideal Otto cycle efficiency depends only on…", choices: ["Compression ratio (and γ)", "Engine speed", "Fuel type", "Number of cylinders"], a: 0 },
{ q: "Which gas turbine type powers most helicopters?", choices: ["Turboshaft", "Turbojet", "Turbofan", "Ramjet"], a: 0 },
{ q: "Bypass ratio is…", choices: ["Bypass mass flow ÷ core mass flow", "Core ÷ bypass mass flow", "Fan diameter ÷ core diameter", "Pressure ratio of the fan"], a: 0 },
{ q: "The ideal Brayton cycle efficiency increases with…", choices: ["Pressure ratio", "Exhaust temperature", "Bypass ratio", "Altitude only"], a: 0 },
{ q: "Why do aircraft piston engines use dual magnetos?", choices: ["Redundancy and better combustion", "To double power", "To charge the battery", "To start the engine"], a: 0 },
{ q: "Detonation in a piston engine is…", choices: ["Uncontrolled explosive combustion of the end gas", "Normal flame spread", "Fuel starvation", "Spark plug fouling"], a: 0 },
{ q: "ISA sea-level air density is…", choices: ["1.225 kg/m³", "1.000 kg/m³", "1.293 kg/m³", "0.905 kg/m³"], a: 0 },
{ q: "ISA temperature lapse rate in the troposphere is about…", choices: ["6.5 °C per 1000 m", "2 °C per 1000 m", "10 °C per 1000 m", "1 °C per 1000 m"], a: 0 },
{ q: "According to Bernoulli, where flow speeds up the static pressure…", choices: ["Falls", "Rises", "Stays the same", "Becomes zero"], a: 0 },
{ q: "Laminar pipe flow occurs for Reynolds numbers below about…", choices: ["2300", "230", "23 000", "230 000"], a: 0 },
{ q: "If airspeed doubles (same C_L and density), lift becomes…", choices: ["4 times larger", "2 times larger", "Unchanged", "Half"], a: 0 },
{ q: "Induced drag ___ as speed increases in level flight.", choices: ["Decreases", "Increases", "Stays constant", "Doubles"], a: 0 },
{ q: "In a level 60° banked turn, the load factor is…", choices: ["2", "1.5", "1.15", "3"], a: 0, ex: "n = 1/cos 60° = 2." },
{ q: "Stall speed in a turn at load factor n is…", choices: ["V_s√n", "V_s × n", "V_s / n", "V_s n²"], a: 0 },
{ q: "Most modern airframes are…", choices: ["Semi-monocoque", "Pure monocoque", "Truss", "Geodesic"], a: 0 },
{ q: "What carries most bending load in a wing?", choices: ["The spars", "The ribs", "The fairings", "The flaps"], a: 0 },
{ q: "A constant-speed propeller changes ___ to hold rpm.", choices: ["Blade pitch", "Diameter", "Number of blades", "Gear ratio"], a: 0 },
{ q: "Why are propeller blades twisted?", choices: ["Tip moves faster, so angle must fall towards the tip", "For strength only", "To reduce weight", "To reduce noise only"], a: 0 },
{ q: "If the centre of gravity is too far aft, the aircraft becomes…", choices: ["Less stable, possibly unstable in pitch", "More stable", "Heavier", "Unable to roll"], a: 0 },
{ q: "Natural frequency of a mass-spring system is…", choices: ["(1/2π)√(k/m)", "2π√(m/k)", "k/m", "√(km)"], a: 0 },
{ q: "Critical damping gives…", choices: ["Fastest return with no overshoot", "Continuous oscillation", "Very slow return", "Resonance"], a: 0 },
{ q: "Which metal has a clear fatigue endurance limit?", choices: ["Steel", "Aluminium", "Copper", "Magnesium"], a: 0 },
{ q: "Fatigue cracks usually start at…", choices: ["Stress concentrations such as holes and scratches", "The neutral axis", "Polished surfaces", "Low-stress areas"], a: 0 },
{ q: "Specific stiffness is…", choices: ["E/ρ", "E × ρ", "σy/E", "ρ/E"], a: 0 },
{ q: "A bolt in double shear carrying 20 kN with area 50 mm² has shear stress…", num: 200, unit: "MPa", ex: "τ = F/(2A) = 20000/(2×50) = 200 MPa." },
{ q: "Mach number at sea level ISA for 170 m/s (a = 340 m/s)?", num: 0.5, tol: { abs: 0.01 }, ex: "M = 170/340 = 0.5." },
{ q: "Carnot efficiency between 1200 K and 300 K (as a decimal)?", num: 0.75, tol: { abs: 0.005 }, ex: "η = 1 − 300/1200 = 0.75." },
{ q: "A 2 kg mass at 10 m/s has kinetic energy of…", num: 100, unit: "J" },
{ q: "Gauge pressure at 10 m depth in water (ρ = 1000, g = 9.81), in kPa?", num: 98.1, unit: "kPa" },
{ q: "Weight × arm from the datum is called the…", choices: ["Moment", "Load factor", "Mean aerodynamic chord", "Index"], a: 0 },
{ q: "Exhaust gas temperature (EGT) is monitored mainly to protect the…", choices: ["Turbine", "Propeller", "Fuel pump", "Landing gear"], a: 0 },
]);

ER.addCards("mech", [
["Stress", "Internal force per unit area, $\\sigma = F/A$. Unit Pa (N/m²); 1 MPa = 1 N/mm²."],
["Strain", "Change in length ÷ original length, $\\varepsilon = \\delta/L$. No units."],
["Young's modulus", "Stiffness of a material in the elastic region, $E = \\sigma/\\varepsilon$. Steel ≈ 200 GPa, aluminium ≈ 70 GPa."],
["Yield strength", "Stress at which permanent (plastic) deformation begins. Use 0.2% proof stress when there is no clear yield point."],
["Ultimate tensile strength", "The maximum engineering stress a material reaches before necking and fracture."],
["Factor of safety", "Failure stress ÷ working stress. Aircraft: ultimate load = 1.5 × limit load."],
["Poisson's ratio", "Lateral strain ÷ axial strain (made positive). About 0.3 for metals."],
["Second moment of area", "Resistance of a cross-section to bending, $I$. Rectangle $bd^3/12$; circle $\\pi D^4/64$."],
["Neutral axis", "The line through a beam's section where bending stress is zero; passes through the centroid."],
["Section modulus", "$Z = I/y_{max}$; maximum bending stress $= M/Z$."],
["Polar second moment of area", "$J$, resistance to twisting. Solid shaft $\\pi D^4/32$."],
["Couple", "Two equal, opposite, parallel forces. Its moment is the same about any point."],
["Coefficient of friction", "$\\mu = F_{max}/N$. Static is usually larger than kinetic."],
["Moment of inertia (mass)", "Rotational equivalent of mass, $I$. Solid disc $\\tfrac12 mr^2$."],
["Gear ratio", "Driven teeth ÷ driver teeth. Torque multiplies by it, speed divides by it."],
["Efficiency", "Useful output power ÷ input power."],
["Isentropic process", "Adiabatic and reversible: $pV^{\\gamma}$ = constant."],
["Carnot efficiency", "Best possible heat-engine efficiency: $1 - T_C/T_H$ (kelvin)."],
["Otto cycle", "Ideal spark-ignition cycle. $\\eta = 1 - 1/r^{\\gamma-1}$."],
["Brayton cycle", "Ideal gas-turbine cycle: isentropic compression, constant-pressure heat addition, isentropic expansion."],
["Compression ratio", "(Swept + clearance volume) ÷ clearance volume."],
["Bypass ratio", "Mass flow of air bypassing the core ÷ mass flow through the core."],
["Turboprop", "Gas turbine driving a propeller through a reduction gearbox."],
["Turboshaft", "Gas turbine whose power is taken off as shaft power, e.g. helicopter rotors."],
["EGT", "Exhaust gas temperature. Key engine health indication; overtemperature damages the turbine."],
["Detonation", "Explosive, uncontrolled combustion of the end gas in a piston engine (knock)."],
["Continuity equation", "$A_1v_1 = A_2v_2$ for incompressible flow."],
["Bernoulli's equation", "$p + \\tfrac12\\rho v^2 + \\rho g z$ = constant along a streamline."],
["Dynamic pressure", "$q = \\tfrac12\\rho v^2$."],
["Reynolds number", "$Re = \\rho vL/\\mu$. Laminar pipe flow below ~2300."],
["Mach number", "Speed ÷ local speed of sound, $a = \\sqrt{\\gamma RT}$."],
["Lift equation", "$L = \\tfrac12\\rho v^2 S C_L$."],
["Induced drag", "Drag caused by producing lift (wingtip vortices). Falls as speed rises."],
["Parasite drag", "Form, skin-friction and interference drag. Grows with $v^2$."],
["Aspect ratio", "Span² ÷ wing area. High AR = less induced drag."],
["Angle of attack", "Angle between the chord line and the relative airflow."],
["Stall", "Loss of lift when the critical angle of attack (≈15–18°) is exceeded and flow separates."],
["Load factor", "Lift ÷ weight, $n$. In a level turn $n = 1/\\cos\\phi$."],
["Semi-monocoque", "Airframe where skin is stiffened by frames, stringers and longerons."],
["Spar", "Main spanwise beam of a wing, carrying bending loads."],
["Feathering", "Turning propeller blades edge-on to the airflow to cut drag after an engine failure."],
["Natural frequency", "$f_n = \\tfrac{1}{2\\pi}\\sqrt{k/m}$. Forcing at this frequency causes resonance."],
["Flutter", "Self-excited aero-elastic oscillation of a structure; can be destructive."],
["Fatigue", "Failure under repeated stress cycles below the UTS."],
["S-N curve", "Stress amplitude against number of cycles to failure."],
["Miner's rule", "Cumulative fatigue damage: $\\sum n_i/N_i = 1$ at failure."],
]);
