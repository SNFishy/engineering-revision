---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 89
page: "simple"
field: "thermo"
tags: ["oc/ch89", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 89"]]})
```

> [!tabs]
> [[89 Source Notes|Source]] **Simple** [[89 Trainers|Trainers]] [[89 Derivations|Derivs]] [[89 Flashcards|Flashcards]] [[89 Practice Questions|Questions]] [[89 Exam Paper|Paper]] [[89 Definitions|Defs]] [[89 Equations|Eqns]] [[88 Simple Notes|◀ 88]] [[90 Simple Notes|90 ▶]]

# 89 · Temperature and Heat (simple)

> [!lede]
> Notes for chapter 89 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 89, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 89, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 89})
```

> [!oneline] In one sentence
> Temperature measures how hot something is and heat is energy moving because of a temperature difference; heat changes temperature (Q = mcΔT), changes phase (Q = mL), makes things expand (ΔL = αLΔT), and travels by conduction, convection and radiation.

## Key points
- **Zeroth law**: two bodies each in thermal equilibrium with a third are in equilibrium with each other. That is why thermometers work.
- **Scales**: T(K) = T(°C) + 273.15 and T(°F) = 9/5 T(°C) + 32.
- **Thermal expansion**: ΔL = αLΔT and ΔV = βVΔT (β ≈ 3α). If expansion is blocked you get thermal stress.
- **Specific heat**: Q = mcΔT. Water's large c (4186 J/kg·K) makes it a good coolant.
- **Phase change**: Q = mL at constant temperature (water: L_f = 334 kJ/kg, L_v = 2256 kJ/kg).
- **Conduction**: P = kAΔT/L. **Convection**: heat carried by moving fluid. **Radiation**: P = εσAT⁴.

## Temperature
**Temperature** measures how hot or cold something is, and at a deeper level it reflects the average kinetic energy of the particles in it. Two bodies in contact eventually reach the same temperature, which is **thermal equilibrium**; the **zeroth law of thermodynamics** says that if A and B are each in equilibrium with C, they are in equilibrium with each other, which is why thermometers work. Engineers use Celsius and the absolute **kelvin** scale (T in K = T in °C + 273.15); physics formulas involving gases need kelvin.

## Thermal expansion
Most materials expand when heated. The change in length is ΔL = αL ΔT, where α is the **coefficient of linear expansion**. For steel, α ≈ 12 × 10⁻⁶ /K, so a 100 m steel bridge grows by about 1.2 cm for every 10 °C rise. Engineers add **expansion joints** to bridges, rails and pipelines; if expansion is prevented, large thermal stresses (σ = EαΔT) build up. Volumes expand too, by about three times the linear coefficient for solids.

## Heat and specific heat
**Heat** is energy transferred because of a temperature difference. The heat needed to change a body's temperature is Q = mcΔT, where c is the **specific heat capacity**. Water has a very high c (about 4,186 J/kg·K), which is why it is such a good coolant and why coastal climates are milder.

*Worked example.* Heating 2 kg of water from 20 °C to 100 °C needs Q = 2 × 4,186 × 80 ≈ 670 kJ.

## Phase changes
When a substance melts or boils, heat goes in without the temperature changing, because the energy is used to break the bonds between particles. This **latent heat** is Q = mL. Boiling 1 kg of water at 100 °C needs about 2,260 kJ, more than five times the heat to warm it from 0 to 100 °C. Phase change is used in refrigeration and steam power to move large amounts of energy.

## Heat transfer
Heat moves in three ways:
- **Conduction** through materials, at a rate proportional to the temperature gradient and the material's **thermal conductivity**.
- **Convection**, where moving fluid carries heat away from or towards a surface.
- **Radiation**, where all bodies emit electromagnetic radiation, with a rate proportional to T⁴ (in kelvin).
Insulation works by reducing all three: trapped air limits conduction and convection, and shiny surfaces reduce radiation.

> [!summary]- Key points from the book
> - Thermal stress is created when thermal expansion or contraction is constrained.
> - Temperature is operationally defined as the quantity measured by a thermometer. It is proportional to the average kinetic energy of atoms and molecules in a system.
> - Thermal equilibrium occurs when two bodies can freely exchange energy but no net energy is transferred between them.
> - The zeroth law of thermodynamics states that when two systems, A and B, are in thermal equilibrium with each other, and B is in thermal equilibrium with a third system C, then A is also in thermal equilibrium with C.
> - Heat and work are the two distinct methods of energy transfer.
> - Heat transfer to an object when its temperature changes is often approximated well by where m is the object’s mass and c is the specific heat of the substance.
> - Most substances have three distinct phases (under ordinary conditions on Earth), and they depend on temperature and pressure.
> - Two phases coexist (i.e., they are in thermal equilibrium) at a set of pressures and temperatures.
> - Phase changes occur at fixed temperatures for a given substance at a given pressure, and these temperatures are called boiling, freezing (or melting), and sublimation points.
> - Three types of thermometers are alcohol, liquid crystal, and infrared radiation (pyrometer).
> - The three main temperature scales are Celsius, Fahrenheit, and Kelvin. Temperatures can be converted from one scale to another using temperature conversion equations.
> - The three phases of water (ice, liquid water, and water vapor) can coexist at a single pressure and temperature known as the triple point.
> - Thermal expansion is the increase of the size (length, area, or volume) of a body due to a change in temperature, usually a rise. Thermal
> - Heat is transferred by three different methods: conduction, convection, and radiation.
> - Heat conduction is the transfer of heat between two objects in direct contact with each other.
> - The rate of heat transfer P (energy per unit time) is proportional to the temperature difference via conduction through a slab of material with ends in contact with two objects at different temperatures and is proportional to the temperature difference and the contact area A, and inversely proportional to the distance d between the ends.
> - Convection is heat transfer by the macroscopic movement of mass. Convection can be natural or forced, and generally transfers thermal energy faster than conduction.
> - Radiation is heat transfer through the emission or absorption of electromagnetic waves.
> - The rate of radiative heat transfer is proportional to the emissivity e. For a perfect blackbody, reflective body has , with real objects having values of e between 1 and 0.
> - The rate of heat emission depends on the surface area and the fourth power of the absolute temperature:

> [!pagefoot]
> [[89 Source Notes|← Source notes]] [[89 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
