---
cssclasses: ["oc-wide", "oc-site", "oc-datasheet"]
tags: ["oc/databook"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], ["Data Book", "Data Book"], [null, "Standard Atmosphere"]]})
```

> [!subnav]
> [[Data Book|Overview]] [[Constants and Units|Constants]] [[Materials|Materials]] [[Electrical Data|Electrical]] [[Components and Commands|Components]] **Atmosphere**

# Standard Atmosphere

> [!lede]
> Temperature, pressure and density with height, for engine and flight calculations.

## International Standard Atmosphere (troposphere)
| Altitude (m) | Altitude (ft) | T (°C) | p (kPa) | ρ (kg/m³) |
|---|---|---|---|---|
| 0 | 0 | 15.0 | 101.3 | 1.225 |
| 1,000 | 3,281 | 8.5 | 89.9 | 1.112 |
| 2,000 | 6,562 | 2.0 | 79.5 | 1.007 |
| 3,000 | 9,843 | -4.5 | 70.1 | 0.909 |
| 4,000 | 13,124 | -11.0 | 61.6 | 0.819 |
| 5,000 | 16,405 | -17.5 | 54.0 | 0.736 |
| 6,000 | 19,686 | -24.0 | 47.2 | 0.660 |
| 7,000 | 22,967 | -30.5 | 41.1 | 0.590 |
| 8,000 | 26,248 | -37.0 | 35.6 | 0.525 |
| 9,000 | 29,529 | -43.5 | 30.7 | 0.466 |
| 10,000 | 32,810 | -50.0 | 26.4 | 0.413 |
| 11,000 | 36,091 | -56.5 | 22.6 | 0.364 |

Computed from $T = 288.15 - 0.0065h$ and $p = 101.325\,(T/288.15)^{5.256}$ kPa, with $\rho = p/RT$.

> [!pagefoot]
> [[Data Book|← Data Book]] [[Look Up|Look Up]] [[00 Home|⌂ Home]]
