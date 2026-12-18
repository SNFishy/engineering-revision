---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Compare Tables"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Formula and Data Sheet|Data Sheet]] [[Data Book|Data Book]] [[Engineering Data Sheet|Exam Sheet]] **Compare** [[Glossary|Glossary]] [[Command Words|Command Words]] [[Units and Conversions|Units]]

# Compare Tables
> [!lede]
> Side-by-side tables for the pairs that get mixed up across the branches. Each starts with the key difference, then the table, the usual mix-ups and a quick check.

> [!sec]- ✈️ Reciprocating engine vs gas turbine
> **Key difference:** a piston engine works in separate strokes in one cylinder (intermittent combustion); a gas turbine does each process continuously in its own section.
>
> | | Reciprocating (Otto) | Gas turbine (Brayton) |
> |---|---|---|
> | Cycle | Intake, compression, power, exhaust strokes | Intake, compressor, combustor, turbine, exhaust |
> | Combustion | Intermittent, constant volume | Continuous, constant pressure |
> | Power/weight | Lower | Much higher |
> | Best at | Low altitude, low speed, small aircraft | High power, high altitude and speed |
> | Fuel | Avgas (100LL) | Jet A / Jet A-1 kerosene |
>
> **Mix-up:** "constant pressure" belongs to the Brayton cycle, not the Otto cycle.
> **Check:** Which engine type has a combustion section that burns continuously? *Gas turbine.*

> [!sec]- ✈️ Turbojet vs turbofan vs turboprop vs turboshaft
> **Key difference:** where the useful output goes — all jet, mostly fan air, a propeller, or a shaft.
>
> | | Turbojet | Turbofan | Turboprop | Turboshaft |
> |---|---|---|---|---|
> | Output | Jet thrust | Fan bypass + core jet | Propeller via gearbox | Shaft power (rotor, APU) |
> | Bypass ratio | 0 | 1–12+ | very high (prop) | n/a |
> | Efficient speed | Supersonic | High subsonic | < ~400 kn | Helicopters |
> | Noise | Very loud | Quieter | Moderate | Moderate |
>
> **Check:** Which type powers most helicopters? *Turboshaft.*

> [!sec]- ✈️ Magneto vs battery ignition
> | | Magneto | Battery ignition |
> |---|---|---|
> | Power source | Self-generating (rotating magnet) | Aircraft electrical system |
> | Failure of electrics | Keeps running | Engine stops |
> | Switch off by | Grounding the P-lead | Opening circuit |
> | Safety | Live if P-lead broken | — |
>
> **Mix-up:** switching magnetos "OFF" grounds them; a broken P-lead means a hot (live) magneto.

> [!sec]- ✈️ Fixed-pitch vs constant-speed propeller
> | | Fixed-pitch | Constant-speed |
> |---|---|---|
> | Blade angle | Set at manufacture | Varied by governor |
> | Efficiency | Best at one speed | High across the range |
> | Controls | Throttle only | Throttle + prop lever (rpm) |
> | Low pitch used for | — | Take-off (high rpm) |
>
> **Check:** What keeps rpm constant in a constant-speed prop? *The governor (flyweights and pilot valve).*

> [!sec]- 🏗️ Statically determinate vs indeterminate
> | | Determinate | Indeterminate |
> |---|---|---|
> | Solve with | Equilibrium only | Equilibrium + compatibility |
> | Beam test | r = 3 | r > 3 (degree r − 3) |
> | Truss test | m + r = 2j | m + r > 2j |
> | Support settlement | No stresses | Causes stresses |
> | Redundancy | None | Load can redistribute |

> [!sec]- 🏗️ Force method vs slope-deflection (displacement) method
> | | Force (flexibility) | Slope-deflection / stiffness |
> |---|---|---|
> | Unknowns | Redundant forces | Joint displacements/rotations |
> | Equations | Compatibility | Equilibrium |
> | Coefficients | Flexibility fᵢⱼ | Stiffness (4EI/L, 2EI/L…) |
> | Suited to computers | Less | Yes (direct stiffness) |

> [!sec]- 🏗️ LRFD vs ASD
> | | LRFD | ASD |
> |---|---|---|
> | Loads | Factored (e.g. 1.2D + 1.6L) | Service (unfactored) |
> | Resistance | φRₙ | Rₙ/Ω (allowable stress) |
> | Safety | Separate load and resistance factors | One factor of safety |
> | Consistency | More uniform reliability | Simpler |

> [!sec]- 🏗️ Tresca vs von Mises
> | | Tresca (max shear) | von Mises (distortion energy) |
> |---|---|---|
> | Criterion | τmax = σY/2 | σvm = √(σ₁² − σ₁σ₂ + σ₂²) = σY |
> | Shape (plane stress) | Hexagon | Ellipse |
> | Conservatism | More conservative | Closer to test data |
> | Material | Ductile | Ductile |

