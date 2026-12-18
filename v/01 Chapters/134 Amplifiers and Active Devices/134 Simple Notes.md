---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 134
page: "simple"
field: "semi"
tags: ["oc/ch134", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 134"]]})
```

> [!tabs]
> [[134 Source Notes|Source]] **Simple** [[134 Trainers|Trainers]] [[134 Derivations|Derivs]] [[134 Flashcards|Flashcards]] [[134 Practice Questions|Questions]] [[134 Exam Paper|Paper]] [[134 Definitions|Defs]] [[134 Equations|Eqns]] [[133 Simple Notes|◀ 133]] [[135 Simple Notes|135 ▶]]

# 134 · Amplifiers and Active Devices (simple)

> [!lede]
> Notes for chapter 134 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 134, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 134, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 134})
```

> [!oneline] In one sentence
> An amplifier uses a small input signal to control a larger flow of power from a supply, and its gain is the ratio of output to input, often given in decibels.

## The big ideas
- **Active devices** (transistors, tubes) control power; **passive** ones (R, L, C) can't add energy.
- **Gain**: A_V = V_out/V_in, A_I, A_P. Gains multiply through stages.
- **Decibels**: dB = 20 log(V ratio) = 10 log(P ratio). Gains in dB add.
- **Amplifiers need a power supply**: the extra output energy comes from it, not the signal.
- **Ideal amplifier**: infinite input impedance, zero output impedance, constant gain.

## Common mistakes
- Using 10 log for voltage ratios.
- Thinking an amplifier creates energy.

## What amplifiers do
An **amplifier** takes a small input signal and produces a larger copy of it at the output, using energy from a power supply. The amplifier doesn't create energy: it uses the small signal to control a larger flow of power from the supply. Amplifiers are found in everything from audio systems and radios to sensors and computers.

## Gain
**Gain** is the ratio of output to input: voltage gain A_V = V_out/V_in, current gain A_I and power gain A_P. Gains are often expressed in **decibels**: A_V(dB) = 20 log₁₀(A_V) and A_P(dB) = 10 log₁₀(A_P). A voltage gain of 100 is 40 dB. When amplifiers are cascaded, their gains multiply, and their dB gains add.

*Worked example.* Two stages with voltage gains of 10 and 50 give an overall gain of 500, which is 20 + 34 = 54 dB.

## Active devices
Amplifiers use **active devices**, components that can control a large current or voltage with a small one. Historically these were **vacuum tubes**; today they are **transistors** (bipolar and field-effect). By contrast, resistors, capacitors and inductors are **passive**: they can't add energy to a signal.

## Ideal versus real amplifiers
An ideal amplifier would have infinite gain bandwidth, no distortion, infinite input impedance (so it draws no current from the source) and zero output impedance (so it can drive any load). Real amplifiers have limited bandwidth, add some **distortion** and **noise**, and have finite input and output impedances. Designing amplifiers means balancing these properties.

## Classes of operation
Amplifiers are classified by how much of the cycle the active device conducts. **Class A** conducts all the time, giving low distortion but poor efficiency. **Class B** uses two devices, each conducting for half the cycle, more efficient but with crossover distortion. **Class AB** is a compromise used in most audio amplifiers. **Class D** switches rapidly on and off, achieving over 90% efficiency.

> [!summary]- Key points from the book
> - Gains and losses may be expressed in terms of a unitless ratio, or in the unit of bels (B) or decibels (dB). A decibel is literally a deci-bel: one-tenth of a bel.
> - The bel is fundamentally a unit for expressing power gain or loss. To convert a power ratio to either bels or decibels, use one of these equations:
> - When using the unit of the bel or decibel to express a voltage or current ratio, it must be cast in terms of an equivalent power ratio. Practically, this means the use of different equations, with a multiplication factor of 2 for the logarithm value corresponding to an exponent of 2 for the voltage or current gain ratio:
> - An electrical dB scale with an absolute reference point has been made for use in telecommunications systems. Called the dBm scale, its reference point of 0 dBm is defined as 1 milliwatt of AC signal power dissipated by a 600 Ωload.
> - A VU meter reads audio signal level according to the dBm for sine-wave signals. Because its response to signals other than steady sine waves is not the same as true dBm, its unit of measurement is volume units.
> - dB scales with greater absolute reference points than the dBm scale have been invented for high-power signals. The dBW scale has its reference point of 0 dBW defined as 1 Watt of power. The dBk scale sets 1 kW (1000 Watts) as the zero-point reference.

> [!pagefoot]
> [[134 Source Notes|← Source notes]] [[134 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
