---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 142
page: "simple"
field: "semi"
tags: ["oc/ch142", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 142"]]})
```

> [!tabs]
> [[142 Source Notes|Source]] **Simple** [[142 Trainers|Trainers]] [[142 Derivations|Derivs]] [[142 Flashcards|Flashcards]] [[142 Practice Questions|Questions]] [[142 Exam Paper|Paper]] [[142 Definitions|Defs]] [[142 Equations|Eqns]] [[141 Simple Notes|◀ 141]] [[143 Simple Notes|143 ▶]]

# 142 · Practical Analog Semiconductor Circuits (simple)

> [!lede]
> Notes for chapter 142 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 142, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 142, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 142})
```

> [!oneline] In one sentence
> Practical analogue circuits combine diodes, transistors and op-amps into power supplies, regulators, amplifiers, oscillators and current sources, and good design means managing heat, noise and stability.

## The big ideas
- **Power supply chain**: transformer → rectifier → smoothing capacitor → regulator.
- **Linear regulators** (78xx) are simple but waste the dropout voltage as heat; **switching regulators** are efficient.
- **Oscillators** need positive feedback with loop gain ≥ 1 at one frequency (Barkhausen).
- **Heatsinks**: P = (V_in − V_out) × I must be removed; thermal resistance in °C/W.
- **Decoupling capacitors** near chips stop supply noise.
- **Current mirrors and sources** set steady bias currents.

## Common mistakes
- Undersizing heatsinks on linear regulators.
- Leaving out decoupling capacitors.

> [!pagefoot]
> [[142 Source Notes|← Source notes]] [[142 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
