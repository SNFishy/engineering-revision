---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 132
page: "simple"
field: "ac"
tags: ["oc/ch132", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 132"]]})
```

> [!tabs]
> [[132 Source Notes|Source]] **Simple** [[132 Trainers|Trainers]] [[132 Derivations|Derivs]] [[132 Flashcards|Flashcards]] [[132 Practice Questions|Questions]] [[132 Exam Paper|Paper]] [[132 Definitions|Defs]] [[132 Equations|Eqns]] [[131 Simple Notes|◀ 131]] [[133 Simple Notes|133 ▶]]

# 132 · AC Motors (simple)

> [!lede]
> Notes for chapter 132 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 132, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 132, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 132})
```

> [!oneline] In one sentence
> AC motors turn electrical energy into rotation using a rotating magnetic field: synchronous motors lock to the supply frequency, while induction motors run slightly slower (slip) and are the workhorses of industry.

## The big ideas
- **Rotating field**: three-phase windings make a field that turns at synchronous speed n_s = 120f/P rpm (P = poles).
- **Induction motor**: the rotating field induces currents in the rotor (squirrel cage), so it chases the field. Slip s = (n_s − n)/n_s, typically 2–5%.
- **Synchronous motor**: rotor magnetised by DC or magnets, runs exactly at n_s; can correct power factor.
- **Single-phase motors** need help to start: split-phase, capacitor-start, shaded-pole.
- **Speed control**: variable-frequency drives change f.
- **Stepper and universal motors** are special types.

## Common mistakes
- Thinking induction motors run at synchronous speed.
- Forgetting poles in the speed formula.

## Rotating magnetic fields
The key to AC motors is the **rotating magnetic field**. When three-phase currents flow in three sets of windings spaced 120° apart around the stator, the combined magnetic field rotates smoothly at **synchronous speed**: n_s = 120f/P rpm, where P is the number of poles. A 4-pole motor on 50 Hz has n_s = 1,500 rpm.

## Synchronous motors
A **synchronous motor**'s rotor has fixed magnetic poles (permanent magnets or DC-excited windings) that lock onto the rotating field and turn at exactly synchronous speed, whatever the load (up to its limit). They are used where constant speed is needed, and can be run to correct power factor. They need help to start, since the rotor cannot instantly jump to synchronous speed.

## Induction motors
The **induction motor** is the workhorse of industry. Its rotor is usually a **squirrel cage** of bars shorted at the ends. The rotating field cuts the rotor bars, inducing currents in them, and these currents produce a force that drags the rotor around. The rotor must turn slightly slower than the field for this to work, otherwise no currents would be induced. The difference is the **slip**: s = (n_s − n)/n_s, typically 2–5% at full load.

*Worked example.* A 4-pole, 50 Hz motor running at 1,440 rpm has slip (1,500 − 1,440)/1,500 = 4%.

## Starting and speed control
Induction motors draw a large current (often six times full load) when starting. Starters such as **star-delta** starters, soft starters and **variable frequency drives (VFDs)** reduce this. VFDs change the supply frequency to control speed smoothly and save energy, which is now very common for pumps and fans.

## Single-phase motors
A single-phase supply produces a pulsing, not rotating, field, so single-phase motors need help to start: a **start winding** with a capacitor (capacitor-start motors), a **shaded pole**, or similar, which creates a phase-shifted field that starts rotation.

## Reversing and protection
Swapping any two of the three supply lines reverses a three-phase motor. Motors are protected against overload (with thermal overload relays), short circuits and loss of a phase, which would cause them to overheat.

> [!pagefoot]
> [[132 Source Notes|← Source notes]] [[132 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
