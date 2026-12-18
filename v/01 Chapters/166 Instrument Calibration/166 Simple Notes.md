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

## Why calibrate
Instruments drift over time due to wear, temperature, vibration and ageing. **Calibration** compares an instrument's output with a known, accurate **standard** and adjusts it so it reads correctly. Without regular calibration, control systems work with wrong information, which can affect quality and safety.

## Zero and span
Most instrument errors fall into a few types:
- **Zero error** shifts all readings by the same amount (like a scale that reads 1 kg with nothing on it).
- **Span error** changes the slope, so the error grows across the range.
- **Linearity error** makes the response curve rather than straight.
- **Hysteresis error** gives different readings depending on whether the input is rising or falling.
Zero and span errors can usually be adjusted; linearity and hysteresis errors often mean the instrument needs repair or replacement.

## The calibration procedure
A typical calibration is a **five-point check** (0%, 25%, 50%, 75%, 100%), often going up and then down to detect hysteresis. At each point, the applied input and the instrument's output are recorded, and the error is calculated as a percentage of span. If errors exceed tolerance, the instrument is adjusted and checked again ("as found" and "as left" readings are recorded).

*Worked example.* A transmitter ranged 0–200 °C should output 12 mA at 100 °C. If it reads 12.16 mA, the error is 0.16/16 = 1% of span.

## Standards and traceability
Calibration standards must be more accurate than the instruments they check, typically by a ratio of at least 4:1. Standards are themselves calibrated against higher standards, forming a chain of **traceability** back to national standards. Records document dates, results and the standards used.

## Damping and ranging
Modern **smart transmitters** can be re-ranged digitally (changing the LRV and URV) without changing the sensor. But re-ranging isn't the same as calibration: the sensor must still be checked against a standard. **Damping** settings smooth noisy signals but slow the response.

## Documentation
Calibration records show the instrument's history, help identify instruments that drift often, and are required for quality and safety audits.

> [!summary]- Key points from the book
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to instrument input/output scaling.
> - Zero shift: any shift in the oﬀset of an instrument is fundamentally additive, being represented by the “intercept” (b) variable of the slope-intercept linear formula y = mx + b. Relevant to instrument calibration: adjusting the “zero” of an instrument always adds to or subtracts from its response.
> - Span shift: any shift in the gain of an instrument is fundamentally multiplicative, being represented by the “slope” (m) variable of the slope-intercept linear formula y = mx + b. Relevant to instrument calibration: adjusting the “span” of an instrument always multiplies or divides its response.

> [!pagefoot]
> [[166 Source Notes|← Source notes]] [[166 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
