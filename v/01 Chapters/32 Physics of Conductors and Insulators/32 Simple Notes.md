---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 32
page: "simple"
field: "elec"
tags: ["oc/ch32", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 32"]]})
```

> [!tabs]
> [[32 Source Notes|Source]] **Simple** [[32 Trainers|Trainers]] [[32 Derivations|Derivs]] [[32 Flashcards|Flashcards]] [[32 Practice Questions|Questions]] [[32 Exam Paper|Paper]] [[32 Definitions|Defs]] [[32 Equations|Eqns]] [[31 Simple Notes|◀ 31]] [[33 Simple Notes|33 ▶]]

# 32 · Physics of Conductors and Insulators (simple)

> [!lede]
> Notes for chapter 32 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 32, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 32, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 32})
```

> [!oneline] In one sentence
> A conductor's resistance depends on its material (resistivity), length, cross-section and temperature; its safe current (ampacity) is limited by heating, fuses protect it, and every insulator eventually breaks down if the voltage gets high enough.

## Conductor size (12.2)
- Thicker wire has lower resistance. Wire is sized by gauge (AWG, where a **smaller** number means thicker wire) or by cross-sectional area (mm²).
- In AWG every 3 gauges halves or doubles the area; area is often given in circular mils (diameter in mils, squared).

## Ampacity (12.3)
- [[32 Definitions#Ampacity|Ampacity]] is the current a conductor can carry continuously without overheating its insulation. It depends on size, insulation temperature rating, bundling and air flow, not on voltage.

## Fuses (12.4)
- A [[32 Definitions#Fuse|fuse]] is a deliberate weak link that melts when current exceeds its rating, protecting the **wiring** from overheating. It goes in series, in the live (hot) conductor.
- Fuses have a voltage rating (to break the arc), a current rating and a speed (fast/slow-blow). Circuit breakers do the same job and can be reset.

## Specific resistance (12.5)
- [[32 Definitions#Resistivity|Resistivity]] ρ is a material property: $R = \rho \dfrac{L}{A}$. Copper ≈ $1.68\times10^{-8}$ Ω·m, aluminium ≈ $2.65\times10^{-8}$ Ω·m.
- Doubling length doubles R; doubling area halves R.

## Temperature coefficient (12.6)
- Most metals increase in resistance with temperature: $R_T = R_{ref}[1 + \alpha(T - T_{ref})]$. Copper α ≈ 0.004 /°C.
- Carbon, semiconductors and NTC thermistors have negative α (resistance falls as they warm).

## Superconductivity (12.7)
- Some materials have zero resistance below a critical temperature. Currents can circulate without loss; uses include MRI magnets.

## Insulator breakdown (12.8)
- Every insulator has a [[32 Definitions#Dielectric strength|dielectric strength]] (kV per mm). Above it, the insulator ionises and conducts (arcs). Air breaks down at about 3 kV/mm.

## Why some materials conduct
Whether a material conducts depends on how freely its electrons can move. In metals, the outer electrons form a "sea" that can drift through the whole material, so metals conduct well. In insulators, electrons are tightly bound to their atoms and only a tiny current can flow. Semiconductors such as silicon sit in between, and their conductivity can be controlled precisely, which is the basis of all modern electronics.

## Resistance of a wire
The resistance of a conductor depends on its material, its length and its cross-sectional area: **R = ρL/A**. Here ρ is the **resistivity**, a property of the material (about 1.7 × 10⁻⁸ Ω·m for copper). Doubling the length doubles the resistance; doubling the area halves it.

*Worked example.* A 100 m copper cable with a cross-section of 2.5 mm² (2.5 × 10⁻⁶ m²) has R = 1.7 × 10⁻⁸ × 100 / 2.5 × 10⁻⁶ ≈ 0.68 Ω. Carrying 20 A, it drops about 13.6 V and turns 272 W into heat, which is why long cable runs need larger cables.

## Wire sizes and ampacity
Wire is sold in standard sizes, given as cross-sectional area in mm² or as American Wire Gauge (where a *smaller* gauge number means a *thicker* wire). Each size has an **ampacity**, the current it can carry continuously without overheating its insulation. Ampacity depends on the insulation's temperature rating and how well the cable can lose heat: bundled cables in a hot conduit must be derated.

## Temperature and resistance
The resistance of metals rises with temperature, roughly in proportion: R = R₀(1 + αΔT), where α is the **temperature coefficient**. This is why a lamp filament has a much lower resistance when cold and why platinum resistance thermometers can measure temperature. Some materials (like carbon and many semiconductors) have a negative coefficient, so their resistance falls as they warm.

## Superconductors and insulator breakdown
At very low temperatures some materials become **superconductors** with zero resistance, used in MRI magnets. At the other extreme, every insulator has a **dielectric strength**: if the voltage across it is high enough, it breaks down and conducts, often permanently damaging it. Insulation ratings tell you the maximum voltage a cable or component can safely withstand.

> [!mistake] Common mistakes
> - Thinking a higher AWG number is a thicker wire. It is thinner.
> - Saying a fuse protects the appliance. It protects the wiring (and prevents fires).
> - Forgetting to convert mm² to m² (×10⁻⁶) in $R = \rho L/A$.

> [!summary]- Key points from the book
> - Electrical conductivity of a material is determined by the configuration of electrons in that materials atoms and molecules (groups of bonded atoms).
> - All normal conductors possess resistance to some degree.
> - Electrons flowing through a conductor with (any) resistance will produce some amount of voltage drop across the length of that conductor.
> - Electrons flow through large-diameter wires easier than small-diameter wires, due to the greater cross-sectional area they have in which to move.
> - Rather than measure small wire sizes in inches, the unit of ”mil” (1/1000 of an inch) is often employed.
> - The cross-sectional area of a wire can be expressed in terms of square units (square inches or square mils), circular mils, or ”gauge” scale.
> - Calculating square-unit wire area for a circular wire involves the circle area formula:
> - Wire resistance creates heat in operating circuits. This heat is a potential fire ignition hazard.
> - Skinny wires have a lower allowable current (”ampacity”) than fat wires, due to their greater resistance per unit length, and consequently greater heat generation per unit current.
> - The National Electrical Code (NEC) specifies ampacities for power wiring based on allowable insulation temperature and wire application.
> - A fuse is a small, thin conductor designed to melt and separate into two pieces for the purpose of breaking a circuit in the event of excessive current.
> - A circuit breaker is a specially designed switch that automatically opens to interrupt circuit current in the event of an overcurrent condition. They can be ”tripped” (opened) thermally, by magnetic fields, or by external devices called ”protective relays,” depending on the design of breaker, its size, and the application.
> - Fuses are primarily rated in terms of maximum current, but are also rated in terms of how much voltage drop they will safely withstand after interrupting a circuit.
> - Fuses can be designed to blow fast, slow, or anywhere in between for the same maximum level of current.
> - The best place to install a fuse in a grounded power system is on the ungrounded conductor path to the load. That way, when the fuse blows there will only be the grounded (safe) conductor still connected to the load, making it safer for people to be around.
> - Conductor resistance increases with increased length and decreases with increased crosssectional area, all other factors being equal.
> - Specific Resistance (”ρ”) is a property of any conductive material, a figure used to determine the end-to-end resistance of a conductor given length and area in this formula: R = ρl/A
> - Specific resistance for materials are given in units of Ω-cmil/ft or Ω-meters (metric). Conversion factor between these two units is 1.66243 x 10−9 Ω-meters per Ω-cmil/ft, or 1.66243 x 10−7 Ω-cm per Ω-cmil/ft.
> - If wiring voltage drop in a circuit is critical, exact resistance calculations for the wires must be made before wire size is chosen.
> - Most conductive materials change specific resistance with changes in temperature. This is why figures of specific resistance are always specified at a standard temperature (usually 20o or 25o Celsius).
> - The resistance-change factor per degree Celsius of temperature change is called the temperature coefficient of resistance. This factor is represented by the Greek lower-case letter ”alpha” (α).
> - A positive coefficient for a material means that its resistance increases with an increase in temperature. Pure metals typically have positive temperature coefficients of resistance. Coefficients approaching zero can be obtained by alloying certain metals.
> - A negative coefficient for a material means that its resistance decreases with an increase in temperature. Semiconductor materials (carbon, silicon, germanium) typically have negative temperature coefficients of resistance.
> - The formula used to determine the resistance of a conductor at some temperature other than what is specified in a resistance table is as follows:
> - Superconductors are materials which have absolutely zero electrical resistance.
> - All presently known superconductive materials need to be cooled far below ambient temperature to superconduct. The maximum temperature at which they do so is called the transition temperature.
> - With a high enough applied voltage, electrons can be freed from the atoms of insulating materials, resulting in current through that material.
> - The minimum voltage required to ”violate” an insulator by forcing current through it is called the breakdown voltage, or dielectric strength.
> - The thicker a piece of insulating material, the higher the breakdown voltage, all other factors being equal.
> - Specific dielectric strength is typically rated in one of two equivalent units: volts per mil, or kilovolts per inch.

> [!pagefoot]
> [[32 Source Notes|← Source notes]] [[32 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
