// CAD: notes, question bank, flashcards.
ER.addNotes("cad", [
{ id: "intro", title: "What CAD is and how it works", sub: "2D vs 3D, solids, surfaces, meshes, parametric vs direct", trainers: ["k-modeltype", "k-units"], md: String.raw`
## Computer-aided design
CAD software creates, changes and documents designs. It replaced drawing boards for 2D drafting and now builds full 3D models that drive analysis, manufacturing and documentation.

| Field | Typical tools | What they make |
|---|---|---|
| Mechanical / aerospace | SOLIDWORKS, Inventor, CATIA, NX, Creo, Fusion, Onshape, FreeCAD | parts, assemblies, drawings |
| Civil / structural | AutoCAD, Civil 3D, Revit, Tekla, MicroStation | site plans, roads, BIM models |
| Electrical / electronics | KiCad, Altium, EPLAN, AutoCAD Electrical | schematics, PCBs, wiring |
| Robotics / prototyping | Onshape, Fusion, SOLIDWORKS | robot assemblies, printable parts |

## Kinds of geometry
- **2D drafting**: lines, arcs and text on a plane. Still used for layouts, schematics and drawings.
- **Wireframe**: edges only; ambiguous for complex shapes.
- **Surface models**: zero-thickness skins defined by curves (NURBS). Used for car bodies, aircraft lofts and consumer products.
- **Solid models**: watertight volumes that know their mass, volume and centre of gravity. Built using **B-rep** (boundary representation: faces, edges, vertices) and historically **CSG** (combining primitives with union, subtract, intersect).
- **Meshes**: triangles approximating a surface (STL for printing, scans, game assets). No exact curves.

## Parametric, history-based modelling
Most mechanical CAD is **feature-based and parametric**: you sketch a profile, add a feature (extrude, revolve…), and the software records each step in a **feature tree** (history). Change a dimension and everything downstream rebuilds. Dimensions can be driven by equations and variables.

## Direct modelling
Push and pull faces without a history (SpaceClaim, Fusion direct mode, NX Synchronous). Fast for concept work and editing imported geometry, but there is less captured design intent.

## The typical workflow
1. Plan design intent: what will change, what must stay related.
2. Sketch on a plane; constrain fully.
3. Build features from the base feature outward; add fillets and cosmetic features last.
4. Assemble parts with mates.
5. Check: interference, mass properties, motion, simulation.
6. Produce drawings, export manufacturing files, manage revisions in PDM/PLM.

> [!key] Why it matters
> A well-built parametric model is a design you can change in seconds. A badly built one breaks when you touch it. Good habits in the first sketch save hours later.
`},
{ id: "sketching", title: "Sketching and constraints", sub: "Geometric relations, dimensions, fully defined sketches", trainers: ["k-sketchdof", "k-constraint", "k-circlegeom"], md: String.raw`
## Sketch entities
Lines, centre-lines (construction), arcs, circles, splines, rectangles, slots, polygons and points, drawn on a plane or flat face.

## Degrees of freedom in a sketch
Each entity has freedoms: a point has 2 (x, y); a line has 4 (two endpoints); a circle has 3 (centre x, y and radius); an arc has 5. Constraints and dimensions remove freedoms. A sketch is:
- **Under-defined**: some geometry can still move (often shown in blue). Risky; it can change shape unexpectedly.
- **Fully defined**: nothing can move (often black). This is the goal.
- **Over-defined**: conflicting or redundant constraints (red/yellow). Must be fixed.

## Geometric constraints (relations)
| Constraint | What it does |
|---|---|
| Coincident | puts a point on another point, line or curve |
| Horizontal / vertical | aligns a line with the sketch axes |
| Parallel / perpendicular | relates two lines |
| Tangent | smooth join between a line and arc, or two arcs |
| Concentric | circles or arcs share a centre |
| Equal | same length or radius |
| Symmetric | mirror two entities about a centre-line |
| Midpoint | point at the middle of a line |
| Fix / ground | locks geometry in place |

## Dimensions
Driving dimensions set size and position (linear, angular, radial, diameter). Reference (driven) dimensions only report a value. Dimension to the origin or main planes so the part is anchored, and dimension the way the part will be measured or made.

## Good sketching habits
1. Anchor the sketch to the origin.
2. Rough out the shape, add relations first, then dimensions.
3. Use symmetry and equal constraints instead of extra dimensions.
4. Keep sketches simple; several simple features beat one complicated sketch.
5. Use construction geometry for reference lines and bolt-circle centres.
6. Name important dimensions (e.g. Length, Wall) if they will be reused in equations.

> [!tip] Counting freedoms
> A rectangle drawn from 4 lines starts with 16 DOF. Coincident corners remove 8, two horizontals and two verticals remove 4, leaving 4: width, height and position (x, y). Two dimensions plus one coincident corner on the origin fully define it.
`},
{ id: "features", title: "Features", sub: "Extrude, revolve, sweep, loft, fillets, shells, patterns, holes", trainers: ["k-extrude", "k-revolve", "k-shell", "k-pattern", "k-featurepick", "k-draft"], md: String.raw`
## Sketch-based features
- **Extrude (boss/base or cut)**: push a profile along a straight line. End conditions: blind (set depth), through all, up to next, up to surface, mid-plane (symmetric). Volume = profile area × depth.
- **Revolve**: spin a profile about an axis; shafts, pulleys, bottles. A profile must not cross the axis. Volume by Pappus: $V = 2\pi\bar r A$, where $\bar r$ is the distance from the axis to the profile's centroid.
- **Sweep**: move a profile along a path (pipes, springs, handrails). Needs a profile and a path, plus guide curves if the section changes.
- **Loft**: blend between two or more profiles on different planes (aircraft wings, transitions, ducts).
- **Rib**: thin wall from an open sketch, to stiffen.

## Applied (placed) features
- **Fillet**: round an edge (internal = fillet, external = round). Reduces stress concentrations and makes parts easier to handle and mould.
- **Chamfer**: bevel an edge (e.g. 1 × 45°), helps assembly and removes sharp edges.
- **Shell**: hollow a solid, leaving walls of set thickness, with chosen faces removed. Enclosures and housings.
- **Draft**: taper faces (1–3°) so moulded or cast parts release from the tool.
- **Hole wizard / hole feature**: standard holes: simple, counterbore, countersink, tapped (e.g. M6 × 1.0 tap drill 5.0 mm), with cosmetic threads.

## Patterns and mirrors
- **Linear pattern**: copies along one or two directions with set spacing and count.
- **Circular pattern**: copies around an axis (bolt circles, spokes, blades). Equal spacing = 360° ÷ count.
- **Curve-driven** and **sketch-driven** patterns follow a path or sketch points.
- **Mirror**: reflect features about a plane; keeps symmetric parts symmetric.

## Feature order and robustness
1. Base feature: the largest, simplest shape.
2. Major additions and cuts.
3. Holes, patterns.
4. Fillets, chamfers and cosmetic features last; shell after fillets usually.

Rebuild errors come from features referencing faces or edges that later change. Reference planes and sketches where possible rather than model edges.

> [!example] Worked example
> A 60 × 40 mm rectangle extruded 10 mm has volume 24 000 mm³. In aluminium (2.7 g/cm³ = 0.0027 g/mm³) that is 64.8 g.
`},
{ id: "intent", title: "Design intent and parametric control", sub: "Equations, global variables, configurations, design tables", trainers: ["k-equation", "k-mass", "k-intentquiz"], md: String.raw`
## Design intent
**Design intent** is how the model should behave when it changes. Examples:
- The holes must always stay centred on the plate.
- The wall thickness must be the same everywhere.
- The bracket width must follow the motor width.

You capture intent with the choice of sketch plane and origin, constraints, which dimensions you use, feature order, and relations to other parts.

## Equations and global variables
Link dimensions with equations: Hole_Spacing = Width − 2 × Edge_Distance. Global variables (Thickness = 3 mm) drive many features at once. Spreadsheets or design tables can drive whole families of parts.

## Configurations and families
One file can hold several versions of a part (short/long bolt, with/without holes). **Design tables** list configurations in rows and parameters in columns. This is how standard part libraries work.

## Mass properties
CAD calculates volume, surface area, mass (volume × density), centre of mass and moments of inertia once you assign a material. Use them to:
- check weight targets (aircraft, robots, drones)
- find centre of gravity for stability
- feed inertia into motion and dynamics calculations.

Densities to remember: steel 7.85 g/cm³, aluminium 2.70, titanium 4.43, PLA 1.24, ABS 1.04, nylon 1.14, water 1.00.

## Top-down vs bottom-up design
- **Bottom-up**: design each part separately, then assemble. Simple, robust, good for standard parts.
- **Top-down**: design parts in the context of the assembly, often from a **skeleton** or **master sketch** that holds key layout geometry. Change the layout and the parts follow. Powerful but needs care with external references.

## Naming and organisation
Name features (Base_Plate, Motor_Mount_Holes), use folders, and keep consistent file naming and part numbers. Product data management (PDM/PLM) tracks revisions, approvals and who changed what.
`},
{ id: "assemblies", title: "Assemblies and mates", sub: "Constraints between parts, DOF, interference, motion, BOMs", trainers: ["k-matedof", "k-matepick", "k-stackup", "k-interference"], md: String.raw`
## Assemblies
An assembly brings parts (and sub-assemblies) together. The first part is usually **fixed** (grounded); others are positioned with **mates** (constraints, joints).

## Standard mates
| Mate | Effect |
|---|---|
| Coincident | faces, edges or points touch or lie in the same plane |
| Concentric | cylindrical faces share an axis |
| Parallel / perpendicular | faces or axes aligned |
| Distance / angle | set offset or angle |
| Tangent | surface touches a cylinder or sphere |
| Lock | fixes two parts together completely |

**Mechanical mates** model mechanisms: gear (ratio), rack and pinion, cam follower, screw (pitch), hinge, slot, and limit mates for motion ranges.

Each unconstrained part has 6 DOF. A pin in a hole (concentric) leaves 2 DOF (slide and spin); adding a coincident face mate leaves 1 (spin). Leave exactly the freedoms the real mechanism has, so you can drag it and test motion.

## Checks
- **Interference detection**: finds volumes where parts overlap. Some are intentional (press fits, threads).
- **Clearance verification**: minimum gaps between parts.
- **Collision detection** during motion.
- **Motion studies**: animate, then apply motors, springs and gravity to get forces, speeds and positions.
- **Tolerance stack-up**: add worst-case tolerances along a chain of dimensions to make sure parts still fit.

## Documentation
- **Exploded views** show how parts go together, used in assembly instructions.
- **Bill of materials (BOM)**: item number, part number, description, quantity. Generated automatically from the assembly.
- **Balloons** on drawings link parts to BOM item numbers.

## Big assemblies
Use sub-assemblies, lightweight or simplified representations, and avoid unnecessary in-context references. Robotics teams (FTC/FRC) often split the robot into drivetrain, intake, lift and arm sub-assemblies so team members can work in parallel; cloud CAD (Onshape) lets them edit at the same time.
`},
{ id: "drawings", title: "Engineering drawings", sub: "Projection, views, sections, line types, dimensioning", trainers: ["k-projection", "k-scale", "k-linetype", "k-drawquiz"], md: String.raw`
## Why drawings still matter
A model shows the shape. A drawing is the legal document that says how to make and inspect it: dimensions, tolerances, material, finish, revisions and approvals. Standards: **ISO 128/129** and **BS 8888** (UK), **ASME Y14.5** (US).

## Orthographic projection
Views looking straight at the front, top and side.
- **First-angle** (ISO, UK and Europe): the plan (top view) goes **below** the front view and the left-side view goes on the **right**. The view is drawn on the far side of the object.
- **Third-angle** (US, also common in UK industry): the top view goes **above** the front view and the right-side view on the right. The view is drawn on the near side.
The projection symbol (a truncated cone) in the title block says which is used.

## Other views
- **Isometric**: 3D pictorial with axes at 120° (30° to horizontal). Good for understanding, not for dimensions.
- **Section views**: imagine cutting the part and looking at the cut face; cut material is **hatched** at 45°. Full, half, offset, aligned and broken-out sections. Ribs, shafts and fasteners are usually not hatched when cut lengthwise.
- **Auxiliary views**: true shape of inclined faces.
- **Detail views**: enlarged circle of a small area (e.g. Detail A, scale 5:1).

## Line types
| Line | Use |
|---|---|
| Continuous thick | visible edges and outlines |
| Continuous thin | dimension lines, projection lines, hatching, leaders |
| Dashed thin | hidden edges |
| Chain thin (long dash, dot) | centre lines, lines of symmetry, pitch circles |
| Chain thick at ends | cutting planes for sections |

## Scales
Written drawing:object. 1:2 is half size, 2:1 is double size. Common scales: 1:1, 1:2, 1:5, 1:10, 2:1, 5:1. Building plans use 1:50, 1:100; site plans 1:500, 1:1250. Real length = drawing length × scale denominator ÷ numerator.

## Dimensioning rules
1. Each feature dimensioned once; no redundant dimensions.
2. Dimension from datums (functional surfaces) where possible.
3. Place dimensions outside the view, on the view that shows the feature most clearly.
4. Don't dimension to hidden lines.
5. Units (normally mm) stated in the title block.
6. Diameters ⌀, radii R, threads M8 × 1.25, counterbores ⌴, countersinks ⌵.

## Title block
Part name and number, material, finish, scale, projection symbol, general tolerances, drawn/checked/approved, date, sheet number and **revision** (with a revision table describing each change).
`},
{ id: "tolerances", title: "Tolerances, fits and GD&T", sub: "Limits, ISO fits, geometric tolerances, datums", trainers: ["k-limits", "k-fit", "k-gdt", "k-thread"], md: String.raw`
## Why tolerances
No part is made exactly to size. A **tolerance** is the permitted variation. Tight tolerances cost more (slower machining, more inspection), so tolerance only what the function needs.

- **Bilateral**: 25 ± 0.1 (24.9 to 25.1)
- **Unilateral**: 25 +0.1/−0
- **Limits**: written as max and min sizes.
- **General tolerances** (ISO 2768 fine/medium/coarse) apply where no specific tolerance is given.

## Fits between holes and shafts
| Fit | Meaning | Example use |
|---|---|---|
| Clearance | shaft always smaller than hole | sliding and rotating parts (H7/g6, H8/f7) |
| Transition | could be slightly loose or tight | locating parts (H7/k6) |
| Interference | shaft always bigger than hole | press-fitted bearings, gears (H7/p6) |

ISO 286 uses a letter (position) and number (grade). Capital letters are holes, lower case are shafts. The **hole-basis system** (H holes, lower deviation zero) is most common because standard drills and reamers make H holes.

Calculations: maximum clearance = largest hole − smallest shaft; minimum clearance = smallest hole − largest shaft. If minimum clearance is negative, it is interference.

## Geometric dimensioning and tolerancing (GD&T)
Size tolerances don't control shape or position fully. GD&T adds tolerance zones in a **feature control frame**: [symbol | tolerance (with ⌀ for cylindrical zones) | datums A B C].

| Type | Symbols |
|---|---|
| Form (no datum) | flatness ⏥, straightness, circularity ○, cylindricity |
| Orientation | parallelism ∥, perpendicularity ⟂, angularity ∠ |
| Location | **position ⌖**, concentricity, symmetry |
| Runout | circular runout ↗, total runout |
| Profile | profile of a line, profile of a surface |

- **Datums** are reference features (A primary, B secondary, C tertiary) that set up the measuring frame.
- **Maximum material condition (MMC, Ⓜ)**: the state with the most material (smallest hole, largest shaft). Applying position at MMC gives **bonus tolerance** as the feature departs from MMC.
- True position tolerance zone diameter $= 2\sqrt{\Delta x^2 + \Delta y^2}$ for measured offsets $\Delta x$, $\Delta y$.

## Surface finish
Ra (average roughness) in µm: 3.2 is a typical machined finish, 0.8 is fine (bearing seats), 0.4 and below is ground or polished.

## Threads
Metric threads: M10 × 1.5 = 10 mm nominal diameter, 1.5 mm pitch (coarse). Tap drill ≈ nominal − pitch (8.5 mm for M10). Shown on drawings with cosmetic threads (thin line for the thread root).
`},
{ id: "formats", title: "File formats, simulation and manufacturing", sub: "STEP, STL, DXF, IFC, Gerber; FEA; CAM; CAD across fields", trainers: ["k-format", "k-fea", "k-printprep", "k-fieldtool"], md: String.raw`
## File formats
| Format | Type | Use |
|---|---|---|
| Native (.SLDPRT, .IPT, .F3D, .CATPart) | full history | working files; only open in their own software |
| **STEP** (.stp, AP203/214/242) | neutral B-rep solid | swapping 3D models between CAD systems |
| IGES (.igs) | neutral, older, surfaces | legacy exchange |
| Parasolid (.x_t) / ACIS (.sat) | kernel formats | exchange between systems on the same kernel |
| **STL** / 3MF / OBJ | triangle mesh | 3D printing, scanning, graphics |
| **DXF** / DWG | 2D (and 3D) drawing | laser/waterjet profiles, AutoCAD drawings |
| PDF | drawing for people | sharing drawings |
| **IFC** | open BIM | buildings and infrastructure |
| **Gerber** + drill | PCB layers | sending PCBs to manufacture |

Neutral formats lose the feature history: you get a "dumb solid". STL loses exact curves; finer tessellation gives smoother parts but bigger files.

## Simulation (CAE)
- **FEA (finite element analysis)**: divides the part into small elements (a **mesh**), applies material, fixtures (restraints) and loads, and solves $\{F\} = [K]\{d\}$ for displacements, then stresses (von Mises for ductile metals). Check the factor of safety = yield ÷ max von Mises stress.
- Refine the mesh where stress changes quickly (fillets, holes) and check the answer converges.
- Garbage in, garbage out: wrong restraints give wrong answers. Sanity-check against hand calculations.
- **CFD** for fluid flow, **thermal**, **modal** (natural frequencies), **buckling**, **fatigue** and **motion** analysis.
- **Topology optimisation** and **generative design** remove material where it isn't needed, often producing organic shapes suited to 3D printing.

## Manufacturing from CAD
- **CAM**: generate CNC toolpaths (facing, pocketing, contouring, drilling) from the model; output G-code.
- **3D printing**: export STL/3MF, slice into layers and toolpaths, print.
- **Sheet metal**: CAD unfolds parts into flat patterns using bend allowance or K-factor.
- **Moulding and casting**: draft, uniform walls, fillets; mould tools are designed in CAD too.
- **Rendering** (photo-realistic images) for design reviews and marketing.

## CAD across the four fields
- **Mechanical & aerospace**: parametric solids, surfacing for aerodynamic shapes, tight tolerances, PLM for certification records.
- **Civil & structural**: 2D drafting for plans, Civil 3D for surfaces, alignments and corridors, BIM (Revit, Tekla) for coordinated 3D models with data.
- **Electrical & electronics**: ECAD for schematics and PCBs, plus MCAD collaboration (export the board as STEP to check it fits the enclosure).
- **Robotics & prototyping**: assemblies to test fitment and motion before building; export for printing, laser cutting and CNC.
`},
]);

