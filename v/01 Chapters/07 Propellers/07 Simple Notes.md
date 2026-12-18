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
> Notes for chapter 7 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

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

## How a propeller makes thrust
A propeller blade is a rotating wing. Its cross-section is an aerofoil, and as it spins it meets the air at an **angle of attack**, producing lift that points mostly forward. That forward force is thrust. Because the blade tip travels much faster than the root, the blade is twisted so that every section meets the air at a suitable angle: steep near the hub and flat near the tip. This twist is why the **blade angle** is quoted at a reference station rather than for the whole blade.

## Blade angle, angle of attack and pitch
Two angles are easy to confuse. The **blade angle** is fixed by how the blade is set in the hub, measured from the plane of rotation. The **angle of attack** is the angle between the blade's chord line and the air it actually meets, which depends on both the rotational speed and the aircraft's forward speed. At takeoff, when the aircraft is moving slowly, a given blade angle gives a large angle of attack. In fast cruise the same blade angle gives a smaller one.

**Geometric pitch** is the distance the propeller would move forward in one revolution if it moved like a screw in a solid; **effective pitch** is the distance it actually moves. The difference is called **slip**.

## Fixed-pitch and constant-speed propellers
A **fixed-pitch** propeller has one blade angle, chosen as a compromise. A low angle ("climb prop") gives good takeoff performance but lets the engine over-speed in cruise; a high angle ("cruise prop") gives better cruise but poor takeoff.

A **constant-speed** propeller solves this by changing its blade angle in flight. The pilot selects an rpm, and a **governor** with spinning flyweights senses engine speed. If the engine speeds up (for example in a dive), the flyweights move out and the governor sends oil to increase the blade angle, which loads the engine and brings rpm back down. If it slows, the blade angle reduces. This keeps the engine at its most efficient speed while throttle controls the power, measured on the manifold pressure gauge.

## Feathering and reverse
On multi-engine aircraft, if an engine fails its windmilling propeller causes a lot of drag. **Feathering** turns the blades edge-on to the airflow (about 90°), which stops the rotation and cuts drag. Many turboprops can also go into **reverse pitch** on landing to give braking thrust.

## Forces and care
A propeller carries large **centrifugal** forces trying to pull the blades out of the hub, **twisting** forces, and **bending** forces from thrust. Small nicks on the leading edge concentrate stress and can start fatigue cracks, which can lead to a blade throwing off. That is why nicks are carefully dressed out within limits and why propellers must be kept in **balance** (both static and dynamic) to avoid vibration that damages the engine and airframe.

> [!mistake] Common mistakes
> - Confusing blade angle with angle of attack.
> - Thinking the governor changes engine power. It changes blade angle to hold rpm.
> - Saying centrifugal twisting moment increases pitch. It tends to decrease blade angle.

> [!pagefoot]
> [[07 Source Notes|← Source notes]] [[07 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
