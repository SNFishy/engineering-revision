---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 18
page: "eqns"
field: "civil"
tags: ["oc/ch18", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] [[18 Simple Notes|Simple]] [[18 Trainers|Trainers]] [[18 Derivations|Derivs]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] **Eqns** [[17 Equations|◀ 17]] [[19 Equations|19 ▶]]

# 18 · Modelling Structures for Computer Analysis · Equations

> [!lede]
> Chapter 18: Modelling Structures for Computer Analysis

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Single-DOF natural frequency
$$\omega = \sqrt{\frac{k}{m}} \qquad f = \frac{\omega}{2\pi} \qquad T = \frac{1}{f}$$
where $k$ stiffness, $m$ mass.
Use for quick dynamic checks.

### Modal eigenproblem
$$\left([K] - \omega^2[M]\right)\{\phi\} = 0$$
where $M$ mass matrix.
Use for natural frequencies.

### Buckling eigenproblem
$$\left([K] + \lambda[K_G]\right)\{\phi\} = 0$$
where $K_G$ geometric stiffness.
Use for critical load factor.
