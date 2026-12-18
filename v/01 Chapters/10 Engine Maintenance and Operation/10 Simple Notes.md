---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 10
page: "simple"
field: "mech"
tags: ["oc/ch10", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 10"]]})
```

> [!tabs]
> [[10 Source Notes|Source]] **Simple** [[10 Trainers|Trainers]] [[10 Derivations|Derivs]] [[10 Flashcards|Flashcards]] [[10 Practice Questions|Questions]] [[10 Exam Paper|Paper]] [[10 Definitions|Defs]] [[10 Equations|Eqns]] [[09 Simple Notes|◀ 9]] [[11 Simple Notes|11 ▶]]

# 10 · Engine Maintenance and Operation (simple)

> [!lede]
> Notes for chapter 10 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 10, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 10, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 10})
```

> [!oneline] In one sentence
> Engine maintenance covers overhaul (disassemble, clean, inspect visually, structurally and dimensionally, repair, reassemble, test), correct operation within limits, and systematic troubleshooting with tools like compression tests, borescopes and trend monitoring.

## Reciprocating engine overhaul
- [[10 Definitions#Top overhaul|Top overhaul]]: cylinders, pistons, valves only. [[10 Definitions#Major overhaul|Major overhaul]]: complete disassembly and restoration to serviceable limits. Rebuilt (zero-time) engines are restored to new limits by the manufacturer.
- Steps: receiving inspection → disassembly (keep parts in order, note wear) → visual inspection → cleaning (degreasing, decarbonising, grit blasting with care) → structural inspection → dimensional inspection → repair → reassembly → test.

## Inspection methods
- Visual: look for galling, pitting, scoring, burning, corrosion, cracks, fretting. Terms such as [[10 Definitions#Brinelling|brinelling]] (dents from impact loads) and spalling (flaking) describe damage.
- Structural (NDI): [[10 Definitions#Magnetic particle inspection|magnetic particle]] (ferrous parts), [[10 Definitions#Dye penetrant inspection|dye penetrant]] (surface cracks in non-porous parts), eddy current, ultrasonic, radiography.
- Dimensional: micrometers, bore gauges and feeler gauges check against the table of limits (new and serviceable).

## Engine operation
- Start, warm up, run-up (mag check, propeller cycling, carb heat), take-off power, climb with cowl flaps open, lean in cruise (often by EGT), avoid shock cooling in descent.
- Factors affecting operation: compression, fuel metering, induction leaks, valve clearance, detonation, pre-ignition, backfiring and afterfiring.

## Troubleshooting and compression testing
- Use a logical sequence: what changed, what the symptoms are, which systems could cause them.
- [[10 Definitions#Differential compression test|Differential compression test]]: regulated air (80 psi) into a cylinder at TDC; the leakdown reading shows where air escapes: exhaust valve (hiss at exhaust), intake valve (at intake), rings (breather).
- Cold cylinder check finds dead cylinders with temperature probes.

## Turbine engine maintenance
- Compressor washing, inspection of inlet and blades for FOD, [[10 Definitions#Borescope|borescope]] inspection of hot sections (cracks, burning, coating loss), combustion section inspection for hot spots and distortion.
- Engine ratings (take-off, maximum continuous, climb, cruise) and instruments: EPR, N1/N2, EGT/ITT, fuel flow, oil pressure and temperature, vibration.
- Operation: starting faults (hot/hung), shutdown with cool-down; troubleshooting EGT and tachometer systems; trim runs and calibration in test cells.

## Why inspections are scheduled
Engines wear gradually, and most failures give warning signs long before they happen. Regular inspections, such as the **100-hour** and **annual** inspections on light aircraft, are designed to find these signs early. An inspection follows a checklist so nothing is missed, and anything found is recorded and either fixed or deferred according to the rules.

## Compression testing
The **differential compression test** is the standard way to check the condition of each cylinder. Compressed air at a set pressure (usually 80 psi) is fed into a cylinder with the piston at top dead centre on the compression stroke, and a second gauge shows how much pressure the cylinder holds. A reading of, say, 74/80 means a small leak. If the cylinder holds much less, listening tells you where the air is escaping:
- hissing at the **exhaust** points to a leaking exhaust valve,
- hissing at the **air intake** points to the intake valve,
- air at the **crankcase breather** points to worn rings or a scored cylinder.
Readings are compared with a master orifice calibrated for the tester, and the trend over time is as important as the number.

## Other checks
- **Spark plugs** are removed, inspected and rotated: their colour and deposits tell you about mixture and oil consumption in each cylinder.
- **Borescope** inspection lets you look inside cylinders and turbines without taking them apart, to spot burned valves or blade damage.
- **Oil filters** are cut open and examined for metal; **oil analysis** tracks wear metals over time.
- Magneto timing, ignition leads, hoses, baffles, mounts and exhaust are all checked.

## Running and troubleshooting
Before flight the engine is run up and checked: the mag check, carb heat check, propeller cycling and idle check. When something is wrong, troubleshooting works logically from the symptom. Rough running that disappears on one magneto points to that magneto's plugs or leads; rough running at idle that smooths at higher power can point to an intake leak; a high EGT on one cylinder can show a blocked injector nozzle. Changing one thing at a time and confirming the fix prevents replacing good parts.

## Turbine engine maintenance
Turbines are monitored through **engine trend monitoring**: small changes in EGT, fuel flow or rotor speed at a given power reveal deterioration. Compressor blades get dirty and lose efficiency, so they are periodically **washed**. Turbine blades suffer from heat and creep, so hot-section inspections check them for cracks and erosion. **Foreign object damage (FOD)** from stones and debris drawn into the intake is a constant risk, which is why ramps are kept clear and intakes are covered on the ground.

> [!mistake] Common mistakes
> - Mixing up a top overhaul and a major overhaul.
> - Using magnetic particle inspection on aluminium (it only works on ferromagnetic parts).
> - Doing a compression test with the piston not at TDC (the prop can be pushed round by the air).

> [!pagefoot]
> [[10 Source Notes|← Source notes]] [[10 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
