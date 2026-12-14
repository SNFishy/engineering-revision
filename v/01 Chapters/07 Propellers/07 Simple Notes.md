---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 7
page: "simple"
field: "mech"
tags: ["oc/ch07", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] **Simple** [[07 Trainers|Trainers]] [[07 Derivations|Derivs]] [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] [[07 Equations|Eqns]] [[06 Simple Notes|◀ 6]] [[08 Simple Notes|8 ▶]]

# 7 · Propellers (simple)

> [!lede]
> Short notes for chapter 7: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 7, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 7, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 7})
```

> [!oneline] In one sentence
> A propeller is a rotating wing whose blades are twisted so every section meets the air at a useful angle of attack; fixed-pitch propellers are a compromise, while governor-controlled constant-speed propellers change blade angle to hold rpm, feather after engine failure and reverse for braking.

## Basic principles
- Each blade is an aerofoil: [[07 Definitions#Blade angle|blade angle]] is between the chord and the plane of rotation; [[07 Definitions#Angle of attack|angle of attack]] is between the chord and the relative wind (which combines forward speed and rotational speed).
- Blade angle decreases from root to tip ([[07 Definitions#Blade twist|twist]]) because tip sections travel faster, so every section has a similar angle of attack. Blade stations are measured from the hub centre.
- [[07 Definitions#Geometric pitch|Geometric pitch]] = distance the propeller would move in one turn in a solid medium; effective pitch is the actual distance; the difference is [[07 Definitions#Slip|slip]].
- Forces: thrust, torque (rotational drag), centrifugal (largest), aerodynamic and centrifugal twisting moments (the latter tends to reduce blade angle), and bending.
- Efficiency ≈ thrust horsepower / shaft horsepower, typically 50–87%.

## Location and types
- Tractor (front) or pusher (rear). Types: fixed-pitch (climb or cruise prop), ground-adjustable, controllable-pitch, constant-speed, feathering, reversing.
- Materials: wood, aluminium alloy, composites.

## Governor and constant-speed propellers
- The [[07 Definitions#Propeller governor|governor]] has flyweights balanced against a speeder spring set by the prop lever. **Overspeed**: flyweights fly out, the pilot valve moves, blade angle **increases** to load the engine. **Underspeed**: flyweights move in, blade angle decreases. **On-speed**: balanced.
- Typical single-engine (Hartzell/McCauley) designs use oil pressure to decrease pitch, with springs and counterweights increasing it; twins use nitrogen charge and springs toward feather.
- [[07 Definitions#Feathering|Feathering]] turns the blades edge-on (~90°) to stop windmilling and cut drag after engine failure. Unfeathering uses an accumulator or the starter.
- [[07 Definitions#Reverse pitch|Reverse pitch]] (negative blade angle) gives braking thrust on turboprops; beta range is the ground-handling range controlled by the power lever.

## Auxiliary systems, inspection and maintenance
- Ice control: anti-icing fluid or electric de-ice boots; synchrophasers keep multiple propellers in step to reduce noise and vibration.
- Inspect for nicks, cracks, corrosion, erosion; dress small nicks smoothly (blending) within limits; check track (each blade follows the same path) and balance (static and dynamic).
- Vibration often comes from imbalance or track errors.

## Turboprop propeller control
- E.g. PT6 with Hartzell propeller: a primary governor in the propeller range, an overspeed governor as backup, and beta valve control in beta/reverse.

> [!mistake] Common mistakes
> - Confusing blade angle with angle of attack.
> - Thinking the governor changes engine power. It changes blade angle to hold rpm.
> - Saying centrifugal twisting moment increases pitch. It tends to decrease blade angle.

> [!pagefoot]
> [[07 Source Notes|← Source notes]] [[07 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
