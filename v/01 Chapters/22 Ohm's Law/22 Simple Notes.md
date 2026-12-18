---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 22
page: "simple"
field: "elec"
tags: ["oc/ch22", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 22"]]})
```

> [!tabs]
> [[22 Source Notes|Source]] **Simple** [[22 Trainers|Trainers]] [[22 Derivations|Derivs]] [[22 Flashcards|Flashcards]] [[22 Practice Questions|Questions]] [[22 Exam Paper|Paper]] [[22 Definitions|Defs]] [[22 Equations|Eqns]] [[21 Simple Notes|◀ 21]] [[23 Simple Notes|23 ▶]]

# 22 · Ohm's Law (simple)

> [!lede]
> Notes for chapter 22 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 22, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 22, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 22})
```

> [!oneline] In one sentence
> Voltage, current and resistance are tied together by Ohm's law, $E = IR$ (the book writes voltage as E), and power, the rate energy is used, is $P = IE = I^2R = E^2/R$.

## How voltage, current and resistance relate (2.1)
- The book uses **E** for voltage (electromotive force) and I for current (intensity). Units: volt (V), ampere (A), ohm (Ω).
- [[22 Definitions#Ohm's law|Ohm's law]]: $E = IR$, so $I = E/R$ and $R = E/I$. Cover the one you want in the triangle E over I × R.
- Double the voltage across a fixed resistance and the current doubles. Double the resistance at fixed voltage and the current halves.
- Always use base units (volts, amps, ohms) or matching prefixes (V, mA, kΩ work together).

## An analogy for Ohm's law (2.2)
- Water in a pipe: pressure ↔ voltage, flow ↔ current, a narrow pipe ↔ resistance. More pressure gives more flow; a narrower pipe gives less.
- The analogy breaks down in places (wires don't leak when open), so use it only for intuition.

## Power in electric circuits (2.3)
- [[22 Definitions#Power|Power]] is the rate of doing work, measured in watts: $P = IE$.
- Voltage alone or current alone does not tell you power: you need both. High voltage at tiny current can be low power.
- 1 horsepower ≈ 746 W.

## Calculating electric power (2.4)
- Combine with Ohm's law: $P = I^2R$ and $P = E^2/R$. Pick the version that uses the two values you know.
- Doubling the voltage across a fixed resistor **quadruples** the power ($E^2$).
- Energy = power × time. Bills use [[22 Definitions#Kilowatt-hour|kilowatt-hours]]: 1 kWh = 3.6 MJ.

## Resistors (2.5)
- A [[22 Definitions#Resistor|resistor]] is a component made to have a set resistance. It also has a **power rating**: exceed it and it overheats.
- Values are marked with colour bands or printed codes; the size of the body relates to power rating, not resistance.
- [[22 Definitions#Potentiometer|Potentiometers]] and rheostats are variable resistors.

## Nonlinear conduction (2.6)
- Ohm's law only holds for **linear** (ohmic) components whose resistance stays constant.
- Lamp filaments rise in resistance as they heat; gases (neon) conduct only above an ionisation voltage; [[22 Definitions#Negative resistance|negative resistance]] devices pass less current as voltage rises over part of their range.

## Circuit wiring (2.7) and polarity of voltage drops (2.8)
- Wires on a schematic join points of equal potential; you can redraw them freely as long as the connections stay the same.
- Across a resistor, the end where conventional current **enters** is positive. Polarity marks (+ and −) matter when adding voltages around a loop.

## Computer simulation (2.9)
- SPICE describes a circuit as a [[22 Definitions#Netlist|netlist]] of components between numbered nodes (node 0 is ground) and calculates the voltages and currents.

## The relationship
Ohm's law says that the current through a resistor is proportional to the voltage across it: **V = IR**. Rearranged, I = V/R and R = V/I. If you know any two of voltage, current and resistance you can find the third. A handy memory aid is the triangle with V on top and I and R below: cover the one you want, and the other two show you how to calculate it.

*Worked example.* A 12 V battery is connected across a 4 Ω resistor. The current is I = 12/4 = 3 A. If the resistor were doubled to 8 Ω, the current would halve to 1.5 A. If the voltage were doubled instead, the current would double to 6 A.

## Power
Electrical **power** is the rate at which energy is converted, for example into heat in a resistor or into motion in a motor. P = VI, and by substituting Ohm's law this also becomes P = I²R and P = V²/R. These three forms are equally correct; pick the one that uses the values you know.

In the example above, the resistor dissipates P = 12 × 3 = 36 W. The I²R form shows something important: power rises with the *square* of the current, so doubling the current through a wire quadruples the heat produced. That is why thin wires get hot and why power is transmitted at high voltage and low current.

## Resistors and their ratings
A resistor has two important ratings: its resistance value and its **power rating**. If you put more power into a resistor than its rating, it overheats and can burn out. Real resistors also have a **tolerance**, such as ±5%, so a "100 Ω" resistor might actually be 95–105 Ω.

## Non-linear components
Ohm's law describes resistors well, but many components are **non-linear**: their current is not proportional to voltage. A filament lamp's resistance rises as it heats up, so it draws a large current at the moment it is switched on. Diodes conduct almost nothing until a threshold voltage, then conduct strongly. Ohm's law can still be used at a particular operating point (R = V/I at that instant), but the resistance is not constant.

## Open and short faults
Ohm's law explains common faults. An **open** circuit has effectively infinite resistance, so no current flows and the full source voltage appears across the gap. A **short** circuit has nearly zero resistance, so the current is limited only by the source and wiring, and can be enormous. Measuring voltages at different points with a meter and thinking through V = IR is the basis of electrical fault-finding.

> [!mistake] Common mistakes
> - Mixing units: 12 V across 4.7 kΩ gives 2.55 **mA**, not 2.55 A.
> - Using $P = IE$ with a voltage that is not across the same component as the current.
> - Applying Ohm's law to a lamp at different brightnesses as if R were constant.
> - Thinking a bigger resistor body means more ohms. It means a bigger power rating.

> [!summary]- Key points from the book
> - Voltage measured in volts, symbolized by the letters ”E” or ”V”.
> - Current measured in amps, symbolized by the letter ”I”.
> - Resistance measured in ohms, symbolized by the letter ”R”.
> - Ohm’s Law: E = IR ; I = E/R ; R = E/I
> - With resistance steady, current follows voltage (an increase in voltage means an increase in current, and vice versa).
> - With voltage steady, changes in current and resistance are opposite (an increase in current means a decrease in resistance, and vice versa).
> - With current steady, voltage follows resistance (an increase in resistance means an increase in voltage).
> - Power is the measure of how much work can be done in a given amount of time.
> - Mechanical power is commonly measured (in America) in ”horsepower.”
> - Electrical power is almost always measured in ”watts,” and it can be calculated by the formula P = IE.
> - Electrical power is a product of both voltage and current, not either one separately.
> - Horsepower and watts are merely two different units for describing the same kind of physical measurement, with 1 horsepower equaling 745.7 watts.
> - Power measured in watts, symbolized by the letter ”W”.
> - Joule’s Law: P = I2R ; P = IE ; P = E2/R
> - Devices called resistors are built to provide precise amounts of resistance in electric circuits. Resistors are rated both in terms of their resistance (ohms) and their ability to dissipate heat energy (watts).
> - Resistor resistance ratings cannot be determined from the physical size of the resistor(s) in question, although approximate power ratings can. The larger the resistor is, the more power it can safely dissipate without suffering damage.
> - Any device that performs some useful task with electric power is generally known as a load. Sometimes resistor symbols are used in schematic diagrams to designate a nonspecific load, rather than an actual resistor.
> - The resistance of most conductive materials is stable over a wide range of conditions, but this is not true of all materials.
> - Any function that can be plotted on a graph as a straight line is called a linear function. For circuits with stable resistances, the plot of current over voltage is linear (I=E/R).
> - In circuits where resistance varies with changes in either voltage or current, the plot of current over voltage will be nonlinear (not a straight line).
> - A varistor is a component that changes resistance with the amount of voltage impressed across it. With little voltage across it, its resistance is high. Then, at a certain ”breakdown” or ”firing” voltage, its resistance decreases dramatically.
> - Negative resistance is where the current through a component actually decreases as the applied voltage across it is increased. Some electron tubes and semiconductor diodes (most notably, the tetrode tube and the Esaki, or tunnel diode, respectively) exhibit negative resistance over a certain range of voltages.
> - Connecting wires in a circuit are assumed to have zero resistance unless otherwise stated.
> - Wires in a circuit can be shortened or lengthened without impacting the circuit’s function – all that matters is that the components are attached to one another in the same sequence.
> - Points directly connected together in a circuit by zero resistance (wire) are considered to be electrically common.
> - Electrically common points, with zero resistance between them, will have zero voltage dropped between them, regardless of the magnitude of current (ideally).
> - The voltage or resistance readings referenced between sets of electrically common points will be the same.
> - These rules apply to ideal conditions, where connecting wires are assumed to possess absolutely zero resistance. In real life this will probably not be the case, but wire resistances should be low enough so that the general principles stated here still hold.
> - The polarity of the voltage drop across any resistive component is determined by the direction of electron flow through it: negative entering, and positive exiting.

> [!pagefoot]
> [[22 Source Notes|← Source notes]] [[22 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
