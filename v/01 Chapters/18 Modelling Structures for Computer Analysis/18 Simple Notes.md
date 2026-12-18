---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 18
page: "simple"
field: "civil"
tags: ["oc/ch18", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] **Simple** [[18 Trainers|Trainers]] [[18 Derivations|Derivs]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Simple Notes|◀ 17]] [[19 Simple Notes|19 ▶]]

# 18 · Modelling Structures for Computer Analysis (simple)

> [!lede]
> Notes for chapter 18 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 18, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 18, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 18})
```

> [!oneline] In one sentence
> A computer model is only as good as its idealisation: choose elements, connections, supports and loads carefully, then check equilibrium, deflected shape and hand calculations.

## Terms (7.1–7.2)
- [[18 Definitions#Node|Nodes]], [[18 Definitions#Element|elements]], [[18 Definitions#Mesh|mesh]]; pre-processing → solution → [[18 Definitions#Post-processing|post-processing]].

## Building the model (7.3–7.4)
- Centreline geometry, element type (truss/frame/shell/solid), connections, supports, linear elastic material, load cases and combinations.
- Use [[18 Definitions#Symmetry|symmetry]] only if geometry, supports and loads are all symmetric.

## Checks (7.5)
- ΣReactions = Σloads; sensible deflected shape; hand-calc comparison; units; no mechanism; [[18 Definitions#Convergence|mesh convergence]].

## Advanced (7.7)
- [[18 Definitions#Modal analysis|Modal]]: $\omega = \sqrt{k/m}$, $f = \omega/2\pi$. [[18 Definitions#Buckling analysis|Buckling]]: lowest load factor λ.

> [!mistake] Common mistakes
> - Trusting software output without equilibrium and hand checks.
> - Modelling all connections as rigid (or all pinned) without thinking.
> - Using symmetry when the loading is not symmetric.

> [!pagefoot]
> [[18 Source Notes|← Source notes]] [[18 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
