// Civil & Structural: notes, question bank, flashcards.
ER.addNotes("civil", [
{ id: "loads", title: "Loads and load paths", sub: "Dead, imposed, wind, snow; limit states and load factors", trainers: ["c-ulsload", "c-udl", "c-selfweight", "c-wind"], md: String.raw`
## What a structure must carry
- **Dead (permanent) loads $G$**: self-weight of the structure, finishes, fixed services. Self-weight = volume × unit weight (reinforced concrete ≈ 25 kN/m³, steel ≈ 78.5 kN/m³, timber ≈ 5 kN/m³).
- **Imposed (live) loads $Q$**: people, furniture, vehicles, stored goods. Typical floor values: homes 1.5 kN/m², offices 2.5–3 kN/m², crowds 5 kN/m².
- **Environmental loads**: wind, snow, temperature, earthquake, water and soil pressure.
- **Accidental loads**: impact, explosion, fire.

## Load paths
Load flows from where it is applied to the ground: slab → secondary beams → primary beams → columns → foundations → soil. A good structure has a clear, continuous load path. Lateral loads (wind, earthquake) need their own path through braced frames, shear walls or moment frames.

## Area loads to line loads
A one-way slab spanning between beams sends half its load each way. A beam that supports a strip of slab of width $b$ (the **tributary width**) carries
$$w = (\text{area load}) \times b \quad \text{kN/m}$$

## Limit state design
- **Ultimate limit state (ULS)**: collapse, rupture, buckling, overturning. Check strength.
- **Serviceability limit state (SLS)**: deflection, cracking, vibration. Check that the structure is usable and looks right.

Loads are multiplied by **partial factors** at ULS. In the Eurocodes the basic combination is
$$1.35G_k + 1.5Q_k$$
At SLS the characteristic combination uses factors of 1.0: $G_k + Q_k$. Materials get their own partial factors too (concrete $\gamma_c = 1.5$, reinforcement $\gamma_s = 1.15$, steel $\gamma_{M0} = 1.0$).

## Wind
Wind pressure rises with the square of speed: $q = \tfrac12\rho v^2$ (with $\rho \approx 1.226$ kg/m³). Codes adjust for terrain, height, building shape (pressure coefficients) and gusts. Windward walls are pushed, leeward walls and roofs are sucked.

## Snow, seismic and others
Snow loads depend on altitude and roof shape (drifts collect against parapets). Seismic design uses ductile detailing so the structure bends without collapsing. Thermal movement needs movement joints in long buildings and bridges.

> [!exam] Exam habit
> Always state whether you are working at ULS or SLS, list $G_k$ and $Q_k$ separately, then factor them.
`},
{ id: "reactions", title: "Equilibrium, reactions and determinacy", sub: "Supports, free-body diagrams, statically determinate or not", trainers: ["c-reactions", "c-pointreact", "c-determinacy", "c-overhang"], md: String.raw`
## Support types
| Support | Restrains | Reactions |
|---|---|---|
| Roller | vertical movement | 1 |
| Pin (hinge) | horizontal and vertical movement | 2 |
| Fixed | movement and rotation | 3 (2 forces + moment) |

## Equations of equilibrium
$$\sum F_x = 0, \quad \sum F_y = 0, \quad \sum M = 0$$
For a simply supported beam with a point load $P$ at distance $a$ from the left support $A$ (span $L$, $b = L - a$):
$$R_B = \frac{Pa}{L}, \qquad R_A = \frac{Pb}{L}$$
A uniformly distributed load (UDL) $w$ over the whole span gives $R_A = R_B = wL/2$. For moment calculations, replace a UDL by its resultant $wL$ acting at its centre.

## Determinacy
A structure is **statically determinate** if equilibrium alone gives all reactions and internal forces. For beams in 2D:
- $r$ = number of reactions. If $r = 3$ (and they are not all parallel or concurrent): determinate. $r > 3$: indeterminate to degree $r - 3$. $r < 3$: a mechanism (unstable).

For pin-jointed plane trusses with $m$ members, $r$ reactions and $j$ joints:
$$m + r = 2j \text{ (determinate)}, \quad m + r > 2j \text{ (indeterminate)}, \quad m + r < 2j \text{ (mechanism)}$$

For rigid-jointed plane frames: degree of indeterminacy $= 3m + r - 3j$ (minus releases).

## Why indeterminate structures are common
Continuous beams and rigid frames are indeterminate. They are stiffer, carry load by more than one path (**redundancy**) and redistribute moment if one part yields. The price is that you need compatibility (deformation) as well as equilibrium to analyse them.

> [!tip] Check your reactions
> After finding reactions, check $\sum F_y = 0$ with the total load. It catches most arithmetic slips.
`},
{ id: "sfbm", title: "Shear force and bending moment", sub: "Sign conventions, standard cases, drawing diagrams", trainers: ["c-mmax", "c-sfpoint", "c-bmat", "c-cantilever", "c-contraflexure"], md: String.raw`
## Definitions
At any section through a beam:
- **Shear force $V$**: the sum of vertical forces on one side of the section.
- **Bending moment $M$**: the sum of moments about the section of forces on one side.

Sign convention (common in UK texts): **sagging** moment is positive (beam smiles, bottom in tension), **hogging** is negative.

## Relationships
$$\frac{dM}{dx} = V, \qquad \frac{dV}{dx} = -w$$
- Where $V = 0$, $M$ is a maximum or minimum.
- Under a UDL, $V$ is a sloping line and $M$ is a parabola.
- Under point loads only, $V$ is stepped and $M$ is made of straight lines.
- A point load makes a jump in the shear diagram equal to the load.

## Standard cases to remember
| Beam and load | Max moment | Max shear |
|---|---|---|
| Simply supported, UDL $w$ | $wL^2/8$ at midspan | $wL/2$ |
| Simply supported, central point load $P$ | $PL/4$ | $P/2$ |
| Simply supported, point load at $a$ | $Pab/L$ under the load | larger reaction |
| Cantilever, UDL $w$ | $wL^2/2$ at the support (hogging) | $wL$ |
| Cantilever, end point load $P$ | $PL$ at the support (hogging) | $P$ |

## Drawing diagrams step by step
1. Find the reactions.
2. Start at the left end. Move right, adding forces to get $V$.
3. Find $M$ at key points (supports, point loads, where $V = 0$) using moments of forces to the left.
4. Join with straight lines (point loads) or curves (UDLs).
5. The moment at a free end or a pin end is zero.

## Points of contraflexure
On overhanging or continuous beams the moment changes from sagging to hogging. Where $M = 0$ is a **point of contraflexure**. Reinforced concrete beams need top steel where moment is hogging and bottom steel where it is sagging, so these points tell you where bars can stop.

> [!example] Worked example
> Simply supported beam, span 6 m, UDL 20 kN/m. Reactions = 20 × 6/2 = 60 kN. Max moment = 20 × 6²/8 = 90 kN·m at midspan.
`},
{ id: "trusses", title: "Trusses", sub: "Method of joints, method of sections, zero-force members", trainers: ["c-joint", "c-section", "c-zeroforce"], md: String.raw`
## Assumptions
A pin-jointed truss is analysed assuming members are connected by frictionless pins, loads act only at joints, and member self-weight is neglected or lumped at joints. So every member carries **axial force only**: tension (pulling on the joint, positive) or compression (pushing on the joint, negative).

## Method of joints
Each joint is a particle in equilibrium: $\sum F_x = 0$ and $\sum F_y = 0$. Start at a joint with at most two unknown member forces (often a support), solve, then move to the next joint.

For a member at angle $\theta$ to the horizontal carrying force $F$, its components are $F\cos\theta$ and $F\sin\theta$.

## Method of sections
Cut through the truss across no more than three members whose forces are unknown. Take the part on one side as a free body and use all three equilibrium equations. Taking moments about the point where two of the cut members meet gives the third member's force directly. Ideal for finding a few forces in the middle of a long truss.

## Zero-force members
- At an unloaded joint with two non-collinear members, both are zero-force members.
- At an unloaded joint with three members, two of them collinear, the third is a zero-force member.

They still matter: they brace compression members against buckling and carry load when the loading changes.

## Common forms
Pratt (diagonals in tension under gravity loads; good for steel), Howe (diagonals in compression; traditional timber), Warren (equilateral triangles, alternating tension and compression), and K-trusses. For a simply supported truss under gravity, the top chord is in compression and the bottom chord in tension.

> [!tip] Sign check
> If your answer comes out negative when you assumed tension, the member is in compression. Keep the assumption and the sign; don't redraw.
`},
{ id: "deflection", title: "Deflection and indeterminate structures", sub: "Standard deflections, limits, the stiffness method", trainers: ["c-deflect", "c-defpoint", "c-cantdef", "c-span-depth"], md: String.raw`
## Why deflection matters
Too much deflection cracks finishes, makes floors feel bouncy, and lets water pond on roofs. Typical limits: span/360 for floors with brittle finishes, span/250 overall for concrete, span/200 for some steel roof members.

## The elastic curve
$$EI\frac{d^2y}{dx^2} = M(x)$$
Integrate twice and apply boundary conditions (zero deflection at supports, zero slope at a fixed end). $EI$ is the **flexural rigidity**.

## Standard results
| Beam and load | Max deflection |
|---|---|
| Simply supported, UDL | $\dfrac{5wL^4}{384EI}$ |
| Simply supported, central point load | $\dfrac{PL^3}{48EI}$ |
| Cantilever, UDL | $\dfrac{wL^4}{8EI}$ |
| Cantilever, end point load | $\dfrac{PL^3}{3EI}$ |
| Fixed-fixed, UDL | $\dfrac{wL^4}{384EI}$ |

Deflection rises with span to the **fourth** power under a UDL. Doubling the span makes it 16 times bigger.

> [!warning] Units
> Use N and mm with $E$ in N/mm² and $I$ in mm⁴, and the deflection comes out in mm. Remember a UDL in kN/m is the same number in N/mm.

## Superposition
For linear elastic structures, deflections and moments from separate loads can be added.

## Indeterminate structures
You need compatibility as well as equilibrium. Methods include:
- **Force (flexibility) method**: remove redundants, calculate the gaps they would close, solve for them.
- **Moment distribution** (Hardy Cross): iterate fixed-end moments using distribution factors (relative stiffness $4EI/L$ or $3EI/L$) and carry-over factors of ½.
- **Stiffness (displacement) method**: $\{F\} = [K]\{d\}$. Assemble member stiffness matrices, apply supports, solve for joint displacements, recover forces. This is the basis of every structural analysis program and of the finite element method.

Fixed-end moments: UDL on a fixed-fixed beam gives $wL^2/12$ hogging at each end and $wL^2/24$ sagging at midspan.
`},
{ id: "design", title: "Steel, concrete and timber design", sub: "Buckling, section classes, reinforced concrete basics", trainers: ["c-euler", "c-slender", "c-rcbeam", "c-steelbend", "c-cover"], md: String.raw`
## Columns and buckling
Short columns fail by crushing: $N = A f_y$. Slender columns fail by **buckling** at the Euler load
$$P_{cr} = \frac{\pi^2 EI}{L_e^2}$$
**Effective length** $L_e$ depends on end restraint:

| Ends | $L_e$ |
|---|---|
| Pinned–pinned | $1.0L$ |
| Fixed–fixed | $0.5L$ (codes often use 0.7L) |
| Fixed–pinned | $0.7L$ |
| Fixed–free (flagpole) | $2.0L$ |

**Slenderness** $\lambda = L_e/r$ where the radius of gyration $r = \sqrt{I/A}$. Real columns are checked with buckling curves that allow for imperfections and residual stress.

## Structural steel
- Grades S275 and S355 (yield 275 and 355 N/mm²); $E = 210$ GPa.
- Standard sections: Universal Beams (UB) and Columns (UC), channels, angles, hollow sections (CHS, RHS, SHS).
- Bending resistance: $M = W f_y / \gamma_{M0}$, using the plastic modulus $W_{pl}$ for compact (Class 1 or 2) sections and the elastic modulus for Class 3.
- **Lateral-torsional buckling**: an unrestrained compression flange can buckle sideways. Restraint from the slab or secondary beams prevents it.
- Connections: bolted (simple or moment) and welded (fillet and butt welds).

## Reinforced concrete
Concrete is strong in compression (C30/37 means 30 MPa cylinder strength) but weak in tension (about a tenth). Steel bars (B500, $f_{yk} = 500$ MPa) carry the tension.
- In a beam, bottom bars resist sagging; top bars resist hogging over supports.
- **Simplified stress block** (Eurocode 2): the concrete compression zone depth is $0.8x$ with stress $0.567 f_{ck}$. Lever arm $z \le 0.95d$, so
$$A_s = \frac{M}{0.87 f_{yk} z}$$
- **Shear links** (stirrups) resist shear and hold the bars in place.
- **Cover** protects bars from corrosion and fire: typically 25–50 mm depending on exposure and fire rating.
- Durability: water/cement ratio, cement content and cover control carbonation and chloride attack.
- Prestressed concrete puts the concrete into compression first, so it stays uncracked in service.

## Timber
Strength classes (C16, C24 softwood; D30+ hardwood; GL for glulam). Strength depends on moisture, load duration and grain direction. Engineered timber (glulam, CLT) allows large spans and mid-rise buildings.

> [!key] Choosing a material
> Steel: fast, light, long spans, needs fire protection. Concrete: mouldable, fire resistant, heavy, high embodied carbon from cement. Timber: low carbon, light, needs moisture and fire design.
`},
{ id: "geotech", title: "Soils and foundations", sub: "Effective stress, bearing capacity, retaining walls", trainers: ["c-bearing", "c-effstress", "c-rankine", "c-footing"], md: String.raw`
## Soil basics
Soils are particles, water and air. Classification:
- **Coarse-grained** (gravel, sand): drain fast, strength from friction angle $\phi'$.
- **Fine-grained** (silt, clay): drain slowly, strength from undrained shear strength $c_u$ in the short term.
- Key indices: water content, plastic and liquid limits, plasticity index, bulk unit weight (about 18–20 kN/m³).

## Effective stress
Terzaghi's principle: the soil skeleton carries the **effective stress**
$$\sigma' = \sigma - u$$
where $\sigma$ is total vertical stress ($\gamma z$ summed through layers) and $u$ is pore water pressure ($\gamma_w h_w$, with $\gamma_w = 9.81$ kN/m³). Soil strength and settlement depend on effective stress. Raising the water table reduces $\sigma'$, which is why saturated slopes fail.

## Shallow foundations
Pad, strip and raft footings spread load onto near-surface soil. Check:
1. **Bearing capacity**: applied pressure $q = (N + \text{footing weight})/A$ must not exceed the allowable bearing pressure. Terzaghi's equation: $q_{ult} = cN_c + \gamma D N_q + 0.5\gamma B N_\gamma$.
2. **Settlement**: immediate (elastic) and consolidation (clays, slow; can take years).
3. Eccentric load: pressure varies across the base; keep the resultant in the middle third so there is no uplift.

## Deep foundations
Piles transfer load to deeper, stronger layers by **end bearing** and **shaft friction**. Used for heavy loads, weak surface soils, or where scour or swelling clays are a risk.

## Retaining walls and earth pressure
Rankine coefficients (smooth vertical wall, level backfill):
$$K_a = \frac{1 - \sin\phi}{1 + \sin\phi}, \qquad K_p = \frac{1 + \sin\phi}{1 - \sin\phi} = \frac{1}{K_a}$$
Active pressure at depth $z$: $p_a = K_a\gamma z$. Total active thrust on a wall of height $H$: $P_a = \tfrac12 K_a\gamma H^2$, acting at $H/3$ above the base. Check the wall for **sliding**, **overturning** and **bearing**. Drainage behind the wall avoids water pressure building up.

## Slopes
Factor of safety = resisting forces ÷ driving forces along a slip surface. Rain, cutting the toe and loading the crest all reduce it.
`},
{ id: "highways", title: "Highways, hydraulics and drainage", sub: "Gradients, curves, Manning's equation, the rational method", trainers: ["c-manning", "c-rational", "c-gradient", "c-superelev", "c-stopping"], md: String.raw`
## Road geometry
- **Gradient** = rise ÷ run, quoted as a percentage. A 1 in 20 slope is 5%.
- **Horizontal alignment**: straights joined by circular curves and transition curves (clothoids) so steering changes gradually.
- **Vertical alignment**: crest and sag curves, sized for sight distance and comfort.
- **Superelevation** (banking) $e$ and side friction $f$ resist the outward pull on a curve:
$$e + f = \frac{v^2}{gR} \qquad (v \text{ in m/s})$$
or $e + f = V^2/(127R)$ with $V$ in km/h.

## Stopping sight distance
Distance travelled during perception-reaction time plus braking distance:
$$SSD = v t_r + \frac{v^2}{2 g f}$$
with $t_r$ often 2 s and $f$ the braking friction (about 0.25–0.35 on wet roads).

## Pavements
Flexible pavements (asphalt layers over granular base) spread load through layers; rigid pavements (concrete slabs) carry it by slab bending. Design depends on traffic in **standard axles** and on subgrade strength (CBR).

## Open-channel flow: Manning's equation
$$V = \frac{1}{n} R^{2/3} S^{1/2}, \qquad Q = AV$$
- $n$: Manning roughness (concrete ≈ 0.013, earth channel ≈ 0.025, natural stream ≈ 0.035).
- $R = A/P$: hydraulic radius (flow area ÷ wetted perimeter). For a full circular pipe $R = D/4$.
- $S$: slope of the channel (m/m).

## Storm drainage: the rational method
Peak runoff from a small catchment:
$$Q = \frac{C\,i\,A}{360} \quad (Q\ \text{m}^3/\text{s},\ i\ \text{mm/h},\ A\ \text{ha})$$
$C$ is the runoff coefficient: roofs and roads about 0.9, lawns 0.1–0.3. Rainfall intensity $i$ is taken for a storm lasting the **time of concentration** (time for water from the farthest point to reach the outlet).

## Sustainable drainage (SuDS)
Swales, permeable paving, attenuation ponds, green roofs and soakaways slow and clean runoff instead of piping it away fast.

## Utilities
Water mains, foul and surface water sewers, gas, electricity and telecoms all share the corridor under a road. Utility plans and surveys locate them before digging; CAD and BIM models coordinate them to avoid clashes.
`},
{ id: "bim", title: "Surveying, site layout and BIM", sub: "Levelling, coordinates, BIM levels, IFC, clash detection", trainers: ["c-levelling", "c-coords", "c-bimquiz"], md: String.raw`
## Levelling
A level gives a horizontal line of sight. Readings on a staff:
- **Backsight (BS)**: first reading after setting up, on a point of known level.
- **Foresight (FS)**: last reading before moving the instrument.
- **Intermediate sight (IS)**: anything in between.

Height of collimation method: $HPC = RL + BS$; then $RL = HPC - \text{reading}$. Rise and fall method: rise = previous reading − current reading. Checks: $\sum BS - \sum FS = $ last RL − first RL.

## Coordinates and setting out
Surveys use grid coordinates (Easting, Northing). Given a bearing $\theta$ (clockwise from north) and distance $d$:
$$\Delta E = d\sin\theta, \qquad \Delta N = d\cos\theta$$
Total stations measure angles and distances; GNSS (GPS) gives positions directly. Setting out transfers design coordinates from CAD onto the ground with pegs and profiles.

## Site layout in CAD
Civil 3D-style tools build a terrain surface (TIN) from survey points, then design alignments, profiles and corridors. Cut and fill volumes come from comparing existing and design surfaces. Drainage networks, plots and utilities are laid out on the same coordinate system.

## Building Information Modelling (BIM)
BIM is a process for creating and managing information about an asset throughout its life, built around a shared 3D model with data attached to every object.
- **Objects, not lines**: a wall knows its type, materials, fire rating and cost.
- **Dimensions** often quoted: 3D (geometry), 4D (time, construction sequencing), 5D (cost), 6D (sustainability), 7D (facilities management).
- **Levels of maturity** (UK): Level 0 (paper/2D CAD), Level 1 (managed CAD, some 3D), Level 2 (federated models from each discipline sharing data in a common format), Level 3 (fully integrated, single shared model).
- **ISO 19650** sets out how information is managed: Employer's Information Requirements, BIM Execution Plan, and a **Common Data Environment (CDE)** where files move through Work in Progress → Shared → Published → Archived.
- **IFC (Industry Foundation Classes)**: the open, vendor-neutral file format for BIM data exchange. **COBie** carries asset data for handover.
- **Level of Detail / Information (LOD/LOI)**: how much geometry and data a model element has at each stage.
- **Clash detection**: federated models are checked automatically for hard clashes (a duct through a beam) and soft clashes (not enough clearance for maintenance).

> [!key] Why BIM matters
> Clashes found in the model cost minutes to fix; clashes found on site cost days. BIM also gives quantity take-off, scheduling and an as-built model for the building's operation.
`},
]);

