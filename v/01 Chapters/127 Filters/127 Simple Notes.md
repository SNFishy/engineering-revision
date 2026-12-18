---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 127
page: "simple"
field: "ac"
tags: ["oc/ch127", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 127"]]})
```

> [!tabs]
> [[127 Source Notes|Source]] **Simple** [[127 Trainers|Trainers]] [[127 Derivations|Derivs]] [[127 Flashcards|Flashcards]] [[127 Practice Questions|Questions]] [[127 Exam Paper|Paper]] [[127 Definitions|Defs]] [[127 Equations|Eqns]] [[126 Simple Notes|◀ 126]] [[128 Simple Notes|128 ▶]]

# 127 · Filters (simple)

> [!lede]
> Notes for chapter 127 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 127, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 127, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 127})
```

> [!oneline] In one sentence
> Filters use the frequency-dependence of capacitors and inductors to pass some frequencies and block others: low-pass, high-pass, band-pass and band-stop, each with a cutoff where output falls to 70.7%.

## The big ideas
- **Low-pass**: passes low frequencies (series R, shunt C). **High-pass**: passes high frequencies (series C, shunt R).
- **Cutoff frequency** for RC: f_c = 1/(2πRC); for RL: f_c = R/(2πL). Output is −3 dB (70.7%) there.
- **Band-pass** passes a band around a centre frequency; **band-stop (notch)** blocks one.
- **Resonant filters** use series or parallel LC circuits.
- **Roll-off**: a first-order filter falls 20 dB per decade beyond cutoff.

## Common mistakes
- Swapping the R and C positions for low-pass and high-pass.
- Thinking the output is zero at the cutoff frequency.

## What filters do
A **filter** lets some frequencies through and blocks others. Filters use the frequency-dependent reactances of capacitors and inductors. They are used to remove noise, separate signals, smooth power supplies and shape audio.

## Basic filter types
- **Low-pass**: passes low frequencies, blocks high ones. A simple RC low-pass puts the resistor in series and takes the output across the capacitor: at high frequencies, the capacitor's low reactance shorts the signal to ground.
- **High-pass**: passes high frequencies, blocks low ones. Swapping R and C gives an RC high-pass.
- **Band-pass**: passes a band of frequencies around a centre frequency, usually using resonance.
- **Band-stop** (notch): blocks a band, for example to remove 50 Hz mains hum.

## Cutoff frequency
The **cutoff frequency** is where the output has fallen to 70.7% of the passband value (−3 dB, the half-power point). For an RC filter, f_c = 1/(2πRC); for an RL filter, f_c = R/(2πL).

*Worked example.* R = 1 kΩ and C = 0.1 µF give f_c = 1/(2π × 1,000 × 0.1 × 10⁻⁶) ≈ 1.59 kHz.

## Roll-off and order
Beyond the cutoff, a simple first-order filter's output falls by 20 dB per decade (a factor of ten in voltage for each factor of ten in frequency). Higher-order filters, with more reactive components, roll off more steeply (40 dB per decade for second order, and so on), separating wanted and unwanted frequencies more sharply.

## Decibels
Filter responses are described in **decibels**: gain in dB = 20 log₁₀(V_out/V_in) for voltage. −3 dB means half power, −20 dB means a tenth of the voltage. Decibels make it easy to combine stages (add dB values) and to plot responses on **Bode plots**.

## Practical filters
**Passive** filters use only R, L and C. **Active** filters add op-amps to provide gain and avoid using bulky inductors. Real filters must account for the source and load impedances, which change the cutoff if they are not considered.

> [!summary]- Key points from the book
> - A filter is an AC circuit that separates some frequencies from others within mixed-frequency signals.
> - Audio equalizers and crossover networks are two well-known applications of filter circuits.
> - A Bode plot is a graph plotting waveform amplitude or phase on one axis and frequency on the other.
> - A low-pass filter allows for easy passage of low-frequency signals from source to load, and difficult passage of high-frequency signals.
> - Inductive low-pass filters insert an inductor in series with the load; capacitive low-pass filters insert a resistor in series and a capacitor in parallel with the load. The former filter design tries to “block” the unwanted frequency signal while the latter tries to short it out.
> - The cutoff frequency for a low-pass filter is that frequency at which the output (load) voltage equals 70.7% of the input (source) voltage. Above the cutoff frequency, the output voltage is lower than 70.7% of the input, and vice versa.
> - A band-pass filter works to screen out frequencies that are too low or too high, giving easy passage only to frequencies within a certain range.
> - Band-pass filters can be made by stacking a low-pass filter on the end of a high-pass filter, or vice versa.
> - “Attenuate” means to reduce or diminish in amplitude. When you turn down the volume control on your stereo, you are “attenuating” the signal being sent to the speakers.
> - A band-stop filter works to screen out frequencies that are within a certain range, giving easy passage only to frequencies outside of that range. Also known as band-elimination, band-reject, or notch filters.
> - Resonant combinations of capacitance and inductance can be employed to create very effective band-pass and band-stop filters without the need for added resistance in a circuit that would diminish the passage of desired frequencies.

> [!pagefoot]
> [[127 Source Notes|← Source notes]] [[127 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
