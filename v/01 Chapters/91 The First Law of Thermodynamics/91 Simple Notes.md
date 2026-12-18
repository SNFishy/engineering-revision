---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 91
page: "simple"
field: "thermo"
tags: ["oc/ch91", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 91"]]})
```

> [!tabs]
> [[91 Source Notes|Source]] **Simple** [[91 Trainers|Trainers]] [[91 Derivations|Derivs]] [[91 Flashcards|Flashcards]] [[91 Practice Questions|Questions]] [[91 Exam Paper|Paper]] [[91 Definitions|Defs]] [[91 Equations|Eqns]] [[90 Simple Notes|◀ 90]] [[92 Simple Notes|92 ▶]]

# 91 · The First Law of Thermodynamics (simple)

> [!lede]
> Notes for chapter 91 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 91, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 91, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 91})
```

> [!oneline] In one sentence
> The first law, ΔU = Q − W, is energy conservation for thermal systems, and each standard process (isobaric, isochoric, isothermal, adiabatic) is a special case.

## Key points
- **Sign convention** here: Q is heat added to the system, W is work done *by* the system.
- **Work** = area under the p–V curve: W = ∫p dV.
- **Isobaric** (constant p): W = pΔV.
- **Isochoric** (constant V): W = 0, so ΔU = Q.
- **Isothermal** (constant T, ideal gas): ΔU = 0, so Q = W = nRT ln(V₂/V₁).
- **Adiabatic** (Q = 0): ΔU = −W, and pV^γ = constant with γ = C_p/C_v.
- **Cycles**: ΔU = 0 over a full cycle, so the net work equals the net heat. It is the area enclosed by the loop.
- Internal energy is a **state function**; heat and work depend on the path.

## Energy is conserved
The **first law of thermodynamics** is the law of conservation of energy applied to heat and work: ΔU = Q − W. The change in a system's **internal energy** equals the heat added to it minus the work it does on its surroundings. (Some books use +W for work done *on* the system; check the convention in use.) Engines, refrigerators and power plants are all analysed by keeping track of these energy flows.

## Work done by a gas
When a gas expands against a piston, it does work W = ∫p dV, which is the area under the process curve on a **p–V diagram**. At constant pressure this is simply W = pΔV. Compressing a gas requires work to be done on it.

## Common processes
- **Isobaric** (constant pressure): W = pΔV; heat goes into both internal energy and work.
- **Isochoric** (constant volume): W = 0, so all the heat changes the internal energy.
- **Isothermal** (constant temperature): for an ideal gas ΔU = 0, so Q = W = nRT ln(V₂/V₁).
- **Adiabatic** (no heat transfer): Q = 0, so the work comes entirely from internal energy. The gas cools as it expands and heats as it is compressed, following pV^γ = constant. A diesel engine ignites fuel using the heat of rapid adiabatic compression.

*Worked example.* A gas absorbs 500 J of heat and does 200 J of work on a piston. Its internal energy rises by 500 − 200 = 300 J.

## Cycles
In a **cycle**, the system returns to its starting state, so ΔU = 0 and the net heat in equals the net work out. The work per cycle is the area enclosed on the p–V diagram. Heat engines run on cycles: taking heat from a hot source, converting part of it into work, and rejecting the rest. The first law says you can't get more work out than the heat you put in.

## Internal energy of an ideal gas
For an ideal gas, internal energy depends only on temperature: ΔU = nC_vΔT, whatever the process. This is extremely useful: once you know the start and end temperatures, you know ΔU, and then the first law gives the heat or work.

> [!summary]- Key points from the book
> - A general equation of state for a closed system has the form with an ideal gas as an illustrative example.
> - A thermodynamic system, its boundary, and its surroundings must be defined with all the roles of the components fully explained before we can analyze a situation.
> - Thermal equilibrium is reached with two objects if a third object is in thermal equilibrium with the other two separately.
> - Positive (negative) work is done by a thermodynamic system when it expands (contracts) under an external pressure.
> - Heat is the energy transferred between two objects (or two parts of a system) because of a temperature difference.
> - Internal energy of a thermodynamic system is its total mechanical energy.
> - There are several types of thermodynamic processes, including (a) isothermal, where the system’s temperature is constant; (b) adiabatic, where no heat is exchanged by the system; (c) isobaric, where the system’s pressure is constant; and (d) isochoric, where the system’s volume is constant.
> - As a consequence of the first law of thermodymanics, here is a summary of the thermodymaic processes: (a) isothermal:
> - The internal energy of a thermodynamic system is a function of state and thus is unique for every equilibrium state of the system.
> - The increase in the internal energy of the thermodynamic system is given by the heat added to the system less the work done by the system in any thermodynamics process.
> - For an ideal gas, the molar capacity at constant pressure is given by
> - The thermal behavior of a system is described in terms of thermodynamic variables. For an ideal gas, these variables are pressure, volume, temperature, and number of molecules or moles of the gas.
> - For systems in thermodynamic equilibrium, the thermodynamic variables are related by an equation of state.
> - A heat reservoir is so large that when it exchanges heat with other systems, its temperature does not change.
> - A quasi-static process takes place so slowly that the system involved is always in thermodynamic equilibrium.
> - A reversible process is one that can be made to retrace its path and both the temperature and pressure are uniform throughout the system.
> - A real gas has a specific heat close to but a little bit higher than that of the corresponding ideal gas with
> - A quasi-static adiabatic expansion of an ideal gas produces a steeper pV curve than that of the corresponding isotherm.
> - A realistic expansion can be adiabatic but rarely quasi-static.

> [!pagefoot]
> [[91 Source Notes|← Source notes]] [[91 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
