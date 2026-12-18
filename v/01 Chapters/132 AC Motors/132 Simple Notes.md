---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 132
page: "simple"
field: "ac"
tags: ["oc/ch132", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 132"]]})
```

> [!tabs]
> [[132 Source Notes|Source]] **Simple** [[132 Trainers|Trainers]] [[132 Derivations|Derivs]] [[132 Flashcards|Flashcards]] [[132 Practice Questions|Questions]] [[132 Exam Paper|Paper]] [[132 Definitions|Defs]] [[132 Equations|Eqns]] [[131 Simple Notes|◀ 131]] [[133 Simple Notes|133 ▶]]

# 132 · AC Motors (simple)

> [!lede]
> Notes for chapter 132 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 132, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 132, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 132})
```

> [!oneline] In one sentence
> AC motors turn electrical energy into rotation using a rotating magnetic field: synchronous motors lock to the supply frequency, while induction motors run slightly slower (slip) and are the workhorses of industry.

## The big ideas
- **Rotating field**: three-phase windings make a field that turns at synchronous speed n_s = 120f/P rpm (P = poles).
- **Induction motor**: the rotating field induces currents in the rotor (squirrel cage), so it chases the field. Slip s = (n_s − n)/n_s, typically 2–5%.
- **Synchronous motor**: rotor magnetised by DC or magnets, runs exactly at n_s; can correct power factor.
- **Single-phase motors** need help to start: split-phase, capacitor-start, shaded-pole.
- **Speed control**: variable-frequency drives change f.
- **Stepper and universal motors** are special types.

## Common mistakes
- Thinking induction motors run at synchronous speed.
- Forgetting poles in the speed formula.

> [!pagefoot]
> [[132 Source Notes|← Source notes]] [[132 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