> [!sec]- ⚡ Series vs parallel circuits
> **Key difference:** series shares current; parallel shares voltage.
>
> | | Series | Parallel |
> |---|---|---|
> | Current | Same everywhere | Divides between branches |
> | Voltage | Divides (Vₖ = I Rₖ) | Same across each branch |
> | Total resistance | R₁ + R₂ + … (larger than any) | 1/(1/R₁ + 1/R₂ + …) (smaller than any) |
> | One open | All stop | Others keep working |
> | Divider rule | Voltage divider | Current divider |
>
> **Check:** Two 10 Ω in parallel? *5 Ω.*

> [!sec]- ⚡ Voltmeter vs ammeter vs ohmmeter
> | | Voltmeter | Ammeter | Ohmmeter |
> |---|---|---|---|
> | Connected | In parallel | In series | Across de-energised part |
> | Ideal resistance | Infinite | Zero | — |
> | Mistake | — | Across a source = short | Using on live circuit |

> [!sec]- ⚡ Thévenin vs Norton
> | | Thévenin | Norton |
> |---|---|---|
> | Equivalent | V_Th in series with R_Th | I_N in parallel with R_N |
> | Find source | Open-circuit voltage | Short-circuit current |
> | Resistance | R_Th = R_N (sources off) | same |
> | Convert | V_Th = I_N R_N | I_N = V_Th / R_Th |

> [!sec]- ⚡ Capacitor vs inductor (DC)
> | | Capacitor | Inductor |
> |---|---|---|
> | Stores energy in | Electric field, ½CV² | Magnetic field, ½LI² |
> | Opposes change in | Voltage | Current |
> | Time constant | τ = RC | τ = L/R |
> | Steady DC | Open circuit | Short circuit |
> | Instant switch-on | Acts like short | Acts like open |

> [!sec]- 🤖 Forward vs inverse kinematics
> | | Forward | Inverse |
> |---|---|---|
> | Input → output | Joint angles → pose | Pose → joint angles |
> | Solutions (serial arm) | Always one | 0, 1, several or ∞ |
> | Method | PoE: e^{[S₁]θ₁}…M | Analytic (atan2) or Newton–Raphson |
> | Parallel robots | Hard | Easy |

> [!sec]- 🤖 Space vs body frame
> | | Space frame {s} | Body frame {b} |
> |---|---|---|
> | Fixed to | Ground | End-effector |
> | PoE | T = e^{[S₁]θ₁}…e^{[Sₙ]θₙ}M | T = M e^{[B₁]θ₁}…e^{[Bₙ]θₙ} |
> | Angular velocity | [ωs] = ṘRᵀ | [ωb] = RᵀṘ |
> | Multiply rotation | Pre-multiply | Post-multiply |

> [!sec]- 🤖 Holonomic vs nonholonomic
> | | Holonomic | Nonholonomic |
> |---|---|---|
> | Constrains | Configuration | Velocity only |
> | C-space dimension | Reduced | Not reduced |
> | Example | Loop closure, four-bar | Car, rolling disc, diff-drive |

> [!sec]- 🤖 RRT vs PRM vs A*
> | | A* (grid) | RRT | PRM |
> |---|---|---|---|
> | Completeness | Resolution | Probabilistic | Probabilistic |
> | Optimal | Yes (admissible h) | No (RRT*: asymptotically) | Depends on search |
> | Queries | Single | Single | Many |
> | Dimension | Low | High | High |

> [!sec]- 🤖 Form vs force closure
> | | Form closure | Force closure |
> |---|---|---|
> | Needs friction | No | Yes |
> | Planar contacts | ≥ 4 | 2 (if line inside both cones) |
> | Spatial contacts | ≥ 7 | ≥ 3–4 frictional |
> | Implication | Form ⇒ force | Force ⇏ form |

> [!sec]- 📐 Extrude vs revolve vs sweep vs loft
> | | Extrude | Revolve | Sweep | Loft |
> |---|---|---|---|---|
> | Inputs | Profile + direction | Profile + axis | Profile + path | 2+ profiles (+ guides) |
> | Typical part | Brackets, plates | Shafts, pulleys | Tubes, springs, handles | Ducts, bottles |
> | Cut version | Extruded Cut | Revolved Cut | Swept Cut | Lofted Cut |

> [!sec]- 📐 Bottom-up vs top-down assembly
> | | Bottom-up | Top-down |
> |---|---|---|
> | Parts made | Separately | Inside the assembly |
> | References | Local to part | Other components |
> | Updates | Manual | Automatic with assembly |
> | Risk | Poor fit | Broken/circular references |

> [!sec]- 📐 Solid vs surface modelling
> | | Solid | Surface |
> |---|---|---|
> | Has volume | Yes | No (zero thickness) |
> | Good for | Prismatic parts | Freeform shapes |
> | To make a part | Directly | Knit + Thicken |

> [!sec]- 📐 Appearance vs material
> | | Appearance | Material |
> |---|---|---|
> | Changes | Colour, texture, gloss | Density, E, yield, etc. |
> | Affects mass properties | No | Yes |
> | Shown in BOM | No | Yes (via custom property) |

> [!sec]- 📐 Fillet vs chamfer
> | | Fillet | Chamfer |
> |---|---|---|
> | Edge shape | Rounded (radius) | Bevelled (distance × angle) |
> | Used for | Stress relief, moulded parts | Lead-ins, deburring, machined parts |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
