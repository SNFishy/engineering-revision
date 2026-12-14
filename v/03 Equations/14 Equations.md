---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 14
page: "eqns"
field: "civil"
tags: ["oc/ch14", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] [[14 Simple Notes|Simple]] [[14 Trainers|Trainers]] [[14 Derivations|Derivs]] [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] **Eqns** [[13 Equations|◀ 13]] [[15 Equations|15 ▶]]

# 14 · Structural Design Fundamentals: Materials, Stresses and Loads · Equations

> [!lede]
> Chapter 14: Structural Design Fundamentals: Materials, Stresses and Loads

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Hooke's law
$$\sigma = E\varepsilon \qquad \tau = G\gamma \qquad G = \frac{E}{2(1+\nu)}$$
where $E$ Young's modulus, $G$ shear modulus, $\nu$ Poisson's ratio.
Use in the linear elastic range.

### Axial member
$$\sigma = \frac{P}{A} \qquad \delta = \frac{PL}{AE}$$
where $P$ axial force, $L$ length.
Use for ties, struts, truss members.

### Flexure and beam shear
$$\sigma = \frac{My}{I} \qquad \tau = \frac{VQ}{Ib}$$
where $y$ distance from neutral axis, $Q$ first moment of area above the cut, $b$ width at the cut.
Use for beams.

### Torsion
$$\tau = \frac{Tr}{J} \qquad \phi = \frac{TL}{GJ}$$
where $J = \pi d^4/32$ for a solid shaft.
Use for circular shafts.

### Principal stresses
$$\sigma_{1,2} = \frac{\sigma_x+\sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}$$
where plane stress.
Use before applying a failure criterion.

### von Mises
$$\sigma_{vm} = \sqrt{\sigma_1^2 - \sigma_1\sigma_2 + \sigma_2^2}$$
where plane stress principal values.
Use for ductile yielding.

### Euler buckling
$$P_{cr} = \frac{\pi^2 EI}{(KL)^2}$$
where $K$ effective length factor.
Use for slender columns.

### LRFD
$$1.2D + 1.6L \le \phi R_n$$
where $D$ dead, $L$ live, $\phi$ resistance factor.
Use for strength design.
