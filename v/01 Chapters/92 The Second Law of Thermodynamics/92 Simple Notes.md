---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 92
page: "simple"
field: "thermo"
tags: ["oc/ch92", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 92"]]})
```

> [!tabs]
> [[92 Source Notes|Source]] **Simple** [[92 Trainers|Trainers]] [[92 Derivations|Derivs]] [[92 Flashcards|Flashcards]] [[92 Practice Questions|Questions]] [[92 Exam Paper|Paper]] [[92 Definitions|Defs]] [[92 Equations|Eqns]] [[91 Simple Notes|◀ 91]] [[93 Simple Notes|93 ▶]]

# 92 · The Second Law of Thermodynamics (simple)

> [!lede]
> Notes for chapter 92 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 92, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 92, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 92})
```

> [!oneline] In one sentence
> The second law says heat flows naturally from hot to cold and no engine can turn heat completely into work; the Carnot engine sets the efficiency limit 1 − T_C/T_H, and entropy measures the irreversibility.

## Key points
- **Kelvin–Planck**: no cyclic engine can turn all the heat from one reservoir into work.
- **Clausius**: heat can't flow from cold to hot on its own; refrigerators need work.
- **Heat engine efficiency**: η = W/Q_H = 1 − Q_C/Q_H.
- **Carnot efficiency** (the maximum): η_C = 1 − T_C/T_H, with temperatures in kelvin.
- **Refrigerator COP** = Q_C/W. **Heat pump COP** = Q_H/W. Carnot limits: T_C/(T_H − T_C) and T_H/(T_H − T_C).
- **Entropy**: ΔS = Q_rev/T. For an isolated system, ΔS ≥ 0 (zero only for reversible processes).
- Entropy also measures disorder: there are many more disordered microstates than ordered ones.

## Direction matters
The first law says energy is conserved, but it doesn't say which processes actually happen. Heat flows from hot to cold by itself, never the other way; a broken cup does not reassemble. The **second law of thermodynamics** captures this one-way nature of real processes.

## Statements of the second law
- **Kelvin–Planck**: no engine operating in a cycle can turn heat from a single source entirely into work. Some heat must always be rejected to a colder sink.
- **Clausius**: heat cannot flow from a colder body to a hotter one without work being done.
These statements are equivalent: if you could break one, you could break the other.

## Heat engine efficiency
A heat engine takes heat Q_H from a hot source, does work W and rejects Q_C to a cold sink. Its efficiency is η = W/Q_H = 1 − Q_C/Q_H. The best possible engine, the **Carnot engine**, works between two temperatures with reversible processes and has efficiency η = 1 − T_C/T_H (temperatures in kelvin). No real engine can do better.

*Worked example.* A power plant with steam at 800 K and cooling water at 300 K has a maximum possible efficiency of 1 − 300/800 = 62.5%. Real plants achieve about 35–45% because of irreversibilities.

## Refrigerators and heat pumps
A refrigerator uses work to move heat from cold to hot. Its performance is measured by the **coefficient of performance**: COP = Q_C/W for a refrigerator, and Q_H/W for a heat pump. The Carnot limits are T_C/(T_H − T_C) and T_H/(T_H − T_C). A heat pump can deliver three or four times more heat than the electrical energy it uses, because it moves heat rather than making it.

## Entropy
**Entropy** (S) measures how spread out or disordered energy is. For a reversible heat transfer, ΔS = Q/T. The second law can be stated as: the total entropy of an isolated system never decreases; it stays constant for reversible processes and increases for real ones. Friction, unrestrained expansion, mixing and heat transfer across a temperature difference all generate entropy, and every bit of entropy generated is lost opportunity to do work. Engineers improve efficiency by reducing these irreversibilities.

> [!summary]- Key points from the book
> - The Kelvin statement and Clausius statement of the second law of thermodynamics are equivalent.
> - A reversible process is one in which both the system and its environment can return to exactly the states they were in by following the reverse path.
> - An irreversible process is one in which the system and its environment cannot return together to exactly the states that they were in.
> - The irreversibility of any natural process results from the second law of thermodynamics.
> - The Carnot cycle is the most efficient engine for a reversible cycle designed between two reservoirs.
> - The Carnot principle is another way of stating the second law of thermodynamics.
> - The work done by a heat engine is the difference between the heat absorbed from the hot reservoir and the heat discharged to the cold reservoir, that is,
> - The ratio of the work done by the engine and the heat absorbed from the hot reservoir provides the efficiency of the engine, that is,
> - The change in entropy for a reversible process at constant temperature is equal to the heat divided by the temperature. The entropy change of a system under a reversible process is given by
> - A system’s change in entropy between two states is independent of the reversible thermodynamic path taken by the system when it makes a transition between the states.
> - A refrigerator or a heat pump is a heat engine run in reverse.
> - The focus of a refrigerator is on removing heat from the cold reservoir with a coefficient of performance
> - The focus of a heat pump is on dumping heat to the hot reservoir with a coefficient of performance
> - Entropy can be related to how disordered a system is—the more it is disordered, the higher is its entropy. In any irreversible process, the universe becomes more disordered.
> - According to the third law of thermodynamics, absolute zero temperature is unreachable.
> - The Kelvin statement of the second law of

> [!pagefoot]
> [[92 Source Notes|← Source notes]] [[92 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
