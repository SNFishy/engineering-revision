---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 31
page: "cards"
field: "elec"
tags: ["oc/ch31", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 31"]]})
```

> [!tabs]
> [[31 Source Notes|Source]] [[31 Simple Notes|Simple]] [[31 Trainers|Trainers]] [[31 Derivations|Derivs]] **Flashcards** [[31 Practice Questions|Questions]] [[31 Exam Paper|Paper]] [[31 Definitions|Defs]] [[31 Equations|Eqns]] [[30 Flashcards|◀ 30]] [[32 Flashcards|32 ▶]]

# 31 · Batteries and Power Systems · Flashcards

> [!lede]
> 30 flashcards for chapter 31. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Cells
#flashcards/oc/ch31/cells
What decides a cell's voltage?::Its chemistry (electrode and electrolyte materials), not its size.
What is the difference between a cell and a battery?::A cell is one electrochemical unit; a battery is several cells connected together.
Voltage of an alkaline cell?::1.5 V
Voltage of a NiCd or NiMH cell?::1.2 V
Voltage of a lead-acid cell?::About 2.0–2.1 V
Voltage of a lithium-ion cell?::About 3.6–3.7 V
How many lead-acid cells in a 12 V battery?::Six, in series.
What is a primary cell?::A cell that cannot be recharged.
What is a secondary cell?::A rechargeable cell.

## Ratings
#flashcards/oc/ch31/ratings
What is an amp-hour?::A unit of charge capacity: 1 A for 1 hour (3600 C).
A 70 A·h battery at 3.5 A lasts about?::20 hours.
What reduces usable capacity?::High discharge rate and low temperature.
What is internal resistance?::Resistance inside the cell that causes the terminal voltage to drop under load.
Terminal voltage formula?::V = E − Ir
Why can a car battery start an engine?::It has very low internal resistance, so it can deliver hundreds of amps.
Energy stored in a 12 V, 50 A·h battery?::600 W·h (2.16 MJ).

## Connections and safety
#flashcards/oc/ch31/connections-and-safety
Cells in series: what adds?::Voltage.
Cells in parallel: what adds?::Current capacity (A·h) at the same voltage.
Why must parallel cells be matched?::Unequal voltages drive circulating currents between them.
What gas does a charging lead-acid battery release?::Hydrogen (explosive), so ventilate and avoid sparks.

## Definitions
#flashcards/oc/ch31/definitions
Define: Cell::A single electrochemical unit with two electrodes in an electrolyte that produces a voltage.
Define: Battery::A group of cells connected together to give more voltage or capacity.
Define: Primary cell::A cell whose chemical reaction cannot practically be reversed, so it cannot be recharged.
Define: Secondary cell::A rechargeable cell whose chemical reaction can be reversed by charging.
Define: Amp-hour::Battery capacity unit: the charge delivered by 1 A for 1 hour.
Define: Internal resistance::The resistance within a source that causes its terminal voltage to fall as current increases.
Define: Electrolyte::The conducting liquid or paste between a cell's electrodes.

## Equations
#flashcards/oc/ch31/equations
Write the equation: Terminal voltage::$$V = E - Ir$$
Write the equation: Capacity and run time::$$t \approx \frac{C_{Ah}}{I}$$
Write the equation: Stored energy::$$W = V\times C_{Ah}$$

> [!pagefoot]
> [[31 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
