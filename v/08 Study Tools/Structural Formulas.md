---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Structural Formulas"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Formula and Data Sheet|Data Sheet]] [[Data Book|Data Book]] [[Engineering Data Sheet|Exam Sheet]] [[Compare Tables|Compare]] [[Glossary|Glossary]] [[Command Words|Command Words]] [[Units and Conversions|Units]]

# Structural Formulas
> [!lede]
> Beam, truss and column results from Rajan's chapters, ready to look up. Simply supported unless stated.

> [!sec] Standard beam cases
> | Case | Max moment | Max shear | Max deflection |
> |---|---|---|---|
> | Simply supported, UDL w | wL²/8 (mid) | wL/2 | 5wL⁴/384EI |
> | Simply supported, central P | PL/4 | P/2 | PL³/48EI |
> | Simply supported, P at a from A | Pab/L | Pb/L | — |
> | Cantilever, tip P | PL (wall) | P | PL³/3EI |
> | Cantilever, UDL w | wL²/2 (wall) | wL | wL⁴/8EI |
> | Fixed–fixed, UDL w | wL²/12 (ends), wL²/24 (mid) | wL/2 | wL⁴/384EI |
> | Fixed–fixed, central P | PL/8 (ends and mid) | P/2 | PL³/192EI |
> | Propped cantilever, UDL | wL²/8 (fixed end) | 5wL/8 | wL⁴/185EI |

> [!sec]- Stress and strain
> | Quantity | Formula |
> |---|---|
> | Axial stress / elongation | σ = P/A, δ = PL/AE |
> | Bending stress | σ = My/I = M/S |
> | Beam shear stress | τ = VQ/Ib (rectangle max 1.5V/A) |
> | Torsion | τ = Tr/J, φ = TL/GJ |
> | Thermal strain | ε = αΔT; restrained σ = EαΔT |
> | von Mises | √(σ₁² − σ₁σ₂ + σ₂²) |

> [!sec]- Columns
> | Quantity | Formula |
> |---|---|
> | Euler load | P_cr = π²EI/(KL)² |
> | Euler stress | σ_cr = π²E/(KL/r)² |
> | K values (theory) | pinned–pinned 1.0, fixed–free 2.0, fixed–pinned 0.7, fixed–fixed 0.5 |
> | Slenderness | KL/r with r = √(I/A) |

> [!sec]- Trusses and determinacy
> | Rule | Formula |
> |---|---|
> | Truss determinacy | m + r = 2j (determinate), > 2j indeterminate, < 2j unstable |
> | Beam/frame | degree = r − 3 (planar) |
> | Unit load (truss) | Δ = ΣNnL/AE |
> | Unit load (beam) | Δ = ∫Mm/EI dx |
> | Slope-deflection | M_AB = (2EI/L)(2θ_A + θ_B − 3ψ) + FEM_AB |
> | Fixed-end moments | UDL wL²/12; central P PL/8 |
> | Truss element force | N = (AE/L)[c(u₂−u₁) + s(v₂−v₁)] |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
