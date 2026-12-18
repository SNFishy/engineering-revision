---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 148
page: "simple"
field: "digital"
tags: ["oc/ch148", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 148"]]})
```

> [!tabs]
> [[148 Source Notes|Source]] **Simple** [[148 Trainers|Trainers]] [[148 Derivations|Derivs]] [[148 Flashcards|Flashcards]] [[148 Practice Questions|Questions]] [[148 Exam Paper|Paper]] [[148 Definitions|Defs]] [[148 Equations|Eqns]] [[147 Simple Notes|◀ 147]] [[149 Simple Notes|149 ▶]]

# 148 · Ladder Logic (simple)

> [!lede]
> Notes for chapter 148 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 148, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 148, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 148})
```

> [!oneline] In one sentence
> Ladder logic draws control circuits as rungs between two power rails, with contacts on the left and coils on the right, and it is the origin of PLC programming.

## The big ideas
- **Rails**: left (L1) and right (L2); each rung is one circuit.
- **Contacts in series** give AND; **in parallel** give OR.
- **NO and NC contacts** test whether a coil or input is on or off.
- **Seal-in (latching) circuit**: a contact of the motor starter in parallel with the Start button keeps it running.
- **Interlocks** stop dangerous combinations (e.g. forward and reverse together).
- **Permissives** are conditions that must be true before starting.

## Common mistakes
- Putting the Stop button as NO instead of NC.
- Forgetting the seal-in contact, so the motor stops when Start is released.

## What ladder logic is
**Ladder logic** is a way of drawing control circuits that looks like a ladder: two vertical **rails** represent the power supply (live and neutral), and horizontal **rungs** between them each contain switch contacts and an output (such as a relay coil, lamp or motor). It started as a way to draw relay control circuits and became the most common programming language for **PLCs**.

## Reading a rung
Each rung is read from left to right: if there is a continuous path of closed contacts from the left rail to the output, the output is energised. Contacts in **series** give AND logic; contacts in **parallel** give OR logic; a **normally closed** contact gives NOT logic.

## The seal-in (latching) circuit
A classic ladder circuit is the motor **start-stop** circuit. A normally open **start** button is in parallel with a normally open contact from the motor contactor itself, and both are in series with a normally closed **stop** button. Pressing start energises the contactor, which closes its own contact, "sealing in" the circuit so the motor keeps running when the start button is released. Pressing stop breaks the circuit and the motor stops. This also gives **no-volt release**: after a power cut, the motor doesn't restart on its own.

## Interlocks
**Interlocks** prevent unsafe combinations. For example, a reversing motor starter has normally closed contacts from the forward contactor in the reverse circuit, and vice versa, so both can never be on together. Safety interlocks also stop machines when guards are opened.

## Fail-safe design
Good ladder designs are **fail-safe**: a fault such as a broken wire should cause the safe outcome. That is why stop buttons and safety switches use normally closed contacts: a broken wire acts like pressing stop. Outputs are de-energised in the safe state.

## Numbering and documentation
Ladder diagrams number each rung and label each contact with the coil it belongs to, often with cross-references showing where each relay's contacts appear. Good documentation makes fault-finding much faster.

> [!summary]- Key points from the book
> - Ladder diagrams (sometimes called ”ladder logic”) are a type of electrical notation and symbology frequently used to illustrate how electromechanical switches and relays are interconnected.
> - The two vertical lines are called ”rails” and attach to opposite poles of a power supply, usually 120 volts AC. L1 designates the ”hot” AC wire and L2 the ”neutral” (grounded) conductor.
> - Horizontal lines in a ladder diagram are called ”rungs,” each one representing a unique parallel circuit branch between the poles of the power supply.
> - Typically, wires in control systems are marked with numbers and/or letters for identification. The rule is, all permanently connected (electrically common) points must bear the same label.
> - Parallel contacts are logically equivalent to an OR gate.
> - Series contacts are logically equivalent to an AND gate.
> - Normally closed (N.C.) contacts are logically equivalent to a NOT gate.
> - A relay must be used to invert the output of a logic gate function, while simple normallyclosed switch contacts are sufficient to represent inverted gate inputs.
> - Switch contacts installed in a rung of ladder logic designed to interrupt a circuit if certain physical conditions are not met are called permissive contacts, because the system requires permission from these inputs to activate.
> - Switch contacts designed to prevent a control system from taking two incompatible actions at once (such as powering an electric motor forward and backward simultaneously) are called interlocks.
> - Motor contactor (or ”starter”) coils are typically designated by the letter ”M” in ladder logic diagrams.
> - Continuous motor operation with a momentary ”start” switch is possible if a normallyopen ”seal-in” contact from the contactor is connected in parallel with the start switch, so that once the contactor is energized it maintains power to itself and keeps itself ”latched” on.
> - Time delay relays are commonly used in large motor control circuits to prevent the motor from being started (or reversed) until a certain amount of time has elapsed from an event.
> - The goal of fail-safe design is to make a control system as tolerant as possible to likely wiring or component failures.
> - The most common type of wiring and component failure is an ”open” circuit, or broken connection. Therefore, a fail-safe system should be designed to default to its safest mode of operation in the case of an open circuit.

> [!pagefoot]
> [[148 Source Notes|← Source notes]] [[148 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
