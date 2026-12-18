---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 87
page: "simple"
field: "statics"
tags: ["oc/ch87", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 87"]]})
```

> [!tabs]
> [[87 Source Notes|Source]] **Simple** [[87 Trainers|Trainers]] [[87 Derivations|Derivs]] [[87 Flashcards|Flashcards]] [[87 Practice Questions|Questions]] [[87 Exam Paper|Paper]] [[87 Definitions|Defs]] [[87 Equations|Eqns]] [[86 Simple Notes|◀ 86]] [[88 Simple Notes|88 ▶]]

# 87 · Friction (simple)

> [!lede]
> Notes for chapter 87 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 87, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 87, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 87})
```

> [!oneline] In one sentence
> Dry friction resists sliding with a force up to μN, so a body either sticks (F ≤ μsN), is on the point of slipping (F = μsN), or slides (F = μkN), and the same law explains wedges, screws and belts.

## Key points
- **Coulomb friction**: static friction can be anything up to μsN; once sliding, F = μkN (μk is a little smaller than μs).
- Friction acts **along the surface**, opposite to the motion or impending motion.
- **Angle of friction / repose**: tan φ = μs, so a block on a slope starts to slip when the slope angle reaches φ.
- **Slip or tip?** Check both: compare the push needed to slide with the push needed to tip about an edge.
- **Wedges** use friction on several faces. **Screws** behave like a wedge wrapped round a cylinder; a self-locking screw has friction angle greater than its lead angle.
- **Belts and ropes**: T₂ = T₁ e^(μβ), with β the wrap angle in radians. A few turns on a post can hold huge loads.

## Common mistakes
- Assuming friction always equals μN, even when the body isn't slipping.
- Using degrees instead of radians in the belt equation.

## What friction does
Friction is the force that resists sliding between surfaces in contact. It acts along the contact surface, opposing the motion (or the tendency to move). It can be useful (brakes, belts, walking, bolted joints) or wasteful (bearing losses, wear). In statics, friction is the reason objects can sit on slopes and ladders can lean on walls.

## Coulomb's laws
The simple **Coulomb model** of dry friction says:
- If the surfaces are not sliding, friction adjusts to whatever value is needed for equilibrium, up to a maximum of **F_max = μ_s N**, where μ_s is the coefficient of static friction and N is the normal force.
- Once sliding starts, friction is roughly constant at **F_k = μ_k N**, with μ_k usually a little less than μ_s.
- Friction does not depend (much) on the area of contact.

## Solving friction problems
There are three kinds of situation:
1. You know the body is about to slip (**impending motion**): set F = μ_s N.
2. You need to check whether it slips: assume equilibrium, find the friction force needed, and compare it with μ_s N. If it's less, the body stays put.
3. The body might slip or tip: check both, and see which happens first.

*Worked example.* A block rests on a slope with μ_s = 0.4. It is about to slip when tan θ = μ_s, so the steepest angle it can rest on is tan⁻¹(0.4) ≈ 21.8°. This **angle of repose** is a quick way to measure μ_s.

## Wedges and screws
**Wedges** use friction and a small angle to produce large forces, for example to lift or split. Their analysis involves friction on two or more faces. Screw threads are like a wedge wrapped around a cylinder; friction is what keeps a bolt from loosening, and the torque needed to tighten or loosen it can be calculated from the thread angle and friction.

## Belt friction
When a belt or rope wraps round a drum, the tension on the tight side can be much larger than on the slack side: T₂/T₁ = e^(μβ), where β is the wrap angle in radians. This is why a rope wrapped a few times round a post can hold a large load with little effort, and how belt drives transmit power.

> [!pagefoot]
> [[87 Source Notes|← Source notes]] [[87 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
