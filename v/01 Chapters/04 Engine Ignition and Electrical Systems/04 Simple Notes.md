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
> Notes for chapter 4 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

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

## Why ignition has to be so reliable
A piston engine needs a spark at exactly the right moment in every cylinder, thousands of times a minute. If the spark comes too early the burning charge pushes against the rising piston, which can cause detonation. If it comes too late, power is lost and the exhaust runs hot. For safety, aircraft piston engines have **dual ignition**: two independent magnetos, each firing its own spark plug in every cylinder. If one system fails the engine keeps running, and two flame fronts burning in from two sides also make combustion faster and more complete.

## How a magneto makes a spark without a battery
A magneto is a small generator driven by the engine. A rotating permanent magnet makes the magnetic field through a coil reverse as the engine turns. The primary winding of the coil carries current while the field changes, and a set of **breaker points** opens at the moment of greatest current (the **E-gap** position). The sudden collapse of current and field induces a very high voltage in the secondary winding, which has many more turns. A **capacitor** across the points stops them arcing so the current collapses quickly. The high voltage goes through the distributor to the right spark plug.

Because the magneto makes its own electricity, the engine keeps running even if the aircraft's battery and alternator fail. That also means a magneto is dangerous on the ground: if its **P-lead** (the wire that grounds the primary circuit to switch it off) breaks, the magneto is live and turning the propeller by hand can start the engine. Always treat a propeller as live.

## Timing and checks
Magneto timing is set so the spark occurs a fixed number of degrees before top dead centre on the compression stroke. Before flight the pilot does a **mag check**: running on each magneto alone should cause only a small drop in rpm. A large drop or rough running points to a fouled plug or a faulty magneto; no drop at all can mean a P-lead is not grounding.

## Electronic and turbine ignition
Many modern piston engines use electronic ignition, which can vary timing with engine speed and load for better economy. Turbine engines only need ignition to start: once the flame is lit in the combustion chamber it keeps burning by itself. Turbine **igniters** produce a very high-energy spark from a capacitor discharge unit. Continuous ignition can be selected in heavy rain, icing or turbulence to relight the engine instantly if the flame goes out. These high-energy units can store a lethal charge, so they must be left to discharge before they are worked on.

## Engine electrical systems
The engine also drives the aircraft's **alternator** or generator, which charges the battery and powers the electrical bus. A voltage regulator holds the output steady, and the ammeter or load meter shows whether the battery is charging. Wiring on the engine must be supported, protected from chafing and heat, and bonded so that static and fault currents have a safe path to ground.

> [!mistake] Common mistakes
> - Thinking "switch off" opens the magneto circuit. It grounds it; a disconnected P-lead leaves the magneto live.
> - Choosing a hot plug for a high-power engine (pre-ignition risk).
> - Handling turbine igniters immediately after use.

> [!pagefoot]
> [[04 Source Notes|← Source notes]] [[04 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
