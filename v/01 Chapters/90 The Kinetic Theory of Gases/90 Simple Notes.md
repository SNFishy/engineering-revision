---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 90
page: "simple"
field: "thermo"
tags: ["oc/ch90", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 90"]]})
```

> [!tabs]
> [[90 Source Notes|Source]] **Simple** [[90 Trainers|Trainers]] [[90 Derivations|Derivs]] [[90 Flashcards|Flashcards]] [[90 Practice Questions|Questions]] [[90 Exam Paper|Paper]] [[90 Definitions|Defs]] [[90 Equations|Eqns]] [[89 Simple Notes|◀ 89]] [[91 Simple Notes|91 ▶]]

# 90 · The Kinetic Theory of Gases (simple)

> [!lede]
> Notes for chapter 90 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 90, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 90, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 90})
```

> [!oneline] In one sentence
> An ideal gas obeys pV = nRT, and its pressure and temperature come from countless molecular collisions: temperature is a measure of the molecules' average kinetic energy.

## Key points
- **Ideal gas law**: pV = nRT = Nk_BT, with R = 8.314 J/(mol·K) and T in kelvin.
- **Gas laws**: Boyle (pV constant at fixed T), Charles (V/T constant at fixed p), and the combined law p₁V₁/T₁ = p₂V₂/T₂.
- **Kinetic theory**: pressure is the momentum transferred by molecules hitting the walls.
- **Average KE per molecule** = (3/2)k_BT. **rms speed** v_rms = √(3RT/M).
- **Heat capacities**: monatomic gas C_v = (3/2)R; diatomic C_v ≈ (5/2)R; and C_p = C_v + R.
- **Equipartition**: each degree of freedom carries ½k_BT on average.
- **Speeds are spread out** (the Maxwell–Boltzmann distribution); hotter gas has a wider, faster distribution.

## Explaining gases from particles
The **kinetic theory** explains the behaviour of gases by treating them as huge numbers of tiny particles in rapid random motion, colliding with each other and with the container walls. **Pressure** is the result of countless collisions pushing on the walls. **Temperature** is a measure of the particles' average kinetic energy. These simple ideas explain the gas laws.

## The ideal gas law
For an ideal gas, **pV = nRT**, where p is pressure, V is volume, n is the number of moles, R = 8.314 J/mol·K and T is the absolute temperature. An equivalent form per molecule is pV = NkT, with k the Boltzmann constant. Real gases behave ideally when they are at low pressure and well above their boiling point, which is true for air in most engineering situations.

*Worked example.* One mole of gas at 0 °C (273 K) and 1 atm (101,325 Pa) occupies V = nRT/p = 8.314 × 273 / 101,325 ≈ 0.0224 m³, or 22.4 litres.

## Pressure and molecular speed
Kinetic theory shows that the average kinetic energy of a gas molecule is (3/2)kT. This gives the **root-mean-square speed**: v_rms = √(3RT/M), where M is the molar mass in kg/mol. For nitrogen at room temperature this is about 510 m/s. Lighter molecules move faster at the same temperature, which is why hydrogen and helium escape from the atmosphere.

## Heat capacities of gases
Heating a gas at constant volume only raises the molecules' kinetic energy, but heating at constant pressure also lets the gas expand and do work. So the molar heat capacity at constant pressure is larger: C_p = C_v + R. The ratio γ = C_p/C_v (1.67 for monatomic gases, about 1.4 for air) appears in many engineering formulas, such as for adiabatic compression and the speed of sound.

## Distribution of speeds
Not all molecules move at the same speed. The **Maxwell–Boltzmann distribution** describes the spread: at higher temperatures, the curve shifts to higher speeds and spreads out. The fastest molecules are responsible for evaporation and for starting chemical reactions, which is why both speed up so much with temperature.

> [!summary]- Key points from the book
> - In a mixture of gases, each gas exerts a pressure equal to the total pressure times the fraction of the mixture that the gas makes up.
> - The mean free path (the average distance between collisions) and the mean free time of gas molecules are proportional to the temperature and inversely proportional to the molar density and the molecules’ cross-sectional area.
> - The ideal gas law relates the pressure and volume of a gas to the number of gas molecules and the temperature of the gas.
> - A mole of any substance has a number of molecules equal to the number of atoms in a 12-g sample of carbon-12. The number of molecules in a mole is called Avogadro’s number
> - A mole of any substance has a mass in grams numerically equal to its molecular mass in unified mass units, which can be determined from the periodic table of elements. The ideal gas law can also be written and solved in terms of the number of moles of gas:
> - Every degree of freedom of an ideal gas contributes per atom or molecule to its changes in internal energy.
> - Every degree of freedom contributes to its where n is the number of moles and R is the universal gas constant, molar heat capacity at constant volume
> - Degrees of freedom do not contribute if the temperature is too low to excite the minimum energy of the degree of freedom as given by quantum mechanics. Therefore, at ordinary temperatures, for monatomic gases, for diatomic gases, and for polyatomic gases.
> - The ideal gas law is generally valid at temperatures well above the boiling temperature.
> - The van der Waals equation of state for gases is valid closer to the boiling point than the ideal gas law.
> - Above the critical temperature and pressure for a given substance, the liquid phase does not exist, and the sample is “supercritical.”
> - The motion of individual molecules in a gas is random in magnitude and direction. However, a gas of many molecules has a predictable distribution of molecular speeds, known as the Maxwell-Boltzmann distribution.
> - The average and most probable velocities of molecules having the Maxwell-Boltzmann speed distribution, as well as the rms velocity, can be calculated from the temperature and molecular mass.
> - Kinetic theory is the atomic description of gases as well as liquids and solids. It models the properties of matter in terms of continuous random motion of molecules.
> - The ideal gas law can be expressed in terms of the mass of the gas’s molecules and the average of the molecular speed squared, instead of the temperature.
> - The temperature of gases is proportional to the

> [!pagefoot]
> [[90 Source Notes|← Source notes]] [[90 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
