---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 86
page: "simple"
field: "statics"
tags: ["oc/ch86", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 86"]]})
```

> [!tabs]
> [[86 Source Notes|Source]] **Simple** [[86 Trainers|Trainers]] [[86 Derivations|Derivs]] [[86 Flashcards|Flashcards]] [[86 Practice Questions|Questions]] [[86 Exam Paper|Paper]] [[86 Definitions|Defs]] [[86 Equations|Eqns]] [[85 Simple Notes|◀ 85]] [[87 Simple Notes|87 ▶]]

# 86 · Internal Forces (simple)

> [!lede]
> Notes for chapter 86 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 86, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 86, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 86})
```

> [!oneline] In one sentence
> Cutting a beam and balancing one side shows the internal normal force, shear force and bending moment at that section, and plotting V and M along the beam (where dV/dx = −w and dM/dx = V) gives the diagrams used for design.

## Key points
- **Internal forces** at a cut: normal force N, shear force V and bending moment M.
- **Method**: find the reactions, cut at x, draw the free-body diagram of one side, apply equilibrium.
- **Relationships**: dV/dx = −w(x) and dM/dx = V. Jumps in V happen at point loads; jumps in M happen at applied couples.
- **Shapes**: no load means V is constant and M is linear. A uniform load makes V linear and M parabolic.
- **Maximum moment** occurs where V = 0 or changes sign.
- **Standard results**: a simply supported beam with central point load has M_max = PL/4; with a uniform load, M_max = wL²/8. A cantilever with an end load has M_max = PL at the wall.
- **Sign convention**: positive moment sags (concave up); positive shear turns the segment clockwise.

## Common mistakes
- Forgetting the reactions before cutting.
- Missing the jump in moment at an applied couple.

## Internal forces
When a member carries load, every cross-section inside it transmits forces from one part to the other. To find them, you **cut** the member at the section of interest and draw a free-body diagram of one side. Equilibrium gives the internal forces needed to hold that part in place:
- the **axial (normal) force** along the member,
- the **shear force** across the member,
- the **bending moment** that tends to bend it.

## Sign conventions
Using a consistent sign convention is essential. A common one for beams: positive shear makes the left-hand segment slide up relative to the right, and positive bending moment makes the beam sag (concave upwards), with compression in the top and tension in the bottom. Whatever convention you use, state it and stick to it.

## Shear and moment diagrams
Plotting shear force and bending moment along a beam shows where the beam is most stressed. Some useful rules connect load, shear and moment:
- The slope of the shear diagram equals the distributed load (negative of it, for downward loads).
- The slope of the moment diagram equals the shear force.
- A **point load** causes a jump in the shear diagram; a **point moment** causes a jump in the moment diagram.
- The **maximum moment** occurs where the shear force is zero (or changes sign).

*Worked example.* A simply supported beam of length L with a uniform load w has reactions wL/2 at each end. The shear falls linearly from +wL/2 to −wL/2, crossing zero at midspan, where the moment is a maximum of wL²/8. For L = 6 m and w = 5 kN/m, that is 22.5 kN·m.

## Cables
Cables can only carry tension, so their shape adjusts to the load. A cable carrying evenly spaced point loads takes the shape of straight segments; one carrying a load uniform along the horizontal (like a suspension bridge deck) forms a **parabola**; one hanging under its own weight forms a **catenary**. The horizontal component of tension is constant along a cable, and the maximum tension occurs where the cable is steepest.

> [!pagefoot]
> [[86 Source Notes|← Source notes]] [[86 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