ER.addQuestions("civil", [
{ q: "The Eurocode basic ULS load combination is…", choices: ["1.35Gk + 1.5Qk", "1.0Gk + 1.0Qk", "1.5Gk + 1.35Qk", "1.2Gk + 1.6Qk only"], a: 0 },
{ q: "Serviceability limit state checks…", choices: ["Deflection, cracking and vibration", "Collapse", "Overturning", "Rupture"], a: 0 },
{ q: "Unit weight of reinforced concrete is about…", choices: ["25 kN/m³", "10 kN/m³", "78.5 kN/m³", "5 kN/m³"], a: 0 },
{ q: "A roller support provides how many reactions?", choices: ["1", "2", "3", "0"], a: 0 },
{ q: "A beam with 5 reactions in 2D is indeterminate to degree…", choices: ["2", "3", "5", "0"], a: 0 },
{ q: "For a pin-jointed plane truss, it is determinate when…", choices: ["m + r = 2j", "m + r = 3j", "m = j", "m + r > 2j"], a: 0 },
{ q: "Max moment in a simply supported beam with UDL w over span L is…", choices: ["wL²/8", "wL²/2", "wL/4", "wL²/12"], a: 0 },
{ q: "Max moment in a cantilever with end point load P is…", choices: ["PL", "PL/4", "PL/2", "PL²/8"], a: 0 },
{ q: "Where the shear force is zero the bending moment is…", choices: ["A maximum or minimum", "Zero", "Equal to the shear", "Undefined"], a: 0 },
{ q: "Under a UDL the bending moment diagram is…", choices: ["A parabola", "A straight line", "Stepped", "A cubic"], a: 0 },
{ q: "A point of contraflexure is where…", choices: ["The bending moment changes sign", "Shear is maximum", "Deflection is maximum", "A support is"], a: 0 },
{ q: "Sagging moment puts the ___ of a beam in tension.", choices: ["Bottom", "Top", "Neutral axis", "Ends"], a: 0 },
{ q: "In a pin-jointed truss members carry…", choices: ["Axial force only", "Bending only", "Shear and bending", "Torsion"], a: 0 },
{ q: "In a simply supported truss under gravity, the top chord is in…", choices: ["Compression", "Tension", "Zero force", "Bending"], a: 0 },
{ q: "An unloaded joint with two non-collinear members has…", choices: ["Two zero-force members", "One zero-force member", "No zero-force members", "Both in tension"], a: 0 },
{ q: "The method of sections cuts through at most ___ unknown members.", choices: ["3", "2", "4", "1"], a: 0 },
{ q: "Max deflection of a simply supported beam with UDL is…", choices: ["5wL⁴/384EI", "wL⁴/8EI", "PL³/48EI", "wL⁴/384EI"], a: 0 },
{ q: "Doubling the span of a simply supported beam under UDL multiplies deflection by…", choices: ["16", "2", "4", "8"], a: 0 },
{ q: "Fixed-end moment for a fixed-fixed beam with UDL is…", choices: ["wL²/12", "wL²/8", "wL²/24", "wL²/2"], a: 0 },
{ q: "The stiffness method solves…", choices: ["{F} = [K]{d}", "M = EI/R", "σ = My/I", "P = π²EI/L²"], a: 0 },
{ q: "Effective length of a fixed–free column of length L is…", choices: ["2L", "L", "0.7L", "0.5L"], a: 0 },
{ q: "Euler buckling load is proportional to…", choices: ["1/Le²", "Le", "1/Le", "Le²"], a: 0 },
{ q: "Radius of gyration r is…", choices: ["√(I/A)", "I/A", "A/I", "√(A/I)"], a: 0 },
{ q: "S355 steel has a nominal yield strength of…", choices: ["355 N/mm²", "35.5 N/mm²", "3550 N/mm²", "275 N/mm²"], a: 0 },
{ q: "Lateral-torsional buckling affects beams whose ___ is unrestrained.", choices: ["Compression flange", "Tension flange", "Web", "Bearing"], a: 0 },
{ q: "C30/37 concrete has a characteristic cylinder strength of…", choices: ["30 MPa", "37 MPa", "3.7 MPa", "300 MPa"], a: 0 },
{ q: "Concrete cover to reinforcement mainly provides…", choices: ["Corrosion and fire protection", "Extra strength", "A smooth finish", "Weight"], a: 0 },
{ q: "Shear links (stirrups) in a concrete beam resist…", choices: ["Shear", "Sagging moment", "Torsion only", "Axial load"], a: 0 },
{ q: "Effective stress is…", choices: ["Total stress − pore water pressure", "Total stress + pore pressure", "Pore pressure alone", "Unit weight × depth"], a: 0 },
{ q: "Raising the water table ___ effective stress.", choices: ["Reduces", "Increases", "Doesn't change", "Doubles"], a: 0 },
{ q: "Rankine Ka for φ = 30° is…", choices: ["1/3", "3", "0.5", "1"], a: 0 },
{ q: "Total active thrust on a wall of height H acts at ___ above the base.", choices: ["H/3", "H/2", "2H/3", "H"], a: 0 },
{ q: "Piles carry load by…", choices: ["End bearing and shaft friction", "Bending only", "Suction", "Tension only"], a: 0 },
{ q: "Consolidation settlement is slow in…", choices: ["Clays", "Gravels", "Sands", "Rock"], a: 0 },
{ q: "Hydraulic radius is…", choices: ["Flow area ÷ wetted perimeter", "Pipe radius", "Diameter ÷ 2", "Wetted perimeter ÷ area"], a: 0 },
{ q: "For a pipe flowing full, hydraulic radius R equals…", choices: ["D/4", "D/2", "D", "πD"], a: 0 },
{ q: "The rational method gives…", choices: ["Peak runoff Q = CiA", "Pipe roughness", "Soil bearing capacity", "Traffic flow"], a: 0 },
{ q: "A 1 in 20 gradient is…", choices: ["5%", "20%", "2%", "0.5%"], a: 0 },
{ q: "In levelling, the first reading after setting up is the…", choices: ["Backsight", "Foresight", "Intermediate sight", "Collimation"], a: 0 },
{ q: "The open, vendor-neutral BIM exchange format is…", choices: ["IFC", "DWG", "RVT", "PDF"], a: 0 },
{ q: "ISO 19650 is about…", choices: ["Information management using BIM", "Steel design", "Concrete mix design", "Road signs"], a: 0 },
{ q: "In a CDE, files move from Work in Progress to…", choices: ["Shared, then Published, then Archived", "Archived first", "Published, then WIP", "Deleted"], a: 0 },
{ q: "4D BIM adds…", choices: ["Time / construction sequence", "Cost", "Facilities management", "Sustainability"], a: 0 },
{ q: "A duct passing through a beam in a federated model is a…", choices: ["Hard clash", "Soft clash", "Workflow clash", "Not a clash"], a: 0 },
{ q: "COBie is used to hand over…", choices: ["Asset data for facilities management", "Structural calculations", "Survey data", "Rendered images"], a: 0 },
{ q: "Simply supported beam, span 8 m, UDL 15 kN/m. Max moment in kN·m?", num: 120, unit: "kN·m", ex: "M = wL²/8 = 15 × 64 / 8 = 120 kN·m." },
{ q: "Self-weight of a 200 mm RC slab (25 kN/m³) in kN/m²?", num: 5, unit: "kN/m²", ex: "0.2 × 25 = 5 kN/m²." },
{ q: "Rankine Kp for φ = 30°?", num: 3, tol: { abs: 0.02 } },
]);

