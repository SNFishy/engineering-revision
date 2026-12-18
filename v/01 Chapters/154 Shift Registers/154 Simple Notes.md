---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 154
page: "simple"
field: "digital"
tags: ["oc/ch154", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 154"]]})
```

> [!tabs]
> [[154 Source Notes|Source]] **Simple** [[154 Trainers|Trainers]] [[154 Derivations|Derivs]] [[154 Flashcards|Flashcards]] [[154 Practice Questions|Questions]] [[154 Exam Paper|Paper]] [[154 Definitions|Defs]] [[154 Equations|Eqns]] [[153 Simple Notes|◀ 153]] [[155 Simple Notes|155 ▶]]

# 154 · Shift Registers (simple)

> [!lede]
> Notes for chapter 154 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 154, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 154, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 154})
```

> [!oneline] In one sentence
> A shift register is a chain of flip-flops that moves data one place per clock, converting between serial and parallel and forming delays, ring counters and serial links.

## The big ideas
- **SISO, SIPO, PISO, PIPO**: serial or parallel in, serial or parallel out.
- **Serial-to-parallel** (SIPO) receives serial data; **parallel-to-serial** (PISO) sends it.
- **Shift left** multiplies a binary number by 2; **shift right** divides by 2.
- **Ring counter**: output fed back to input, one bit circulates.
- **Uses**: UARTs, LED drivers (74HC595), delay lines.

## Common mistakes
- Confusing SIPO and PISO.
- Forgetting n clock pulses are needed to load n bits serially.

> [!pagefoot]
> [[154 Source Notes|← Source notes]] [[154 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
