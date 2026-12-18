---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 13
page: "simple"
field: "civil"
tags: ["oc/ch13", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] **Simple** [[13 Trainers|Trainers]] [[13 Derivations|Derivs]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Simple Notes|◀ 12]] [[14 Simple Notes|14 ▶]]

# 13 · Equilibrium, Determinacy and Statically Determinate Structures (simple)

> [!lede]
> Notes for chapter 13 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 13, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 13, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 13})
```

> [!oneline] In one sentence
> Determinate structures can be solved with the three equilibrium equations alone: reactions first, then truss member forces by joints or sections, and beam/frame shear and moment diagrams using dV/dx = −w and dM/dx = V.

## Supports and members (2.1)
- [[13 Definitions#Roller support|Roller]]: 1 reaction. [[13 Definitions#Pin support|Pin]]: 2. [[13 Definitions#Fixed support|Fixed]]: 2 forces + moment.

## Free-body diagrams (2.2)
- Replace a distributed load by its resultant: area of the load diagram at its centroid (UDL: wL at mid-span).

## Equilibrium (2.3)
- $\sum F_x = 0$, $\sum F_y = 0$, $\sum M = 0$. Take moments about a point with unknowns to eliminate them.

## Determinacy and stability (2.4–2.6)
- [[13 Definitions#Statically determinate|Determinate]] if equilibrium is enough. Trusses: $m + r = 2j$ determinate, $> 2j$ indeterminate, $< 2j$ unstable. Beams: $r - 3$.
- Parallel or concurrent reactions make a structure unstable even if counts look fine.

## Trusses (2.7)
- [[13 Definitions#Method of joints|Joints]]: two equations per joint, start where only two unknowns. [[13 Definitions#Method of sections|Sections]]: cut ≤ 3 unknown members, use moments cleverly.
- Assume tension; negative = compression. Spot [[13 Definitions#Zero-force member|zero-force members]] first.

## Beams and frames (2.8)
- Shear jumps at point loads; slope of shear = −load; slope of moment = shear; M is maximum where V = 0.
- Simply supported UDL: $M_{max} = wL^2/8$. Central point load: $M_{max} = PL/4$. Cantilever tip load: $M_{max} = PL$ at the wall.

> [!mistake] Common mistakes
> - Forgetting reaction moment at a fixed support.
> - Placing a UDL resultant at the wrong point.
> - Sign errors: decide a convention (sagging positive) and keep it.

> [!pagefoot]
> [[13 Source Notes|← Source notes]] [[13 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
