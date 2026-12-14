---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 16
page: "cards"
field: "civil"
tags: ["oc/ch16", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] [[16 Simple Notes|Simple]] [[16 Trainers|Trainers]] [[16 Derivations|Derivs]] **Flashcards** [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] [[16 Equations|Eqns]] [[15 Flashcards|◀ 15]] [[17 Flashcards|17 ▶]]

# 16 · Statically Indeterminate Structures: Force and Slope-Deflection Methods · Flashcards

> [!lede]
> 34 flashcards for chapter 16. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Force method
#flashcards/oc/ch16/force-method
What is the force (flexibility) method?::Treat redundant reactions/forces as unknowns and solve using compatibility of displacements.
What is the primary structure?::The determinate, stable structure left after removing the redundants.
What is a flexibility coefficient f_ij?::Displacement at point i due to a unit load at point j.
Compatibility equation for one redundant?::Δ₁₀ + f₁₁R₁ = 0 (for an unyielding support).
Maxwell's reciprocal theorem?::f_ij = f_ji.
Prop reaction of a propped cantilever with UDL?::3wL/8.
Fixed-end moment of a propped cantilever with UDL?::wL²/8.
Max sagging moment in a propped cantilever with UDL?::9wL²/128 at 3L/8 from the prop.
How is a redundant truss member handled?::Cut it; compatibility requires the gap to close: Δ₁₀ + f₁₁X = 0.
How many compatibility equations are needed?::One per redundant (degree of indeterminacy).

## Slope-deflection
#flashcards/oc/ch16/slope-deflection
What are the unknowns in slope-deflection?::Joint rotations (and sway displacements).
Slope-deflection equation?::M_AB = (2EI/L)(2θ_A + θ_B − 3ψ) + FEM_AB.
What is ψ?::Chord rotation Δ/L from relative end translation.
Fixed-end moment for UDL?::wL²/12 at each end.
Fixed-end moment for central point load?::PL/8 at each end.
Stiffness of a member far end fixed?::4EI/L.
Stiffness of a member far end pinned?::3EI/L.
Carry-over factor to a fixed far end?::½.
Equation used at each free joint?::ΣM = 0 (sum of member end moments).
Extra equation for sidesway?::Horizontal shear equilibrium of the storey.
When can a frame be analysed without sway?::When it is braced, or symmetric with symmetric loading.
Force method vs displacement method?::Force: unknown forces, compatibility equations. Displacement: unknown displacements, equilibrium equations.

## Definitions
#flashcards/oc/ch16/definitions
Define: Redundant::A reaction or internal force beyond those needed for stable equilibrium.
Define: Primary structure::The determinate structure obtained by removing redundants.
Define: Compatibility::The requirement that displacements are continuous and match support conditions.
Define: Flexibility coefficient::Displacement at one point due to a unit force at another.
Define: Maxwell's reciprocal theorem::In a linear structure, the displacement at i due to a unit load at j equals that at j due to a unit load at i.
Define: Fixed-end moment::The moment at the end of a fully fixed member due to span loading.
Define: Chord rotation::The rotation of the line joining a member's ends, Δ/L.
Define: Sidesway::Lateral translation of a frame's joints.

## Equations
#flashcards/oc/ch16/equations
Write the equation: Compatibility (one redundant)::$$\Delta_{10} + f_{11}R_1 = 0$$
Write the equation: Flexibility matrix::$$[f]\{R\} = -\{\Delta_0\}, \qquad f_{ij} = f_{ji}$$
Write the equation: Slope-deflection::$$M_{AB} = \frac{2EI}{L}(2\theta_A + \theta_B - 3\psi) + FEM_{AB}$$
Write the equation: Fixed-end moments::$$FEM_{UDL} = \frac{wL^2}{12} \qquad FEM_{P,mid} = \frac{PL}{8}$$

> [!pagefoot]
> [[16 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
