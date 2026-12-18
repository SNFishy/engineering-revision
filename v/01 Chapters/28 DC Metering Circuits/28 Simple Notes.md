---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 28
page: "simple"
field: "elec"
tags: ["oc/ch28", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 28"]]})
```

> [!tabs]
> [[28 Source Notes|Source]] **Simple** [[28 Trainers|Trainers]] [[28 Derivations|Derivs]] [[28 Flashcards|Flashcards]] [[28 Practice Questions|Questions]] [[28 Exam Paper|Paper]] [[28 Definitions|Defs]] [[28 Equations|Eqns]] [[27 Simple Notes|◀ 27]] [[29 Simple Notes|29 ▶]]

# 28 · DC Metering Circuits (simple)

> [!lede]
> Notes for chapter 28 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 28, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 28, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 28})
```

> [!oneline] In one sentence
> A meter movement is a tiny current sensor; adding a series multiplier makes it a voltmeter, a parallel shunt makes it an ammeter, and a battery plus resistor makes it an ohmmeter, and every real meter disturbs the circuit it measures.

## What a meter is (8.1)
- The classic [[28 Definitions#Meter movement|meter movement]] (d'Arsonval/PMMC) is a coil in a magnet's field; current makes it turn against a spring. Full-scale deflection (FSD) might be 1 mA with 500 Ω coil resistance.
- Digital meters use an ADC but the same ideas about loading apply.

## Voltmeter design (8.2)
- Put a large [[28 Definitions#Multiplier resistor|multiplier resistor]] in series: $R_{mult} = \dfrac{E_{FS}}{I_{FSD}} - R_{coil}$.
- Sensitivity in ohms per volt $= 1/I_{FSD}$ (1 mA movement → 1 kΩ/V).

## Voltmeter impact (8.3)
- The voltmeter is in parallel with what it measures, so it draws current and lowers the reading in high-resistance circuits ([[28 Definitions#Loading|loading]]). A good voltmeter has very high resistance (digital meters often 10 MΩ).

## Ammeter design and impact (8.4–8.5)
- Put a small [[28 Definitions#Shunt resistor|shunt]] in parallel so most current bypasses the movement: $R_{shunt} = \dfrac{E_{coil}}{I_{FS}-I_{FSD}}$.
- The ammeter is in series, so its resistance adds to the circuit and lowers the current. A good ammeter has very low resistance.

## Ohmmeters (8.6–8.7)
- A battery drives current through the unknown resistor and the movement. The scale is reversed and non-linear: full deflection at 0 Ω, none at ∞.
- Never use an ohmmeter on a powered circuit. High-voltage ohmmeters ("meggers") test insulation at hundreds or thousands of volts.

## Multimeters (8.8) and 4-wire measurement (8.9)
- A multimeter switches between these arrangements.
- [[28 Definitions#Kelvin (4-wire) measurement|Kelvin measurement]]: two leads carry current, two separate leads sense voltage, so lead resistance does not affect very low resistance readings.

## Bridge circuits (8.10)
- A [[28 Definitions#Wheatstone bridge|Wheatstone bridge]] compares resistances: at balance (no current in the null detector) $R_1/R_2 = R_3/R_x$, so $R_x = R_3R_2/R_1$. Very accurate because the detector only needs to show zero.

## Wattmeters and calibration (8.11–8.12)
- A wattmeter combines a current coil (in series) and a voltage coil (in parallel) so deflection ∝ $EI$.
- Odd calibration resistances can be made from series/parallel combinations of standard values.

## How analogue meters work
Traditional meters use a **moving-coil** (d'Arsonval) movement: a coil of wire on a pivot sits in a permanent magnet's field. Current through the coil makes it twist against a spring, and the pointer deflection is proportional to the current. The movement itself is very sensitive, perhaps reaching **full-scale deflection** at 1 mA, and has a small internal resistance. Everything else a meter does is built by adding resistors to this basic movement.

## Making a voltmeter
A voltmeter must measure voltage across something without disturbing it, so it needs a **high resistance**. A large **multiplier resistor** is placed in series with the movement so that the chosen full-scale voltage drives exactly the full-scale current. To build a 10 V meter from a 1 mA, 100 Ω movement, the total resistance must be 10/0.001 = 10 kΩ, so the multiplier is 10,000 − 100 = 9,900 Ω. Voltmeter sensitivity is quoted in ohms per volt; a higher number means less loading.

## Making an ammeter
An ammeter goes *in series* with the circuit and must have a **low resistance** so it barely affects the current. A **shunt resistor** is placed in parallel with the movement to carry most of the current. For a 1 A range with a 1 mA, 100 Ω movement, the movement takes 1 mA at 0.1 V, so the shunt must carry 0.999 A at 0.1 V, which needs about 0.1 Ω.

## Ohmmeters and bridges
An **ohmmeter** contains its own battery and measures the current it can push through the unknown resistance. Its scale is non-linear and reads backwards (zero on the right). It must only be used on unpowered circuits. For precise resistance measurement, a **Wheatstone bridge** compares the unknown against known resistors: when the bridge is balanced, no current flows through the central meter, and the unknown resistance follows from the ratio of the others, independent of the source voltage.

## Meter loading
Every meter changes the circuit a little. A voltmeter across a high-resistance part of a circuit draws current and makes the reading low; an ammeter adds resistance and reduces the current. Good practice is to use a meter whose resistance is very high (for voltmeters) or very low (for ammeters) compared with the circuit. Modern digital multimeters have input resistances around 10 MΩ, so loading is rarely a problem except in very high-resistance circuits.

> [!mistake] Common mistakes
> - Connecting an ammeter in parallel (short circuit) or a voltmeter in series (almost no current flows).
> - Ignoring loading when measuring across megohm resistors with a 20 kΩ/V meter.
> - Measuring resistance with the circuit powered.

> [!summary]- Key points from the book
> - A ”movement” is the display mechanism of a meter.
> - Electromagnetic movements work on the principle of a magnetic field being generated by electric current through a wire. Examples of electromagnetic meter movements include the D’Arsonval, Weston, and iron-vane designs.
> - Electrostatic movements work on the principle of physical force generated by an electric field between two plates.
> - Cathode Ray Tubes (CRT’s) use an electrostatic field to bend the path of an electron beam, providing indication of the beam’s position by light created when the beam strikes the end of the glass tube.
> - Extended voltmeter ranges are created for sensitive meter movements by adding series ”multiplier” resistors to the movement circuit, providing a precise voltage division ratio.
> - An ideal voltmeter has infinite resistance.
> - Too low of an internal resistance in a voltmeter will adversely affect the circuit being measured.
> - Vacuum tube voltmeters (VTVM’s), transistor voltmeters, and potentiometric circuits are all means of minimizing the load placed on a measured circuit. Of these methods, the potentiometric (”null-balance”) technique is the only one capable of placing zero load on the circuit.
> - A null detector is a device built for maximum sensitivity to small voltages or currents. It is used in potentiometric voltmeter circuits to indicate the absence of voltage between two points, thus indicating a condition of balance between an adjustable voltage source and the voltage being measured.
> - Ammeter ranges are created by adding parallel ”shunt” resistors to the movement circuit, providing a precise current division.
> - Shunt resistors may have high power dissipations, so be careful when choosing parts for such meters!
> - Shunt resistors can be used in conjunction with high-resistance voltmeters as well as low-resistance ammeter movements, producing accurate voltage drops for given amounts of current. Shunt resistors should be selected for as low a resistance value as possible to minimize their impact upon the circuit under test.
> - An ideal ammeter has zero resistance.
> - A ”clamp-on” ammeter measures current through a wire by measuring the strength of the magnetic field around it rather than by becoming part of the circuit, making it an ideal ammeter.
> - Clamp-on meters make for quick and safe current measurements, because there is no conductive contact between the meter and the circuit.
> - Ohmmeters contain internal sources of voltage to supply power in taking resistance measurements.
> - An analog ohmmeter scale is ”backwards” from that of a voltmeter or ammeter, the movement needle reading zero resistance at full-scale and infinite resistance at rest.
> - Analog ohmmeters also have nonlinear scales, ”expanded” at the low end of the scale and ”compressed” at the high end to be able to span from zero to infinite resistance.
> - Analog ohmmeters are not precision instruments.
> - Ohmmeters should never be connected to an energized circuit (that is, a circuit with its own source of voltage). Any voltage applied to the test leads of an ohmmeter will invalidate its reading.
> - Bridge circuits rely on sensitive null-voltage meters to compare two voltages for equality.
> - A Wheatstone bridge can be used to measure resistance by comparing the unknown resistor against precision resistors of known value, much like a laboratory scale measures an unknown weight by comparing it against known standard weights.
> - A Kelvin Double bridge is a variant of the Wheatstone bridge used for measuring very low resistances. Its additional complexity over the basic Wheatstone design is necessary for avoiding errors otherwise incurred by stray resistances along the current path between the low-resistance standard and the resistance being measured.
> - Wattmeters are often designed around dynamometer meter movements, which employ both voltage and current coils to move a needle.

> [!pagefoot]
> [[28 Source Notes|← Source notes]] [[28 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
