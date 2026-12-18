---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 165
page: "simple"
field: "inst"
tags: ["oc/ch165", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 165"]]})
```

> [!tabs]
> [[165 Source Notes|Source]] **Simple** [[165 Trainers|Trainers]] [[165 Derivations|Derivs]] [[165 Flashcards|Flashcards]] [[165 Practice Questions|Questions]] [[165 Exam Paper|Paper]] [[165 Definitions|Defs]] [[165 Equations|Eqns]] [[164 Simple Notes|◀ 164]] [[166 Simple Notes|166 ▶]]

# 165 · Pneumatic Instrumentation (simple)

> [!lede]
> Notes for chapter 165 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 165, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 165, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 165})
```

> [!oneline] In one sentence
> Pneumatic instruments use compressed air signals, usually 3–15 psi, and work by force balance or motion balance with baffle-nozzle mechanisms and relays, and they are still used where electricity is hazardous.

## The big ideas
- **Standard signal**: 3–15 psi (20–100 kPa), live zero at 3 psi.
- **Baffle-nozzle** detector converts tiny movements into large pressure changes.
- **Pneumatic relay** amplifies the nozzle pressure and flow.
- **Force balance** and **motion balance** designs keep feedback accurate.
- **Advantages**: intrinsically safe, valve actuators need air anyway. **Drawbacks**: slow, need clean dry air.
- **I/P converters** turn 4–20 mA into 3–15 psi.

## Common mistakes
- Forgetting the 3 psi live zero.
- Running pneumatic instruments on wet or dirty air.

## Pneumatic instruments
Before electronics, instruments used compressed air to measure and transmit signals, typically **3–15 psi** (20–100 kPa). Pneumatic instruments are still used in some plants, especially in hazardous areas, because they can't cause electrical sparks, and almost all control valves are still moved by air pressure.

## The flapper-nozzle
The heart of many pneumatic instruments is the **flapper-nozzle** mechanism. Air flows through a small restriction into a nozzle, and a flapper sits in front of the nozzle opening. When the flapper moves closer, it blocks the airflow and the pressure behind the nozzle rises; when it moves away, the pressure falls. A tiny movement of the flapper produces a large change in pressure, making it a very sensitive detector.

## Relays and amplification
The nozzle's pressure can't supply much air flow, so a **pneumatic relay** (an air amplifier) boosts it, supplying enough air to fill tubing and operate valve actuators quickly.

## Force-balance and motion-balance
Pneumatic instruments use **feedback** to become accurate and linear. In a **force-balance** instrument, the force from the measurement is balanced by the force from a feedback bellows; the output pressure needed to balance the forces is proportional to the measurement. In a **motion-balance** instrument, the movements are balanced instead. The same feedback principles apply to electronic amplifiers.

## Pneumatic controllers and positioners
Pneumatic controllers can perform proportional, integral and derivative control using bellows, restrictions and volumes. **Valve positioners** use a feedback linkage from the valve stem to make sure the valve moves to exactly the position requested, overcoming friction and process forces.

## Air supply
Pneumatic systems need clean, dry instrument air at a steady pressure. Moisture can freeze or cause corrosion, and dirt or oil can block tiny restrictions. Air supplies have filters, dryers and pressure regulators, and losing instrument air must lead to a safe state.

> [!summary]- Key points from the book
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to instrument input/output scaling.
> - Pascal’s principle: changes in fluid pressure are transmitted evenly throughout an enclosed fluid volume. Relevant to pneumatic signaling, where air pressure is evenly distributed throughout a signal tube so that the pressure at one end will be equal to the pressure at the other.
> - Amplification: the control of a relatively large signal by a relatively small signal. Relevant to the role of pneumatic relays, controlling relatively large amounts of air pressure and air flow based on the command of a much smaller air pressure signal generated by a baﬄe/nozzle assembly.
> - Negative feedback: when the output of a system is degeneratively fed back to the input of that same system, the result is decreased (overall) gain and greater stability. Relevant to the internal construction of pneumatic instruments, where negative feedback is used in the form of either force-balance or motion-balance to achieve a highly linear response between input and output.
> - Self-balancing opamp circuits: all self-balancing operational amplifier circuits work on the principle of negative feedback maintaining a nearly zero diﬀerential input voltage to the opamp. Making the “simplifying assumption” that the opamp’s diﬀerential input voltage is exactly zero assists in circuit analysis, as does the assumption that the input terminals draw negligible current.

> [!pagefoot]
> [[165 Source Notes|← Source notes]] [[165 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
