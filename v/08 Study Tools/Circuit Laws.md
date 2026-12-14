---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Circuit Laws"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Formula and Data Sheet|Data Sheet]] [[Data Book|Data Book]] [[Engineering Data Sheet|Exam Sheet]] [[Compare Tables|Compare]] [[Glossary|Glossary]] [[Command Words|Command Words]] [[Units and Conversions|Units]]

# Circuit Laws
> [!lede]
> The DC circuit rules from Lessons in Electric Circuits on one page, with when to use each.

> [!sec] Core laws
> | Law | Statement | Use |
> |---|---|---|
> | Ohm's law | V = IR | Any resistor |
> | Power | P = IV = I²R = V²/R | Heating, ratings |
> | Kirchhoff's voltage law | Σ voltage drops around a loop = 0 | Loop/mesh analysis |
> | Kirchhoff's current law | Σ currents into a node = 0 | Node analysis |
> | Series resistance | R = R₁ + R₂ + … | Same current |
> | Parallel resistance | 1/R = 1/R₁ + 1/R₂ + … | Same voltage |
> | Voltage divider | Vₖ = V Rₖ / ΣR | Series string |
> | Current divider | I₁ = I R₂/(R₁ + R₂) | Two parallel branches |
> | Resistivity | R = ρL/A | Wire resistance |
> | Temperature | R = R₀[1 + α(T − T₀)] | Hot wires |

> [!sec]- Network theorems
> | Method | Steps |
> |---|---|
> | Branch current | Assign currents, write KCL at nodes and KVL in loops, solve |
> | Mesh current | One current per mesh, KVL per mesh |
> | Node voltage | Choose reference node, KCL at others in terms of node voltages |
> | Superposition | Keep one source at a time (voltage sources shorted, current sources opened), add results |
> | Thévenin | V_Th = open-circuit voltage; R_Th = resistance with sources off |
> | Norton | I_N = short-circuit current; R_N = R_Th |
> | Millman | V = Σ(Vₖ/Rₖ) / Σ(1/Rₖ) for parallel branches |
> | Maximum power transfer | R_load = R_Th, P_max = V_Th²/(4R_Th) |
> | Δ–Y | R_Y = (R_a R_b)/(R_a + R_b + R_c) |

> [!sec]- Capacitors and inductors
> | | Capacitor | Inductor |
> |---|---|---|
> | Relation | i = C dv/dt | v = L di/dt |
> | Energy | ½CV² | ½LI² |
> | Series | 1/C = Σ1/Cₖ | L = ΣLₖ |
> | Parallel | C = ΣCₖ | 1/L = Σ1/Lₖ |
> | Time constant | τ = RC | τ = L/R |
> | Charging / build-up | v = V(1 − e^(−t/τ)) | i = I(1 − e^(−t/τ)) |
> | After 5τ | ≈ 99% complete | ≈ 99% complete |

> [!sec]- Meters
> | Meter | Connect | Range extension |
> |---|---|---|
> | Voltmeter | Parallel | Series multiplier R = V/I_fs − R_m |
> | Ammeter | Series | Parallel shunt R = I_fs R_m / (I − I_fs) |
> | Ohmmeter | De-energised circuit | — |
> | Wheatstone bridge | Balance when R₁/R₂ = R₃/R_x | Precise R |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
