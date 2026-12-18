---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 133
page: "simple"
field: "ac"
tags: ["oc/ch133", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 133"]]})
```

> [!tabs]
> [[133 Source Notes|Source]] **Simple** [[133 Trainers|Trainers]] [[133 Derivations|Derivs]] [[133 Flashcards|Flashcards]] [[133 Practice Questions|Questions]] [[133 Exam Paper|Paper]] [[133 Definitions|Defs]] [[133 Equations|Eqns]] [[132 Simple Notes|◀ 132]] [[134 Simple Notes|134 ▶]]

# 133 · Transmission Lines (simple)

> [!lede]
> Notes for chapter 133 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 133, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 133, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 133})
```

> [!oneline] In one sentence
> When a line is long compared with the signal's wavelength it behaves as a transmission line with a characteristic impedance, and it must be terminated in that impedance or signals reflect and form standing waves.

## The big ideas
- **Characteristic impedance** Z₀ = √(L/C) per length; coax is usually 50 Ω or 75 Ω.
- **Matched line** (load = Z₀): no reflection, all power delivered.
- **Mismatch**: some signal reflects; open or short ends reflect it all.
- **Standing waves** form from forward plus reflected waves; measured by VSWR.
- **Velocity factor**: signals travel slower than light in cables (e.g. 0.66c).
- **Quarter-wave sections** transform impedances.

## Common mistakes
- Thinking Z₀ depends on line length.
- Forgetting to terminate fast digital or RF lines.

## When wires become transmission lines
At low frequencies and short distances, wires simply connect circuits. But when the length of a line becomes a significant fraction of the signal's wavelength, the line itself behaves as a circuit element: signals take time to travel along it, and they can reflect from its ends. This is the case for radio-frequency cables, fast digital signals and long power lines.

## Characteristic impedance
A transmission line, such as coaxial cable or a twin-wire line, has **characteristic impedance** Z₀, determined by its geometry and insulation: Z₀ = √(L/C) per unit length. Common values are 50 Ω (radio coax) and 75 Ω (TV coax). A signal travelling along the line sees Z₀ regardless of the line's length.

## Velocity and wavelength
Signals travel along cables slower than the speed of light in a vacuum, by a **velocity factor** that depends on the insulation (often 0.66 for solid polyethylene coax). Wavelength λ = v/f. At 100 MHz in free space, λ = 3 m; in coax with v = 0.66c, it's about 2 m.

## Reflections and matching
If a line is terminated with a load equal to Z₀, all the signal power is absorbed: the line is **matched**. If the load is different, part of the signal is **reflected** back. Reflections cause **standing waves**, measured by the **standing wave ratio (SWR)**. An open or shorted end reflects everything. Mismatches waste power, can damage transmitters and distort digital signals.

## Uses of transmission line effects
Sections of line can act as circuit components: a **quarter-wave** line transforms impedances, and shorted or open stubs can act as inductors, capacitors or tuned circuits. Engineers use these tricks in antenna matching and RF design.

## Practical considerations
High-speed digital circuit boards treat traces as transmission lines and add terminating resistors to prevent reflections. Long power lines have significant inductance and capacitance, causing voltage changes along their length and phase shifts that power engineers must manage.

> [!summary]- Key points from the book
> - In an electric circuit, the effects of electron motion travel approximately at the speed of light, although electrons within the conductors do not travel anywhere near that velocity.
> - A transmission line is a pair of parallel conductors exhibiting certain characteristics due to distributed capacitance and inductance along its length.
> - When a voltage is suddenly applied to one end of a transmission line, both a voltage “wave” and a current “wave” propagate along the line at nearly light speed.
> - If a DC voltage is applied to one end of an infinitely long transmission line, the line will draw current from the DC source as though it were a constant resistance.
> - Velocity factor is a fractional value relating a transmission line’s propagation speed to the speed of light in a vacuum. Values range between 0.66 and 0.80 for typical two-wire lines and coaxial cables. For any cable type, it is equal to the reciprocal (1/x) of the square root of the relative permittivity of the cable’s insulation.
> - Characteristic impedance is also known as surge impedance, due to the temporarily resistive behavior of any length transmission line.
> - A finite-length transmission line will appear to a DC voltage source as a constant resistance for some short time, then as whatever impedance the line is terminated with. Therefore, an open-ended cable simply reads “open” when measured with an ohmmeter, and “shorted” when its end is short-circuited.
> - A transient (“surge”) signal applied to one end of an open-ended or short-circuited transmission line will “reflect” off the far end of the line as a secondary wave. A signal traveling on a transmission line from source to load is called an incident wave; a signal “bounced” off the end of a transmission line, traveling from load to source, is called a reflected wave.
> - Reflected waves will also appear in transmission lines terminated by resistors not precisely matching the characteristic impedance.
> - A finite-length transmission line may be made to appear infinite in length if terminated by a resistor of equal value to the line’s characteristic impedance. This eliminates all signal reflections.
> - A reflected wave may become re-reflected off the source-end of a transmission line if the source’s internal impedance does not match the line’s characteristic impedance. This re-reflected wave will appear, of course, like another pulse signal transmitted from the source.
> - Coaxial cabling is sometimes used in DC and low-frequency AC circuits as well as in high-frequency circuits, for the excellent immunity to induced “noise” that it provides for signals.
> - When the period of a transmitted voltage or current signal greatly exceeds the propagation time for a transmission line, the line is considered electrically short. Conversely, when the propagation time is a large fraction or multiple of the signal’s period, the line is considered electrically long.
> - A signal’s wavelength is the physical distance it will propagate in the timespan of one period. Wavelength is calculated by the formula λ=v/f, where “λ” is the wavelength, “v” is the propagation velocity, and “f” is the signal frequency.
> - A rule-of-thumb for transmission line “shortness” is that the line must be at least 1/4 wavelength before it is considered “long.”
> - In a circuit with a “short” line, the terminating (load) impedance dominates circuit behavior. The source effectively sees nothing but the load’s impedance, barring any resistive losses in the transmission line.
> - In a circuit with a “long” line, the line’s own characteristic impedance dominates circuit behavior. The ultimate example of this is a transmission line of infinite length: since the signal will never reach the load impedance, the source only “sees” the cable’s characteristic impedance.
> - When a transmission line is terminated by a load precisely matching its impedance, there are no reflected waves and thus no problems with line length.
> - Standing waves are waves of voltage and current which do not propagate (i.e. they are stationary), but are the result of interference between incident and reflected waves along a transmission line.
> - A node is a point on a standing wave of minimum amplitude.
> - An antinode is a point on a standing wave of maximum amplitude.
> - Standing waves can only exist in a transmission line when the terminating impedance does not match the line’s characteristic impedance. In a perfectly terminated line, there are no reflected waves, and therefore no standing waves at all.
> - At certain frequencies, the nodes and antinodes of standing waves will correlate with the ends of a transmission line, resulting in resonance.
> - The lowest-frequency resonant point on a transmission line is where the line is one quarter-wavelength long. Resonant points exist at every harmonic (integer-multiple) frequency of the fundamental (quarter-wavelength).
> - Standing wave ratio, or SWR, is the ratio of maximum standing wave amplitude to minimum standing wave amplitude. It may also be calculated by dividing termination impedance by characteristic impedance, or vice versa, which ever yields the greatest quotient. A line with no standing waves (perfectly matched: Zload to Z0) has an SWR equal to 1.
> - Transmission lines may be damaged by the high maximum amplitudes of standing waves. Voltage antinodes may break down insulation between conductors, and current antinodes may overheat conductors.
> - A transmission line with standing waves may be used to match different impedance values if operated at the correct frequency(ies).
> - When operated at a frequency corresponding to a standing wave of 1/4-wavelength along the transmission line, the line’s characteristic impedance necessary for impedance transformation must be equal to the square root of the product of the source’s impedance and the load’s impedance.

> [!pagefoot]
> [[133 Source Notes|← Source notes]] [[133 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
