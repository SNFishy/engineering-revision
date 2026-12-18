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

## What a PLC is
A **programmable logic controller (PLC)** is an industrial computer designed to control machines and processes. It replaced large relay panels with software, making control systems smaller, more reliable and easy to change. PLCs are built to withstand factory conditions: heat, vibration, electrical noise and dust.

## How a PLC works
A PLC continuously runs a **scan cycle**:
1. Read all inputs (switches, sensors) into memory.
2. Execute the user program, calculating outputs from inputs and internal logic.
3. Update all outputs (relays, valves, motors).
4. Perform housekeeping and communications.
This cycle repeats every few milliseconds. Because inputs are read only once per scan, very short signals can be missed unless special high-speed inputs are used.

## Inputs and outputs
PLCs have **discrete** I/O (on/off signals) and **analogue** I/O (such as 4–20 mA signals). Input modules convert field voltages to logic levels and isolate the PLC from noise. Output modules use relays, transistors or triacs to switch loads. Each I/O point has an address used in the program.

## Programming languages
The IEC 61131-3 standard defines several languages:
- **Ladder diagram (LD)**: looks like relay circuits; widely used by electricians.
- **Function block diagram (FBD)**: connects blocks graphically.
- **Structured text (ST)**: a high-level text language for complex calculations.
- **Sequential function chart (SFC)**: describes step-by-step sequences.
- **Instruction list (IL)**: a low-level text language (now deprecated).

## Ladder logic in PLCs
In PLC ladder logic, "contacts" are instructions that test bits: **examine if closed** (XIC) is true when its bit is 1, and **examine if open** (XIO) is true when its bit is 0. Note that this refers to the bit's state, not to whether a field switch is normally open or closed, which is a common source of confusion. Coils set bits. Timers, counters, comparisons and math instructions extend the logic.

## Troubleshooting
PLC software shows the program running live, highlighting which contacts are true. Combined with input and output indicator lights on the modules, this makes troubleshooting much faster than with relay panels.

> [!summary]- Key points from the book
> - “Normal” switch status: the “normal” status of a switch contact as defined by the manufacturer is its resting condition (minimum stimulus).
> - “Seal-in” circuit: when an electrical relay uses one of its own switch contacts to continue its own coil energization after the initial triggering event has passed. Relevant to all manner of relay control circuits.
> - Sourcing versus sinking: whether the electronic device in question is outputting (conventional flow) current or inputting current. Relevant to the proper connection of discrete DC input and output cards.

> [!pagefoot]
> [[163 Source Notes|← Source notes]] [[163 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
