---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Units and Conversions"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Formula and Data Sheet|Data Sheet]] [[Data Book|Data Book]] [[Engineering Data Sheet|Exam Sheet]] [[Compare Tables|Compare]] [[Glossary|Glossary]] [[Command Words|Command Words]] **Units**

# Units and Conversions
> [!lede]
> SI units, prefixes and the imperial conversions the FAA handbook and the SOLIDWORKS tutorials (IPS) use.

> [!sec] SI prefixes
> | Prefix | Symbol | Factor | | Prefix | Symbol | Factor |
> |---|---|---|---|---|---|---|
> | tera | T | 10¹² | | milli | m | 10⁻³ |
> | giga | G | 10⁹ | | micro | µ | 10⁻⁶ |
> | mega | M | 10⁶ | | nano | n | 10⁻⁹ |
> | kilo | k | 10³ | | pico | p | 10⁻¹² |

> [!sec]- Derived SI units
> | Quantity | Unit | In base units |
> |---|---|---|
> | Force | newton, N | kg·m/s² |
> | Pressure, stress | pascal, Pa | N/m² (1 MPa = 1 N/mm²) |
> | Energy, work | joule, J | N·m |
> | Power | watt, W | J/s |
> | Charge | coulomb, C | A·s |
> | Voltage | volt, V | W/A = J/C |
> | Resistance | ohm, Ω | V/A |
> | Capacitance | farad, F | C/V |
> | Inductance | henry, H | V·s/A |
> | Torque, moment | N·m | kg·m²/s² |
> | Angle | radian | 1 rev = 2π rad = 360° |

> [!sec]- Length, area, volume
> | From | To | Multiply by |
> |---|---|---|
> | inch | mm | 25.4 (exact) |
> | foot | m | 0.3048 |
> | mile (statute) | km | 1.609 |
> | nautical mile | km | 1.852 |
> | in² | mm² | 645.2 |
> | in³ | cm³ | 16.39 |
> | US gallon | litre | 3.785 |
> | cubic inch displacement (CID) | litre | 0.01639 |

> [!sec]- Force, pressure, stress
> | From | To | Multiply by |
> |---|---|---|
> | lbf | N | 4.448 |
> | kip (1000 lbf) | kN | 4.448 |
> | psi | kPa | 6.895 |
> | ksi | MPa | 6.895 |
> | inHg | kPa | 3.386 |
> | bar | kPa | 100 |
> | atm | kPa | 101.325 |

> [!sec]- Energy, power, speed, mass
> | From | To | Multiply by |
> |---|---|---|
> | horsepower (hp) | kW | 0.7457 (1 hp = 550 ft·lbf/s) |
> | ft·lbf | J | 1.356 |
> | BTU | kJ | 1.055 |
> | knot | m/s | 0.5144 |
> | mph | m/s | 0.4470 |
> | lb (mass) | kg | 0.4536 |
> | slug | kg | 14.59 |
> | rpm | rad/s | 2π/60 = 0.1047 |

> [!sec]- Temperature
> | Conversion | Formula |
> |---|---|
> | °C → K | K = °C + 273.15 |
> | °F → °C | °C = (°F − 32) × 5/9 |
> | °F → °R (Rankine) | °R = °F + 459.67 |

> [!sec]- SOLIDWORKS unit systems
> | System | Length | Mass | Time |
> |---|---|---|---|
> | MKS | metre | kilogram | second |
> | CGS | centimetre | gram | second |
> | MMGS (default) | millimetre | gram | second |
> | IPS | inch | pound | second |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
