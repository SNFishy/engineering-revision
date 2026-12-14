---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "SOLIDWORKS Commands"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Formula and Data Sheet|Data Sheet]] [[Data Book|Data Book]] [[Engineering Data Sheet|Exam Sheet]] [[Compare Tables|Compare]] [[Glossary|Glossary]] [[Command Words|Command Words]] [[Units and Conversions|Units]]

# SOLIDWORKS Commands
> [!lede]
> Every tool the NJIT tutorials use, what it does, and the chapter where it first appears.

> [!sec] Sketch tools
> | Command | What it does | First used |
> |---|---|---|
> | Line / Centerline | Straight entities; centerlines are construction (symmetry, axes) | Ch 51 |
> | Rectangle / Center Rectangle | Four-sided profiles, from corner or centre | Ch 51, 53 |
> | Circle / Arc (tangent, centre-point, 3-point) | Round geometry | Ch 52, 66 |
> | Polygon | Regular polygons (hex heads) | Ch 57 |
> | Slot | Straight and arc slots | Ch 51 |
> | Sketch Fillet | Rounds sketch corners | Ch 59 |
> | Smart Dimension | Adds driving dimensions (diametric across a centerline) | Ch 51, 54 |
> | Add Relation | Horizontal, vertical, coincident, tangent, equal, coradial, symmetric, pierce | Ch 52 |
> | Trim Entities | Removes sketch segments | Ch 52 |
> | Mirror Entities | Mirrors sketch geometry about a centerline | Ch 58 |
> | Convert Entities | Projects model edges into the sketch | Ch 58 |
> | Offset Entities | Copies entities at a distance | Ch 63 |
> | 3D Sketch | Sketch in space (Tab switches planes) | Ch 59 |
> | Sketch Text | Text on a curve for emboss/engrave | Ch 66 |

> [!sec]- Features
> | Command | What it does | First used |
> |---|---|---|
> | Extruded Boss/Base | Adds material by extruding | Ch 51 |
> | Extruded Cut | Removes material (Blind, Through All, Mid Plane, Up To Surface) | Ch 51 |
> | Revolved Boss/Base / Revolved Cut | Rotates a profile about an axis | Ch 54, 55 |
> | Swept Boss/Base | Profile along a path | Ch 59 |
> | Lofted Boss/Base | Blends profiles | Ch 65 |
> | Helix/Spiral | Helical curve | Ch 64 |
> | Fillet / Chamfer | Rounds / bevels edges | Ch 52, 53 |
> | Shell | Hollows to a uniform wall | Ch 63 |
> | Rib | Reinforcing web from an open sketch | Ch 51, 63 |
> | Hole Wizard | Standard tapped, counterbored, countersunk holes | Ch 58 |
> | Linear / Circular Pattern | Repeats features | Ch 58, 63 |
> | Mirror (features/bodies) | Mirrors about a plane | Ch 54 |
> | Reference Plane / Axis | Construction geometry for features | Ch 63 |
> | Thin Feature | Gives an open/closed sketch a wall | Ch 72 |

> [!sec]- Surfaces
> | Command | What it does |
> |---|---|
> | Revolved / Extruded Surface | Zero-thickness surfaces |
> | Trim Surface | Removes surface regions |
> | Knit Surface | Joins surfaces (can form a solid) |
> | Thicken | Turns a surface into a solid |

> [!sec]- Assemblies
> | Command | What it does | First used |
> |---|---|---|
> | Insert Component | Adds parts/sub-assemblies (first is fixed) | Ch 68 |
> | Mate: Coincident, Concentric, Distance, Cylindrical, Parallel | Removes degrees of freedom | Ch 68–70 |
> | Copy with Mates | Duplicates a part with its mates | Ch 69 |
> | Move with Triad | Repositions a component | Ch 70 |
> | Interference Detection | Finds overlapping parts | Ch 70 |
> | Exploded View | Separates parts in steps | Ch 68 |
> | Toolbox | Standard hardware library | Ch 71 |
> | Edit Component / New Part in assembly | Top-down modelling | Ch 72 |
> | Motion Study (Animation, Motion Analysis), Motor, Trace Path | Simulates mechanisms | Ch 75 |

> [!sec]- Drawings and output
> | Command | What it does | First used |
> |---|---|---|
> | Model View / Projected View | Places orthographic and isometric views | Ch 74 |
> | Model Items | Imports dimensions | Ch 74 |
> | Centerline / Center Mark | Axis and hole annotations | Ch 74 |
> | Auto Balloon | Numbers components | Ch 73 |
> | Bill of Materials | Parts table | Ch 73 |
> | Edit Sheet Format | Title block | Ch 73 |
> | Save As PDF / STL | Export | Ch 60, 73 |
> | SOLIDWORKS Visualize | Photoreal rendering | Ch 62 |
> | PrusaSlicer (external) | STL → G-code | Ch 61 |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
