---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 93
page: "simple"
field: "thermo"
tags: ["oc/ch93", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 93"]]})
```

> [!tabs]
> [[93 Source Notes|Source]] **Simple** [[93 Trainers|Trainers]] [[93 Derivations|Derivs]] [[93 Flashcards|Flashcards]] [[93 Practice Questions|Questions]] [[93 Exam Paper|Paper]] [[93 Definitions|Defs]] [[93 Equations|Eqns]] [[92 Simple Notes|◀ 92]] [[94 Simple Notes|94 ▶]]

# 93 · Fluid Mechanics (simple)

> [!lede]
> Notes for chapter 93 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 93, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 93, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 93})
```

> [!oneline] In one sentence
> Fluids at rest have pressure that rises with depth (p = p₀ + ρgh) and push up with a buoyant force equal to the weight displaced; moving fluids keep mass flow constant (A₁v₁ = A₂v₂) and trade pressure for speed (Bernoulli).

## Key points
- **Density** ρ = m/V. **Pressure** p = F/A (Pa).
- **Hydrostatics**: p = p₀ + ρgh. Gauge pressure = absolute − atmospheric.
- **Pascal's principle**: pressure on a confined fluid is passed on equally, which is how hydraulic jacks multiply force (F₂/F₁ = A₂/A₁).
- **Archimedes**: buoyant force = weight of fluid displaced.
- **Continuity**: A₁v₁ = A₂v₂ for incompressible flow.
- **Bernoulli**: p + ½ρv² + ρgh = constant along a streamline (no friction).
- **Viscosity** resists flow. **Poiseuille**: Q = πr⁴Δp/(8ηL). **Reynolds number** Re = ρvD/μ predicts laminar (< ~2000) or turbulent flow.

> [!summary]- Key points from the book
> - A fluid is a state of matter that yields to sideways or shearing forces. Liquids and gases are both fluids. Fluid statics is the physics of stationary fluids.
> - Density is the mass per unit volume of a substance or object, defined as The SI unit of density is
> - Pressure is the force per unit perpendicular area over which the force is applied, The SI unit of pressure is the pascal: .
> - Pressure due to the weight of a liquid of constant density is given by , where p is the pressure, h is the depth of the liquid, is the density of the liquid, and g is the acceleration due to gravity.
> - Flow rate Q is defined as the volume V flowing past a point in time t, or where V is volume and t is time. The SI unit of flow rate is but other rates can be used, such as L/min.
> - Flow rate and velocity are related by where A is the cross-sectional area of the flow and v is its average velocity.
> - The equation of continuity states that for an incompressible fluid, the mass flowing into a pipe must equal the mass flowing out of the pipe.
> - Bernoulli’s equation states that the sum on each side of the following equation is constant, or the same at any two points in an incompressible frictionless fluid:
> - Gauge pressure is the pressure relative to atmospheric pressure.
> - Absolute pressure is the sum of gauge pressure and atmospheric pressure.
> - Open-tube manometers have U-shaped tubes and one end is always open. They are used to measure pressure. A mercury barometer is a device that measures atmospheric pressure.
> - The SI unit of pressure is the pascal (Pa), but several other units are commonly used.
> - Bernoulli’s principle is Bernoulli’s equation applied to situations in which the height of the fluid is constant. The terms involving depth (or height h) subtract out, yielding
> - Bernoulli’s principle has many applications, including entrainment and velocity measurement.
> - Pressure is force per unit area.
> - A change in pressure applied to an enclosed fluid is transmitted undiminished to all portions of the fluid and to the walls of its container.
> - A hydraulic system is an enclosed fluid system used to exert forces.
> - Laminar flow is characterized by smooth flow of the fluid in layers that do not mix.
> - Turbulence is characterized by eddies and swirls that mix layers of fluid together.
> - Fluid viscosity is due to friction within a fluid.
> - Flow is proportional to pressure difference and inversely proportional to resistance:
> - Archimedes’ principle states that the buoyant force on an object equals the weight of the fluid it
> - The pressure drop caused by flow and resistance is given by .
> - The Reynolds number can reveal whether
> - For below about 2000, flow is laminar. For above about 3000, flow is turbulent. For values of between 2000 and 3000, it may be either or both.

> [!pagefoot]
> [[93 Source Notes|← Source notes]] [[93 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