ER.addQuestions("cad", [
{ q: "A history-based model that rebuilds when you change a dimension is called…", choices: ["Parametric", "Direct", "Mesh", "Wireframe"], a: 0 },
{ q: "Which representation is a watertight volume with mass properties?", choices: ["Solid model", "Wireframe", "Surface model", "Point cloud"], a: 0 },
{ q: "B-rep stands for…", choices: ["Boundary representation", "Basic repetition", "Bézier representation", "Binary repository"], a: 0 },
{ q: "A sketch where nothing can move is…", choices: ["Fully defined", "Under-defined", "Over-defined", "Floating"], a: 0 },
{ q: "How many DOF does a circle have in a 2D sketch?", choices: ["3", "2", "4", "1"], a: 0 },
{ q: "Which constraint makes two circles share a centre?", choices: ["Concentric", "Coincident", "Equal", "Tangent"], a: 0 },
{ q: "Which constraint gives a smooth join between a line and an arc?", choices: ["Tangent", "Perpendicular", "Concentric", "Midpoint"], a: 0 },
{ q: "Which feature spins a profile about an axis?", choices: ["Revolve", "Extrude", "Loft", "Shell"], a: 0 },
{ q: "Which feature blends between profiles on different planes?", choices: ["Loft", "Sweep", "Revolve", "Fillet"], a: 0 },
{ q: "Which feature moves a profile along a path?", choices: ["Sweep", "Loft", "Extrude", "Draft"], a: 0 },
{ q: "Which feature hollows a part leaving walls?", choices: ["Shell", "Draft", "Rib", "Chamfer"], a: 0 },
{ q: "Draft angles are added so parts…", choices: ["Release from moulds", "Look nicer", "Are stronger", "Weigh less"], a: 0 },
{ q: "Fillets should generally be added…", choices: ["Near the end of the feature tree", "First", "Before the base feature", "Never"], a: 0 },
{ q: "A circular pattern of 8 holes spaces them at…", choices: ["45°", "8°", "40°", "30°"], a: 0 },
{ q: "Design intent means…", choices: ["How the model should behave when it changes", "The colour scheme", "The file name", "The render settings"], a: 0 },
{ q: "Designing parts within the assembly from a master sketch is…", choices: ["Top-down design", "Bottom-up design", "Direct modelling", "Reverse engineering"], a: 0 },
{ q: "A design table drives…", choices: ["Multiple configurations from a spreadsheet", "FEA meshing", "Rendering", "CAM toolpaths"], a: 0 },
{ q: "An unconstrained part in an assembly has how many DOF?", choices: ["6", "3", "0", "12"], a: 0 },
{ q: "A concentric mate between a pin and hole leaves how many DOF?", choices: ["2", "1", "0", "4"], a: 0 },
{ q: "Which tool finds overlapping volumes between parts?", choices: ["Interference detection", "Mass properties", "Exploded view", "Section view"], a: 0 },
{ q: "A BOM lists…", choices: ["Item, part number, description and quantity", "Only dimensions", "Toolpaths", "Mesh statistics"], a: 0 },
{ q: "In first-angle projection, the plan (top) view is placed…", choices: ["Below the front view", "Above the front view", "To the left of the front view", "Anywhere"], a: 0 },
{ q: "Third-angle projection is the standard mainly in…", choices: ["The USA", "Germany", "France", "All of Europe"], a: 0 },
{ q: "Hidden edges on a drawing are shown with…", choices: ["Thin dashed lines", "Thick continuous lines", "Chain lines", "Wavy lines"], a: 0 },
{ q: "Centre lines are drawn as…", choices: ["Thin chain (long dash, dot)", "Thick continuous", "Thin dashed", "Hatching"], a: 0 },
{ q: "Cut material in a section view is shown by…", choices: ["Hatching", "Dots", "Colour only", "Dashed lines"], a: 0 },
{ q: "A drawing scale of 1:5 means…", choices: ["The drawing is one fifth of real size", "Five times real size", "Real size", "Five pages"], a: 0 },
{ q: "An isometric view has axes at ___ to the horizontal.", choices: ["30°", "45°", "60°", "15°"], a: 0 },
{ q: "The UK standard for technical product documentation is…", choices: ["BS 8888", "ASME Y14.5", "ISO 9001", "BS 7671"], a: 0 },
{ q: "H7/g6 is a…", choices: ["Clearance fit", "Interference fit", "Transition fit", "Thread"], a: 0 },
{ q: "H7/p6 is a…", choices: ["Interference fit", "Clearance fit", "Transition fit", "Running fit"], a: 0 },
{ q: "In ISO fits, capital letters refer to…", choices: ["Holes", "Shafts", "Threads", "Surface finish"], a: 0 },
{ q: "Why is the hole-basis system common?", choices: ["Standard drills and reamers make H holes", "Shafts are harder to measure", "It's required by law", "Holes are always bigger"], a: 0 },
{ q: "Which GD&T control needs no datum?", choices: ["Flatness", "Position", "Parallelism", "Perpendicularity"], a: 0 },
{ q: "MMC for a hole is its…", choices: ["Smallest size", "Largest size", "Nominal size", "Average size"], a: 0 },
{ q: "M8 × 1.25 means…", choices: ["8 mm diameter, 1.25 mm pitch", "8 threads per mm", "1.25 mm diameter", "8 mm long"], a: 0 },
{ q: "Tap drill for M10 × 1.5 is about…", choices: ["8.5 mm", "10 mm", "9.5 mm", "7 mm"], a: 0 },
{ q: "Which neutral format best swaps solid models between CAD systems?", choices: ["STEP", "STL", "PDF", "PNG"], a: 0 },
{ q: "Which format is a triangle mesh for 3D printing?", choices: ["STL", "STEP", "DXF", "IFC"], a: 0 },
{ q: "Which format is usual for 2D laser-cutting profiles?", choices: ["DXF", "STL", "Gerber", "IFC"], a: 0 },
{ q: "Importing a STEP file gives you…", choices: ["A solid without feature history", "Full feature history", "A mesh only", "Drawings"], a: 0 },
{ q: "In FEA, ductile metal failure is usually checked with…", choices: ["Von Mises stress", "Principal strain only", "Displacement only", "Temperature"], a: 0 },
{ q: "Refining an FEA mesh until results stop changing is checking…", choices: ["Convergence", "Interference", "Tolerance", "Draft"], a: 0 },
{ q: "CAM software outputs…", choices: ["G-code toolpaths", "Gerber files", "IFC models", "BOMs"], a: 0 },
{ q: "Generative design / topology optimisation…", choices: ["Removes material where it isn't needed", "Adds fillets", "Creates drawings", "Renders images"], a: 0 },
{ q: "Which CAD tool is most used for BIM?", choices: ["Revit", "KiCad", "SOLIDWORKS", "Cura"], a: 0 },
{ q: "Which tool is open-source ECAD for PCBs?", choices: ["KiCad", "Revit", "Civil 3D", "CATIA"], a: 0 },
{ q: "Volume of a 50 × 20 mm rectangle extruded 8 mm, in mm³?", num: 8000, unit: "mm³" },
{ q: "A drawing at 1:2 shows a line 40 mm long. Real length in mm?", num: 80, unit: "mm" },
]);

