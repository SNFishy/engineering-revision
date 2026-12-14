---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 13
page: "derivations"
field: "civil"
tags: ["oc/ch13", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] [[13 Simple Notes|Simple]] [[13 Trainers|Trainers]] **Derivs** [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Derivations|◀ 12]] [[14 Derivations|14 ▶]]

# 13 · Equilibrium, Determinacy and Statically Determinate Structures · Derivations

> [!lede]
> Every derivation and method in chapter 13, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Maximum moment in a simply supported beam with a UDL

> [!given] Start
> A beam of span $L$ carries a UDL $w$ on simple supports.

1. By symmetry each reaction is $R = wL/2$.
2. At distance $x$: $M(x) = \dfrac{wL}{2}x - \dfrac{wx^2}{2}$.
3. Shear $V = dM/dx = \dfrac{wL}{2} - wx$, which is zero at $x = L/2$.
4. Substitute $x = L/2$: $M = \dfrac{wL^2}{4} - \dfrac{wL^2}{8}$.

> [!result] Result
> $M_{max} = \dfrac{wL^2}{8}$

## Truss determinacy count

> [!given] Start
> A plane truss has $j$ joints, $m$ members and $r$ reaction components.

1. Each pin joint gives two equations: $\sum F_x = 0$ and $\sum F_y = 0$.
2. Total equations: $2j$.
3. Unknowns: one force per member plus the reactions, $m + r$.
4. Equal counts can be solved by equilibrium alone (if stable).

> [!result] Result
> Determinate when $m + r = 2j$

> [!pagefoot]
> [[13 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
