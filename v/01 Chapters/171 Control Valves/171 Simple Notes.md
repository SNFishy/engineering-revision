---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 171
page: "simple"
field: "inst"
tags: ["oc/ch171", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 171"]]})
```

> [!tabs]
> [[171 Source Notes|Source]] **Simple** [[171 Trainers|Trainers]] [[171 Derivations|Derivs]] [[171 Flashcards|Flashcards]] [[171 Practice Questions|Questions]] [[171 Exam Paper|Paper]] [[171 Definitions|Defs]] [[171 Equations|Eqns]] [[170 Simple Notes|◀ 170]] [[172 Simple Notes|172 ▶]]

# 171 · Control Valves (simple)

> [!lede]
> Notes for chapter 171 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 171, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 171, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 171})
```

> [!oneline] In one sentence
> Control valves are the usual final control element: an actuator moves a plug to vary flow, chosen for fail-safe action, the right flow characteristic and size (Cv), with a positioner to place it accurately.

## The big ideas
- **Body types**: globe (precise throttling), ball, butterfly, diaphragm.
- **Actuators**: pneumatic diaphragm (most common), piston, electric.
- **Fail-safe**: air-to-open (fail closed) or air-to-close (fail open), chosen for safety.
- **Characteristics**: quick opening, linear, equal percentage.
- **Sizing**: Q = Cv√(ΔP/G); Cv is gallons per minute of water at 1 psi drop.
- **Positioners** fix friction and stiction; **cavitation** and **flashing** damage trims.

## Common mistakes
- Choosing fail action without thinking about process safety.
- Oversizing the valve so it controls near its seat.

## The final control element
The **control valve** is the most common final control element. It adjusts flow by changing the size of an opening in response to the controller's signal. Choosing, sizing and maintaining control valves well has a huge effect on how well a control loop works.

## Valve types
- **Globe valves** use a plug moving into a seat; they give good throttling control and are common in process plants.
- **Ball valves** (including characterised V-ball types) rotate a ball with a hole; they have high capacity and tight shutoff.
- **Butterfly valves** rotate a disc; they are compact and suitable for large pipes.
- **Diaphragm** and **pinch** valves suit slurries and corrosive fluids.

## Actuators and fail-safe action
Most valves are moved by **pneumatic actuators**: air pressure on a diaphragm or piston against a spring. The spring determines what the valve does if air is lost: **fail-open** (air-to-close) or **fail-closed** (air-to-open). The choice depends on which is safer: a fuel valve should fail closed, while a cooling water valve might fail open.

## Positioners
A **valve positioner** measures the actual stem position and adjusts the air to the actuator until the valve is exactly where the controller wants it. This overcomes friction, process forces and sticky packing. Modern digital positioners also provide diagnostics.

## Valve characteristics
The **flow characteristic** describes how flow changes with valve opening. **Linear** valves give flow proportional to opening; **equal percentage** valves give equal percentage changes in flow for equal changes in opening, which suits many processes because the effect of pressure drop changes across the system; **quick opening** valves give most of their flow at small openings, suitable for on/off service.

## Sizing
Valves are sized using the **flow coefficient C_v**, the flow of water (in US gallons per minute) at a pressure drop of 1 psi. For liquids, Q = C_v √(ΔP/SG). An oversized valve operates nearly closed, giving poor control; an undersized valve can't pass enough flow.

## Problems
**Cavitation** (vapour bubbles collapsing violently) and **flashing** in liquids damage valve trim; noise is a problem in gas service. **Stiction** (static friction) makes valves stick and jump, causing loops to cycle. Valve maintenance and diagnostics are key to good control.

> [!summary]- Key points from the book
> - Definition of pressure: P = F A (pressure is the amount of force applied over a specified area by a fluid. Relevant to fluid-powered valve actuators: the amount of force developed by an actuator is proportional to the fluid pressure applied to it and the area of its piston or diaphragm.
> - Pascal’s principle: changes in fluid pressure are transmitted evenly throughout an enclosed fluid volume. Relevant to fluid-powered valve actuators.
> - Fluid seals: accomplished by maintaining tight contact between solid surfaces. Relevant to control valve plug and seat design, where even seating force is critical to maintaining tight shut-oﬀ. Also relevant to valve packing design.
> - Conservation of energy: energy cannot be created or destroyed, only converted between diﬀerent forms. Relevant to fluid velocities and pressures inside of a control valve.
> - Bernoulli’s equation: z1ρg + v2 1ρ 2 +P1 = z2ρg + v2 2ρ 2 +P2, which is an application of the Law of Energy Conservation, stating that the sum of all forms of energy in a moving fluid stream (height, kinetic, and pressure) must remain the same. Relevant to calculations of pressure drop and pressure recovery across control valve trim.
> - Conservation of mass: mass is an intrinsic property of matter, and as such cannot be created or destroyed. Relevant to the Continuity Principle for moving fluids, where the mass flow rate of a fluid entering a control valve must equal the mass flow rate exiting the valve.
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to control valve positioners and split-ranging.
> - Zero shift: any shift in the oﬀset of an instrument is fundamentally additive, being represented by the “intercept” (b) variable of the slope-intercept linear formula y = mx + b. Relevant to control valve calibration: adjusting the “zero” of a valve positioner always adds to or subtracts from the valve stem position.
> - Span shift: any shift in the gain of an instrument is fundamentally multiplicative, being represented by the “slope” (m) variable of the slope-intercept linear formula y = mx + b. Relevant to control valve calibration: adjusting the “span” of a valve positioner always multiplies or divides the stem stroke (compared to signal span).
> - Deadband and hysteresis: the diﬀerence in response with the independent variable increasing versus decreasing. Usually caused by friction in a mechanism. Relevant to control valve response: a control valve will not go to the same position with its command signal at
> - Negative feedback: when the output of a system is degeneratively fed back to the input of that same system, the result is decreased (overall) gain and greater stability. Relevant to control valve positioners as well as self-actuated regulators.

> [!pagefoot]
> [[171 Source Notes|← Source notes]] [[171 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
