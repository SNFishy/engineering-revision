---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 159
page: "simple"
field: "inst"
tags: ["oc/ch159", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 159"]]})
```

> [!tabs]
> [[159 Source Notes|Source]] **Simple** [[159 Trainers|Trainers]] [[159 Derivations|Derivs]] [[159 Flashcards|Flashcards]] [[159 Practice Questions|Questions]] [[159 Exam Paper|Paper]] [[159 Definitions|Defs]] [[159 Equations|Eqns]] [[158 Simple Notes|◀ 158]] [[160 Simple Notes|160 ▶]]

# 159 · Introduction to Industrial Instrumentation (simple)

> [!lede]
> Notes for chapter 159 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 159, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 159, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 159})
```

> [!oneline] In one sentence
> Industrial instrumentation measures process variables such as pressure, level, temperature and flow, and control systems use those measurements to hold each variable at its setpoint automatically.

## The big ideas
- **Process variable (PV)**: the quantity measured. **Setpoint (SP)**: the target. **Manipulated variable (MV)**: what the controller adjusts.
- **Loop**: sensor → transmitter → controller → final control element (usually a valve) → process.
- **Signals**: 4–20 mA (live zero detects broken wires), 3–15 psi pneumatic, digital fieldbus.
- **Range and span**: span = upper range value − lower range value.
- **Percent of span**: % = (PV − LRV)/span × 100.

## Common mistakes
- Confusing range with span.
- Forgetting the 4 mA live zero when converting signals.

## What instrumentation is
**Industrial instrumentation** is the measurement and control of processes: the temperatures, pressures, flows and levels in factories, power stations, refineries and water plants. Instruments measure process variables, controllers decide what to do, and final control elements (usually valves) change the process. Together they keep processes safe, efficient and consistent without constant human intervention.

## The basic control loop
A typical control loop has four parts:
- a **sensor** and **transmitter** that measure the **process variable (PV)** and send a signal,
- a **controller** that compares the PV with the **setpoint (SP)** (the desired value) and calculates an output,
- a **final control element**, such as a control valve, which adjusts the **manipulated variable** (for example, steam flow),
- the **process** itself, which responds.
The difference between SP and PV is the **error**, and the controller acts to reduce it.

## An example
In a water heater, a temperature transmitter measures the outlet water temperature. The controller compares it with a setpoint of 60 °C. If the water is too cool, the controller opens the steam valve further; if too hot, it closes it. The loop runs continuously, keeping the temperature steady as water demand changes.

## Signals
Instruments communicate using standard signals: **4–20 mA** current loops (most common), **3–15 psi** pneumatic signals, and digital protocols such as HART, Foundation Fieldbus and Profibus. Standard signals let instruments from different makers work together.

## Why it matters
Good instrumentation improves product quality, reduces waste and energy use, and protects people and equipment. Instrument technicians install, calibrate, maintain and troubleshoot these systems, needing knowledge of electronics, physics, chemistry and control theory.

> [!summary]- Key points from the book
> - Representative signal: using a signaling medium such as compressed air, electric current, or voltage pulses to represent some range of measured variable.
> - Common-cause failures: when multiple functions in a system depend on a single element, failure of that element will cause all dependent functions to fail. Relevant to design of process alarm switches.
> - Negative feedback: when the output of a system is degeneratively fed back to the input of that same system, the result is decreased (overall) gain and greater stability. Relevant to loop controller action: in order for a control system to be stable, the feedback must be negative.

> [!pagefoot]
> [[159 Source Notes|← Source notes]] [[159 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
