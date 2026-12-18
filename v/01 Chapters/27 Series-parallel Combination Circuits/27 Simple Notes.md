---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 27
page: "simple"
field: "elec"
tags: ["oc/ch27", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 27"]]})
```

> [!tabs]
> [[27 Source Notes|Source]] **Simple** [[27 Trainers|Trainers]] [[27 Derivations|Derivs]] [[27 Flashcards|Flashcards]] [[27 Practice Questions|Questions]] [[27 Exam Paper|Paper]] [[27 Definitions|Defs]] [[27 Equations|Eqns]] [[26 Simple Notes|◀ 26]] [[28 Simple Notes|28 ▶]]

# 27 · Series-parallel Combination Circuits (simple)

> [!lede]
> Notes for chapter 27 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 27, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 27, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 27})
```

> [!oneline] In one sentence
> A series-parallel network is solved by repeatedly collapsing series and parallel groups into single equivalent resistors until one is left, then working back out with Ohm's law to find every voltage and current.

## What a series-parallel circuit is (7.1)
- It mixes series and parallel connections, so neither the simple series rules nor the parallel rules apply to the whole circuit, but they do apply to parts of it.

## Analysis technique (7.2)
1. Find a group that is purely series or purely parallel and replace it with its [[27 Definitions#Equivalent resistance|equivalent]].
2. Redraw and repeat until one total resistance remains.
3. $I_T = E_T/R_T$.
4. Work back through each redrawn step, using "same current in series" and "same voltage in parallel" to fill in E and I for every original resistor.
- Keep a table and check with KVL and KCL at the end.

## Re-drawing complex schematics (7.3)
- Label the nodes; wires with no components are all one node. Redraw so the supply is at the left and branches run neatly between the same node labels.
- Any components connected between the same two nodes are in parallel; components that share a node with nothing else branching off are in series.

## Component failure analysis (7.4)
- An open resistor increases total resistance; a short decreases it. Think about which voltages rise and which fall. A fault in a parallel branch changes the voltage across that whole parallel section.

## Building (7.5)
- Terminal strips and breadboards: follow the schematic node by node.

> [!mistake] Common mistakes
> - Combining resistors that look adjacent but are not truly in series (a branch leaves the node between them).
> - Forgetting to carry the voltage of a parallel group back to each branch.
> - Rounding too early and failing the KVL check.

> [!summary]- Key points from the book
> - The rules of series and parallel circuits must be applied selectively to circuits containing both types of interconnections.
> - To analyze a series-parallel combination circuit, follow these steps:
> - Reduce the original circuit to a single equivalent resistor, re-drawing the circuit in each step of reduction as simple series and simple parallel parts are reduced to single, equivalent resistors.
> - Solve for total resistance.
> - Solve for total current (I=E/R).
> - Determine equivalent resistor voltage drops and branch currents one stage at a time, working backwards to the original circuit configuration again.
> - Wires in diagrams and in real circuits can be lengthened, shortened, and/or moved without affecting circuit operation.
> - To simplify a convoluted circuit schematic, follow these steps:
> - Trace current from one side of the battery to the other, following any single path (”loop”) to the battery. Sometimes it works better to start with the loop containing the most components, but regardless of the path taken the result will be accurate. Mark polarity of voltage drops across each resistor as you trace the loop. Draw those components you encounter along this loop in a vertical schematic.
> - Mark traced components in the original diagram and trace remaining loops of components in the circuit. Use polarity marks across traced components as guides for what connects where. Document new components in loops on the vertical re-draw schematic as well.
> - Repeat last step as often as needed until all components in original diagram have been traced.
> - Circuits built on terminal strips can be difficult to lay out, but when built they are robust enough to be considered permanent, yet easy to modify.
> - It is bad practice to secure more than two wire ends and/or component leads under a single terminal screw or clip on a terminal strip. Try to arrange connecting wires so as to avoid this condition.
> - Whenever possible, build your circuits with clarity and ease of understanding in mind. Even though component and wiring layout is usually of little consequence in DC circuit function, it matters significantly for the sake of the person who has to modify or troubleshoot it later.

> [!pagefoot]
> [[27 Source Notes|← Source notes]] [[27 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
