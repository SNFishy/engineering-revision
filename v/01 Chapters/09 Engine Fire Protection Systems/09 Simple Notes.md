---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 9
page: "simple"
field: "mech"
tags: ["oc/ch09", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 9"]]})
```

> [!tabs]
> [[09 Source Notes|Source]] **Simple** [[09 Trainers|Trainers]] [[09 Derivations|Derivs]] [[09 Flashcards|Flashcards]] [[09 Practice Questions|Questions]] [[09 Exam Paper|Paper]] [[09 Definitions|Defs]] [[09 Equations|Eqns]] [[08 Simple Notes|◀ 8]] [[10 Simple Notes|10 ▶]]

# 9 · Engine Fire Protection Systems (simple)

> [!lede]
> Notes for chapter 9 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 9, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 9, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 9})
```

> [!oneline] In one sentence
> Engine fire protection has two halves: detection (thermal switches, thermocouples, continuous loops or pressure detectors that warn the crew) and extinguishing (fire handles that isolate the engine and fire bottles that discharge agent into the nacelle).

## Fire detection
- Engine fires need fuel, oxygen and heat; the nacelle is divided into fire zones, and firewalls keep fire away from the airframe.
- Detector types: [[09 Definitions#Thermal switch|thermal switches]] (bimetallic, close at a set temperature), [[09 Definitions#Thermocouple detector|thermocouple systems]] (respond to rate of temperature rise), [[09 Definitions#Continuous-loop detector|continuous-loop systems]] (Fenwal, Kidde: a tube whose core resistance falls as it heats), and pressure-type (Lindberg/Systron-Donner: gas-filled tube whose pressure rises with heat, closing a switch). Optical flame and smoke detectors are also used.
- A good system has no false warnings, rapid response, a test function, works in all conditions, and shows when the fire is out.

## Fire extinguishing
- Fire classes: A (solids), B (flammable liquids: the engine case), C (electrical), D (metals).
- Agents: Halon 1301 (being phased out for environmental reasons), CO₂ in older systems, newer alternatives.
- [[09 Definitions#HRD bottle|High-rate-discharge (HRD) bottles]] release agent through an explosive [[09 Definitions#Squib|squib]] (cartridge) that ruptures a frangible disc. Two-shot systems let either bottle discharge into either engine.
- Pulling the [[09 Definitions#Fire handle|fire handle]] closes the fuel, hydraulic and bleed valves, trips the generator and arms the squibs; turning or pushing it discharges the bottle.
- Indicators: a red thermal discharge disc shows overheating discharge; a yellow disc shows normal discharge.

## Maintenance and troubleshooting
- Check detector loops for kinks, chafing, broken clamps and correct routing; test continuity and insulation resistance; check bottle pressure against temperature charts and weigh bottles; check squib dates.
- False alarms often come from damaged or wet detectors, dents or loose connectors.

## Example systems
- The Boeing 777 and APU systems combine dual-loop detection (both loops must sense fire to avoid false warnings) with bottles that can be directed to either engine.

## Why fire protection matters on engines
An engine compartment contains fuel, oil, hydraulic fluid and very hot parts close together. A leaking line can spray fluid onto a hot exhaust or turbine case and start a fire, which can quickly spread through the structure. Fire protection is therefore built around three ideas: keep fire from starting, detect it quickly, and put it out (or contain it) before it does serious damage.

## Fire zones and containment
Areas of the aircraft are classed as **fire zones** according to how likely a fire is. The engine nacelle and the APU compartment are designated fire zones. They are separated from the rest of the aircraft by **firewalls** made of stainless steel or titanium, which must stop a fire for a set time. Lines and wiring passing through firewalls use fireproof fittings and seals, and a **firewall shutoff valve** can cut fuel and hydraulic fluid to the engine.

## Detecting a fire
Several detection methods are used:
- **Thermal switches** close when one spot reaches a set temperature. They are wired in parallel, so any one can raise the alarm.
- **Thermocouple** systems respond to the *rate* of temperature rise, so they detect a fast fire even if the overall temperature is still modest.
- **Continuous-loop** detectors run a sensing element around the whole compartment. One common type uses a core whose electrical resistance falls when heated, so current flows and triggers the alarm. Another type is filled with gas that expands when heated and closes a pressure switch.
- Optical and smoke detectors are used in cargo and cabin areas.

Good systems test themselves and are designed to avoid **false alarms**, which can cause crews to shut down good engines, and to keep working after a single fault, for example by using two loops.

## Putting a fire out
Engine fires are fought with fixed extinguishers. Bottles of agent (traditionally **Halon**, which is being replaced because it damages the ozone layer) are pressurised with nitrogen. When the crew pulls the **fire handle**, it closes the fuel and hydraulic shutoff valves, disconnects the generator and arms the bottles. Firing a **squib** (a small explosive charge) ruptures a disc and discharges the agent into the nacelle. Many aircraft have two bottles that can be directed to either engine, giving a second shot.

## Checking the system
Bottles are weighed or their pressure is checked against a temperature-correction chart, because gas pressure changes with temperature. Squibs have service lives and are checked for continuity. After a discharge the **discharge indicators** on the outside of the aircraft show it: a red disc missing means thermal discharge (overheat), and a yellow disc missing means normal discharge by the crew.

> [!mistake] Common mistakes
> - Discharging a bottle before isolating fuel and hydraulics (pull the handle first).
> - Confusing the red disc (thermal/overpressure discharge) with the yellow disc (normal discharge).
> - Using a single loop where the system needs both loops to agree (dual-loop logic).

> [!pagefoot]
> [[09 Source Notes|← Source notes]] [[09 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
