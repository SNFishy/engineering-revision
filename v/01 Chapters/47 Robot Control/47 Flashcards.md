---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 47
page: "cards"
field: "robo"
tags: ["oc/ch47", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 47"]]})
```

> [!tabs]
> [[47 Source Notes|Source]] [[47 Simple Notes|Simple]] [[47 Trainers|Trainers]] [[47 Derivations|Derivs]] **Flashcards** [[47 Practice Questions|Questions]] [[47 Exam Paper|Paper]] [[47 Definitions|Defs]] [[47 Equations|Eqns]] [[46 Flashcards|◀ 46]] [[48 Flashcards|48 ▶]]

# 47 · Robot Control · Flashcards

> [!lede]
> 35 flashcards for chapter 47. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Error dynamics
#flashcards/oc/ch47/error-dynamics
Definition of joint error?::θ_e = θ_d − θ.
Second-order error dynamics?::θ̈_e + K_d θ̇_e + K_p θ_e = 0.
Natural frequency from gains?::ωₙ = √K_p.
Damping ratio from gains?::ζ = K_d/(2√K_p).
Critically damped ζ?::ζ = 1: fastest response with no overshoot.
Underdamped behaviour?::ζ < 1: overshoot and oscillation.
Overdamped behaviour?::ζ > 1: slow with no overshoot.
Percentage overshoot formula?::M_p = exp(−πζ/√(1 − ζ²)).
2% settling time approximation?::t_s ≈ 4/(ζωₙ).
K_d for critical damping given K_p?::K_d = 2√K_p.

## Motion control
#flashcards/oc/ch47/motion-control
PID control law?::τ = K_p θ_e + K_i ∫θ_e dt + K_d θ̇_e.
Purpose of integral action?::Remove steady-state error (e.g. from gravity).
Risk of high integral gain?::Overshoot, oscillation, integrator windup.
Computed torque control?::Use the dynamic model to cancel nonlinear dynamics, giving linear error dynamics.
Gravity compensation control law?::τ = K_p θ_e + K_d θ̇_e + ĝ(θ).
Velocity-input motion control law?::θ̇ = θ̇_d + K_p θ_e (feedforward + feedback).

## Contact control
#flashcards/oc/ch47/contact-control
Force control law?::τ = Jᵀ(F_d + K_fp F_e + K_fi ∫F_e) + ĝ.
What is hybrid motion–force control?::Control force in constrained directions and motion in free directions.
Example of hybrid control?::Wiping a table: force normal to it, motion along it.
What is impedance control?::Make the end-effector behave like a chosen mass–spring–damper.
Impedance vs admittance control?::Impedance: measure motion, command force. Admittance: measure force, command motion.
What is a series elastic actuator?::An actuator with a spring in series whose deflection measures torque.

## Definitions
#flashcards/oc/ch47/definitions
Define: Error dynamics::Differential equation governing how tracking error evolves.
Define: Damping ratio::ζ, describing how oscillatory a second-order response is.
Define: Critical damping::ζ = 1, the fastest non-overshooting response.
Define: PID control::Feedback using proportional, integral and derivative terms of error.
Define: Computed torque control::Model-based control cancelling robot dynamics.
Define: Hybrid motion–force control::Controlling force and motion in complementary directions.
Define: Impedance control::Regulating the dynamic relation between motion and contact force.
Define: Steady-state error::Error remaining after transients die out.

## Equations
#flashcards/oc/ch47/equations
Write the equation: Second-order error dynamics::$$\ddot\theta_e + K_d\dot\theta_e + K_p\theta_e = 0,\quad \omega_n = \sqrt{K_p},\quad \zeta = \frac{K_d}{2\sqrt{K_p}}$$
Write the equation: Overshoot and settling::$$M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}},\quad t_s \approx \frac{4}{\zeta\omega_n}$$
Write the equation: PID::$$\tau = K_p\theta_e + K_i\int\theta_e\,dt + K_d\dot\theta_e$$
Write the equation: Computed torque::$$\tau = \hat M(\theta)\left(\ddot\theta_d + K_p\theta_e + K_d\dot\theta_e\right) + \hat h(\theta,\dot\theta)$$
Write the equation: Impedance::$$M\ddot x + B\dot x + Kx = f_{ext}$$

> [!pagefoot]
> [[47 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
