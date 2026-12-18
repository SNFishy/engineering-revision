---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 131
page: "simple"
field: "ac"
tags: ["oc/ch131", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 131"]]})
```

> [!tabs]
> [[131 Source Notes|Source]] **Simple** [[131 Trainers|Trainers]] [[131 Derivations|Derivs]] [[131 Flashcards|Flashcards]] [[131 Practice Questions|Questions]] [[131 Exam Paper|Paper]] [[131 Definitions|Defs]] [[131 Equations|Eqns]] [[130 Simple Notes|◀ 130]] [[132 Simple Notes|132 ▶]]

# 131 · AC Metering Circuits (simple)

> [!lede]
> Notes for chapter 131 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 131, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 131, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 131})
```

> [!oneline] In one sentence
> AC meters measure RMS voltage, current, power, frequency and phase, using oscilloscopes, true-RMS multimeters, wattmeters, bridges and instrument transformers, each with its own limits.

## The big ideas
- **Oscilloscope** shows the waveform: read amplitude from volts/div and period from time/div.
- **Average-responding meters** are calibrated for sine waves; **true-RMS** meters read any waveform correctly.
- **Wattmeter**: a current coil in series and a voltage coil in parallel; reads real power.
- **Instrument transformers**: CTs and PTs scale large currents and voltages; never open-circuit a loaded CT secondary.
- **AC bridges** (Maxwell, Wien) measure inductance and capacitance by balancing.
- **Frequency**: counters, or older vibrating-reed meters.

## Common mistakes
- Trusting an average-responding meter on a distorted waveform.
- Opening a CT secondary while current flows (dangerous high voltage).

## Measuring AC
AC measurement is harder than DC because the quantities vary with time and can be distorted. Meters may measure the **average**, **peak** or **RMS** value. Cheap meters often measure the average and scale it to show RMS assuming a perfect sine wave, giving wrong readings for distorted waveforms. **True-RMS** meters calculate the RMS directly and read correctly for any waveform.

## Voltmeters and ammeters for AC
Moving-coil meter movements respond to DC only, so AC meters use rectifiers to convert AC to DC first. Moving-iron and electrodynamometer movements respond to AC directly. Digital meters sample the waveform and calculate the values electronically.

## Measuring power
True power cannot be found just by multiplying voltage and current readings, because of the phase angle. A **wattmeter** combines a current coil and a voltage coil so its reading depends on V × I × cos θ, giving true power directly. In three-phase systems, the **two-wattmeter method** measures total power with two wattmeters, and the difference between their readings gives information about the power factor.

## Measuring large currents and voltages
**Current transformers (CTs)** and **voltage (potential) transformers** step large values down to safe levels for meters. **Clamp meters** measure current by clamping around a conductor, sensing its magnetic field without breaking the circuit, which is safe and convenient.

## Frequency and phase
Frequency can be measured by counters or oscilloscopes. Phase angle can be measured with an oscilloscope by comparing two waveforms, or by **Lissajous patterns**. Power quality analysers measure voltage, current, power, power factor and harmonics together.

## Bridges and impedance measurement
AC bridges (such as Maxwell and Wien bridges) measure inductance and capacitance precisely by balancing a circuit, like the DC Wheatstone bridge. Modern **LCR meters** measure inductance, capacitance and resistance at chosen frequencies automatically.

> [!summary]- Key points from the book
> - Some frequency meters work on the principle of mechanical resonance, indicating frequency by relative oscillation among a set of uniquely tuned “reeds” shaken at the measured frequency.
> - Other frequency meters use electric resonant circuits (LC tank circuits, usually) to indicate frequency. One or both components is made to be adjustable, with an accurately calibrated adjustment knob, and a sensitive meter is read for maximum voltage or current at the point of resonance.
> - Frequency can be measured in a comparative fashion, as is the case when using a CRT to generate Lissajous figures. Reference frequency signals can be made with a high degree of accuracy by oscillator circuits using quartz crystals as resonant devices. For ultra precision, atomic clock signal standards (based on the resonant frequencies of individual atoms) can be used.
> - AC bridge circuits work on the same basic principle as DC bridge circuits: that a balanced ratio of impedances (rather than resistances) will result in a “balanced” condition as indicated by the null-detector device.
> - Null detectors for AC bridges may be sensitive electromechanical meter movements, oscilloscopes (CRT’s), headphones (amplified or unamplified), or any other device capable of registering very small AC voltage levels. Like DC null detectors, its only required point of calibration accuracy is at zero.
> - AC bridge circuits can be of the “symmetrical” type where an unknown impedance is balanced by a standard impedance of similar type on the same side (top or bottom) of the bridge. Or, they can be “nonsymmetrical,” using parallel impedances to balance series impedances, or even capacitances balancing out inductances.
> - AC bridge circuits often have more than one adjustment, since both impedance magnitude and phase angle must be properly matched to balance.
> - Some impedance bridge circuits are frequency-sensitive while others are not. The frequencysensitive types may be used as frequency measurement devices if all component values are accurately known.

> [!pagefoot]
> [[131 Source Notes|← Source notes]] [[131 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
