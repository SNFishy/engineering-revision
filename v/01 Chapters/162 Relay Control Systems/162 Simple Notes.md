---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 162
page: "simple"
field: "inst"
tags: ["oc/ch162", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 162"]]})
```

> [!tabs]
> [[162 Source Notes|Source]] **Simple** [[162 Trainers|Trainers]] [[162 Derivations|Derivs]] [[162 Flashcards|Flashcards]] [[162 Practice Questions|Questions]] [[162 Exam Paper|Paper]] [[162 Definitions|Defs]] [[162 Equations|Eqns]] [[161 Simple Notes|◀ 161]] [[163 Simple Notes|163 ▶]]

# 162 · Relay Control Systems (simple)

> [!lede]
> Notes for chapter 162 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 162, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 162, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 162})
```

> [!oneline] In one sentence
> Relay control systems implement logic with coils and contacts drawn as ladder diagrams, using seal-in circuits, interlocks and fail-safe design so a fault stops the process safely.

## The big ideas
- **Control relays** switch low-power control circuits; contactors and motor starters switch loads.
- **Motor starter**: contactor plus overload relay; Start NO, Stop NC, seal-in contact.
- **Fail-safe**: de-energise to trip, so loss of power or a broken wire makes the safe state.
- **Interlocks** prevent conflicting outputs (forward/reverse).
- **Overload relays** protect motors from sustained over-current.

## Common mistakes
- Designing so that energising causes the trip (not fail-safe).
- Missing the overload contact in series with the coil.

> [!summary]- Key points from the book
> - Amplification: the control of a relatively large signal by a relatively small signal. Relevant to the role of relays as interposing devices.
> - Interposing: the use of a relay as an intermediary between electrically incompatible devices.
> - “Normal” switch status: the “normal” status of a switch contact as defined by the manufacturer is its resting condition (minimum stimulus).
> - “Seal-in” circuit: when an electrical relay uses one of its own switch contacts to continue its own coil energization after the initial triggering event has passed. Relevant to all manner of relay control circuits.

> [!pagefoot]
> [[162 Source Notes|← Source notes]] [[162 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
