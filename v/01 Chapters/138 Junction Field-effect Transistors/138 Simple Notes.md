---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 138
page: "simple"
field: "semi"
tags: ["oc/ch138", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 138"]]})
```

> [!tabs]
> [[138 Source Notes|Source]] **Simple** [[138 Trainers|Trainers]] [[138 Derivations|Derivs]] [[138 Flashcards|Flashcards]] [[138 Practice Questions|Questions]] [[138 Exam Paper|Paper]] [[138 Definitions|Defs]] [[138 Equations|Eqns]] [[137 Simple Notes|◀ 137]] [[139 Simple Notes|139 ▶]]

# 138 · Junction Field-effect Transistors (simple)

> [!lede]
> Notes for chapter 138 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 138, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 138, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 138})
```

> [!oneline] In one sentence
> A JFET is a voltage-controlled device: the gate-source voltage widens a depletion region that pinches the channel, so the gate draws almost no current and the transistor has very high input impedance.

## The big ideas
- **Terminals**: gate, drain, source. N-channel and P-channel types.
- **Normally on**: maximum current I_DSS flows at V_GS = 0.
- **Reverse-biased gate** narrows the channel; at the pinch-off/cut-off voltage the current stops.
- **Very high input impedance** because the gate junction is reverse-biased.
- **Uses**: low-noise preamplifiers, analogue switches, constant-current sources.

## Common mistakes
- Forward-biasing the gate junction.
- Treating a JFET like a current-controlled BJT.

> [!summary]- Key points from the book
> - Field-effect transistors control the current between source and drain connections by a voltage applied between the gate and source. In a junction field-effect transistor (JFET), there is a PN junction between the gate and source which is normally reverse-biased for control of source-drain current.
> - JFETs are normally-on (normally-saturated) devices. The application of a reverse-biasing voltage between gate and source causes the depletion region of that junction to expand, thereby ”pinching off” the channel between source and drain through which the controlled current travels.
> - It may be necessary to attach a ”bleed-off” resistor between gate and source to discharge the stored charge built up across the junction’s natural capacitance when the controlling voltage is removed. Otherwise, a charge may remain to keep the JFET in cutoff mode even after the voltage source has been disconnected.
> - In their active modes, JFETs regulate drain current according to the amount of reversebias voltage applied between gate and source, much like a BJT regulates collector current according to base current. The mathematical ratio between drain current (output) and gate-to-source voltage (input) is called transconductance, and it is measured in units of Siemens.
> - The relationship between gate-source (control) voltage and drain (controlled) current is nonlinear: as gate-source voltage is decreased, drain current increases exponentially. That is to say, the transconductance of a JFET is not constant over its range of operation.
> - In their triode region, JFETs regulate drain-to-source resistance according to the amount of reverse-bias voltage applied between gate and source. In other words, they act like voltage-controlled resistances.

> [!pagefoot]
> [[138 Source Notes|← Source notes]] [[138 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
