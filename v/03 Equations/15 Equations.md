---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 15
page: "eqns"
field: "civil"
tags: ["oc/ch15", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] [[15 Simple Notes|Simple]] [[15 Trainers|Trainers]] [[15 Derivations|Derivs]] [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] **Eqns** [[14 Equations|◀ 14]] [[16 Equations|16 ▶]]

# 15 · Deflections and Energy Methods · Equations

> [!lede]
> Chapter 15: Deflections and Energy Methods

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Moment–curvature
$$EI\frac{d^2v}{dx^2} = M(x)$$
where $v$ deflection, $EI$ flexural rigidity.
Use by integrating twice.

### Standard deflections
$$\delta_{UDL} = \frac{5wL^4}{384EI} \quad \delta_{P} = \frac{PL^3}{48EI} \quad \delta_{cant,P} = \frac{PL^3}{3EI} \quad \delta_{cant,w} = \frac{wL^4}{8EI}$$
where first two simply supported, mid-span.
Use for serviceability checks.

### Strain energy
$$U = \sum\frac{N^2L}{2AE} + \int\frac{M^2}{2EI}dx$$
where axial and bending parts.
Use with Castigliano.

### Unit load method
$$\Delta = \int\frac{Mm}{EI}dx \qquad \Delta = \sum\frac{NnL}{AE}$$
where $m, n$ from a unit load.
Use for beams/frames and trusses.
