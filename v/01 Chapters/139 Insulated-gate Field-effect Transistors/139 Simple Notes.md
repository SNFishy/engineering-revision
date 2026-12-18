---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 139
page: "simple"
field: "semi"
tags: ["oc/ch139", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 139"]]})
```

> [!tabs]
> [[139 Source Notes|Source]] **Simple** [[139 Trainers|Trainers]] [[139 Derivations|Derivs]] [[139 Flashcards|Flashcards]] [[139 Practice Questions|Questions]] [[139 Exam Paper|Paper]] [[139 Definitions|Defs]] [[139 Equations|Eqns]] [[138 Simple Notes|◀ 138]] [[140 Simple Notes|140 ▶]]

# 139 · Insulated-gate Field-effect Transistors (simple)

> [!lede]
> Notes for chapter 139 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 139, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 139, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 139})
```

> [!oneline] In one sentence
> A MOSFET (IGFET) controls current with gate voltage through a thin oxide insulator, so the gate draws essentially no current, which makes MOSFETs the basis of digital chips and efficient power switches.

## The big ideas
- **Enhancement mode** (normally off): a gate voltage above threshold V_th creates a channel.
- **Depletion mode** (normally on): gate voltage can reduce or enhance the channel.
- **N-channel and P-channel**; CMOS pairs them for low-power logic.
- **Insulated gate**: very high input impedance, but static can puncture the oxide (handle carefully).
- **Power MOSFETs**: low on-resistance R_DS(on), fast switching; used in motor drives and power supplies.
- **IGBT** combines MOSFET gate with BJT output for high power.

## Common mistakes
- Touching MOSFET pins without static precautions.
- Not driving the gate fully above threshold, so it runs hot.

## What a MOSFET is
An **insulated-gate field-effect transistor** (IGFET), almost always a **MOSFET** (metal-oxide-semiconductor FET), has its gate separated from the channel by a very thin insulating layer of silicon dioxide. Because the gate is insulated, it draws essentially no DC current, giving extremely high input impedance. MOSFETs are the most common transistors in the world: billions of them make up every microprocessor and memory chip.

## Enhancement and depletion types
- **Enhancement-mode** MOSFETs are **normally off**. Applying a gate voltage above the **threshold voltage** V_th attracts carriers under the gate, forming (enhancing) a channel that lets current flow. These are by far the most common.
- **Depletion-mode** MOSFETs are **normally on**, like JFETs, and a gate voltage of one polarity reduces the current.
Both come in N-channel and P-channel versions.

## MOSFETs as switches
Power MOSFETs are excellent switches: when fully on, they have a very low resistance (**R_DS(on)**, sometimes milliohms), so little power is wasted. They switch quickly and need almost no steady gate current, though the gate's capacitance must be charged and discharged quickly by a gate driver for fast switching. They are used in motor drives, power supplies and battery systems.

*Worked example.* A MOSFET with R_DS(on) = 10 mΩ carrying 20 A dissipates P = I²R = 400 × 0.01 = 4 W, which still needs a heat sink.

## CMOS logic
**CMOS** (complementary MOS) logic pairs N-channel and P-channel MOSFETs so that in either logic state, one is off. This means almost no current flows except while switching, which is why CMOS chips use so little power and could be packed with so many transistors.

## Handling precautions
The gate oxide is so thin that **static electricity** can puncture it, destroying the device. MOSFETs are handled with anti-static precautions: wrist straps, conductive mats and anti-static packaging. Many have built-in protection diodes, but care is still needed.

## IGBTs
The **IGBT** (insulated-gate bipolar transistor) combines a MOSFET's easy gate drive with a BJT's high current capacity at high voltages. IGBTs are widely used in inverters, electric vehicles and train drives.

> [!pagefoot]
> [[139 Source Notes|← Source notes]] [[139 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
