---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 2
page: "simple"
field: "mech"
tags: ["oc/ch02", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> [[02 Source Notes|Source]] **Simple** [[02 Trainers|Trainers]] [[02 Derivations|Derivs]] [[02 Flashcards|Flashcards]] [[02 Practice Questions|Questions]] [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] [[02 Equations|Eqns]] [[01 Simple Notes|◀ 1]] [[03 Simple Notes|3 ▶]]

# 2 · Engine Fuel and Fuel Metering Systems (simple)

> [!lede]
> Notes for chapter 2 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 2, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 2, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 2})
```

> [!oneline] In one sentence
> The fuel system must deliver clean fuel at the right pressure and flow in every flight condition, and a metering device (carburettor, fuel injection or turbine fuel control) mixes it with air in the right fuel/air ratio.

## Fuel system requirements and basic system
- The system must supply fuel reliably at all attitudes, altitudes and power settings, prevent [[02 Definitions#Vapour lock|vapour lock]], and let the pilot shut off and select tanks.
- Basic parts: tanks, selector valves, strainers/filters, boost (auxiliary) pumps, engine-driven pump, primer, metering device and gauges.
- Gravity-feed systems (high-wing) need no pump; pressure-feed systems use pumps.

## Carburetion principles
- A [[02 Definitions#Venturi|venturi]] speeds up the air, lowering its pressure (Bernoulli). The pressure difference between the float chamber and the venturi throat pushes fuel out of the discharge nozzle.
- [[02 Definitions#Fuel/air ratio|Fuel/air ratio]] by weight: chemically correct (stoichiometric) ≈ 0.067 (1:15); best power ≈ 0.08 (rich); best economy ≈ 0.0625 (lean). Too lean causes overheating and detonation; too rich wastes fuel and fouls plugs.
- Air density falls with altitude, so the mixture richens unless the pilot (or an automatic mixture control) leans it.

## Carburettor systems
- Float-type carburettors have: main metering, idling system, accelerating pump (extra fuel when the throttle opens quickly), [[02 Definitions#Economizer|economizer]] (power enrichment), mixture control and idle cut-off.
- [[02 Definitions#Carburettor icing|Carburettor icing]]: fuel evaporation and the venturi pressure drop can cool the air by up to ~40 °C, so ice can form even at +20 °C in humid air. Carburettor heat is the cure (it richens the mixture and reduces power).
- Pressure injection carburettors meter fuel under pump pressure using air and fuel diaphragms; less prone to icing. [[02 Definitions#Automatic mixture control|AMC]] uses an aneroid bellows.

## Fuel injection
- Continuous-flow systems (e.g. Teledyne/Bendix types) meter fuel with a fuel control unit and send it through a flow divider to injector nozzles in each intake port. Benefits: better distribution, no carburettor ice, quicker throttle response.
- Hot starts can be harder because of vapour in the lines.

## Turbine fuel controls
- A fuel control unit (hydromechanical or [[02 Definitions#FADEC|FADEC]]) schedules fuel flow from throttle position, rpm, compressor pressure and inlet temperature, preventing over-temperature, stall and flame-out.
- Components: engine-driven fuel pump, fuel heater (to stop ice crystals blocking filters), filters, flow meter, fuel manifold and nozzles (simplex or duplex), pressurising and drain (dump) valves.

## Maintenance
- Check for leaks and stains, drain sumps for water and sediment, clean strainers, and verify idle mixture and rpm rise.

## What the fuel system has to do
The fuel system must deliver clean fuel to the engine at the right pressure and in the right amount, in every attitude and at every altitude the aircraft flies at. Too little fuel for the amount of air (a **lean** mixture) makes the engine run hot and can cause detonation; too much (a **rich** mixture) wastes fuel, fouls spark plugs and loses power. The ideal chemical balance is about 15 parts air to 1 part fuel by mass, but engines are deliberately run a little rich at high power to help cool the cylinders.

## Aviation fuels
Piston engines burn **avgas**, a petrol rated by octane or performance number, which shows how well it resists detonation. Avgas grades are dyed different colours so they cannot be mixed up. Turbine engines burn **jet fuel**, a kerosene-type fuel, which is less volatile. Putting jet fuel into a piston engine is dangerous because it detonates easily, so filler caps and nozzles are marked and shaped to prevent the wrong fuel being loaded. Fuel must also be kept free of water, which collects at the low points of tanks, and of microbial growth, which can block filters.

## How a float carburettor works
In a carburettor, air flows through a narrow throat called a **venturi**. As the air speeds up in the throat its pressure drops (Bernoulli's principle), and this low pressure draws fuel out of a discharge nozzle. A float chamber keeps the fuel at a steady level so the flow depends only on the airflow. The throttle valve controls how much air (and so how much fuel) goes in. A **mixture control** lets the pilot lean the mixture as the aircraft climbs, because the air gets thinner but the carburettor would otherwise keep metering the same volume of fuel.

Carburettors have helper systems: an **accelerating pump** squirts extra fuel when the throttle is opened quickly, an **idle system** supplies fuel when the throttle is nearly closed, and an **economiser** adds fuel at high power to keep the cylinders cool. The big weakness is **carburettor icing**: the pressure drop and the evaporating fuel can chill the venturi below freezing even on a mild, damp day, and ice builds up and chokes the airflow. Carburettor heat, which feeds warm air from around the exhaust, melts it.

## Fuel injection
Fuel injection systems meter fuel by measuring airflow (or engine speed and throttle position) and spray it into each cylinder's intake port through nozzles. They give a more even mixture between cylinders, better fuel economy and they almost eliminate induction icing, because the fuel no longer evaporates in a venturi. Modern engines may use **FADEC** (full authority digital engine control), a computer that controls fuel and ignition automatically.

## Turbine fuel control
A turbine's fuel control unit must meter fuel precisely against compressor pressure, temperature and the throttle position, while protecting against overspeed, over-temperature and compressor stall. If too much fuel is added too fast the turbine overheats; if too little, the flame can go out (**flameout**). Turbine fuel also cools engine oil through a fuel–oil heat exchanger and is filtered and heated to stop ice crystals blocking the filters.

> [!mistake] Common mistakes
> - Thinking carburettor ice only forms below freezing.
> - Forgetting that the mixture gets richer as altitude increases.
> - Confusing the accelerating pump (sudden throttle opening) with the economizer (sustained high power).

> [!pagefoot]
> [[02 Source Notes|← Source notes]] [[02 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
