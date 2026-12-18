---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 97
page: "simple"
field: "aero"
tags: ["oc/ch97", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 97"]]})
```

> [!tabs]
> [[97 Source Notes|Source]] **Simple** [[97 Trainers|Trainers]] [[97 Derivations|Derivs]] [[97 Flashcards|Flashcards]] [[97 Practice Questions|Questions]] [[97 Exam Paper|Paper]] [[97 Definitions|Defs]] [[97 Equations|Eqns]] [[96 Simple Notes|◀ 96]] [[98 Simple Notes|98 ▶]]

# 97 · Performance in Straight and Level Flight (simple)

> [!lede]
> Notes for chapter 97 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 97, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 97, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 97})
```

> [!oneline] In one sentence
> In straight and level flight lift equals weight and thrust equals drag, so plotting drag (thrust required) and power required against speed shows the minimum drag speed, the minimum power speed, the maximum speed and the stall limit.

## Key points
- **Level flight**: L = W and T = D.
- **Thrust required** curve: parasite drag rises with V², induced drag falls with 1/V². The minimum is at (L/D)max.
- **Power required** P_R = DV. Its minimum is at a lower speed than minimum drag (at C_L = √(3C_D0/K), about 0.76 × V_minD).
- **Maximum speed**: where thrust (or power) available meets the required curve at the high-speed end.
- **Stall speed** V_s = √(2W/(ρSC_Lmax)).
- **Altitude** effects: the curves shift to higher true airspeeds, and available thrust falls.

## Steady level flight
In steady level flight, **lift equals weight** and **thrust equals drag**. From L = W = ½ρV²SC_L, the lift coefficient needed is C_L = 2W/(ρV²S). At low speed, the wing must fly at a high C_L (high angle of attack); at high speed, a low C_L. The slowest possible steady speed is the **stall speed**: V_stall = √(2W/(ρSC_Lmax)).

*Worked example.* A 10,000 N aircraft with a 16 m² wing and C_Lmax = 1.6 at sea level (ρ = 1.225): V_stall = √(2 × 10,000 / (1.225 × 16 × 1.6)) ≈ 25.2 m/s, about 49 knots. At a higher altitude with lower density, the stall speed (true airspeed) rises.

## The drag curve
Drag in level flight is D = qSC_D0 + KW²/(qS). The first term, parasite drag, grows with speed squared; the second, induced drag, falls with speed squared. Adding them gives a U-shaped **thrust required** curve. Its minimum is where parasite drag equals induced drag, which is also where the **lift-to-drag ratio** L/D is greatest. That maximum L/D depends only on C_D0 and K: (L/D)_max = 1/(2√(C_D0 K)).

## Power required
**Power required** is drag times speed: P_R = DV. Its minimum occurs at a lower speed than minimum drag, where induced drag is three times parasite drag, at about 0.76 times the minimum-drag speed. This matters for propeller aircraft, whose engines are rated in power.

## Maximum and minimum speeds
The maximum level-flight speed is where the thrust (or power) available curve crosses the required curve on the high-speed side. On the low-speed side, the minimum speed is usually limited by the stall, but at high altitudes it can be set by the thrust curve. As altitude increases, these two speeds come closer until they meet at the **absolute ceiling**.

## Flying on the back of the curve
At speeds below minimum drag (or minimum power), slowing down *increases* the thrust (or power) needed. This **region of reverse command**, or "back side of the power curve", can catch pilots out on approach: pulling the nose up to stretch a glide actually increases the descent.

> [!pagefoot]
> [[97 Source Notes|← Source notes]] [[97 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
