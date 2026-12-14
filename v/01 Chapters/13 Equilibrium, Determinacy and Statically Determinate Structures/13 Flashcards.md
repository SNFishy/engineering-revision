---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 13
page: "cards"
field: "civil"
tags: ["oc/ch13", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] [[13 Simple Notes|Simple]] [[13 Trainers|Trainers]] [[13 Derivations|Derivs]] **Flashcards** [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Flashcards|◀ 12]] [[14 Flashcards|14 ▶]]

# 13 · Equilibrium, Determinacy and Statically Determinate Structures · Flashcards

> [!lede]
> 41 flashcards for chapter 13. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Supports
#flashcards/oc/ch13/supports
Reactions provided by a roller?::One force perpendicular to the surface.
Reactions provided by a pin?::Two forces (horizontal and vertical).
Reactions provided by a fixed support?::Two forces and a moment.
Pinned connection vs rigid connection?::Pinned transfers force but no moment; rigid transfers force and moment.

## Equilibrium
#flashcards/oc/ch13/equilibrium
Three planar equilibrium equations?::ΣFx = 0, ΣFy = 0, ΣM = 0.
Resultant of a UDL w over length L?::wL, acting at mid-length.
Resultant of a triangular load (peak w, length L)?::wL/2, acting L/3 from the large end.
Why take moments about a point where unknowns act?::Those unknowns drop out of the equation.

## Determinacy
#flashcards/oc/ch13/determinacy
Truss determinacy test?::m + r = 2j determinate; > 2j indeterminate; < 2j unstable.
Degree of indeterminacy of a beam with r reactions?::r − 3.
How many reactions does a propped cantilever have?::Four (fixed end 3 + roller 1): indeterminate to degree 1.
When is a structure geometrically unstable despite enough reactions?::When reactions are all parallel or concurrent, or parts can move as a mechanism.

## Trusses
#flashcards/oc/ch13/trusses
Method of joints: how many equations per joint?::Two (ΣFx, ΣFy).
Method of sections: maximum unknown members cut?::Three.
Sign convention in truss analysis?::Assume tension; a negative result means compression.
Zero-force rule for two members?::At an unloaded joint with two non-collinear members, both are zero.
Zero-force rule for three members?::At an unloaded joint where two members are collinear, the third is zero.

## Beams
#flashcards/oc/ch13/beams
dV/dx = ?::−w (minus the distributed load intensity).
dM/dx = ?::V (the shear force).
Where does maximum bending moment occur?::Where shear force is zero (or at a point load/support).
What causes a jump in the shear diagram?::A point load or reaction.
What causes a jump in the moment diagram?::An applied couple (moment).
M_max for a simply supported UDL?::wL²/8 at mid-span.
M_max for a central point load on a simply supported beam?::PL/4.
M_max for a cantilever with tip load?::PL at the fixed end.

## Definitions
#flashcards/oc/ch13/definitions
Define: Roller support::A support providing one reaction force perpendicular to the supporting surface.
Define: Pin support::A support providing two reaction forces and no moment.
Define: Fixed support::A support providing two reaction forces and a reaction moment.
Define: Free-body diagram::A sketch of an isolated body showing all external forces and moments acting on it.
Define: Statically determinate::A structure whose reactions and internal forces can be found from equilibrium equations alone.
Define: Statically indeterminate::A structure with more unknown forces than independent equilibrium equations.
Define: Geometric instability::A condition where a structure can move as a mechanism despite having enough reactions.
Define: Method of joints::Truss analysis by applying force equilibrium at each joint.
Define: Method of sections::Truss analysis by cutting through members and applying equilibrium to one part.
Define: Zero-force member::A truss member carrying no force under a particular loading.
Define: Shear force::The internal force acting perpendicular to a member's axis at a section.
Define: Bending moment::The internal moment at a section of a member that causes bending.

## Equations
#flashcards/oc/ch13/equations
Write the equation: Equilibrium in a plane::$$\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum M = 0$$
Write the equation: Truss determinacy::$$m + r \;\gtreqless\; 2j$$
Write the equation: Load–shear–moment relationships::$$\frac{dV}{dx} = -w \qquad \frac{dM}{dx} = V$$
Write the equation: Standard maximum moments::$$M_{UDL} = \frac{wL^2}{8} \qquad M_{P,mid} = \frac{PL}{4} \qquad M_{cant} = PL$$

> [!pagefoot]
> [[13 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
