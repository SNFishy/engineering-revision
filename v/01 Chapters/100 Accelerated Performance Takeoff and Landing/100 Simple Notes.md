---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 100
page: "simple"
field: "aero"
tags: ["oc/ch100", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 100"]]})
```

> [!tabs]
> [[100 Source Notes|Source]] **Simple** [[100 Trainers|Trainers]] [[100 Derivations|Derivs]] [[100 Flashcards|Flashcards]] [[100 Practice Questions|Questions]] [[100 Exam Paper|Paper]] [[100 Definitions|Defs]] [[100 Equations|Eqns]] [[99 Simple Notes|◀ 99]] [[101 Simple Notes|101 ▶]]

# 100 · Accelerated Performance: Takeoff and Landing (simple)

> [!lede]
> Notes for chapter 100 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 100, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 100, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 100})
```

> [!oneline] In one sentence
> Takeoff and landing are accelerated motions on the ground, so distances follow s = V²/(2a), with the average force set by thrust, drag and rolling friction, and they grow fast with weight and density altitude.

## Key points
- **Ground roll**: s = V_LO²/(2ā), with ā = (T − D − μ(W − L))g/W averaged over the roll.
- **Lift-off speed** is usually about 1.1–1.2 × V_stall; **approach** about 1.3 × V_stall.
- **Weight**: distance roughly ∝ W² (higher speed and lower acceleration).
- **Density altitude**: hot, high airfields need much longer runways.
- **Wind**: a headwind cuts ground speed at lift-off, so the roll shortens a lot; a tailwind lengthens it.
- **Landing**: brakes, spoilers (dump lift to load the wheels) and reverse thrust add deceleration.
- **Ground effect** near the runway cuts induced drag, which can make an aircraft float.

## Takeoff
During the **takeoff run**, the aircraft accelerates from rest to its liftoff speed, usually about 1.1–1.2 times the stall speed in the takeoff configuration. The acceleration comes from the excess of thrust over drag and runway friction: a = (g/W)[T − D − μ(W − L)], where μ is the rolling friction coefficient (about 0.02–0.05 on a hard runway). As speed rises, drag and lift increase, and friction falls.

A useful approximation is that the ground roll distance is s ≈ 1.44W²/(gρSC_Lmax T), using an average thrust. It shows the main factors: heavier aircraft need much longer runways (distance grows with the square of weight), while more thrust, more wing area, higher C_Lmax and denser air shorten it. That is why takeoff distances grow dramatically on hot days at high-altitude airports.

## After liftoff
The takeoff distance includes the **airborne distance** to climb over a standard obstacle (often 35 or 50 ft). Flaps help by increasing C_Lmax, but they also add drag that reduces climb, so takeoff flap settings are a compromise.

## Landing
Landing is takeoff in reverse: the aircraft approaches at about 1.3 times the stall speed, flares, touches down and decelerates. The ground roll depends on the touchdown speed squared and the deceleration from brakes, drag and reverse thrust: s ≈ V_TD²/(2a_avg). Brakes are the main stopping force, and their effectiveness depends on the runway friction, which falls dramatically on wet or icy runways.

## Ground effect
Close to the ground, the wingtip vortices are weakened, which reduces induced drag and slightly increases lift. This **ground effect** helps the aircraft lift off early and makes it "float" on landing if it is too fast.

## Factors pilots and designers consider
Runway slope, wind, surface condition, temperature, altitude and weight all change takeoff and landing distances. Headwinds help a lot because the aircraft reaches flying airspeed at a lower ground speed. Performance charts combine these factors so pilots can check that the runway is long enough with a safety margin.

> [!pagefoot]
> [[100 Source Notes|← Source notes]] [[100 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
