---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 16
page: "simple"
field: "civil"
tags: ["oc/ch16", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] **Simple** [[16 Trainers|Trainers]] [[16 Derivations|Derivs]] [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] [[16 Equations|Eqns]] [[15 Simple Notes|◀ 15]] [[17 Simple Notes|17 ▶]]

# 16 · Statically Indeterminate Structures: Force and Slope-Deflection Methods (simple)

> [!lede]
> Notes for chapter 16 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 16, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 16, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 16})
```

> [!oneline] In one sentence
> Indeterminate structures need compatibility: the force method finds redundant forces from displacement conditions, and slope-deflection finds joint rotations from moment equilibrium.

## Force method (5.1)
- Remove [[16 Definitions#Redundant|redundants]] → [[16 Definitions#Primary structure|primary structure]]. Compatibility: $\Delta_{10} + f_{11}R_1 = 0$.
- [[16 Definitions#Flexibility coefficient|Flexibility]] $f_{ij}$ = displacement at i due to unit load at j; $f_{ij} = f_{ji}$ (Maxwell).
- Propped cantilever UDL: prop $3wL/8$, wall moment $wL^2/8$.

## Slope-deflection (5.2)
- $M_{AB} = \frac{2EI}{L}(2\theta_A + \theta_B - 3\psi) + FEM_{AB}$.
- [[16 Definitions#Fixed-end moment|FEMs]]: UDL $wL^2/12$; central P $PL/8$.
- Joint equilibrium ΣM = 0 at each free joint; sway adds a shear equation.

## Why indeterminate structures are common
Most real structures are statically indeterminate: continuous beams over several supports, rigid frames and fixed-end beams all have more unknowns than equilibrium can solve. This is useful because extra supports or rigid joints give **redundancy**: the structure has more than one way to carry load, it deflects less, and moments are usually smaller and spread more evenly. The price is that the analysis needs information about deformation as well as equilibrium.

## The force (flexibility) method
In the force method you pick redundant reactions or internal forces, remove them to leave a stable determinate **primary structure**, and work out the displacements at those points caused by the real loads. You then find the displacements caused by unit values of each redundant (the **flexibility coefficients**). **Compatibility** says the final displacement at each removed support must match reality (usually zero), which gives one equation per redundant.

*Worked example.* A propped cantilever of span L with a uniform load w: remove the prop. The cantilever tip would deflect wL⁴/(8EI) downwards. A unit upward force at the tip deflects it L³/(3EI) upwards. Compatibility needs R × L³/(3EI) = wL⁴/(8EI), so the prop reaction is R = 3wL/8. The fixed end then carries the remaining 5wL/8.

## The slope-deflection method
The slope-deflection method takes the opposite view: the unknowns are the **rotations** (and sway displacements) of the joints. For each member it writes the end moments in terms of the end rotations, any relative displacement and the **fixed-end moments** caused by loads on the member. Joint equilibrium (moments at each joint summing to zero) gives the equations to solve. Once the rotations are known, every end moment follows, and from those the shears and reactions. This is the **stiffness**, or displacement, approach, and it leads directly to the matrix methods used by computers.

## Moment distribution
**Moment distribution** (the Hardy Cross method) is a hand method based on the same ideas. Every joint starts locked so each span carries its fixed-end moments. Joints are then released one at a time; the unbalanced moment is shared among the members meeting there in proportion to their stiffness (the **distribution factors**), and half of each distributed moment is **carried over** to the far end of the member. Repeating the cycle converges quickly to the correct moments and gives a good feel for how load flows through a structure.

## Choosing a method
Use the force method when there are few redundants, and displacement methods when there are few unknown joint movements. For most frames there are fewer joint rotations than redundants, which is why stiffness methods dominate in practice and in software.

> [!mistake] Common mistakes
> - Choosing redundants that leave an unstable primary structure.
> - Sign of FEMs: clockwise positive on the member end in slope-deflection.
> - Forgetting the sway term ψ in unbraced frames.

> [!pagefoot]
> [[16 Source Notes|← Source notes]] [[16 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
