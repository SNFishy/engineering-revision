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

## Why convert
The real world is analogue: temperatures, sounds and pressures vary continuously. Computers work with digital numbers. **Analogue-to-digital converters (ADCs)** turn measured voltages into numbers, and **digital-to-analogue converters (DACs)** turn numbers back into voltages, for example to drive speakers or control valves.

## Resolution
A converter's **resolution** is the number of bits it uses. An n-bit converter divides its range into 2ⁿ steps. The smallest change it can represent, the **LSB** (least significant bit) size, is the full-scale range divided by 2ⁿ.

*Worked example.* A 10-bit ADC with a 0–5 V range has 1,024 steps, each 5/1,024 ≈ 4.9 mV. A reading of 512 corresponds to about 2.5 V.

## DACs
A simple **binary-weighted DAC** uses resistors with values in the ratio 1:2:4:8 so each bit contributes a current proportional to its weight. The **R-2R ladder** DAC needs only two resistor values, making it easier to build accurately. An op-amp converts the summed current to a voltage.

## ADC types
- **Flash** ADCs compare the input with many reference levels at once; very fast but need 2ⁿ − 1 comparators.
- **Successive approximation** ADCs test each bit in turn, from the most significant, like a binary search; a good balance of speed and resolution, common in microcontrollers.
- **Dual-slope** (integrating) ADCs are slow but very accurate and reject noise, used in multimeters.
- **Sigma-delta** ADCs oversample at high rates and filter digitally, giving high resolution for audio and precision measurement.

## Sampling
An ADC samples the signal at intervals. The **Nyquist theorem** says the sampling rate must be more than twice the highest frequency in the signal, or **aliasing** occurs: high frequencies appear as false low frequencies. An **anti-aliasing filter** removes frequencies above half the sampling rate before conversion. CD audio samples at 44.1 kHz to capture sounds up to about 20 kHz.

## Errors
Converters have **quantisation error** (up to half an LSB), plus offset, gain and linearity errors. Noise and reference voltage accuracy also limit real performance.

> [!pagefoot]
> [[155 Source Notes|← Source notes]] [[155 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
