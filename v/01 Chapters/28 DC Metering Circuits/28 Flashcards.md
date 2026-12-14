---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 28
page: "cards"
field: "elec"
tags: ["oc/ch28", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 28"]]})
```

> [!tabs]
> [[28 Source Notes|Source]] [[28 Simple Notes|Simple]] [[28 Trainers|Trainers]] [[28 Derivations|Derivs]] **Flashcards** [[28 Practice Questions|Questions]] [[28 Exam Paper|Paper]] [[28 Definitions|Defs]] [[28 Equations|Eqns]] [[27 Flashcards|◀ 27]] [[29 Flashcards|29 ▶]]

# 28 · DC Metering Circuits · Flashcards

> [!lede]
> 30 flashcards for chapter 28. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Movements
#flashcards/oc/ch28/movements
What is a PMMC (d'Arsonval) meter movement?::A coil in a permanent magnet's field that turns against a spring in proportion to current.
What is FSD?::Full-scale deflection: the current needed to move the pointer fully across the scale.

## Voltmeters
#flashcards/oc/ch28/voltmeters
How is a movement made into a voltmeter?::Add a large multiplier resistor in series.
Multiplier resistor formula?::R_mult = E_FS / I_FSD − R_coil
What is a voltmeter's ohms-per-volt sensitivity?::1/I_FSD; a 50 µA movement gives 20 kΩ/V.
Why should a voltmeter have high resistance?::It goes in parallel, so it must draw as little current as possible to avoid loading.
Typical input resistance of a digital multimeter?::About 10 MΩ.

## Ammeters
#flashcards/oc/ch28/ammeters
How is a movement made into an ammeter?::Add a small shunt resistor in parallel.
Shunt formula?::R_shunt = E_coil / (I_FS − I_FSD)
Why should an ammeter have very low resistance?::It goes in series, so its resistance should not reduce the current.
What happens if an ammeter is placed across a supply?::It short-circuits the supply (and may blow its fuse).

## Ohmmeters and bridges
#flashcards/oc/ch28/ohmmeters-and-bridges
Why is an ohmmeter scale reversed?::Zero ohms gives maximum current (full deflection); infinite ohms gives none.
Why must the circuit be unpowered for resistance tests?::External voltages upset the reading and can damage the meter.
What is a megger?::A high-voltage ohmmeter for insulation resistance testing.
Why use 4-wire (Kelvin) measurement?::To remove lead and contact resistance when measuring very small resistances.
Wheatstone bridge balance condition?::R1/R2 = R3/Rx (no current through the null detector).
Why is a bridge very accurate?::It uses a null (zero) reading, so meter calibration does not matter.
How does a wattmeter measure power?::A series current coil and a parallel voltage coil give deflection proportional to E × I.

## Definitions
#flashcards/oc/ch28/definitions
Define: Meter movement::The mechanism (e.g. moving coil) that deflects a pointer in proportion to current.
Define: Full-scale deflection::The current (or voltage) that moves a meter pointer to the end of its scale.
Define: Multiplier resistor::A series resistor that extends a meter movement's range to measure voltage.
Define: Shunt resistor::A low resistance in parallel with a meter movement that carries most of the current, extending ammeter range.
Define: Loading::A measuring instrument altering the circuit quantity it measures by drawing or blocking current.
Define: Sensitivity (ohms per volt)::Voltmeter resistance per volt of range, equal to 1/I_FSD.
Define: Wheatstone bridge::Four resistors in a diamond with a null detector, used to measure an unknown resistance by balancing.
Define: Kelvin (4-wire) measurement::Using separate current-carrying and voltage-sensing leads to measure low resistances accurately.
Define: Megger::A high-voltage insulation resistance tester.

## Equations
#flashcards/oc/ch28/equations
Write the equation: Voltmeter multiplier::$$R_{mult} = \frac{E_{FS}}{I_{FSD}} - R_{coil}$$
Write the equation: Ammeter shunt::$$R_{shunt} = \frac{I_{FSD}R_{coil}}{I_{FS} - I_{FSD}}$$
Write the equation: Wheatstone bridge balance::$$\frac{R_1}{R_2} = \frac{R_3}{R_x} \;\Rightarrow\; R_x = \frac{R_2R_3}{R_1}$$

> [!pagefoot]
> [[28 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
