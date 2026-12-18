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

> [!pagefoot]
> [[86 Source Notes|← Source notes]] [[86 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
