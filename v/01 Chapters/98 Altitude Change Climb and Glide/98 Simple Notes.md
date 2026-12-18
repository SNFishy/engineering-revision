---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 98
page: "simple"
field: "aero"
tags: ["oc/ch98", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 98"]]})
```

> [!tabs]
> [[98 Source Notes|Source]] **Simple** [[98 Trainers|Trainers]] [[98 Derivations|Derivs]] [[98 Flashcards|Flashcards]] [[98 Practice Questions|Questions]] [[98 Exam Paper|Paper]] [[98 Definitions|Defs]] [[98 Equations|Eqns]] [[97 Simple Notes|◀ 97]] [[99 Simple Notes|99 ▶]]

# 98 · Altitude Change: Climb and Glide (simple)

> [!lede]
> Notes for chapter 98 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 98, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 98, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 98})
```

> [!oneline] In one sentence
> Climbing needs extra power or thrust: the rate of climb is the excess power divided by weight, the climb angle comes from excess thrust, and with no thrust an aircraft glides at a ratio equal to its L/D.

## Key points
- **Rate of climb**: RoC = (P_A − P_R)/W. Maximum RoC gives the shortest time to altitude.
- **Climb angle**: sin γ = (T − D)/W. Maximum angle clears obstacles.
- **Ceilings**: absolute ceiling is where max RoC = 0; service ceiling is where it falls to 100 ft/min (0.5 m/s).
- **Gliding**: tan γ = D/L, so glide range = h × (L/D). Best range is at (L/D)max, and weight doesn't change the glide angle.
- **Minimum sink rate** is at the minimum power condition, the best way to stay up longest.
- A **hodograph** plots vertical against horizontal speed and shows both best-angle and best-rate points.

## Climbing
To climb, an aircraft needs more thrust (or power) than is required for level flight. The extra, the **excess power**, raises the aircraft's potential energy. The rate of climb is **RC = (P_available − P_required)/W**, the excess power divided by the weight. So the best rate of climb happens at the speed where the gap between the power available and power required curves is greatest.

*Worked example.* An aircraft weighing 10,000 N has 60 kW of power available and needs 35 kW at its best climb speed. RC = (60,000 − 35,000)/10,000 = 2.5 m/s, about 490 ft/min.

## Best angle and best rate
The **best rate of climb** (V_Y) gives the most height per unit time; the **best angle of climb** (V_X) gives the most height per unit horizontal distance, which is needed to clear obstacles after takeoff. V_X is the speed of maximum excess *thrust* (T − D), and is always lower than V_Y. For a jet, sin γ = (T − D)/W gives the climb angle.

## Ceilings
As altitude increases, power available falls and power required rises (because the air is thinner, the aircraft must fly faster for the same lift). The maximum rate of climb therefore decreases. The **absolute ceiling** is where it reaches zero; the **service ceiling** is where it falls to 100 ft/min (0.5 m/s), a more practical limit.

## Gliding
In a glide, there is no thrust; the aircraft trades height for speed against drag. The glide angle γ satisfies **tan γ = D/L**, so the flattest glide comes at the speed of maximum L/D. A glider with an L/D of 40 can travel 40 km for every 1 km of height. Importantly, the **glide range doesn't depend on weight**: a heavier aircraft flies the same glide angle, but faster.

## Minimum sink
The speed of minimum **sink rate** (the lowest vertical speed) is lower than the best glide speed: it occurs at the minimum power-required speed. Gliders use it to stay up as long as possible in rising air, while the best glide speed is used to cover the most ground.

## Energy height
A useful idea is **energy height**, h + V²/(2g): the total energy per unit weight. An aircraft can trade speed for height and back, and the excess power determines how quickly energy height can increase. This view unifies climb and acceleration performance.

> [!pagefoot]
> [[98 Source Notes|← Source notes]] [[98 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