ER.addCards("cad", [
["CAD", "Computer-aided design: creating, modifying and documenting designs with software."],
["Parametric modelling", "Feature-based modelling driven by dimensions and relations; changes rebuild the model."],
["Direct modelling", "Editing geometry by pushing and pulling faces without a feature history."],
["Feature tree", "The ordered history of sketches and features in a parametric part."],
["Solid model", "Watertight 3D volume with mass properties."],
["Surface model", "Zero-thickness skins, often NURBS, for complex shapes."],
["Mesh", "Triangles approximating a surface (STL, scans)."],
["B-rep", "Boundary representation: a solid defined by its faces, edges and vertices."],
["NURBS", "Non-uniform rational B-splines: exact mathematical curves and surfaces."],
["Fully defined sketch", "Every entity's position and size is fixed by constraints and dimensions."],
["Over-defined sketch", "Has conflicting or redundant constraints."],
["Coincident", "Constraint placing a point on another point, line or curve."],
["Concentric", "Constraint giving circles or arcs the same centre."],
["Construction geometry", "Reference sketch entities that don't create features."],
["Extrude", "Feature pushing a profile along a straight line."],
["Revolve", "Feature spinning a profile around an axis."],
["Sweep", "Feature moving a profile along a path."],
["Loft", "Feature blending between two or more profiles."],
["Shell", "Feature hollowing a solid to a set wall thickness."],
["Fillet", "Rounded edge; reduces stress concentration."],
["Chamfer", "Bevelled edge."],
["Draft", "Taper on faces so moulded parts release from the tool."],
["Pattern", "Copies of a feature in a linear, circular or sketch-driven arrangement."],
["Design intent", "How a model should behave when dimensions change."],
["Global variable", "Named value driving several dimensions."],
["Configuration", "A variant of a part or assembly in the same file."],
["Design table", "Spreadsheet driving configurations."],
["Mass properties", "Volume, mass, centre of mass and inertia computed from the model."],
["Top-down design", "Designing parts in the context of the assembly, often from a skeleton sketch."],
["Bottom-up design", "Designing parts separately, then assembling them."],
["Mate", "Assembly constraint between parts (coincident, concentric, distance…)."],
["Interference detection", "Finding volumes where assembled parts overlap."],
["Exploded view", "Assembly view with parts pulled apart along assembly paths."],
["Bill of materials", "Table of items, part numbers, descriptions and quantities."],
["Tolerance stack-up", "Adding tolerances along a chain of dimensions to check fit."],
["PDM/PLM", "Product data / lifecycle management: revision control and workflows for CAD."],
["Orthographic projection", "2D views looking straight at an object's faces."],
["First-angle projection", "ISO/European: plan below the front view, left view on the right."],
["Third-angle projection", "US: plan above the front view, right view on the right."],
["Section view", "View of an imaginary cut through a part, with hatching."],
["Detail view", "Enlarged view of a small area of a drawing."],
["Auxiliary view", "View perpendicular to an inclined face showing its true shape."],
["Title block", "Drawing box with part name, number, material, scale, projection, approvals, revision."],
["Tolerance", "Permitted variation in a dimension."],
["Clearance fit", "Shaft always smaller than hole."],
["Interference fit", "Shaft always larger than hole; pressed together."],
["Transition fit", "May be slightly loose or slightly tight."],
["Hole-basis system", "Fits defined on standard H holes, varying the shaft."],
["GD&T", "Geometric dimensioning and tolerancing: controls form, orientation, location, runout and profile."],
["Feature control frame", "GD&T box: symbol, tolerance, datum references."],
["Datum", "Reference feature that sets up the measuring frame (A, B, C)."],
["MMC", "Maximum material condition: smallest hole or largest shaft."],
["Position tolerance", "GD&T control on the location of a feature from datums."],
["Ra", "Average surface roughness in µm."],
["STEP", "Neutral 3D solid exchange format (ISO 10303)."],
["STL", "Triangle-mesh format for 3D printing."],
["DXF", "2D drawing exchange format; used for laser and waterjet cutting."],
["FEA", "Finite element analysis: meshing a part to compute stress and deflection."],
["Von Mises stress", "Equivalent stress used to predict yielding in ductile materials."],
["Mesh convergence", "Refining the FEA mesh until results stop changing."],
["CAM", "Computer-aided manufacturing: CNC toolpaths from CAD."],
["G-code", "Machine instructions for CNC machines and 3D printers."],
["Generative design", "Algorithm-generated shapes meeting loads and constraints with minimum material."],
["K-factor", "Sheet-metal ratio locating the neutral axis, used in bend allowance."],
]);
