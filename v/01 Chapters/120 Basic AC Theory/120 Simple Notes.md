---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 120
page: "simple"
field: "ac"
tags: ["oc/ch120", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 120"]]})
```

> [!tabs]
> [[120 Source Notes|Source]] **Simple** [[120 Trainers|Trainers]] [[120 Derivations|Derivs]] [[120 Flashcards|Flashcards]] [[120 Practice Questions|Questions]] [[120 Exam Paper|Paper]] [[120 Definitions|Defs]] [[120 Equations|Eqns]] [[119 Simple Notes|◀ 119]] [[121 Simple Notes|121 ▶]]

# 120 · Basic AC Theory (simple)

> [!lede]
> Notes for chapter 120 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 120, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 120, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 120})
```

> [!oneline] In one sentence
> Alternating current reverses direction periodically, usually as a sine wave described by its peak, RMS value, frequency and phase, and AC is used because transformers can step its voltage up and down easily.

## The big ideas
- **Sine wave**: v = Vₚ sin(2πft + φ). Frequency f = 1/T, in hertz.
- **Measures**: peak, peak-to-peak (2Vₚ), average, and RMS. For a sine wave V_rms = Vₚ/√2 ≈ 0.707 Vₚ.
- **RMS** is the DC value that gives the same heating power in a resistor.
- **Phase** compares the timing of two waves of the same frequency, in degrees.
- **Why AC**: transformers make long-distance high-voltage transmission efficient; AC generators (alternators) are simple.
- **Mains**: 230 V 50 Hz in the UK and Europe, 120 V 60 Hz in North America (RMS values).

## Common mistakes
- Using peak values in power calculations instead of RMS.
- Confusing frequency (Hz) with angular frequency ω = 2πf (rad/s).

## What alternating current is
In **alternating current (AC)**, the voltage and current reverse direction many times per second, usually following a smooth **sine wave**. Mains electricity is AC at 50 Hz (UK and Europe) or 60 Hz (North America), and aircraft use 400 Hz. AC is used for power distribution because **transformers** can easily step its voltage up for efficient transmission and down again for safe use, which is not possible with plain DC.

## Describing a sine wave
A sine wave is described by:
- **Frequency** f (hertz): cycles per second. The **period** T = 1/f is the time for one cycle.
- **Amplitude** or **peak** value: the maximum voltage or current.
- **Peak-to-peak**: from the positive to the negative peak, twice the peak value.
- **Phase**: where the wave is in its cycle compared with another wave, measured in degrees or radians.
Mathematically, v(t) = V_peak sin(2πft + φ), and ω = 2πf is the **angular frequency**.

## RMS values
Because AC keeps changing, we need a single number that describes its "strength". The **RMS (root mean square)** value is the DC value that would deliver the same power to a resistor. For a sine wave, V_RMS = V_peak/√2 ≈ 0.707 V_peak. When people say mains is 230 V, they mean RMS; the peak is about 325 V. Meters normally read RMS.

*Worked example.* A sine wave with a peak of 170 V has an RMS of 170 × 0.707 ≈ 120 V and a peak-to-peak value of 340 V. Across a 60 Ω resistor, it delivers P = 120²/60 = 240 W.

## Phase
Two waves of the same frequency can be out of step. If one reaches its peak 90° before the other, it **leads** by 90°. Phase differences are central to AC circuits, because capacitors and inductors shift the current relative to the voltage.

## Generating AC
An AC generator (alternator) spins a coil in a magnetic field, or a magnet inside coils. As the coil rotates, the flux through it changes sinusoidally, inducing a sinusoidal voltage. The frequency depends on the speed and number of poles: f = (poles × rpm)/120.

## Measuring AC
An **oscilloscope** displays waveforms, showing peak values, period and phase directly. Simple meters may assume a sine wave when reading RMS; for distorted waveforms, a **true-RMS** meter is needed.

> [!summary]- Key points from the book
> - DC stands for “Direct Current,” meaning voltage or current that maintains constant polarity or direction, respectively, over time.
> - AC stands for “Alternating Current,” meaning voltage or current that changes polarity or direction, respectively, over time.
> - AC electromechanical generators, known as alternators, are of simpler construction than DC electromechanical generators.
> - AC and DC motor design follows respective generator design principles very closely.
> - A transformer is a pair of mutually-inductive coils used to convey AC power from one coil to the other. Often, the number of turns in each coil is set to create a voltage increase or decrease from the powered (primary) coil to the unpowered (secondary) coil.
> - Secondary voltage = Primary voltage (secondary turns / primary turns)
> - Secondary current = Primary current (primary turns / secondary turns)
> - AC produced by an electromechanical alternator follows the graphical shape of a sine wave.
> - One cycle of a wave is one complete evolution of its shape until the point that it is ready to repeat itself.
> - The period of a wave is the amount of time it takes to complete one cycle.
> - Frequency is the number of complete cycles that a wave completes in a given amount of time. Usually measured in Hertz (Hz), 1 Hz being equal to one complete wave cycle per second.
> - Frequency = 1/(period in seconds)
> - The amplitude of an AC waveform is its height as depicted on a graph over time. An amplitude measurement can take the form of peak, peak-to-peak, average, or RMS quantity.
> - Peak amplitude is the height of an AC waveform as measured from the zero mark to the highest positive or lowest negative point on a graph. Also known as the crest amplitude of a wave.
> - Peak-to-peak amplitude is the total height of an AC waveform as measured from maximum positive to maximum negative peaks on a graph. Often abbreviated as “P-P”.
> - The crest factor of an AC waveform is the ratio of its peak (crest) to its RMS value.
> - The form factor of an AC waveform is the ratio of its RMS value to its average value.
> - Analog, electromechanical meter movements respond proportionally to the average value of an AC voltage or current. When RMS indication is desired, the meter’s calibration must be “skewed” accordingly. This means that the accuracy of an electromechanical meter’s RMS indication is dependent on the purity of the waveform: whether it is the exact same waveshape as the waveform used in calibrating.
> - All the old rules and laws of DC (Kirchhoff’s Voltage and Current Laws, Ohm’s Law) still hold true for AC. However, with more complex circuits, we may need to represent the AC quantities in more complex form. More on this later, I promise!
> - The “table” method of organizing circuit values is still a valid analysis tool for AC circuits.
> - Phase shift is where two or more waveforms are out of step with each other.
> - The amount of phase shift between two waves can be expressed in terms of degrees, as defined by the degree units on the horizontal axis of the waveform graph used in plotting the trigonometric sine function.
> - A leading waveform is defined as one waveform that is ahead of another in its evolution. A lagging waveform is one that is behind another. Example:
> - James Maxwell discovered that changing electric fields produce perpendicular magnetic fields, and vice versa, even in empty space.
> - A twin set of electric and magnetic fields, oscillating at right angles to each other and traveling at the speed of light, constitutes an electromagnetic wave.
> - An antenna is a device made of wire, designed to radiate a changing electric field or changing magnetic field when powered by a high-frequency AC source, or intercept an electromagnetic field and convert it to an AC voltage or current.
> - The dipole antenna consists of two pieces of wire (not touching), primarily generating an electric field when energized, and secondarily producing a magnetic field in space.
> - The loop antenna consists of a loop of wire, primarily generating a magnetic field when energized, and secondarily producing an electric field in space.

> [!pagefoot]
> [[120 Source Notes|← Source notes]] [[120 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
