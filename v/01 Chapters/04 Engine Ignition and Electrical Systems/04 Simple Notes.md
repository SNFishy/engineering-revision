---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 4
page: "simple"
field: "mech"
tags: ["oc/ch04", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> [[04 Source Notes|Source]] **Simple** [[04 Trainers|Trainers]] [[04 Derivations|Derivs]] [[04 Flashcards|Flashcards]] [[04 Practice Questions|Questions]] [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] [[04 Equations|Eqns]] [[03 Simple Notes|◀ 3]] [[05 Simple Notes|5 ▶]]

# 4 · Engine Ignition and Electrical Systems (simple)

> [!lede]
> Short notes for chapter 4: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 4, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 4, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 4})
```

> [!oneline] In one sentence
> Piston aircraft engines use two independent magneto systems that generate their own high-voltage sparks, timed to fire each plug before top dead centre, while turbine engines use capacitor-discharge exciters only for starting, and the powerplant's wiring must be installed, bonded and protected to strict standards.

## Magneto ignition principles
- A [[04 Definitions#Magneto|magneto]] is a self-contained generator: a rotating permanent magnet changes the flux through a coil. Two independent magnetos (dual ignition) give safety and better combustion (two flame fronts).
- Primary circuit: coil, [[04 Definitions#Breaker points|breaker points]] and a [[04 Definitions#Capacitor (condenser)|capacitor]]. When the points open at the [[04 Definitions#E-gap|E-gap]] position (maximum flux change), primary current collapses and the secondary winding (many turns) induces about 20 000 V.
- The capacitor stops arcing at the points and speeds the collapse.
- The ignition switch **grounds** the primary (P-lead) to stop a magneto. A broken P-lead means the magneto is "hot" even with the switch off.
- A distributor routes high tension to each plug in firing order.

## Auxiliary starting aids
- Impulse coupling: briefly holds the magnet back then snaps it forward, giving a hot, retarded spark at cranking speed.
- Shower of sparks / induction vibrator systems give a continuous spark during starting.

## Spark plugs
- Parts: centre electrode, ceramic insulator, shell, ground electrode. Heat range: hot plugs (long insulator nose) for low-power engines; cold plugs for high-power engines.
- Inspection: check gap, electrode wear, fouling (lead, carbon, oil) and cracked insulators; rotate plugs top-to-bottom and swap positions to equalise wear.

## Timing
- [[04 Definitions#Ignition timing|Ignition timing]] is set in degrees BTDC. Internal timing aligns the magneto's points and E-gap; external timing fits the magneto to the engine. Timing lights and timing discs help.

## FADEC and electronic ignition
- Electronic ignition and FADEC systems vary timing with speed and load.

## Turbine ignition
- High-energy capacitor-discharge exciters (measured in joules) fire igniter plugs only for starting and as continuous ignition in heavy rain, icing or turbulence. Exciters store lethal energy: wait before handling.

## Powerplant electrical systems
- Wire is sized for current and voltage drop; bundles are laced and tied, routed away from heat and fluids, and protected with grommets, conduit and clamps.
- [[04 Definitions#Bonding|Bonding]] connects metal parts to give a low-resistance path for current, prevent static build-up and reduce radio noise. Grounding returns circuit current to the structure.
- Terminal lugs are crimped with the correct tool; connectors and splices follow approved practice.

> [!mistake] Common mistakes
> - Thinking "switch off" opens the magneto circuit. It grounds it; a disconnected P-lead leaves the magneto live.
> - Choosing a hot plug for a high-power engine (pre-ignition risk).
> - Handling turbine igniters immediately after use.

> [!pagefoot]
> [[04 Source Notes|← Source notes]] [[04 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
