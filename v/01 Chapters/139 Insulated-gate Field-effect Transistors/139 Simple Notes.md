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

> [!pagefoot]
> [[139 Source Notes|← Source notes]] [[139 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
