---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 30
page: "simple"
field: "elec"
tags: ["oc/ch30", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 30"]]})
```

> [!tabs]
> [[30 Source Notes|Source]] **Simple** [[30 Trainers|Trainers]] [[30 Derivations|Derivs]] [[30 Flashcards|Flashcards]] [[30 Practice Questions|Questions]] [[30 Exam Paper|Paper]] [[30 Definitions|Defs]] [[30 Equations|Eqns]] [[29 Simple Notes|◀ 29]] [[31 Simple Notes|31 ▶]]

# 30 · DC Network Analysis (simple)

> [!lede]
> Short notes for chapter 30: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 30, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 30, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 30})
```

> [!oneline] In one sentence
> When a circuit has several sources or cannot be reduced to series and parallel groups, write simultaneous equations (branch, mesh or node methods) or use network theorems (superposition, Thévenin, Norton, Millman) that turn a complicated network into a simple equivalent.

## What network analysis is (10.1)
- Some circuits (bridges, multiple batteries) cannot be simplified with series/parallel rules. Network analysis gives systematic methods.

## Branch current method (10.2)
- Give each branch an unknown current, write KCL at nodes and KVL round loops, then solve the simultaneous equations. If a current comes out negative, it flows the other way.

## Mesh current method (10.3)
- Assign a circulating [[30 Definitions#Mesh current|mesh current]] to each window of the circuit. A resistor shared by two meshes carries the difference. Fewer unknowns than branch currents.

## Node voltage method (10.4)
- Choose a reference node (ground), give every other node an unknown voltage and write KCL at each in terms of $(V_a - V_b)/R$. Usually the fewest equations.

## Network theorems (10.5–10.13)
- [[30 Definitions#Millman's theorem|Millman's theorem]]: for parallel branches each with a source and resistor, $V = \dfrac{\sum E_n/R_n}{\sum 1/R_n}$.
- [[30 Definitions#Superposition theorem|Superposition]]: in a linear circuit, find the effect of each source alone (others replaced by their internal resistance: voltage sources shorted, current sources opened) and add the results.
- [[30 Definitions#Thévenin's theorem|Thévenin]]: any linear network seen from two terminals equals one voltage source $E_{Th}$ (open-circuit voltage) in series with $R_{Th}$ (resistance seen with sources killed). Great for trying several load values.
- [[30 Definitions#Norton's theorem|Norton]]: the same network equals a current source $I_N$ (short-circuit current) in parallel with $R_N = R_{Th}$. Convert with $E_{Th} = I_NR_N$.
- [[30 Definitions#Maximum power transfer|Maximum power transfer]]: a load gets the most power when $R_L = R_{Th}$ (efficiency is then only 50%).
- Δ–Y conversions: turn a triangle of resistors into a star (and back) to unlock bridge circuits: $R_a = \dfrac{R_{ab}R_{ac}}{R_{ab}+R_{bc}+R_{ac}}$.

> [!mistake] Common mistakes
> - In superposition, removing a voltage source by opening it (it must be shorted) or a current source by shorting it (it must be opened).
> - Adding powers by superposition. Only voltages and currents superpose; power does not.
> - Finding $R_{Th}$ with the load still connected.

> [!pagefoot]
> [[30 Source Notes|← Source notes]] [[30 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
