---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 30
page: "cards"
field: "elec"
tags: ["oc/ch30", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 30"]]})
```

> [!tabs]
> [[30 Source Notes|Source]] [[30 Simple Notes|Simple]] [[30 Trainers|Trainers]] [[30 Derivations|Derivs]] **Flashcards** [[30 Practice Questions|Questions]] [[30 Exam Paper|Paper]] [[30 Definitions|Defs]] [[30 Equations|Eqns]] [[29 Flashcards|◀ 29]] [[31 Flashcards|31 ▶]]

# 30 · DC Network Analysis · Flashcards

> [!lede]
> 34 flashcards for chapter 30. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Methods
#flashcards/oc/ch30/methods
When do you need network analysis rather than series/parallel rules?::When the circuit has several sources or cannot be reduced to series/parallel groups (e.g. a bridge).
Branch current method in one line?::Assign branch currents, write KCL at nodes and KVL round loops, solve the simultaneous equations.
What does a negative current answer mean?::The current flows opposite to the direction you assumed.
What is a mesh current?::A loop current assumed to circulate round one window of the circuit.
Current in a resistor shared by two meshes?::The difference (or sum) of the two mesh currents.
Node voltage method in one line?::Pick a ground node, write KCL at every other node using (Va − Vb)/R, solve for node voltages.

## Theorems
#flashcards/oc/ch30/theorems
State Millman's theorem.::V across parallel branches = Σ(E/R) / Σ(1/R).
State the superposition theorem.::In a linear circuit, the response is the sum of the responses to each source acting alone.
How are voltage sources removed in superposition?::Replaced by a short circuit (their internal resistance).
How are current sources removed in superposition?::Replaced by an open circuit.
Can power be found by superposition?::No, power is not linear (it depends on I²).
State Thévenin's theorem.::Any linear two-terminal network can be replaced by a voltage source E_Th in series with R_Th.
How is E_Th found?::Open-circuit voltage at the terminals with the load removed.
How is R_Th found?::Resistance seen at the terminals with all sources replaced by their internal resistances.
State Norton's theorem.::Any linear two-terminal network equals a current source I_N in parallel with R_N.
How is I_N found?::Short-circuit current at the terminals.
Relationship between Thévenin and Norton?::R_N = R_Th and E_Th = I_N × R_N.
Maximum power transfer condition?::R_L = R_Th.
Efficiency at maximum power transfer?::50%.
What is a Δ–Y conversion used for?::Turning delta (triangle) resistor groups into star groups to simplify bridges, and back.

## Definitions
#flashcards/oc/ch30/definitions
Define: Network analysis::Systematic methods for finding voltages and currents in circuits that cannot be simplified by series/parallel rules.
Define: Branch current method::Writing KCL and KVL equations with one unknown current per branch.
Define: Mesh current::A hypothetical current circulating around one loop (mesh) of a planar circuit.
Define: Node voltage method::Solving for node voltages relative to a reference node using KCL.
Define: Millman's theorem::The common voltage across parallel source-resistor branches equals Σ(E/R)/Σ(1/R).
Define: Superposition theorem::In a linear network, the total response equals the sum of responses to each source acting alone.
Define: Thévenin's theorem::A linear two-terminal network is equivalent to a voltage source in series with a resistance.
Define: Norton's theorem::A linear two-terminal network is equivalent to a current source in parallel with a resistance.
Define: Maximum power transfer::A load receives maximum power when its resistance equals the source's Thévenin resistance.
Define: Delta–Y conversion::Transformation between triangle (Δ) and star (Y) resistor networks with identical terminal behaviour.

## Equations
#flashcards/oc/ch30/equations
Write the equation: Millman's theorem::$$V = \frac{\sum E_n/R_n}{\sum 1/R_n}$$
Write the equation: Thévenin and Norton::$$I_L = \frac{E_{Th}}{R_{Th}+R_L} \qquad E_{Th} = I_N R_N \qquad R_N = R_{Th}$$
Write the equation: Maximum power transfer::$$P_{max} = \frac{E_{Th}^2}{4R_{Th}} \quad\text{when } R_L = R_{Th}$$
Write the equation: Delta to star::$$R_a = \frac{R_{ab}R_{ac}}{R_{ab}+R_{bc}+R_{ca}}$$

> [!pagefoot]
> [[30 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
