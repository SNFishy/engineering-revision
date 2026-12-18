---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 163
page: "simple"
field: "inst"
tags: ["oc/ch163", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 163"]]})
```

> [!tabs]
> [[163 Source Notes|Source]] **Simple** [[163 Trainers|Trainers]] [[163 Derivations|Derivs]] [[163 Flashcards|Flashcards]] [[163 Practice Questions|Questions]] [[163 Exam Paper|Paper]] [[163 Definitions|Defs]] [[163 Equations|Eqns]] [[162 Simple Notes|◀ 162]] [[164 Simple Notes|164 ▶]]

# 163 · Programmable Logic Controllers (PLCs) (simple)

> [!lede]
> Notes for chapter 163 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 163, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 163, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 163})
```

> [!oneline] In one sentence
> A PLC is an industrial computer that scans its inputs, runs a program (often ladder logic), and updates outputs every scan, replacing racks of relays with software that is easy to change.

## The big ideas
- **Scan cycle**: read inputs → execute program → write outputs → repeat (milliseconds).
- **I/O**: discrete and analogue input/output cards; sinking/sourcing matters.
- **Languages** (IEC 61131-3): ladder diagram, function block, structured text, sequential function chart, instruction list.
- **Instructions**: contacts, coils, timers (TON, TOF), counters (CTU, CTD), maths, compare, move.
- **Virtual contacts**: a program contact tests the bit's state, not the field device's wiring.
- **Benefits**: flexible, diagnostics, communication with HMIs and SCADA.

## Common mistakes
- Confusing a field NC switch with an NC instruction in the program.
- Using the same output coil twice in a program.

> [!summary]- Key points from the book
> - “Normal” switch status: the “normal” status of a switch contact as defined by the manufacturer is its resting condition (minimum stimulus).
> - “Seal-in” circuit: when an electrical relay uses one of its own switch contacts to continue its own coil energization after the initial triggering event has passed. Relevant to all manner of relay control circuits.
> - Sourcing versus sinking: whether the electronic device in question is outputting (conventional flow) current or inputting current. Relevant to the proper connection of discrete DC input and output cards.

> [!pagefoot]
> [[163 Source Notes|← Source notes]] [[163 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
