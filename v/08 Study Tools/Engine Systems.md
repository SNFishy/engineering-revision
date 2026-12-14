---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Engine Systems"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Formula and Data Sheet|Data Sheet]] [[Data Book|Data Book]] [[Engineering Data Sheet|Exam Sheet]] [[Compare Tables|Compare]] [[Glossary|Glossary]] [[Command Words|Command Words]] [[Units and Conversions|Units]]

# Engine Systems
> [!lede]
> Every powerplant system in the FAA handbook on one page: what it does, the main parts, and the chapter to read.

> [!sec] At a glance
> | System | Job | Main parts | Chapter |
> |---|---|---|---|
> | Aircraft engines (piston and turbine) | Turn fuel into shaft power or thrust | Cylinders, pistons, crankshaft, valves; compressor, combustor, turbine | [[01 Source Notes|1]] |
> | Fuel and fuel metering | Deliver the right fuel/air mixture | Carburettor, fuel injection, FCU/FADEC | [[02 Source Notes|2]] |
> | Induction and exhaust | Bring air in, take exhaust out | Air filter, intake, turbo/supercharger, manifold, muffler | [[03 Source Notes|3]] |
> | Ignition and electrical | Light the mixture; power engine electrics | Magnetos, spark plugs, harness, igniters, generators | [[04 Source Notes|4]] |
> | Starting | Turn the engine until it runs by itself | Direct-cranking starters, air turbine starters, starter-generators | [[05 Source Notes|5]] |
> | Lubrication and cooling | Reduce friction, carry heat away | Oil pump, filter, cooler, baffles, cowl flaps | [[06 Source Notes|6]] |
> | Propellers | Turn shaft power into thrust | Blades, hub, governor, feathering, reversing | [[07 Source Notes|7]] |
> | Removal and replacement | Change an engine safely | Mounts, QECA, hoisting, preservation | [[08 Source Notes|8]] |
> | Fire protection | Detect and put out engine fires | Detector loops, extinguisher bottles | [[09 Source Notes|9]] |
> | Maintenance and operation | Inspect, run up, troubleshoot | Inspections, run-up, power checks | [[10 Source Notes|10]] |
> | Light-sport engines | Small and alternative engines | Rotax four-strokes, two-strokes | [[11 Source Notes|11]] |

> [!sec]- Four-stroke cycle
> | Stroke | Piston | Valves | What happens |
> |---|---|---|---|
> | Intake | Down | Intake open | Mixture drawn in |
> | Compression | Up | Both closed | Mixture compressed; spark just before TDC |
> | Power | Down | Both closed | Burning gas pushes piston |
> | Exhaust | Up | Exhaust open | Burnt gas pushed out |
>
> Two crankshaft revolutions per cycle; each cylinder fires once every 720°.

> [!sec]- Gas turbine stations
> | Station | Section | Pressure | Temperature |
> |---|---|---|---|
> | 1–2 | Inlet | ≈ ambient (ram rise) | ambient |
> | 2–3 | Compressor | Rises sharply | Rises |
> | 3–4 | Combustor | ≈ constant (slight drop) | Peak (TIT/EGT limits) |
> | 4–5 | Turbine | Falls | Falls |
> | 5+ | Exhaust nozzle | Falls to ambient, velocity rises | Falls |

> [!sec]- Key engine formulas
> | Quantity | Formula |
> |---|---|
> | Displacement | piston area × stroke × number of cylinders |
> | Compression ratio | (swept + clearance volume) / clearance volume |
> | Brake horsepower | 2πNT / 33 000 (T in lb·ft, N in rpm) |
> | Indicated hp | PLANK / 33 000 |
> | Thrust | ṁ (V_jet − V_flight) |
> | Thermal efficiency (Otto) | 1 − 1/r^(γ−1) |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
