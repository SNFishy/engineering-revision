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
> Notes for chapter 30 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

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

## When simple rules are not enough
Series and parallel reduction fails once a circuit has more than one source, or resistors connected in "bridge" patterns that are neither series nor parallel. **Network analysis** methods solve any linear circuit systematically.

## Branch current and mesh current methods
In the **branch current method**, you give every branch its own unknown current, write KCL at the nodes and KVL round the loops, and solve the simultaneous equations. It always works but can need many equations.

The **mesh current method** is usually quicker. Imagine a current circulating round each "window" (mesh) of the circuit. A component shared by two meshes carries the difference of the two mesh currents. Writing KVL round each mesh gives one equation per mesh. Solving them gives the mesh currents, and from those, every branch current.

## Node voltage method
The **node voltage method** picks one node as the reference (ground, 0 V) and makes the voltages at the other nodes the unknowns. Writing KCL at each node, with each branch current expressed as (voltage difference)/(resistance), gives one equation per node. It is often the fastest method when the circuit has few nodes but many loops, and it is the method used inside circuit simulators.

## Superposition
In a circuit with several sources, the **superposition theorem** says the current in any component is the sum of the currents caused by each source acting alone. To find the effect of one source, replace each other voltage source with a short circuit and each current source with an open circuit, solve the simple circuit that remains, and then add up the results. Superposition only works for linear circuits and cannot be used directly for power, which depends on current squared.

## Thévenin and Norton equivalents
**Thévenin's theorem** says that any linear network, seen from two terminals, behaves exactly like a single voltage source in series with a single resistance. To find them, the Thévenin voltage is the open-circuit voltage at the terminals, and the Thévenin resistance is the resistance seen looking back in with all sources switched off. **Norton's theorem** gives the equivalent current source in parallel with the same resistance. These make it easy to see what happens as a load changes, without re-solving the whole network.

## Maximum power transfer
A source delivers the most power to a load when the load's resistance equals the source's Thévenin resistance. At that point the efficiency is only 50%, since half the power is lost inside the source, so power systems avoid matching, but it is important in signal and radio circuits.

> [!mistake] Common mistakes
> - In superposition, removing a voltage source by opening it (it must be shorted) or a current source by shorting it (it must be opened).
> - Adding powers by superposition. Only voltages and currents superpose; power does not.
> - Finding $R_{Th}$ with the load still connected.

> [!summary]- Key points from the book
> - Some circuit configurations (“networks”) cannot be solved by reduction according to series/parallel circuit rules, due to multiple unknown values.
> - Mathematical techniques to solve for multiple unknowns (called “simultaneous equations” or “systems”) can be applied to basic Laws of circuits to solve networks.
> - Steps to follow for the “Branch Current” method of analysis:
> - (1) Choose a node and assume directions of currents.
> - (2) Write a KCL equation relating currents at the node.
> - (3) Label resistor voltage drop polarities based on assumed currents.
> - (4) Write KVL equations for each loop of the circuit, substituting the product IR for E in each resistor term of the equations.
> - (5) Solve for unknown branch currents (simultaneous equations).
> - (6) If any solution is negative, then the assumed direction of current for that solution is wrong!
> - (7) Solve for voltage drops across all resistors (E=IR).
> - Steps to follow for the “Mesh Current” method of analysis:
> - (1) Draw mesh currents in loops of circuit, enough to account for all components.
> - (2) Label resistor voltage drop polarities based on assumed directions of mesh currents.
> - (3) Write KVL equations for each loop of the circuit, substituting the product IR for E in each resistor term of the equation. Where two mesh currents intersect through a component, express the current as the algebraic sum of those two mesh currents (i.e. I1 + I2) if the currents go in the same direction through that component. If not, express the current as the difference (i.e. I1 - I2).
> - (4) Solve for unknown mesh currents (simultaneous equations).
> - (5) If any solution is negative, then the assumed current direction is wrong!
> - (6) Algebraically add mesh currents to find current in components sharing multiple mesh currents.
> - Millman’s Theorem treats circuits as a parallel set of series-component branches.
> - All voltages entered and solved for in Millman’s Theorem are polarity-referenced at the same point in the circuit (typically the bottom wire of the parallel network).
> - The Superposition Theorem states that a circuit can be analyzed with only one source of power at a time, the corresponding component voltages and currents algebraically added to find out what they’ll do with all power sources in effect.
> - To negate all but one power source for analysis, replace any source of voltage (batteries) with a wire; replace any current source with an open (break).
> - Thevenin’s Theorem is a way to reduce a network to an equivalent circuit composed of a single voltage source, series resistance, and series load.
> - Steps to follow for Thevenin’s Theorem:
> - (1) Find the Thevenin source voltage by removing the load resistor from the original circuit and calculating voltage across the open connection points where the load resistor used to be.
> - (2) Find the Thevenin resistance by removing all power sources in the original circuit (voltage sources shorted and current sources open) and calculating total resistance between the open connection points.
> - (3) Draw the Thevenin equivalent circuit, with the Thevenin voltage source in series with the Thevenin resistance. The load resistor re-attaches between the two open points of the equivalent circuit.
> - (4) Analyze voltage and current for the load resistor following the rules for series circuits.
> - Norton’s Theorem is a way to reduce a network to an equivalent circuit composed of a single current source, parallel resistance, and parallel load.
> - Steps to follow for Norton’s Theorem:
> - (1) Find the Norton source current by removing the load resistor from the original circuit and calculating current through a short (wire) jumping across the open connection points where the load resistor used to be.
> - (2) Find the Norton resistance by removing all power sources in the original circuit (voltage sources shorted and current sources open) and calculating total resistance between the open connection points.
> - (3) Draw the Norton equivalent circuit, with the Norton current source in parallel with the Norton resistance. The load resistor re-attaches between the two open points of the equivalent circuit.
> - Thevenin and Norton resistances are equal.
> - Thevenin voltage is equal to Norton current times Norton resistance.
> - Norton current is equal to Thevenin voltage divided by Thevenin resistance.
> - The Maximum Power Transfer Theorem states that the maximum amount of power will be dissipated by a load resistance if it is equal to the Thevenin or Norton resistance of the network supplying power.
> - The Maximum Power Transfer Theorem does not satisfy the goal of maximum efficiency.
> - “Delta” (∆) networks are also known as “Pi” (π) networks.
> - “Y” networks are also known as “T” networks.
> - ∆and Y networks can be converted to their equivalent counterparts with the proper resistance equations. By “equivalent,” I mean that the two networks will be electrically identical as measured from the three terminals (A, B, and C).

> [!pagefoot]
> [[30 Source Notes|← Source notes]] [[30 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
