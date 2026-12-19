---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Robot Kinematics"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Formula and Data Sheet|Data Sheet]] [[Data Book|Data Book]] [[Engineering Data Sheet|Exam Sheet]] [[Compare Tables|Compare]] [[Glossary|Glossary]] [[Command Words|Command Words]] [[Units and Conversions|Units]]

# Robot Kinematics
> [!lede]
> The key results from Modern Robotics on one page: frames, transforms, forward and inverse kinematics, Jacobians, dynamics and control.

> [!sec] Frames and transforms
> | Result | Formula |
> |---|---|
> | Rotation matrix | RᵀR = I, det R = 1, R⁻¹ = Rᵀ |
> | Composition | R_ac = R_ab R_bc, T_ac = T_ab T_bc |
> | Transform | T = [ [R, p], [0, 1]], T⁻¹ = [ [Rᵀ, −Rᵀp], [0, 1]] |
> | Rodrigues | e^{[ω̂]θ} = I + sinθ[ω̂] + (1 − cosθ)[ω̂]² |
> | Angular velocity | [ω_s] = ṘRᵀ, [ω_b] = RᵀṘ |
> | Twist / wrench | V = (ω, v), F = (m, f), power = VᵀF |
> | Revolute screw axis | S = (ω, −ω × q) |
> | Prismatic screw axis | S = (0, v̂) |

> [!sec]- Mobility and kinematics
> | Result | Formula |
> |---|---|
> | Grübler | dof = m(N − 1 − J) + Σfᵢ (m = 3 planar, 6 spatial) |
> | Space PoE | T(θ) = e^{[S₁]θ₁}…e^{[Sₙ]θₙ} M |
> | Body PoE | T(θ) = M e^{[B₁]θ₁}…e^{[Bₙ]θₙ} |
> | 2R FK | x = L₁c₁ + L₂c₁₂, y = L₁s₁ + L₂s₁₂ |
> | 2R IK | cosθ₂ = (x² + y² − L₁² − L₂²)/(2L₁L₂); θ₁ = atan2(y,x) − atan2(L₂s₂, L₁ + L₂c₂) |
> | Velocity | V = J(θ)θ̇ |
> | Statics | τ = JᵀF |
> | 2R singularity | det J = L₁L₂ sinθ₂ = 0 |
> | Newton–Raphson IK | θ ← θ + J†V_b |
> | Pseudoinverse | J† = Jᵀ(JJᵀ)⁻¹ |

> [!sec]- Dynamics, trajectories, control
> | Result | Formula |
> |---|---|
> | Dynamics | τ = M(θ)θ̈ + c(θ, θ̇) + g(θ) |
> | Lagrangian | ℒ = K − P; τ = d/dt(∂ℒ/∂θ̇) − ∂ℒ/∂θ |
> | Cubic time scaling | s = 3(t/T)² − 2(t/T)³, ṡ_max = 3/(2T) |
> | Quintic time scaling | s = 10τ³ − 15τ⁴ + 6τ⁵ |
> | PD error dynamics | ωₙ = √K_p, ζ = K_d/(2√K_p) |
> | Overshoot | M_p = e^(−πζ/√(1−ζ²)) |
> | Computed torque | τ = M̂(θ̈_d + K_pθ_e + K_dθ̇_e) + ĥ |
> | Diff drive | v = r(u_R + u_L)/2, ω = r(u_R − u_L)/(2d) |
> | Coulomb friction | |f_t| ≤ µf_n, cone half-angle tan⁻¹µ |

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
