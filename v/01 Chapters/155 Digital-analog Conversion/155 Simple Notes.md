---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 155
page: "simple"
field: "digital"
tags: ["oc/ch155", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 155"]]})
```

> [!tabs]
> [[155 Source Notes|Source]] **Simple** [[155 Trainers|Trainers]] [[155 Derivations|Derivs]] [[155 Flashcards|Flashcards]] [[155 Practice Questions|Questions]] [[155 Exam Paper|Paper]] [[155 Definitions|Defs]] [[155 Equations|Eqns]] [[154 Simple Notes|◀ 154]] [[156 Simple Notes|156 ▶]]

# 155 · Digital-analog Conversion (simple)

> [!lede]
> Notes for chapter 155 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 155, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 155, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 155})
```

> [!oneline] In one sentence
> DACs turn digital codes into analogue voltages and ADCs do the reverse, and their resolution (bits), speed and accuracy decide how faithfully real signals are captured.

## The big ideas
- **Resolution**: step size = V_ref/2ⁿ. A 10-bit ADC on 5 V resolves about 4.9 mV.
- **DACs**: binary-weighted resistor and R-2R ladder types.
- **ADCs**: flash (fastest, many comparators), successive approximation (common, n steps), dual-slope integrating (slow, accurate, rejects noise), sigma-delta (high resolution).
- **Sampling theorem**: sample at more than twice the highest frequency (Nyquist) or aliasing occurs.
- **Quantisation error** is up to ±½ LSB.

## Common mistakes
- Sampling below twice the signal frequency.
- Using 2n instead of 2ⁿ for the number of levels.

> [!pagefoot]
> [[155 Source Notes|← Source notes]] [[155 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
