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
> Notes for chapter 31 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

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

## How a battery makes electricity
A battery converts chemical energy into electrical energy. Each **cell** has two different electrodes in an **electrolyte**. Chemical reactions at the electrodes release electrons at one (the negative terminal) and absorb them at the other (the positive terminal), so connecting a circuit lets current flow. The voltage of a cell depends on its chemistry, not its size: about 1.5 V for alkaline, 2 V for lead-acid and about 3.6 V for lithium-ion. A bigger cell of the same chemistry stores more energy but gives the same voltage.

## Primary and secondary cells
**Primary cells** (such as alkaline batteries) are used once and thrown away, because their reaction cannot easily be reversed. **Secondary cells** (lead-acid, nickel-metal-hydride, lithium-ion) are rechargeable: driving current back into them reverses the reaction. Each type has its strengths. Lead-acid is cheap and robust and can deliver huge currents for starting engines; lithium-ion stores much more energy per kilogram, which is why phones, laptops and electric vehicles use it.

## Capacity and internal resistance
A battery's **capacity** is measured in ampere-hours (Ah): a 50 Ah battery could in theory supply 5 A for 10 hours. In practice, the available capacity drops at high discharge rates and low temperatures. Every battery also has an **internal resistance**. When it supplies current, some voltage is lost inside it, so its terminal voltage falls under load: V_terminal = EMF − I × r. A battery that reads 12.6 V with no load but drops a lot when cranking has a high internal resistance and is probably worn out.

## Cells in series and parallel
Cells are joined to build bigger batteries. In **series**, the voltages add but the capacity stays that of one cell: six 2 V lead-acid cells make a 12 V battery. In **parallel**, the voltage stays the same but the capacities (and current ability) add. Cells connected in parallel should be identical and at the same charge, or one will discharge into the other.

## Power systems and safety
Batteries can deliver enormous fault currents, enough to melt tools or start fires, so their terminals are protected and circuits are fused close to the battery. Lead-acid batteries release hydrogen when charging, which is explosive, so they need ventilation and no sparks nearby. Lithium cells can overheat dangerously (thermal runaway) if damaged, overcharged or short-circuited, which is why they use battery management systems to monitor each cell.

> [!mistake] Common mistakes
> - Thinking a bigger cell has a higher voltage. Size changes capacity and internal resistance, not voltage.
> - Assuming A·h scales perfectly at any current. High currents reduce usable capacity.
> - Forgetting the internal resistance drop when a big load is connected.

> [!summary]- Key points from the book
> - Atoms bound together by electrons are called molecules.
> - Ionic bonds are molecular unions formed when an electron-deficient atom (a positive ion) joins with an electron-excessive atom (a negative ion).
> - Electrochemical reactions involve the transfer of electrons between atoms. This transfer can be harnessed to form an electric current.
> - A cell is a device constructed to harness such chemical reactions to generate electric current.
> - A cell is said to be discharged when its internal chemical reserves have been depleted through use.
> - A secondary cell’s chemistry can be reversed (recharged) by forcing current backwards through it.
> - A primary cell cannot be practically recharged.
> - Lead-acid cell charge can be assessed with an instrument called a hydrometer, which measures the density of the electrolyte liquid. The denser the electrolyte, the stronger the acid concentration, and the greater charge state of the cell.
> - A battery is a cluster of cells connected together for greater voltage and/or current capacity.
> - Cells connected together in series (polarities aiding) results in greater total voltage.
> - Physical cell size impacts cell resistance, which in turn impacts the ability for the cell to supply current to a circuit. Generally, the larger the cell, the less its internal resistance.
> - Cells connected together in parallel results in less total resistance, and potentially greater total current.
> - The amp-hour is a unit of battery energy capacity, equal to the amount of continuous current multiplied by the discharge time, that a battery can supply before exhausting its internal store of chemical energy.
> - mercury standard cells are special types of batteries which were once used as voltage calibration standards before the advent of precision semiconductor reference devices.
> - A fuel cell is a kind of battery that uses a combustible fuel and oxidizer as reactants to generate electricity. They are promising sources of electrical power in the future, ”burning” fuels with very low emissions.
> - A solar cell uses ambient light energy to motivate electrons from one electrode to the other, producing voltage (and current, providing an external circuit).
> - A chemical detection cell is a special type of voltaic cell which produces voltage proportional to the concentration of an applied substance (usually a specific gas in ambient air).
> - Connecting batteries in series increases voltage, but does not increase overall amp-hour capacity.
> - All batteries in a series bank must have the same amp-hour rating.
> - Connecting batteries in parallel increases total current capacity by decreasing total resistance, and it also increases overall amp-hour capacity.
> - All batteries in a parallel bank must have the same voltage rating.
> - Batteries can be damaged by excessive cycling and overcharging.
> - Water-based electrolyte batteries are capable of generating explosive hydrogen gas, which must not be allowed to accumulate in an area.

> [!pagefoot]
> [[31 Source Notes|← Source notes]] [[31 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
