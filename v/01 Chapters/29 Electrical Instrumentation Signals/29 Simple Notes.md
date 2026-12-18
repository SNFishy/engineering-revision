---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 29
page: "simple"
field: "elec"
tags: ["oc/ch29", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 29"]]})
```

> [!tabs]
> [[29 Source Notes|Source]] **Simple** [[29 Trainers|Trainers]] [[29 Derivations|Derivs]] [[29 Flashcards|Flashcards]] [[29 Practice Questions|Questions]] [[29 Exam Paper|Paper]] [[29 Definitions|Defs]] [[29 Equations|Eqns]] [[28 Simple Notes|◀ 28]] [[30 Simple Notes|30 ▶]]

# 29 · Electrical Instrumentation Signals (simple)

> [!lede]
> Notes for chapter 29 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 29, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 29, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 29})
```

> [!oneline] In one sentence
> Industrial instruments send measurements as standard electrical signals, most often a 4–20 mA current loop, because current is not upset by wire resistance, and sensors such as tachogenerators, thermocouples, pH probes and strain gauges turn physical quantities into small voltages or resistance changes.

## Analog and digital signals (9.1)
- An [[29 Definitions#Analog signal|analog]] signal varies continuously with the quantity; a [[29 Definitions#Digital signal|digital]] signal is a set of discrete states (often binary).
- Analog is simple and gives infinite resolution in principle but picks up noise; digital is noise-tolerant and easy to process but needs conversion (ADC/DAC).

## Voltage signal systems (9.2)
- A voltage signal (e.g. 1–5 V) loses accuracy because current through long wires drops voltage across their resistance; the receiver must have high input resistance.

## Current signal systems (9.3)
- In a [[29 Definitions#4–20 mA loop|4–20 mA loop]] the transmitter regulates the loop current; every receiver in series sees the same current regardless of wire resistance (within the supply limit).
- 4 mA = 0% of range, 20 mA = 100%. The "live zero" at 4 mA lets you detect a broken wire (0 mA) and powers the transmitter.
- Signal % $= (I-4)/16 \times 100$. A 250 Ω resistor converts 4–20 mA to 1–5 V.

## Tachogenerators (9.4)
- A small DC generator whose output voltage is proportional to shaft speed: e.g. 10 V per 1000 rpm.

## Thermocouples (9.5)
- Two dissimilar metals joined make a voltage that depends on the temperature difference between the measuring junction and the reference (cold) junction (the [[29 Definitions#Seebeck effect|Seebeck effect]]). Only millivolts per hundred degrees, so it needs amplification and [[29 Definitions#Cold-junction compensation|cold-junction compensation]].
- Types (J, K, T…) differ in metals and range. Type K ≈ 41 µV/°C.

## pH measurement (9.6)
- A glass electrode produces about 59 mV per pH unit at 25 °C, but with an internal resistance of hundreds of megohms, so the meter needs an extremely high input impedance.

## Strain gauges (9.7)
- A fine foil grid whose resistance changes slightly when stretched. [[29 Definitions#Gauge factor|Gauge factor]] $GF = (\Delta R/R)/\varepsilon$, about 2 for metal foil.
- Changes are tiny, so gauges are used in a [[29 Definitions#Wheatstone bridge|Wheatstone bridge]] (quarter, half or full bridge), which also allows temperature compensation.

## Why instrument signals exist
In factories and plants, sensors measure temperature, pressure, flow and level, and these readings must travel to controllers and displays, often over long distances. A standard way of representing a measurement as an electrical (or pneumatic) signal lets equipment from different manufacturers work together.

## Voltage signals and their weakness
Representing a measurement as a voltage, such as 0–10 V, seems natural, but voltage signals suffer over long cables. The wire's resistance and any current drawn by the receiver cause voltage drops, so the receiver sees less than the transmitter sent. Electrical noise can also be picked up along the way.

## The 4–20 mA current loop
The most common industrial signal is the **4–20 mA current loop**. The transmitter controls the *current* in a series loop, and because the current is the same everywhere in a series circuit, the reading at the receiver is unaffected by wire resistance (as long as the supply has enough voltage to push the current round). The receiver usually measures the current as a voltage across a precision resistor, for example 250 Ω turns 4–20 mA into 1–5 V.

The range starts at 4 mA, not 0, for two good reasons. First, a reading of 0 mA can only mean a fault such as a broken wire, so failures can be detected. Second, the 4 mA "live zero" can power a **two-wire transmitter**, letting the instrument run from the same pair of wires that carries its signal.

## Scaling the signal
Converting between the signal and the measured value is a straight-line calculation. The percentage of span is (signal − 4) / 16 × 100%. For a pressure transmitter ranged 0–200 kPa, 12 mA is (12 − 4)/16 = 50%, which is 100 kPa. Going the other way, 150 kPa is 75% of span, so the current should be 4 + 0.75 × 16 = 16 mA.

## Pneumatic and digital signals
Before electronics, plants used **pneumatic signals** of 3–15 psi in tubing, which are still found in hazardous areas because they cannot cause sparks. Modern systems often use digital communication such as **HART**, which superimposes a digital signal on the 4–20 mA loop, or fully digital fieldbuses that carry many values and diagnostics over one cable.

> [!mistake] Common mistakes
> - Treating 4 mA as zero signal current flowing: it is 0% of range but real current.
> - Forgetting cold-junction compensation for thermocouples.
> - Measuring a pH probe with an ordinary 10 MΩ meter.

> [!summary]- Key points from the book
> - A signal is any kind of detectable quantity used to communicate information.
> - An analog signal is a signal that can be continuously, or infinitely, varied to represent any small amount of change.
> - Pneumatic, or air pressure, signals used to be used predominately in industrial instrumentation signal systems. This has been largely superseded by analog electrical signals such as voltage and current.
> - A live zero refers to an analog signal scale using a non-zero quantity to represent 0 percent of real-world measurement, so that any system malfunction resulting in a natural ”rest” state of zero signal pressure, voltage, or current can be immediately recognized.
> - DC voltage can be used as an analog signal to relay information from one location to another.
> - A major disadvantage of voltage signaling is the possibility that the voltage at the indicator (voltmeter) will be less than the voltage at the signal source, due to line resistance and indicator current draw. This drop in voltage along the conductor length constitutes a measurement error from transmitter to indicator.
> - A current source is a device (usually constructed of several electronic components) that outputs a constant amount of current through a circuit, much like a voltage source (ideal battery) outputting a constant amount of voltage to a circuit.
> - A current ”loop” instrumentation circuit relies on the series circuit principle of current being equal through all components to insure no signal error due to wiring resistance.
> - The most common analog current signal standard in modern use is the ”4 to 20 milliamp current loop.”
> - The Seebeck Effect is the production of a voltage between two dissimilar, joined metals that is proportional to the temperature of that junction.
> - In any thermocouple circuit, there are two equivalent junctions formed between dissimilar metals. The junction placed at the site of intended measurement is called the measurement junction, while the other (single or equivalent) junction is called the reference junction.
> - Two thermocouple junctions can be connected in opposition to each other to generate a voltage signal proportional to differential temperature between the two junctions. A collection of junctions so connected for the purpose of generating electricity is called a thermopile.
> - When electrons flow through the junctions of a thermopile, heat energy is transferred from one set of junctions to the other. This is known as the Peltier Effect.
> - Multiple thermocouple junctions can be connected in parallel with each other to generate a voltage signal representing the average temperature between the junctions. ”Swamping” resistors may be connected in series with each thermocouple to help maintain equality between the junctions, so the resultant voltage will be more representative of a true average temperature.
> - It is imperative that current in a thermocouple circuit be kept as low as possible for good measurement accuracy. Also, all related wire connections should be clean and tight. Mere millivolts of drop at any place in the circuit will cause substantial measurement errors.
> - pH is a representation of hydrogen ion activity in a liquid. It is the negative logarithm of the amount of hydrogen ions (in moles) per liter of liquid. Thus: 10−11 moles of hydrogen ions in 1 liter of liquid = 11 pH. 10−5.3 moles of hydrogen ions in 1 liter of liquid = 5.3 pH.
> - The basic pH scale extends from 0 (strong acid) to 7 (neutral, pure water) to 14 (strong caustic). Chemical solutions with pH levels below zero and above 14 are possible, but rare.
> - pH can be measured by measuring the voltage produced between two special electrodes immersed in the liquid solution.
> - One electrode, made of a special glass, is called the measurement electrode. It’s job it to generate a small voltage proportional to pH (ideally 59.16 mV per pH unit).
> - The extremely high resistance of the measurement electrode’s glass membrane mandates the use of a voltmeter with extremely high internal resistance, or a null-balance voltmeter, to measure the voltage.
> - A strain gauge is a thin strip of metal designed to measure mechanical load by changing resistance when stressed (stretched or compressed within its elastic limit).
> - Strain gauge resistance changes are typically measured in a bridge circuit, to allow for precise measurement of the small resistance changes, and to provide compensation for resistance variations due to temperature.

> [!pagefoot]
> [[29 Source Notes|← Source notes]] [[29 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
