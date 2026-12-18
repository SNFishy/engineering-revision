---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 126
page: "simple"
field: "ac"
tags: ["oc/ch126", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 126"]]})
```

> [!tabs]
> [[126 Source Notes|Source]] **Simple** [[126 Trainers|Trainers]] [[126 Derivations|Derivs]] [[126 Flashcards|Flashcards]] [[126 Practice Questions|Questions]] [[126 Exam Paper|Paper]] [[126 Definitions|Defs]] [[126 Equations|Eqns]] [[125 Simple Notes|◀ 125]] [[127 Simple Notes|127 ▶]]

# 126 · Mixed-frequency AC Signals (simple)

> [!lede]
> Notes for chapter 126 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 126, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 126, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 126})
```

> [!oneline] In one sentence
> Any repeating non-sinusoidal waveform is a sum of sine waves at the fundamental frequency and its harmonics (Fourier), which is why square waves, distortion and non-linear loads create extra frequencies.

## The big ideas
- **Fourier**: a periodic wave = DC + fundamental + harmonics (integer multiples of the fundamental).
- **Square wave**: odd harmonics only, amplitude 1/n.
- **Triangle wave**: odd harmonics falling as 1/n², so it looks close to a sine.
- **Spectrum analyser** shows amplitude against frequency.
- **Harmonics in power systems** come from non-linear loads (rectifiers, switch-mode supplies) and cause heating and interference.
- **Odd harmonics** come from symmetrical distortion; even ones from asymmetry.

## Common mistakes
- Thinking a square wave contains even harmonics.
- Confusing time-domain and frequency-domain plots.

> [!summary]- Key points from the book
> - A sinusoidal waveform is one shaped exactly like a sine wave.
> - A non-sinusoidal waveform can be anything from a distorted sine-wave shape to something completely different like a square wave.
> - Mixed-frequency waveforms can be accidently created, purposely created, or simply exist out of necessity. Most musical tones, for instance, are not composed of a single frequency sine-wave, but are rich blends of different frequencies.
> - When multiple sine waveforms are mixed together (as is often the case in music), the lowest frequency sine-wave is called the fundamental, and the other sine-waves whose frequencies are whole-number multiples of the fundamental wave are called harmonics.
> - Square waves are equivalent to a sine wave at the same (fundamental) frequency added to an infinite series of odd-multiple sine-wave harmonics at decreasing amplitudes.
> - Computer algorithms exist which are able to sample waveshapes and determine their constituent sinusoidal components. The Fourier Transform algorithm (particularly the
> - Any waveform at all, so long as it is repetitive, can be reduced to a series of sinusoidal waveforms added together. Different waveshapes consist of different blends of sine-wave harmonics.
> - Rectification of AC to DC is a very common source of harmonics within industrial power systems.
> - Waveforms that are symmetrical above and below their horizontal centerlines contain no even-numbered harmonics.
> - The amount of DC “bias” voltage present (a waveform’s “DC component”) has no impact on that wave’s harmonic frequency content.
> - Any regular (repeating), non-sinusoidal waveform is equivalent to a particular series of sine/cosine waves of different frequencies, phases, and amplitudes, plus a DC offset voltage if necessary. The mathematical process for determining the sinusoidal waveform equivalent for any waveform is called Fourier analysis.
> - Multiple-frequency voltage sources can be simulated for analysis by connecting several single-frequency voltage sources in series. Analysis of voltages and currents is accomplished by using the superposition theorem. NOTE: superimposed voltages and currents of different frequencies cannot be added together in complex number form, since complex numbers only account for amplitude and phase shift, not frequency!
> - Harmonics can cause problems by impressing unwanted (“noise”) voltage signals upon nearby circuits. These unwanted signals may come by way of capacitive coupling, inductive coupling, electromagnetic radiation, or a combination thereof.

> [!pagefoot]
> [[126 Source Notes|← Source notes]] [[126 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
