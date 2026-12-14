---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 25
page: "eqns"
field: "elec"
tags: ["oc/ch25", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 25"]]})
```

> [!tabs]
> [[25 Source Notes|Source]] [[25 Simple Notes|Simple]] [[25 Trainers|Trainers]] [[25 Derivations|Derivs]] [[25 Flashcards|Flashcards]] [[25 Practice Questions|Questions]] [[25 Exam Paper|Paper]] [[25 Definitions|Defs]] **Eqns** [[24 Equations|◀ 24]] [[26 Equations|26 ▶]]

# 25 · Series and Parallel Circuits · Equations

> [!lede]
> Chapter 25: Series and Parallel Circuits

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Series resistance
$$R_T = R_1 + R_2 + \cdots + R_n$$
where $R_T$ total resistance (Ω).
Use for components in one path; the current is common.

### Parallel resistance
$$\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_T = \frac{R_1R_2}{R_1+R_2}$$
where branches share one voltage.
Use for branches across the same two points.

### Conductance
$$G = \frac{1}{R} \qquad G_T = G_1 + G_2 + \cdots \text{ (parallel)}$$
where $G$ in siemens.
Use to simplify parallel calculations.
