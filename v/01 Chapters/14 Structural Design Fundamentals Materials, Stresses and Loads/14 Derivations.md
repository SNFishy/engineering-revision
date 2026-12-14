---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 14
page: "derivations"
field: "civil"
tags: ["oc/ch14", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] [[14 Simple Notes|Simple]] [[14 Trainers|Trainers]] **Derivs** [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Derivations|◀ 13]] [[15 Derivations|15 ▶]]

# 14 · Structural Design Fundamentals: Materials, Stresses and Loads · Derivations

> [!lede]
> Every derivation and method in chapter 14, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Bending stress in a beam

> [!given] Start
> A beam bends with curvature $1/\rho$ under moment $M$; plane sections stay plane.

1. Strain at distance $y$ from the neutral axis: $\varepsilon = y/\rho$.
2. Hooke's law: $\sigma = E\varepsilon = Ey/\rho$.
3. Moment equilibrium: $M = \int \sigma y\,dA = \dfrac{E}{\rho}\int y^2 dA = \dfrac{EI}{\rho}$.
4. So $E/\rho = M/I$; substitute into $\sigma = Ey/\rho$.

> [!result] Result
> $\sigma = \dfrac{My}{I}$

## Euler buckling load of a pinned column

> [!given] Start
> A pinned strut of length $L$ carries axial load $P$ and bows sideways by $v(x)$.

1. Moment at a section: $M = -Pv$.
2. Beam equation: $EIv'' = -Pv$, so $v'' + k^2 v = 0$ with $k^2 = P/EI$.
3. Solution: $v = A\sin kx$ meeting $v = 0$ at $x = 0$.
4. $v = 0$ at $x = L$ needs $\sin kL = 0$, smallest root $kL = \pi$.

> [!result] Result
> $P_{cr} = \dfrac{\pi^2 EI}{L^2}$

> [!pagefoot]
> [[14 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
