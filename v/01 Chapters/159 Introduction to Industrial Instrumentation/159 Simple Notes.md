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

> [!summary]- Key points from the book
> - Representative signal: using a signaling medium such as compressed air, electric current, or voltage pulses to represent some range of measured variable.
> - Common-cause failures: when multiple functions in a system depend on a single element, failure of that element will cause all dependent functions to fail. Relevant to design of process alarm switches.
> - Negative feedback: when the output of a system is degeneratively fed back to the input of that same system, the result is decreased (overall) gain and greater stability. Relevant to loop controller action: in order for a control system to be stable, the feedback must be negative.

> [!pagefoot]
> [[159 Source Notes|← Source notes]] [[159 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
