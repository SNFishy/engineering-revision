---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 166
page: "simple"
field: "inst"
tags: ["oc/ch166", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 166"]]})
```

> [!tabs]
> [[166 Source Notes|Source]] **Simple** [[166 Trainers|Trainers]] [[166 Derivations|Derivs]] [[166 Flashcards|Flashcards]] [[166 Practice Questions|Questions]] [[166 Exam Paper|Paper]] [[166 Definitions|Defs]] [[166 Equations|Eqns]] [[165 Simple Notes|◀ 165]] [[167 Simple Notes|167 ▶]]

# 166 · Instrument Calibration (simple)

> [!lede]
> Notes for chapter 166 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 166, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 166, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 166})
```

> [!oneline] In one sentence
> Calibration checks an instrument against a more accurate standard and adjusts zero and span so its output is correct across the range, with an as-found/as-left record and a five-point up-down test.

## The big ideas
- **Zero error** shifts the whole line; **span error** changes the slope; **linearity error** curves it; **hysteresis** differs up and down.
- **Five-point check**: 0, 25, 50, 75, 100% going up and down.
- **Adjust zero first**, then span (they interact on some instruments).
- **Standards** must be traceable and more accurate (typically 4× or better).
- **As-found / as-left** records show drift and the result.
- **Damping**, **turndown**, **LRV and URV** settings on smart transmitters.

## Common mistakes
- Only testing in one direction, missing hysteresis.
- Using a reference no more accurate than the instrument.

> [!summary]- Key points from the book
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to instrument input/output scaling.
> - Zero shift: any shift in the oﬀset of an instrument is fundamentally additive, being represented by the “intercept” (b) variable of the slope-intercept linear formula y = mx + b. Relevant to instrument calibration: adjusting the “zero” of an instrument always adds to or subtracts from its response.
> - Span shift: any shift in the gain of an instrument is fundamentally multiplicative, being represented by the “slope” (m) variable of the slope-intercept linear formula y = mx + b. Relevant to instrument calibration: adjusting the “span” of an instrument always multiplies or divides its response.

> [!pagefoot]
> [[166 Source Notes|← Source notes]] [[166 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
