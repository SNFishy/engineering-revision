---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 170
page: "simple"
field: "inst"
tags: ["oc/ch170", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 170"]]})
```

> [!tabs]
> [[170 Source Notes|Source]] **Simple** [[170 Trainers|Trainers]] [[170 Derivations|Derivs]] [[170 Flashcards|Flashcards]] [[170 Practice Questions|Questions]] [[170 Exam Paper|Paper]] [[170 Definitions|Defs]] [[170 Equations|Eqns]] [[169 Simple Notes|◀ 169]] [[171 Simple Notes|171 ▶]]

# 170 · Continuous Fluid Flow Measurement (simple)

> [!lede]
> Notes for chapter 170 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 170, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 170, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 170})
```

> [!oneline] In one sentence
> Flow is measured by differential pressure across a restriction (orifice, venturi), or by magnetic, vortex, turbine, ultrasonic, Coriolis and thermal meters, and DP flow is proportional to the square root of the pressure drop.

## The big ideas
- **DP flowmeters**: Q ∝ √ΔP; orifice plates are cheap but lose pressure; venturis recover more.
- **Square-root characteristic**: half flow gives a quarter of the DP.
- **Magnetic flowmeters**: Faraday's law, need conductive liquid, no obstruction.
- **Vortex**: shedding frequency ∝ velocity. **Turbine**: rotor speed ∝ velocity.
- **Coriolis**: measures mass flow and density directly.
- **Ultrasonic**: transit-time or Doppler.
- **Reynolds number** affects many meters; straight pipe runs are needed upstream.

## Common mistakes
- Treating DP as linear with flow.
- Using a magmeter on non-conductive fluids like oil.

## Why measure flow
Flow measurement tells how much fluid is moving through a pipe. It is used for control, billing (custody transfer of oil, gas and water), mixing and safety. Flow can be measured as **volumetric** (m³/h) or **mass** flow (kg/h); mass flow is often what matters for chemical reactions and billing.

## Differential pressure flowmeters
Placing a restriction in a pipe, such as an **orifice plate**, **venturi tube** or **flow nozzle**, causes a pressure drop that depends on flow. From Bernoulli's equation, flow is proportional to the **square root** of the differential pressure: Q = k√ΔP. This means that at 50% flow, the DP is only 25% of maximum, so accuracy is poor at low flows. Orifice plates are cheap and well understood but cause permanent pressure loss; venturis lose less.

*Worked example.* If a meter gives 100 m³/h at 25 kPa, then at 9 kPa the flow is 100 × √(9/25) = 60 m³/h.

## Other flowmeter types
- **Magnetic flowmeters** apply a magnetic field to a conductive liquid; the flowing liquid generates a voltage proportional to its speed (Faraday's law). No obstruction and no moving parts, but the fluid must be conductive.
- **Vortex** meters count the vortices shed from a bluff body, whose frequency is proportional to flow.
- **Turbine** meters count the rotation of a rotor turned by the flow.
- **Ultrasonic** meters measure the difference in sound travel time with and against the flow (transit-time) or the Doppler shift.
- **Coriolis** meters measure mass flow directly by detecting the twisting of vibrating tubes, and can also measure density; very accurate but expensive.
- **Thermal** meters measure the heat carried away by gas flow, used for gas mass flow.
- **Positive displacement** meters trap fixed volumes, used for accurate billing of liquids.

## Installation
Most flowmeters need a well-developed, undisturbed flow profile, requiring straight pipe runs upstream and downstream (often 10 diameters or more upstream). Elbows and valves create swirl and distort the profile, causing errors. **Flow conditioners** can shorten the required run.

## Compensation
For gases, volumetric flow depends on pressure and temperature, so measurements are compensated to standard conditions. Reynolds number effects and fluid properties also affect accuracy.

> [!summary]- Key points from the book
> - Basic geometrical quantities: distance and velocity are both one-dimensional measurements. Area is a two-dimensional measurement. Volume is a three-dimensional measurement. Relevant to unit conversions for flow measurements. For example, fluid velocity in ft/s, fluid pressure in pounds per ft2, volumetric flow in ft3/s.
> - Density: the ratio of mass to volume for a particular substance. Relevant to the kinetic energy of a moving fluid, as well as true-mass flow measurement.
> - Viscosity: the resistance of a fluid to shear, which may be thought of as the “internal friction” of that fluid. Relevant to whether a fluid moves in laminar or turbulent fashion.
> - Laminar flow: a condition where a fluid’s molecules move in parallel paths, never crossing. Relevant to flowmeter selection, because many flowmeters require the flow regime to be turbulent rather than laminar (e.g. orifice plates, thermal mass). Also relevant to certain industrial processes such as mixing and heat transfer, because laminar flow impedes both these processes.
> - Turbulent flow: a condition where a fluid’s molecules move chaotically, randomly crossing pathways. Relevant to flowmeter selection, because many flowmeters require the flow regime to be turbulent rather than laminar (e.g. orifice plates, thermal mass). Also required for certain industrial processes such as mixing and heat transfer to eﬃciently occur.
> - Conservation of energy: energy cannot be created or destroyed, only converted between diﬀerent forms. Relevant to fluid velocities and pressures inside of flow elements such as venturi tubes, orifice plates, Pitot tubes, etc.
> - Bernoulli’s equation: z1ρg + v2 1ρ 2 +P1 = z2ρg + v2 2ρ 2 +P2, which is an application of the Law of Energy Conservation, stating that the sum of all forms of energy in a moving fluid stream (height, kinetic, and pressure) must remain the same. Relevant to calculations of pressure drop and pressure recovery across restrictions such as venturi tubes, orifice plates, etc.
> - Conservation of mass: mass is an intrinsic property of matter, and as such cannot be created or destroyed. Relevant to the Continuity Principle for moving fluids, where the mass flow rate of a fluid entering a pipe must equal the mass flow rate exiting the pipe, assuming no accumulation or depletion (storage) of mass occurs within the pipe.
> - Reynolds number: a unitless value representing the ratio of kinetic to viscous forces in a fluid. The greater the Reynolds number, the more turbulent the flow. The smaller the Reynolds number, the more likely the fluid will move in a laminar fashion. Relevant to many types of flowmeters, which operate accurately only within certain ranges of Reynolds number.
> - Ideal Gas Law: PV = nRT, describing the relationship between gas pressure, chamber volume, gas quantity (in moles), and gas temperature. Relevant to measurements of gas flow rate at diﬀerent pressures and temperatures (e.g. converting between “actual” or “flowing” units and “standard” units of gas measurement).
> - Newton’s Second Law of motion: F = ma, describing how the acceleration of an object is directly proportional to the amount of applied (resultant) force and inversely proportional to its mass. Relevant to the development of a pressure diﬀerence across a flow element where the fluid molecules must either accelerate (positive a) or decelerate (negative a).
> - Wavelength vs. frequency: v = λf, describing the relationship between wavelength (λ) and frequency (f) for a wave. Relevant to vortex-shedding flowmeters, where the frequency is directly proportional to the velocity of the fluid. Also relevant to ultrasonic flowmeters.
> - Time, velocity, and distance: x = vt, describing the relationship between velocity (v), time of travel (t), and distance traveled (x). Relevant to ultrasonic flowmeters, where travel time of an ultrasonic sound wave is used to calculate fluid velocity.
> - Speed of sound through a substance: varies directly with the bulk modulus of the substance and inversely with the mass density of the substance as described by the formula c = ρ . Relevant to Doppler-style ultrasonic flowmeters, where the Doppler frequency shift depends on the speed of sound through the fluid.
> - Resonance: when something oscillates at its natural frequency. Relevant to Coriolis flowmeters, whose tubes are made to vibrate at their resonant frequency in order to measure fluid density. For a vibrating string (which closely approximates a vibrating tube), resonant frequency is directly proportional to string tension and inversely proportional to both length and mass as described by the formula f = 1 2L q
> - Scintillation: the random and time-varying warping of light rays due to pockets of fluid having diﬀerent refractive indices. Variations in temperature will cause this, as will turbulent motion of the fluid. Relevant to certain types of optical flowmeter, which pass light through a flowstream and look for patterns of scintillation after the light has traveled through the moving fluid.
> - Diﬀerentiation (calculus): where one variable is proportional to the rate-of-change of two others. Diﬀerentiation always results in a division (quotient) of units. Relevant to calculations of flow rate based on mass or volume. Volumetric flow rate (Q) is equal to the rate of change in fluid volume over time (Q = dV dt ). Mass flow rate (W) is equal to the rate of change in fluid mass over time (W = dm
> - Integration (calculus): where one variable is proportional to the accumulation of the product of two others. Integration always results in a multiplication of units. Relevant to calculations of mass or volume based on flow rate. Total volume of fluid passed by a point in a pipe (V ) equal to the integral of volumetric flow rate times time: V =

> [!pagefoot]
> [[170 Source Notes|← Source notes]] [[170 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
