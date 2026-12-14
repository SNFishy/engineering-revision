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
> Short notes for chapter 10: the key ideas in plain words, then the common mistakes.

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

> [!mistake] Common mistakes
> - Mixing up a top overhaul and a major overhaul.
> - Using magnetic particle inspection on aluminium (it only works on ferromagnetic parts).
> - Doing a compression test with the piston not at TDC (the prop can be pushed round by the air).

> [!pagefoot]
> [[10 Source Notes|← Source notes]] [[10 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
