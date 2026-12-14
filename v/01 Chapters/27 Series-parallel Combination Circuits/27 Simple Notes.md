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
> Short notes for chapter 27: the key ideas in plain words, then the common mistakes.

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

> [!pagefoot]
> [[27 Source Notes|← Source notes]] [[27 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
