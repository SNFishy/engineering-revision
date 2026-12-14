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
> Short notes for chapter 32: the key ideas in plain words, then the common mistakes.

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

> [!mistake] Common mistakes
> - Thinking a higher AWG number is a thicker wire. It is thinner.
> - Saying a fuse protects the appliance. It protects the wiring (and prevents fires).
> - Forgetting to convert mm² to m² (×10⁻⁶) in $R = \rho L/A$.

> [!pagefoot]
> [[32 Source Notes|← Source notes]] [[32 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
