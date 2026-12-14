---
cssclasses: ["oc-wide", "oc-site", "oc-datasheet"]
tags: ["oc/databook"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], ["Data Book", "Data Book"], [null, "Electrical Data"]]})
```

> [!subnav]
> [[Data Book|Overview]] [[Constants and Units|Constants]] [[Materials|Materials]] **Electrical** [[Components and Commands|Components]] [[Standard Atmosphere|Atmosphere]]

# Electrical Data

> [!lede]
> Colour codes, resistivities, preferred values and the core circuit relations.

## Resistor colour code
| Colour | Digit | Multiplier |
|---|---|---|
| Black | 0 | ×10^0 |
| Brown | 1 | ×10^1 |
| Red | 2 | ×10^2 |
| Orange | 3 | ×10^3 |
| Yellow | 4 | ×10^4 |
| Green | 5 | ×10^5 |
| Blue | 6 | ×10^6 |
| Violet | 7 | ×10^7 |
| Grey | 8 | ×10^8 |
| White | 9 | ×10^9 |
| Gold | — | ×0.1 (tolerance ±5%) |
| Silver | — | ×0.01 (tolerance ±10%) |

## Resistivity at 20 °C
| Conductor | ρ (×10⁻⁸ Ω m) |
|---|---|
| Silver | 1.59 |
| Copper | 1.68 |
| Gold | 2.44 |
| Aluminium | 2.65 |
| Tungsten | 5.6 |
| Iron | 9.7 |
| Nichrome | 110 |

## E12 preferred values
10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 (times any power of ten).

## Key relations
| Relation | Formula |
|---|---|
| Ohm's law | $V = IR$ |
| Power | $P = IV = I^2R = V^2/R$ |
| Series | $R = R_1 + R_2 + \dots$ |
| Parallel | $1/R = 1/R_1 + 1/R_2 + \dots$ |
| Time constant | $\tau = RC$ or $L/R$ |
| Capacitor energy | $E = \tfrac12CV^2$ |

> [!pagefoot]
> [[Data Book|← Data Book]] [[Look Up|Look Up]] [[00 Home|⌂ Home]]
