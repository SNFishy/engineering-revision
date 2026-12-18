---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 113
page: "simple"
field: "airframe"
tags: ["oc/ch113", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 113"]]})
```

> [!tabs]
> [[113 Source Notes|Source]] **Simple** [[113 Trainers|Trainers]] [[113 Derivations|Derivs]] [[113 Flashcards|Flashcards]] [[113 Practice Questions|Questions]] [[113 Exam Paper|Paper]] [[113 Definitions|Defs]] [[113 Equations|Eqns]] [[112 Simple Notes|◀ 112]] [[114 Simple Notes|114 ▶]]

# 113 · Communication and Navigation (simple)

> [!lede]
> Notes for chapter 113 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 113, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 113, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 113})
```

> [!oneline] In one sentence
> Communication and navigation systems use radio waves at different frequency bands, from VHF voice radios to VOR, ILS, DME, transponders and GPS, and each needs the right antenna, installation and bonding to work.

## The big ideas
- **Bands**: HF (long-range, 3–30 MHz), VHF (118–137 MHz comms, line of sight), UHF (military, glideslope, DME).
- **VOR** gives a bearing from a ground station (108–118 MHz).
- **ILS**: localiser (lateral) and glideslope (vertical) guidance, plus marker beacons.
- **DME** measures slant-range distance by timing a pulse reply.
- **Transponder**: replies to radar with a code (Mode A), altitude (Mode C) or a unique address and data (Mode S, ADS-B).
- **GPS** finds position from the timing of signals from at least 4 satellites; WAAS improves accuracy.
- **ELT** transmits on 406 MHz after a crash.
- **Antennas** must be the right length and well bonded to the airframe.

## Common mistakes
- Expecting VHF radios to work beyond line of sight.
- Confusing DME slant range with ground distance.

## Radio basics
Radios transmit information using **electromagnetic waves**. The signal is carried by a **carrier wave** whose amplitude (AM) or frequency (FM) is varied. Aviation voice communication uses **VHF AM** between 118 and 137 MHz, which travels in roughly straight lines, so range depends on altitude. **HF** radios are used for long-range oceanic communication because their signals bounce off the ionosphere.

## Antennas
Every radio needs an **antenna** of the right type and size for its frequency. Antennas must be mounted on a good ground plane, have the correct orientation, be well bonded and use proper coaxial cables. Many radio problems are caused by antenna and cable faults rather than the radio itself.

## Navigation systems
- **VOR** stations broadcast signals that let aircraft determine their bearing from the station.
- **DME** measures distance to a station by timing replies to radio pulses.
- **ILS** (instrument landing system) guides aircraft on approach with a **localiser** for left–right alignment and a **glideslope** for vertical guidance.
- **GPS** (GNSS) calculates position from satellite signals, and with augmentation (such as WAAS) is accurate enough for precision approaches.
- **ADF** points to non-directional beacons, though it is being phased out.

## Surveillance
A **transponder** replies to secondary surveillance radar, giving air traffic control an identity code and altitude. **ADS-B** broadcasts the aircraft's GPS position, speed and identity, letting ATC and other aircraft see it. **TCAS** uses transponder signals to warn of nearby traffic and advise avoiding manoeuvres.

## Other systems
**ELTs** (emergency locator transmitters) send distress signals after a crash. **Weather radar** shows precipitation ahead. **Autopilots** use sensors and servos to fly the aircraft, following navigation signals.

## Installation and checks
Avionics installations must follow approved data, protect equipment from heat and vibration, and avoid interference between systems. After installation, systems are tested on the ground with test sets and verified in flight where needed.

> [!pagefoot]
> [[113 Source Notes|← Source notes]] [[113 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
