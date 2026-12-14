---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 38
page: "eqns"
field: "robo"
tags: ["oc/ch38", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 38"]]})
```

> [!tabs]
> [[38 Source Notes|Source]] [[38 Simple Notes|Simple]] [[38 Trainers|Trainers]] [[38 Derivations|Derivs]] [[38 Flashcards|Flashcards]] [[38 Practice Questions|Questions]] [[38 Exam Paper|Paper]] [[38 Definitions|Defs]] **Eqns** [[37 Equations|◀ 37]] [[39 Equations|39 ▶]]

# 38 · Configuration Space · Equations

> [!lede]
> Chapter 38: Configuration Space

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Grübler's formula
$$\text{dof} = m(N - 1 - J) + \sum_{i=1}^{J} f_i$$
where $m=3$ planar, 6 spatial; N links incl. ground; J joints.
Use for mechanism mobility.

### Pfaffian constraint
$$A(\theta)\,\dot\theta = 0$$
where $A$ constraint matrix.
Use for velocity constraints.
