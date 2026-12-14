---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 5
page: "simple"
field: "mech"
tags: ["oc/ch05", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] **Simple** [[05 Trainers|Trainers]] [[05 Derivations|Derivs]] [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Simple Notes|◀ 4]] [[06 Simple Notes|6 ▶]]

# 5 · Engine Starting Systems (simple)

> [!lede]
> Short notes for chapter 5: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 5, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 5, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 5})
```

> [!oneline] In one sentence
> Starters spin an engine fast enough to start: piston engines use electric starters engaging the crankshaft, while gas turbines must be accelerated past self-sustaining speed by electric starter-generators or air turbine starters.

## Reciprocating engine starting systems
- Early systems: hand-propping, inertia starters (a flywheel spun up then clutched in).
- Modern light aircraft use a direct-cranking [[05 Definitions#Electric starter|electric starter]]: a series-wound DC motor (high starting torque) engages the ring gear through a Bendix drive or solenoid-shifted pinion and overrunning clutch.
- The starter is energised through a heavy-duty [[05 Definitions#Starter solenoid|solenoid]] (relay) because the cranking current is hundreds of amps. Starters have duty cycles: crank for a limited time then allow cooling.
- A starter that stays engaged after start can be destroyed; a "starter engaged" light warns of this.

## Gas turbine starters
- A turbine must be turned to a speed where its compressor supplies enough air for combustion, then helped until it reaches [[05 Definitions#Self-sustaining speed|self-sustaining speed]]; the starter cuts out at a set percentage of N2 or N1.
- Start sequence: rotate with starter → ignition on → fuel on at the right rpm → light-up (EGT rises) → accelerate → starter cut-out → idle.

## Electric starting systems and starter-generators
- [[05 Definitions#Starter-generator|Starter-generators]] (small turbines and turboprops) act as a motor for starting and then as the DC generator, saving weight.

## Air turbine starters
- Large turbines use an [[05 Definitions#Air turbine starter|air turbine starter]] (ATS): compressed air from the APU, a ground cart or another engine spins a small turbine geared to the engine's accessory gearbox. A clutch disengages it after start.
- Faults to recognise: [[05 Definitions#Hot start|hot start]] (EGT too high), [[05 Definitions#Hung start|hung start]] (engine stabilises below idle), no start (no light-up). Each needs the start aborted following the checklist.

> [!mistake] Common mistakes
> - Exceeding starter duty-cycle limits.
> - Introducing fuel before enough rpm on a turbine (causes a hot start).
> - Confusing a hung start (low rpm, normal light-up) with a no-start (no light-up).

> [!pagefoot]
> [[05 Source Notes|← Source notes]] [[05 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