ER.addCards("civil", [
["Dead load", "Permanent load: self-weight of structure, finishes and fixed services ($G_k$)."],
["Imposed load", "Variable load from use: people, furniture, vehicles ($Q_k$)."],
["Load path", "The route load takes from where it is applied down to the foundations."],
["Tributary width", "Width of floor or roof a beam supports; area load × tributary width = line load."],
["Ultimate limit state", "Checks against collapse: strength, buckling, overturning."],
["Serviceability limit state", "Checks usability: deflection, cracking, vibration."],
["Partial factor", "Multiplier on loads or divisor on strengths for safety, e.g. 1.35 on dead load."],
["Statically determinate", "All reactions and internal forces can be found from equilibrium alone."],
["Degree of indeterminacy", "Number of unknowns beyond what equilibrium can solve (redundants)."],
["Mechanism", "A structure with too few restraints; it moves under load."],
["Shear force", "Sum of vertical forces on one side of a section."],
["Bending moment", "Sum of moments about a section of forces on one side."],
["Sagging", "Positive bending: beam curves like a smile, bottom fibres in tension."],
["Hogging", "Negative bending: top fibres in tension, e.g. over supports and in cantilevers."],
["Point of contraflexure", "Where bending moment changes sign (M = 0)."],
["Method of joints", "Truss analysis using ΣFx = 0 and ΣFy = 0 at each joint."],
["Method of sections", "Cut through a truss and use full equilibrium on one part to find member forces."],
["Zero-force member", "Truss member carrying no force under the given loading."],
["Flexural rigidity", "$EI$; resistance of a beam to bending deformation."],
["Moment distribution", "Iterative method for indeterminate beams and frames (Hardy Cross)."],
["Stiffness method", "Matrix method $\\{F\\} = [K]\\{d\\}$, the basis of structural software and FEA."],
["Euler buckling load", "$P_{cr} = \\pi^2EI/L_e^2$ for an ideal slender column."],
["Effective length", "Equivalent pinned length of a column, set by its end restraints."],
["Slenderness ratio", "$L_e/r$; higher values mean more buckling-prone columns."],
["Radius of gyration", "$r = \\sqrt{I/A}$."],
["Lateral-torsional buckling", "Sideways buckling and twisting of a beam with an unrestrained compression flange."],
["Plastic modulus", "$W_{pl}$; used for bending resistance of compact steel sections."],
["Cover", "Concrete between reinforcement and the surface; protects against corrosion and fire."],
["Lever arm", "$z$; distance between compression and tension resultants in an RC beam."],
["Prestressed concrete", "Concrete pre-compressed by tensioned tendons so it stays uncracked."],
["CLT", "Cross-laminated timber: layers glued at right angles to form large structural panels."],
["Effective stress", "$\\sigma' = \\sigma - u$; controls soil strength and settlement."],
["Pore water pressure", "Pressure of water in soil voids, $u = \\gamma_w h_w$."],
["Bearing capacity", "Pressure a soil can carry under a foundation without shear failure."],
["Consolidation", "Slow settlement of clay as pore water drains out under load."],
["Active earth pressure", "Pressure from soil when a wall moves away from it; $K_a\\gamma z$."],
["Passive earth pressure", "Resistance of soil when pushed into; $K_p\\gamma z$."],
["Manning's equation", "$V = \\tfrac{1}{n}R^{2/3}S^{1/2}$ for open-channel flow."],
["Hydraulic radius", "Flow area ÷ wetted perimeter."],
["Rational method", "$Q = CiA/360$ (m³/s, mm/h, ha) for peak runoff."],
["Time of concentration", "Time for runoff from the farthest point of a catchment to reach the outlet."],
["SuDS", "Sustainable drainage systems: swales, ponds, permeable paving, green roofs."],
["Superelevation", "Banking of a road on a curve to resist outward force."],
["Stopping sight distance", "Reaction distance + braking distance a driver needs to stop."],
["Backsight", "First staff reading after setting up a level, on a point of known height."],
["BIM", "Building Information Modelling: managing asset information around shared 3D models."],
["IFC", "Industry Foundation Classes: open, vendor-neutral BIM file format."],
["Common Data Environment", "Single source of project information; WIP → Shared → Published → Archived."],
["Clash detection", "Automatic checking of federated models for hard and soft clashes."],
["Federated model", "Discipline models (architecture, structure, MEP) combined for coordination."],
]);
