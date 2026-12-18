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
> Notes for chapter 5 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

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

## Getting an engine turning
An engine cannot start itself: it has to be turned fast enough to draw in air and fuel and to make good sparks (or, for a turbine, to push enough air through the compressor to support combustion). The starting system provides that first rotation and then disconnects once the engine runs on its own.

## Electric starters for piston engines
Most piston engines use a **direct-cranking electric starter**: a powerful DC motor that engages a gear on the engine through a pinion and clutch. The starter draws a very large current, so it is switched through a heavy-duty **starter solenoid** (a relay) rather than directly through the cockpit switch. If the starter stays engaged after the engine starts it can be driven too fast and damaged, which is why there is often a "starter engaged" warning light. Starters also have a duty cycle: they overheat if cranked for too long, so the usual practice is short attempts with cooling pauses between them.

## Starting a turbine engine
A turbine needs to be spun to a self-sustaining speed. The starter accelerates the engine, the igniters fire, fuel is introduced at the right speed, and the starter keeps assisting until the engine can accelerate on its own, at which point the starter cuts out. Larger engines use **air turbine starters**, which spin a small turbine with compressed air from an auxiliary power unit (APU), a ground cart or another engine. Smaller turbines often use **starter-generators**, a single machine that acts as a motor for starting and then as a generator once the engine is running, which saves weight.

## Things that go wrong in a turbine start
The crew or technician watches the exhaust gas temperature (EGT) and engine speed throughout the start.
- A **hot start** is when the EGT rises past its limit, often because too much fuel was added or the engine was turning too slowly. It can damage turbine blades.
- A **hung start** is when the engine lights but stops accelerating below idle speed, usually because the starter is weak or the air supply is low.
- A **no-light** (or false start) is when the engine turns but does not ignite.
In each case the start is aborted by shutting off fuel and following the manufacturer's procedure, which often includes motoring the engine to blow out unburned fuel.

## Safety around starting
Before any start the area must be clear of people and loose objects, chocks must be in place and someone must be watching for fire. Turbine intakes can suck in a person or tools, and exhaust can be hot enough to burn and fast enough to blow people over well behind the aircraft. Fire extinguishers are kept ready, because an over-rich start can end in a tailpipe fire.

> [!mistake] Common mistakes
> - Exceeding starter duty-cycle limits.
> - Introducing fuel before enough rpm on a turbine (causes a hot start).
> - Confusing a hung start (low rpm, normal light-up) with a no-start (no light-up).

> [!pagefoot]
> [[05 Source Notes|← Source notes]] [[05 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
