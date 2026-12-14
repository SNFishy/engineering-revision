---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 31
page: "simple"
field: "elec"
tags: ["oc/ch31", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 31"]]})
```

> [!tabs]
> [[31 Source Notes|Source]] **Simple** [[31 Trainers|Trainers]] [[31 Derivations|Derivs]] [[31 Flashcards|Flashcards]] [[31 Practice Questions|Questions]] [[31 Exam Paper|Paper]] [[31 Definitions|Defs]] [[31 Equations|Eqns]] [[30 Simple Notes|◀ 30]] [[32 Simple Notes|32 ▶]]

# 31 · Batteries and Power Systems (simple)

> [!lede]
> Short notes for chapter 31: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 31, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 31, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 31})
```

> [!oneline] In one sentence
> A battery turns chemical energy into electrical energy; each cell gives a voltage fixed by its chemistry, cells in series add voltage and cells in parallel add capacity, and real cells have internal resistance and an amp-hour rating.

## Electron activity in chemical reactions (11.1)
- Chemical reactions move electrons between atoms. In a cell, the reaction is split so electrons must travel through the external circuit to get from one electrode to the other.
- The voltage of a cell depends on the **chemistry** (the electrode and electrolyte materials), not on its size.

## Battery construction (11.2)
- A [[31 Definitions#Cell|cell]] has two electrodes in an electrolyte. A [[31 Definitions#Battery|battery]] strictly means several cells together.
- Typical cell voltages: zinc-carbon/alkaline 1.5 V, NiCd/NiMH 1.2 V, lead-acid 2.0–2.1 V, lithium-ion 3.6–3.7 V.
- Series cells add voltage (six lead-acid cells ≈ 12 V); parallel cells add current capacity at the same voltage.
- [[31 Definitions#Primary cell|Primary cells]] cannot be recharged; [[31 Definitions#Secondary cell|secondary cells]] can.

## Battery ratings (11.3)
- [[31 Definitions#Amp-hour|Amp-hour (A·h) capacity]]: current × time a battery can supply, e.g. 70 A·h ≈ 3.5 A for 20 h. Capacity falls at high discharge rates and low temperatures.
- [[31 Definitions#Internal resistance|Internal resistance]] $r$: terminal voltage $V = E - Ir$ drops under load. Large cells have lower $r$ and can supply big currents (starter motors).
- Energy stored ≈ voltage × A·h (e.g. 12 V × 70 A·h = 840 W·h).

## Special-purpose batteries (11.4)
- Mercury and silver-oxide reference cells give very stable voltages. Some cells are used as sensors or standards rather than power sources.

## Practical considerations (11.5)
- Connecting cells in parallel needs matched voltages, or circulating currents flow between them.
- Lead-acid batteries give off hydrogen when charging: ventilate and avoid sparks. Short circuits can deliver enormous currents.

> [!mistake] Common mistakes
> - Thinking a bigger cell has a higher voltage. Size changes capacity and internal resistance, not voltage.
> - Assuming A·h scales perfectly at any current. High currents reduce usable capacity.
> - Forgetting the internal resistance drop when a big load is connected.

> [!pagefoot]
> [[31 Source Notes|← Source notes]] [[31 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
