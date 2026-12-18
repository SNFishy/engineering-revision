---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 112
page: "simple"
field: "airframe"
tags: ["oc/ch112", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 112"]]})
```

> [!tabs]
> [[112 Source Notes|Source]] **Simple** [[112 Trainers|Trainers]] [[112 Derivations|Derivs]] [[112 Flashcards|Flashcards]] [[112 Practice Questions|Questions]] [[112 Exam Paper|Paper]] [[112 Definitions|Defs]] [[112 Equations|Eqns]] [[111 Simple Notes|◀ 111]] [[113 Simple Notes|113 ▶]]

# 112 · Aircraft Instrument Systems (simple)

> [!lede]
> Notes for chapter 112 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 112, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 112, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 112})
```

> [!oneline] In one sentence
> Aircraft instruments sense pressure, temperature, rotation and position, and display flight, engine and navigation data, either as individual gauges or on glass-cockpit displays fed by air data and attitude computers.

## The big ideas
- **Pitot-static**: the airspeed indicator uses pitot minus static pressure; the altimeter and vertical speed indicator use static only.
- **Altimeter** is an aneroid barometer, set to local pressure (QNH) or 29.92 inHg / 1013 hPa.
- **Gyro instruments**: attitude indicator (rigidity in space), heading indicator, turn coordinator (precession).
- **Magnetic compass errors**: variation, deviation, acceleration and turning errors.
- **Engine instruments**: tachometer, manifold pressure, oil pressure and temperature, EGT and CHT (thermocouples).
- **Glass cockpits**: an ADC (air data computer) and AHRS feed a PFD and MFD.
- **Pitot-static leak tests** are required after work on the system.

## Common mistakes
- Thinking the altimeter uses pitot pressure.
- Mixing up variation (Earth's field) and deviation (aircraft's own field).

## What instruments do
Instruments tell the pilot about the aircraft's state: speed, altitude, attitude, heading and engine condition. They are grouped into flight instruments, engine instruments and navigation instruments. Modern aircraft display this information on screens (glass cockpits), but the principles behind the measurements are the same.

## Pitot-static instruments
Three key instruments use air pressure:
- The **airspeed indicator** compares **pitot pressure** (total pressure from a forward-facing tube) with **static pressure**; the difference is dynamic pressure, which depends on speed.
- The **altimeter** measures static pressure, which falls with height, and converts it to altitude using a standard atmosphere model. The pilot sets the local pressure so it reads correctly.
- The **vertical speed indicator** measures how fast static pressure is changing.
Blocked pitot or static ports cause dangerous errors, so they are heated and inspected, and systems are leak-tested.

## Gyroscopic instruments
Gyroscopes resist changes in their orientation (**rigidity in space**) and respond to forces at 90° to where they are applied (**precession**). The **attitude indicator** uses a gyro to show pitch and bank, the **heading indicator** shows direction, and the **turn coordinator** shows rate of turn. Older gyros are driven by vacuum or electric motors; modern systems use solid-state **AHRS** (attitude and heading reference systems).

## Engine instruments
Engine instruments measure temperatures (with **thermocouples** for EGT and CHT, and resistance sensors for oil temperature), pressures (with Bourdon tubes or electronic transducers), engine speed (tachometers) and fuel flow and quantity. These help pilots operate engines within limits and spot problems early.

## Compasses
The **magnetic compass** is a simple backup but suffers from errors: **deviation** from the aircraft's own magnetic fields (recorded on a compass correction card after a **compass swing**), **variation** between magnetic and true north, and turning and acceleration errors.

## Maintenance
Instruments must be handled carefully, as many are delicate. Repairs to instruments are usually done by approved instrument shops; technicians remove, install, check and leak-test systems. Instrument markings (green arcs for normal range, red lines for limits) must match the aircraft's limitations.

> [!pagefoot]
> [[112 Source Notes|← Source notes]] [[112 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
