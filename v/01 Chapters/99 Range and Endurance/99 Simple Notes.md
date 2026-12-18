---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 99
page: "simple"
field: "aero"
tags: ["oc/ch99", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 99"]]})
```

> [!tabs]
> [[99 Source Notes|Source]] **Simple** [[99 Trainers|Trainers]] [[99 Derivations|Derivs]] [[99 Flashcards|Flashcards]] [[99 Practice Questions|Questions]] [[99 Exam Paper|Paper]] [[99 Definitions|Defs]] [[99 Equations|Eqns]] [[98 Simple Notes|◀ 98]] [[100 Simple Notes|100 ▶]]

# 99 · Range and Endurance (simple)

> [!lede]
> Notes for chapter 99 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 99, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 99, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 99})
```

> [!oneline] In one sentence
> Range and endurance depend on burning fuel slowly: the Breguet equations show jets should cruise for maximum √C_L/C_D (range) or L/D (endurance), while propeller aircraft want L/D (range) or minimum power (endurance).

## Key points
- **Endurance** = time in the air; **range** = distance.
- **Jet range (Breguet)**: R = (V/c)(L/D) ln(W₀/W₁), best at maximum √C_L/C_D (a bit faster than minimum drag speed), and better higher up.
- **Jet endurance**: E = (1/c)(L/D) ln(W₀/W₁), best at (L/D)max.
- **Propeller range**: R = (η/c)(L/D) ln(W₀/W₁), best at (L/D)max.
- **Propeller endurance**: best at minimum power required, C_L^1.5/C_D maximum.
- As fuel burns, weight falls, so the best speed for range falls too (cruise-climb or step climbs).

## Range and endurance
**Range** is how far an aircraft can fly on a load of fuel; **endurance** is how long it can stay in the air. They are maximised at different speeds, because one is about fuel per distance and the other is about fuel per hour.

## Propeller aircraft
For a propeller aircraft, fuel flow is proportional to power. So:
- **Maximum endurance** is at the speed of **minimum power required**.
- **Maximum range** is at the speed of **maximum L/D** (minimum drag), because that gives the least fuel per kilometre.
The **Breguet range equation** for propeller aircraft is R = (η_p/c)(L/D) ln(W₀/W₁), where c is the specific fuel consumption and W₀ and W₁ are the weights at the start and end of cruise. Range improves with propeller efficiency, aerodynamic efficiency and the fraction of weight that is fuel.

## Jet aircraft
For a jet, fuel flow is proportional to thrust. So:
- **Maximum endurance** is at the speed of **maximum L/D** (minimum drag).
- **Maximum range** is at a higher speed, where √C_L/C_D is greatest, about 1.32 times the minimum drag speed.
The jet Breguet equation, R = (V/c_t)(L/D) ln(W₀/W₁), shows that range improves with speed for a given L/D, which is one reason jets cruise high and fast: in thin air, the same L/D is achieved at a higher true airspeed.

*Worked example.* A jet cruising at 230 m/s with L/D = 16 and TSFC of 0.6 per hour (1.67 × 10⁻⁴ per second) burns 30% of its weight as fuel: R = (230/1.67 × 10⁻⁴) × 16 × ln(1/0.7) ≈ 7,900 km.

## The effect of weight and altitude
As fuel burns, the aircraft gets lighter and its best speeds fall. Pilots may climb gradually (**cruise climb**) or step up in altitude to stay near the optimum. Winds also matter: in a headwind, it pays to fly faster than the no-wind best range speed, and in a tailwind slightly slower.

## Fuel reserves
Real flight planning always includes reserves for diversion and holding. Range calculations give the theoretical maximum; operational range is lower to keep safety margins.

> [!pagefoot]
> [[99 Source Notes|← Source notes]] [[99 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
