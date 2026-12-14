---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Data Book Home"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Formula and Data Sheet|Data Sheet]] **Data Book** [[Engineering Data Sheet|Exam Sheet]] [[Compare Tables|Compare]] [[Glossary|Glossary]] [[Command Words|Command Words]] [[Units and Conversions|Units]]

# Data Book
> [!lede]
> Constants and typical material properties for calculations. Typical values vary with grade and source: use the value printed in the question when one is given.

> [!sec] Physical constants
> | Constant | Value |
> |---|---|
> | Standard gravity g | 9.81 m/s² (32.2 ft/s²) |
> | Sea-level ISA pressure | 101.325 kPa = 29.92 inHg = 14.7 psi |
> | Sea-level ISA temperature | 15 °C = 288.15 K |
> | Sea-level ISA density | 1.225 kg/m³ |
> | ISA lapse rate | 6.5 °C per 1000 m (≈ 2 °C per 1000 ft) |
> | Gas constant for air R | 287 J/(kg·K) |
> | Ratio of specific heats γ (air) | 1.4 |
> | Elementary charge e | 1.602 × 10⁻¹⁹ C |
> | Permittivity of free space ε₀ | 8.854 × 10⁻¹² F/m |
> | Permeability of free space µ₀ | 4π × 10⁻⁷ H/m |

> [!sec]- Structural and mechanical materials (typical)
> | Material | E (GPa) | G (GPa) | ν | Yield (MPa) | UTS (MPa) | Density (kg/m³) | α (×10⁻⁶/°C) |
> |---|---|---|---|---|---|---|---|
> | Structural steel (S275/A36) | 200 | 77 | 0.30 | 250–275 | 400–550 | 7850 | 12 |
> | High-strength steel (A992) | 200 | 77 | 0.30 | 345 | 450 | 7850 | 12 |
> | Stainless steel 304 | 193 | 77 | 0.29 | 215 | 505 | 8000 | 17 |
> | Aluminium 6061-T6 | 69 | 26 | 0.33 | 276 | 310 | 2700 | 23 |
> | Aluminium 2024-T3 (aircraft) | 73 | 28 | 0.33 | 345 | 483 | 2780 | 23 |
> | Titanium Ti-6Al-4V | 114 | 44 | 0.34 | 880 | 950 | 4430 | 8.6 |
> | Concrete (C30) | 30 | — | 0.2 | f'c ≈ 30 (comp.) | ≈ 3 (tension) | 2400 | 10 |
> | Timber (softwood, along grain) | 10–12 | — | — | — | 40–80 | 500 | 4 |
> | ABS (3D printing) | 2.0 | — | 0.35 | 40 | 40 | 1050 | 90 |
> | PLA (3D printing) | 3.5 | — | 0.36 | 55 | 60 | 1240 | 70 |

> [!sec]- Electrical resistivity at 20 °C
> | Material | ρ (Ω·m) | Temperature coefficient α (/°C) |
> |---|---|---|
> | Silver | 1.59 × 10⁻⁸ | 0.0038 |
> | Copper | 1.68 × 10⁻⁸ | 0.0039 |
> | Gold | 2.44 × 10⁻⁸ | 0.0034 |
> | Aluminium | 2.65 × 10⁻⁸ | 0.0039 |
> | Tungsten | 5.6 × 10⁻⁸ | 0.0045 |
> | Iron | 9.7 × 10⁻⁸ | 0.0050 |
> | Nichrome | 1.10 × 10⁻⁶ | 0.0004 |
> | Carbon (graphite) | 3.5 × 10⁻⁵ | −0.0005 |

> [!sec]- Resistor colour code
> | Colour | Digit | Multiplier | Tolerance |
> |---|---|---|---|
> | Black | 0 | ×1 | |
> | Brown | 1 | ×10 | ±1% |
> | Red | 2 | ×100 | ±2% |
> | Orange | 3 | ×1k | |
> | Yellow | 4 | ×10k | |
> | Green | 5 | ×100k | ±0.5% |
> | Blue | 6 | ×1M | ±0.25% |
> | Violet | 7 | ×10M | ±0.1% |
> | Grey | 8 | | |
> | White | 9 | | |
> | Gold | | ×0.1 | ±5% |
> | Silver | | ×0.01 | ±10% |

> [!sec]- American Wire Gauge (copper)
> | AWG | Diameter (mm) | Ω per km |
> |---|---|---|
> | 10 | 2.59 | 3.28 |
> | 12 | 2.05 | 5.21 |
> | 14 | 1.63 | 8.28 |
> | 16 | 1.29 | 13.2 |
> | 18 | 1.02 | 20.9 |
> | 22 | 0.64 | 52.9 |

> [!sec]- Section properties
> | Section | Area A | I (centroidal) | Section modulus S |
> |---|---|---|---|
> | Rectangle b × h | bh | bh³/12 | bh²/6 |
> | Solid circle d | πd²/4 | πd⁴/64 | πd³/32 |
> | Hollow circle D, d | π(D² − d²)/4 | π(D⁴ − d⁴)/64 | π(D⁴ − d⁴)/(32D) |
> | Triangle b × h | bh/2 | bh³/36 | — |
> | Polar J, solid shaft | — | J = πd⁴/32 | — |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
