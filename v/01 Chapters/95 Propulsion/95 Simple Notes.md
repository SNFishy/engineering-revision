---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 95
page: "simple"
field: "aero"
tags: ["oc/ch95", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 95"]]})
```

> [!tabs]
> [[95 Source Notes|Source]] **Simple** [[95 Trainers|Trainers]] [[95 Derivations|Derivs]] [[95 Flashcards|Flashcards]] [[95 Practice Questions|Questions]] [[95 Exam Paper|Paper]] [[95 Definitions|Defs]] [[95 Equations|Eqns]] [[94 Simple Notes|◀ 94]] [[96 Simple Notes|96 ▶]]

# 95 · Propulsion (simple)

> [!lede]
> Notes for chapter 95 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 95, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 95, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 95})
```

> [!oneline] In one sentence
> Engines make thrust by accelerating air backwards (T = ṁ(V_e − V)); propeller aircraft give roughly constant power while jets give roughly constant thrust, and both lose output as air gets thinner.

## Key points
- **Momentum thrust**: T = ṁ(V_e − V_∞). A big mass flow with a small speed increase is more efficient.
- **Propulsive efficiency** η_p = 2/(1 + V_e/V). Turbofans beat turbojets at subsonic speeds.
- **Propeller aircraft**: power available ≈ constant with speed, so thrust falls with speed (T = ηP/V).
- **Jets**: thrust available ≈ constant with speed, so power available rises (P = TV).
- **Altitude**: output falls roughly with density ratio σ = ρ/ρ₀ (turbocharged engines hold power longer).
- **Fuel use**: piston engines are rated by specific fuel consumption per unit power; jets by TSFC per unit thrust.

## Thrust and power
Aircraft engines provide either **thrust** (jets) or **power** (propeller engines). They are linked by the speed: **power available = thrust × velocity**. A jet engine's thrust is roughly constant with speed, so its power available rises with speed. A propeller engine's power is roughly constant, so the thrust it provides falls as speed increases. This difference changes the best speeds for many performance tasks.

## Propellers
A propeller converts engine shaft power into thrust power with an efficiency η_p, typically 80–85% in cruise: P_available = η_p × P_shaft. At very low speeds, propeller efficiency falls, but the thrust is high, which is why propeller aircraft accelerate well at takeoff.

## Jet engines
A jet engine produces thrust by accelerating air: T = ṁ(V_exit − V_inlet). Turbojets accelerate a small mass of air to a very high speed; turbofans accelerate a larger mass to a lower speed, which is more efficient at subsonic speeds because less kinetic energy is wasted in the exhaust. That's why airliners use high-bypass turbofans and why the **propulsive efficiency** η = 2/(1 + V_exit/V) is higher when the exhaust speed is close to the flight speed.

## Effect of altitude
Engines breathe air, so their output falls as density drops. A simple model is that thrust or power is proportional to density ratio σ = ρ/ρ₀. Turbocharged piston engines and turbine engines can hold their sea-level output up to a certain altitude. Because the aircraft's drag also changes with altitude, the combination sets the aircraft's ceiling and best cruise altitude.

## Fuel consumption
Engines are compared by how much fuel they use for the output they give. **Specific fuel consumption** is fuel flow per unit power (for piston engines) or per unit thrust (**TSFC**, for jets). Lower is better. TSFC tends to rise with speed for jets, while piston engines' SFC is roughly constant. These numbers drive range and endurance calculations.

## Matching engine and airframe
The aircraft's performance comes from where the **power or thrust available** curve meets the **power or thrust required** curve. Choosing an engine means checking that there is enough excess power for climb, takeoff and maximum speed at the altitudes the aircraft must operate.

> [!pagefoot]
> [[95 Source Notes|← Source notes]] [[95 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
