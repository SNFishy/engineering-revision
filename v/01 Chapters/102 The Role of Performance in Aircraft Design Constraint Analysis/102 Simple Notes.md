---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 102
page: "simple"
field: "aero"
tags: ["oc/ch102", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 102"]]})
```

> [!tabs]
> [[102 Source Notes|Source]] **Simple** [[102 Trainers|Trainers]] [[102 Derivations|Derivs]] [[102 Flashcards|Flashcards]] [[102 Practice Questions|Questions]] [[102 Exam Paper|Paper]] [[102 Definitions|Defs]] [[102 Equations|Eqns]] [[101 Simple Notes|◀ 101]] [[103 Simple Notes|103 ▶]]

# 102 · The Role of Performance in Aircraft Design: Constraint Analysis (simple)

> [!lede]
> Notes for chapter 102 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 102, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 102, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 102})
```

> [!oneline] In one sentence
> Constraint analysis turns each performance requirement (stall speed, takeoff, climb, turn, cruise, ceiling) into a boundary on a plot of thrust-to-weight against wing loading, and the designer picks a point in the allowed region.

## Key points
- **Design variables**: wing loading W/S and thrust-to-weight T/W (or power loading for propeller aircraft).
- **Stall/landing** requirements cap W/S (a vertical line).
- **Takeoff, climb, turn, cruise speed and ceiling** each set a minimum T/W as a curve of W/S.
- The **feasible region** lies above all the T/W curves and left of the W/S limit.
- The usual best choice is the **lowest T/W** in that region (smallest engine), often at the corner where two constraints cross.
- Results feed the next sizing steps: wing area S = W/(W/S) and thrust T = W × (T/W).

## Designing from requirements
An aircraft design starts with a list of requirements: takeoff and landing distances, cruise speed and altitude, climb rate, range, turn performance and so on. Each requirement can be written as a relationship between two key design parameters: **wing loading** W/S and **thrust-to-weight ratio** T/W (or power-to-weight for propeller aircraft).

## Constraint lines
For each requirement, the performance equations from earlier chapters are rearranged to give the minimum T/W needed at each wing loading. For example:
- **Stall speed** or **landing distance** sets a maximum wing loading (a vertical line), independent of thrust.
- **Takeoff distance** requires more T/W as wing loading increases.
- **Cruise speed** and **climb rate** have their own curves, which rise at both very low wing loadings (too much parasite drag from a big wing) and high ones (too much induced drag).
- **Sustained turns** at a given load factor add another curve.

## The constraint diagram
Plotting all these curves on one graph, T/W against W/S, gives the **constraint diagram**. The area above all the curves and to the left of the wing loading limits is the **feasible design space**: any aircraft there meets every requirement. Designers usually pick a point near the lowest T/W in that space, because smaller engines are lighter and cheaper, often near the corner where two constraints cross.

*Worked example.* If the stall requirement limits W/S to 1,500 N/m², and the takeoff and climb constraints at that wing loading need T/W of 0.28 and 0.31, the design point is W/S = 1,500 N/m² with T/W just above 0.31. For a 50,000 N aircraft, that gives a wing area of about 33 m² and a thrust of about 15,500 N.

## What the diagram tells you
The diagram shows which requirements are driving the design. If one requirement forces a much bigger engine than all the others, it may be worth questioning it or adding high-lift devices to move the constraint. It also shows how sensitive the design is to changes, and it gives the first estimates of wing area and engine size, which feed into weight estimates and the next round of design.

## Iteration
Aircraft design is iterative: weights depend on engine and wing size, which depend on the constraints, which depend on the weight. Each loop refines the design until the numbers converge.

> [!pagefoot]
> [[102 Source Notes|← Source notes]] [[102 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
