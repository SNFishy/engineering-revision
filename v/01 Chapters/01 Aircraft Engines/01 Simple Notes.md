---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 1
page: "simple"
field: "mech"
tags: ["oc/ch01", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> [[01 Source Notes|Source]] **Simple** [[01 Trainers|Trainers]] [[01 Derivations|Derivs]] [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] [[01 Equations|Eqns]] [[02 Simple Notes|2 ▶]]

# 1 · Aircraft Engines (simple)

> [!lede]
> Notes for chapter 1 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 1, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 1, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 1})
```

> [!oneline] In one sentence
> Aircraft engines are either reciprocating (pistons turning a crankshaft on the four-stroke Otto cycle) or gas turbines (compressor, combustor and turbine on the Brayton cycle), and every design is judged on reliability, power-to-weight, fuel economy and durability.

## General requirements and types of engines
- An aircraft engine must be **reliable**, **light for its power** (high power-to-weight ratio), economical, compact, smooth and easy to maintain. [[01 Definitions#Time between overhauls (TBO)|TBO]] measures durability.
- Reciprocating types: in-line, V, [[01 Definitions#Opposed engine|horizontally opposed]] (the common light-aircraft layout: flat, low drag, good cooling) and [[01 Definitions#Radial engine|radial]] (odd number of cylinders per row, round a single crankpin).
- Engines are air-cooled (fins and baffles) or liquid-cooled.

## Reciprocating engine parts
- **Crankcase**: holds the crankshaft and bearings, carries the cylinders and takes the thrust and torque loads.
- **[[01 Definitions#Crankshaft|Crankshaft]]**: main journals, crankpins and crank cheeks; counterweights and dynamic dampers reduce vibration.
- **Connecting rods**: plain, fork-and-blade (V engines) or master-and-articulated (radials).
- **Pistons and rings**: compression rings seal the gas; oil control and oil scraper rings regulate the oil film.
- **Cylinders**: steel barrel (often hardened by nitriding or chrome-plated) with an aluminium head with fins; valves and spark plugs sit in the head.
- **[[01 Definitions#Firing order|Firing order]]**: arranged for smooth running and even loads, e.g. 1-3-2-4 on a flat four; radials fire every other cylinder (1-3-5-7-9-2-4-6-8).
- **Valves and valve gear**: intake and exhaust poppet valves opened by a camshaft (or cam ring on radials) through tappets, pushrods and rocker arms; valve springs close them. Exhaust valves may be sodium-filled to carry heat away.
- **Bearings**: plain, ball and roller bearings carry radial and thrust loads.
- **Propeller reduction gearing** lets the engine run at efficient rpm while the propeller tips stay below sonic speed.

## Operating principle and cycles
- The [[01 Definitions#Four-stroke cycle|four-stroke cycle]]: intake, compression, power, exhaust; two crankshaft turns per power stroke. Valve timing uses lead, lag and overlap to improve breathing.
- Two-stroke engines fire every revolution (light-sport use); rotary (Wankel) and diesel cycles also appear.

## Power and efficiencies
- [[01 Definitions#Indicated horsepower|Indicated horsepower]] from the PLANK formula: $\text{ihp} = \dfrac{PLANK}{33\,000}$ (P mean effective pressure, L stroke, A piston area, N power strokes per minute, K cylinders).
- [[01 Definitions#Brake horsepower|Brake horsepower]] is what reaches the propeller shaft; friction hp = ihp − bhp. Mechanical efficiency = bhp/ihp.
- [[01 Definitions#Compression ratio|Compression ratio]] = total volume / clearance volume. Higher ratios give more efficiency but risk [[01 Definitions#Detonation|detonation]].
- Thermal efficiency, volumetric efficiency (how fully the cylinder fills) and propulsive efficiency describe the losses.

## Gas turbine engines
- Types: [[01 Definitions#Turbojet|turbojet]], [[01 Definitions#Turbofan|turbofan]] (high [[01 Definitions#Bypass ratio|bypass ratio]] = quiet and efficient), turboprop and turboshaft.
- Sections: air inlet, compressor (centrifugal or axial; multi-spool), diffuser, combustion section (can, can-annular, annular), turbine, exhaust, and accessory gearbox.
- [[01 Definitions#Compressor stall|Compressor stall]]: blades meet air at too high an angle of attack; the airflow breaks down (rumble, bang, rising EGT).
- Bearings and seals: ball and roller bearings; labyrinth and carbon seals stop oil leaking.

## Turbine operating principles and thrust
- The [[01 Definitions#Brayton cycle|Brayton cycle]]: compression, constant-pressure combustion, expansion and exhaust happen continuously in separate sections.
- Thrust from Newton's laws: $F = \dfrac{W_a}{g}(V_2 - V_1)$ (mass flow × change in velocity). Thrust falls with temperature and altitude (lower air density) and rises with ram effect.
- Engine pressure ratio (EPR) or fan speed (N1) is used to set thrust.

## Why aircraft engines are built the way they are
An aircraft engine has a harder job than a car engine. It runs near full power for long periods during takeoff and climb, it must keep working as the air gets thinner and colder with altitude, and every kilogram it weighs is a kilogram of payload or fuel the aircraft cannot carry. That is why designers care so much about **power-to-weight ratio**, and why reliability comes first: an engine failure in a car means stopping at the roadside, but in a single-engine aircraft it means a forced landing. Durability is tracked with the **time between overhauls (TBO)**, the number of running hours the manufacturer recommends before the engine is stripped and rebuilt.

## How a piston engine turns fuel into rotation
In a reciprocating engine a mixture of fuel and air is drawn into a cylinder, squeezed by the piston, ignited by the spark plugs and then expands, pushing the piston down. The connecting rod turns this straight-line push into rotation of the crankshaft, which drives the propeller. The four strokes (intake, compression, power, exhaust) take two full turns of the crankshaft, so each cylinder only fires once every two revolutions. Engines with several cylinders fire them in a set **firing order** so the power pulses are evenly spaced and the crankshaft is not twisted unevenly.

The valves do not open and close exactly at the top and bottom of each stroke. The intake valve opens a little early (**valve lead**) and the exhaust valve closes a little late (**valve lag**), so for a moment both are open together (**valve overlap**). The moving gases have momentum, and using that momentum helps the cylinder fill with fresh mixture and empty of exhaust gas.

## Measuring power and efficiency
**Indicated horsepower** is the power developed inside the cylinders by the burning gas. Not all of it reaches the propeller, because some is used to overcome friction and to drive pumps and other accessories. What is left at the shaft is **brake horsepower**. The ratio bhp/ihp is the mechanical efficiency, typically around 85–90%.

*Worked example.* A four-cylinder engine has an indicated mean effective pressure of 150 psi, a stroke of 0.375 ft, a piston area of 20 in² and runs at 2,400 rpm. Each cylinder fires every second revolution, so N = 1,200 power strokes per minute per cylinder. Then ihp = (150 × 0.375 × 20 × 1,200 × 4) ÷ 33,000 ≈ 164 hp. If the brake horsepower is 140 hp, the mechanical efficiency is 140 ÷ 164 ≈ 85%.

**Compression ratio** compares the cylinder volume with the piston at the bottom to the volume with it at the top. Raising it squeezes more energy out of each charge, but if the mixture gets too hot it can explode suddenly instead of burning smoothly. That **detonation** hammers the piston and can destroy the engine, which is why high-compression engines need higher-octane fuel.

## How a gas turbine differs
A gas turbine does the same four jobs (intake, compression, combustion, exhaust) but continuously and in separate sections rather than in turns inside one cylinder. The compressor squeezes air, fuel burns in the combustion chamber at roughly constant pressure, the hot gas spins the turbine (which drives the compressor) and the remaining energy leaves as a fast jet or turns a fan, propeller or shaft. This is the **Brayton cycle**.

Thrust comes from Newton's second and third laws: the engine speeds up a mass of air, and the force needed to do that pushes the engine forward. A turbofan speeds up a large mass of air by a small amount, which is quieter and more fuel-efficient than a turbojet speeding up a small mass by a lot. That is why airliners use high-bypass turbofans. Hot days and high altitudes reduce thrust because the air is less dense, so less mass passes through the engine each second.

> [!mistake] Common mistakes
> - Counting power strokes per minute as rpm for a four-stroke: it is rpm ÷ 2 per cylinder.
> - Confusing compression ratio (a volume ratio) with pressure ratio.
> - Thinking a radial can have an even number of cylinders per row. It needs an odd number for the every-other firing order.

> [!pagefoot]
> [[01 Source Notes|← Source notes]] [[01 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
