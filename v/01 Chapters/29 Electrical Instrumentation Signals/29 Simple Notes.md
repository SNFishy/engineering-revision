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
> Short notes for chapter 29: the key ideas in plain words, then the common mistakes.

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

> [!mistake] Common mistakes
> - Treating 4 mA as zero signal current flowing: it is 0% of range but real current.
> - Forgetting cold-junction compensation for thermocouples.
> - Measuring a pH probe with an ordinary 10 MΩ meter.

> [!pagefoot]
> [[29 Source Notes|← Source notes]] [[29 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
