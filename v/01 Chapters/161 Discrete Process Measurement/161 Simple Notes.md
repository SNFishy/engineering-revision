---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 161
page: "simple"
field: "inst"
tags: ["oc/ch161", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 161"]]})
```

> [!tabs]
> [[161 Source Notes|Source]] **Simple** [[161 Trainers|Trainers]] [[161 Derivations|Derivs]] [[161 Flashcards|Flashcards]] [[161 Practice Questions|Questions]] [[161 Exam Paper|Paper]] [[161 Definitions|Defs]] [[161 Equations|Eqns]] [[160 Simple Notes|◀ 160]] [[162 Simple Notes|162 ▶]]

# 161 · Discrete Process Measurement (simple)

> [!lede]
> Notes for chapter 161 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 161, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 161, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 161})
```

> [!oneline] In one sentence
> Discrete instruments are switches that change state when a process variable crosses a set limit, such as pressure, level, temperature, flow and proximity switches, and their "normal" state is the unactuated one.

## The big ideas
- **Normal status**: NO or NC as drawn at low/no stimulus, not in the running state.
- **Deadband** (differential) prevents chatter around the trip point.
- **Proximity switches**: inductive (metal), capacitive (any material), ultrasonic, optical.
- **Sinking vs sourcing** (NPN vs PNP) transistor outputs must match the input card.
- **Uses**: alarms, interlocks, shutdown systems.

## Common mistakes
- Assuming "normally closed" means closed during normal operation.
- Wiring a sourcing sensor to a sourcing input.

> [!summary]- Key points from the book
> - “Normal” switch status: the “normal” status of a switch contact as defined by the manufacturer is its resting condition (minimum stimulus).
> - Sourcing versus sinking: whether the electronic device in question is outputting (conventional flow) current or inputting current. Relevant to the proper connection of electronic switches (especially proximity switches).
> - Deadband and hysteresis: the diﬀerence in response with the independent variable increasing versus decreasing. Usually caused by friction in a mechanism. Relevant to the “trip” settings of process switches: the value at which a switch changes state when its stimulus increases is not the same value it changes state when its stimulus decreases.

> [!pagefoot]
> [[161 Source Notes|← Source notes]] [[161 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
