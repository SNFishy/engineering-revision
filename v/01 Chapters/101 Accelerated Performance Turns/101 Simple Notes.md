---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 101
page: "simple"
field: "aero"
tags: ["oc/ch101", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 101"]]})
```

> [!tabs]
> [[101 Source Notes|Source]] **Simple** [[101 Trainers|Trainers]] [[101 Derivations|Derivs]] [[101 Flashcards|Flashcards]] [[101 Practice Questions|Questions]] [[101 Exam Paper|Paper]] [[101 Definitions|Defs]] [[101 Equations|Eqns]] [[100 Simple Notes|◀ 100]] [[102 Simple Notes|102 ▶]]

# 101 · Accelerated Performance: Turns (simple)

> [!lede]
> Notes for chapter 101 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 101, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 101, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 101})
```

> [!oneline] In one sentence
> In a level turn the wing must lift more than the weight, so the load factor n = 1/cos φ rises with bank, the stall speed rises by √n, and the turn radius and rate depend on speed and bank angle.

## Key points
- **Load factor**: n = L/W = 1/cos φ in a level turn (2 g at 60°).
- **Turn radius**: r = V²/(g tan φ) = V²/(g√(n² − 1)).
- **Turn rate**: ω = V/r = g tan φ/V.
- **Stall in a turn**: V_s,turn = V_s√n.
- **Limits**: structure (n_max), stall (C_Lmax) and thrust (holding speed in the turn).
- The **V–n diagram** shows the safe envelope; the **corner speed** gives the tightest, fastest turn.
- **Pull-ups**: n = 1 + V²/(gR) at the bottom of a loop.

## Why turns need more lift
To turn, an aircraft banks so that part of the lift points sideways, providing the **centripetal force** that curves the flight path. The vertical part of the lift must still support the weight, so the total lift must increase. The ratio of lift to weight is the **load factor**: n = L/W = 1/cos φ in a level turn, where φ is the bank angle. At 60° of bank, n = 2: the wings carry twice the weight, and the occupants feel "2 g".

## Turn radius and rate
For a level turn, the **turn radius** is R = V²/(g√(n² − 1)) and the **turn rate** is ω = g√(n² − 1)/V. A tight, quick turn needs a high load factor and a low speed.

*Worked example.* At 60 m/s and 60° bank (n = 2): √(n² − 1) = 1.732, so R = 3,600/(9.81 × 1.732) ≈ 212 m, and ω = 9.81 × 1.732 / 60 ≈ 0.28 rad/s, about 16° per second.

## Limits on turning
Three things limit turns:
- **Stall**: in a turn, the stall speed increases by √n. At 60° bank, it rises by about 41%, a common cause of accidents when pilots turn steeply at low speed.
- **Structure**: the aircraft is designed for a maximum load factor (around +3.8 for normal-category light aircraft, much higher for aerobatic and fighter aircraft).
- **Thrust**: more lift means more induced drag, so sustaining a tight turn needs extra thrust. A turn the engines can hold without losing speed or height is **sustained**; a tighter one that bleeds speed is **instantaneous**.

## The V–n diagram
The **V–n diagram** (flight envelope) plots allowable load factor against speed. At low speeds, the limit is the stall curve, rising with speed squared; at higher speeds, the structural limit caps it. The speed where they meet is the **manoeuvring speed** V_A: below it, the aircraft will stall before it can be overstressed. The diagram also shows the maximum dive speed and gust load limits.

## Pull-ups and other manoeuvres
In a vertical pull-up, the load factor is n = 1 + V²/(gR) at the bottom of the loop, because lift must both support the weight and provide the centripetal force. These relationships are used to design aerobatic manoeuvres and to check structural loads.

> [!pagefoot]
> [[101 Source Notes|← Source notes]] [[101 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
