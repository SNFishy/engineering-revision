---
cssclasses: ["oc-wide", "oc-site", "oc-datasheet"]
tags: ["oc/databook"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], ["Data Book", "Data Book"], [null, "Materials"]]})
```

> [!subnav]
> [[Data Book|Overview]] [[Constants and Units|Constants]] **Materials** [[Electrical Data|Electrical]] [[Components and Commands|Components]] [[Standard Atmosphere|Atmosphere]]

# Materials

> [!lede]
> Stiffness, density, strength and thermal properties of common engineering materials.

> [!about]- How this page works
> Values are rounded, typical textbook figures collected for revision. Real materials vary with grade, temperature and treatment: always use the value given in a question when there is one.

## Typical material properties
| Material | E (GPa) | Density (kg/m³) | Yield (MPa) | UTS (MPa) | α (×10⁻⁶/K) | k (W/m K) | Notes |
|---|---|---|---|---|---|---|---|
| Structural steel (S275) | 200 | 7850 | 275 | 430 | 12 | 50 | ductile, cheap, the default for frames and beams |
| High-strength steel (4340) | 205 | 7850 | 860 | 1000 | 12 | 44 | quenched and tempered alloy steel for shafts and gears |
| Stainless steel (304) | 193 | 8000 | 215 | 505 | 17 | 16 | corrosion-resistant austenitic steel |
| Grey cast iron | 110 | 7200 | 0 | 200 | 11 | 50 | good in compression and damping, brittle in tension |
| Aluminium alloy (6061-T6) | 69 | 2700 | 276 | 310 | 23 | 167 | light, easily extruded and machined |
| Aluminium alloy (2024-T3) | 73 | 2780 | 345 | 483 | 23 | 121 | aircraft skin alloy with good fatigue strength |
| Titanium alloy (Ti-6Al-4V) | 114 | 4430 | 880 | 950 | 9 | 7 | strong, light, hot-strength; used in compressor blades |
| Nickel superalloy (Inconel 718) | 200 | 8190 | 1030 | 1240 | 13 | 11 | keeps strength at turbine temperatures |
| Copper | 117 | 8960 | 70 | 220 | 17 | 400 | excellent electrical and thermal conductor |
| Brass | 100 | 8500 | 200 | 350 | 19 | 110 | easily machined copper–zinc alloy |
| Magnesium alloy (AZ31) | 45 | 1770 | 200 | 260 | 26 | 96 | lightest structural metal |
| Concrete (C30/37) | 33 | 2400 | 0 | 3 | 10 | 1.7 | strong in compression (30 MPa), weak in tension |
| Softwood timber (C24) | 11 | 420 | 0 | 24 | 5 | 0.12 | light, renewable, strength along the grain |
| CFRP (quasi-isotropic) | 70 | 1600 | 0 | 600 | 2 | 5 | carbon-fibre composite: very stiff and light |
| GFRP | 25 | 1900 | 0 | 300 | 12 | 0.3 | glass-fibre composite: cheap and tough |
| ABS plastic | 2.3 | 1050 | 40 | 44 | 90 | 0.17 | tough thermoplastic for moulded housings and 3D printing |
| Nylon (PA6) | 2.8 | 1140 | 70 | 80 | 80 | 0.25 | low-friction polymer for gears and bushes |
| PLA plastic | 3.5 | 1250 | 60 | 65 | 70 | 0.13 | easy 3D-printing polymer, brittle |
| Glass (soda-lime) | 70 | 2500 | 0 | 50 | 9 | 1.0 | brittle, transparent ceramic |
| Rubber (natural) | 0.05 | 920 | 0 | 25 | 200 | 0.13 | very low stiffness, huge elastic strain |

## Highest specific stiffness E/ρ
| Material | E/ρ (MJ/kg) |
|---|---|
| CFRP (quasi-isotropic) | 43.8 |
| Glass (soda-lime) | 28.0 |
| Aluminium alloy (2024-T3) | 26.3 |
| Softwood timber (C24) | 26.2 |
| High-strength steel (4340) | 26.1 |
| Titanium alloy (Ti-6Al-4V) | 25.7 |
| Aluminium alloy (6061-T6) | 25.6 |
| Structural steel (S275) | 25.5 |
| Magnesium alloy (AZ31) | 25.4 |
| Nickel superalloy (Inconel 718) | 24.4 |

> [!pagefoot]
> [[Data Book|← Data Book]] [[Look Up|Look Up]] [[00 Home|⌂ Home]]
