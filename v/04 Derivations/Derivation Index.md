---
cssclasses: ["oc-wide", "oc-site"]
tags: ["oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Derivation Index"]]})
```

> [!subnav]
> [[Chapters|Overview]] [[All Definitions|Definitions]] [[All Equations|Equations]] **Derivations**

# Derivation Index

> [!lede]
> All 53 derivations and modelling methods, chapter by chapter. Practise them in [[Build the Derivation]].

## Chapter 1 · Aircraft Engines

- [[01 Derivations#PLANK indicated horsepower|PLANK indicated horsepower]] → $\text{ihp} = \dfrac{PLANK}{33\,000}$
- [[01 Derivations#Turbine thrust from momentum|Turbine thrust from momentum]] → $F = \dfrac{W_a}{g}(V_2 - V_1)$

## Chapter 2 · Engine Fuel and Fuel Metering Systems

- [[02 Derivations#Why fuel flows from a carburettor|Why fuel flows from a carburettor]] → Fuel flow rises with airflow, keeping the mixture roughly constant

## Chapter 3 · Induction and Exhaust Systems

- [[03 Derivations#How a turbocharger restores power|How a turbocharger restores power]] → Sea-level manifold pressure up to the critical altitude

## Chapter 4 · Engine Ignition and Electrical Systems

- [[04 Derivations#How a magneto makes a spark|How a magneto makes a spark]] → A spark of about 20 kV at the plug

## Chapter 5 · Engine Starting Systems

- [[05 Derivations#Turbine start sequence logic|Turbine start sequence logic]] → The engine accelerates on its own to idle

## Chapter 6 · Lubrication and Cooling Systems

- [[06 Derivations#Heat carried away by the oil|Heat carried away by the oil]] → $\dot Q = \dot m c (T_{out} - T_{in})$

## Chapter 7 · Propellers

- [[07 Derivations#Propeller efficiency|Propeller efficiency]] → $\eta = \dfrac{TV}{P}$
- [[07 Derivations#Geometric pitch from blade angle|Geometric pitch from blade angle]] → Geometric pitch $= 2\pi r\tan\beta$

## Chapter 13 · Equilibrium, Determinacy and Statically Determinate Structures

- [[13 Derivations#Maximum moment in a simply supported beam with a UDL|Maximum moment in a simply supported beam with a UDL]] → $M_{max} = \dfrac{wL^2}{8}$
- [[13 Derivations#Truss determinacy count|Truss determinacy count]] → Determinate when $m + r = 2j$

## Chapter 14 · Structural Design Fundamentals: Materials, Stresses and Loads

- [[14 Derivations#Bending stress in a beam|Bending stress in a beam]] → $\sigma = \dfrac{My}{I}$
- [[14 Derivations#Euler buckling load of a pinned column|Euler buckling load of a pinned column]] → $P_{cr} = \dfrac{\pi^2 EI}{L^2}$

## Chapter 15 · Deflections and Energy Methods

- [[15 Derivations#Cantilever tip deflection under a point load|Cantilever tip deflection under a point load]] → $\delta_{tip} = \dfrac{PL^3}{3EI}$
- [[15 Derivations#Unit load method for a truss|Unit load method for a truss]] → $\Delta = \sum \dfrac{NnL}{AE}$

## Chapter 16 · Statically Indeterminate Structures: Force and Slope-Deflection Methods

- [[16 Derivations#Propped cantilever by the force method|Propped cantilever by the force method]] → $R = \dfrac{3wL}{8}$

## Chapter 17 · Matrix Structural Analysis and the Finite Element Method

- [[17 Derivations#Truss member force from nodal displacements|Truss member force from nodal displacements]] → $N = \dfrac{AE}{L}[c(u_2 - u_1) + s(v_2 - v_1)]$

## Chapter 19 · Optimum Structural Design

- [[19 Derivations#Fully stressed design update|Fully stressed design update]] → $A_{new} = A_{old}\,\dfrac{\sigma}{\sigma_{allow}}$

## Chapter 21 · Basic Concepts of Electricity

- [[21 Derivations#Charge, current and time|Charge, current and time]] → $n = \dfrac{It}{e}$

## Chapter 22 · Ohm's Law

- [[22 Derivations#Power in terms of current and resistance|Power in terms of current and resistance]] → $P = I^2R$
- [[22 Derivations#Power in terms of voltage and resistance|Power in terms of voltage and resistance]] → $P = \dfrac{E^2}{R}$

## Chapter 25 · Series and Parallel Circuits

- [[25 Derivations#Two resistors in parallel|Two resistors in parallel]] → $R_T = \dfrac{R_1R_2}{R_1 + R_2}$

## Chapter 26 · Divider Circuits and Kirchhoff's Laws

- [[26 Derivations#Voltage divider formula|Voltage divider formula]] → $E_2 = E_T\dfrac{R_2}{R_1 + R_2}$
- [[26 Derivations#Two-branch current divider|Two-branch current divider]] → $I_1 = I_T\dfrac{R_2}{R_1 + R_2}$

## Chapter 28 · DC Metering Circuits

- [[28 Derivations#Voltmeter multiplier resistor|Voltmeter multiplier resistor]] → $R_{mult} = \dfrac{E_{FS}}{I_{FSD}} - R_{coil}$
- [[28 Derivations#Ammeter shunt resistor|Ammeter shunt resistor]] → $R_{shunt} = \dfrac{E_{coil}}{I_{FS} - I_{FSD}}$

## Chapter 29 · Electrical Instrumentation Signals

- [[29 Derivations#Percent of range from loop current|Percent of range from loop current]] → Signal % $= \dfrac{I - 4}{16}\times 100$

## Chapter 30 · DC Network Analysis

- [[30 Derivations#Maximum power transfer|Maximum power transfer]] → $R_L = R_{Th}$, giving $P_{max} = \dfrac{E_{Th}^2}{4R_{Th}}$

## Chapter 31 · Batteries and Power Systems

- [[31 Derivations#Terminal voltage under load|Terminal voltage under load]] → $V = E - Ir$

## Chapter 32 · Physics of Conductors and Insulators

- [[32 Derivations#Resistance of a wire|Resistance of a wire]] → $R = \dfrac{4\rho L}{\pi d^2}$

## Chapter 33 · Capacitors

- [[33 Derivations#Energy stored in a capacitor|Energy stored in a capacitor]] → $W = \tfrac12 CV^2$

## Chapter 34 · Magnetism and Electromagnetism

- [[34 Derivations#Magnetic Ohm's law|Magnetic Ohm's law]] → $\Phi = \dfrac{NI}{\mathcal{R}}$

## Chapter 35 · Inductors

- [[35 Derivations#Energy stored in an inductor|Energy stored in an inductor]] → $W = \tfrac12 LI^2$

## Chapter 36 · RC and L/R Time Constants

- [[36 Derivations#RC charging curve|RC charging curve]] → $v_C = V(1 - e^{-t/RC})$

## Chapter 38 · Configuration Space

- [[38 Derivations#Grübler's formula for a four-bar|Grübler's formula for a four-bar]] → $\text{dof} = 1$

## Chapter 39 · Rigid-Body Motions

- [[39 Derivations#Inverse of a homogeneous transform|Inverse of a homogeneous transform]] → $T^{-1} = \begin{bmatrix}R^T & -R^Tp\\0 & 1\end{bmatrix}$

## Chapter 40 · Forward Kinematics

- [[40 Derivations#Planar 2R forward kinematics|Planar 2R forward kinematics]] → $x = L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2),\ y = L_1\sin\theta_1 + L_2\sin(\theta_1+\theta_2)$

## Chapter 41 · Velocity Kinematics and Statics

- [[41 Derivations#Determinant of the 2R Jacobian|Determinant of the 2R Jacobian]] → $\det J = L_1L_2\sin\theta_2$

## Chapter 42 · Inverse Kinematics

- [[42 Derivations#2R inverse kinematics for θ₂|2R inverse kinematics for θ₂]] → $\cos\theta_2 = \dfrac{x^2 + y^2 - L_1^2 - L_2^2}{2L_1L_2}$

## Chapter 43 · Kinematics of Closed Chains

- [[43 Derivations#Stewart platform leg length|Stewart platform leg length]] → $l_i = \|p + Rb_i - a_i\|$

## Chapter 44 · Dynamics of Open Chains

- [[44 Derivations#Pendulum from the Lagrangian|Pendulum from the Lagrangian]] → $\tau = mL^2\ddot\theta + mgL\sin\theta$

## Chapter 45 · Trajectory Generation

- [[45 Derivations#Peak speed of a cubic time scaling|Peak speed of a cubic time scaling]] → $\dot s_{max} = \dfrac{1.5}{T}$

## Chapter 47 · Robot Control

- [[47 Derivations#Natural frequency and damping from PD gains|Natural frequency and damping from PD gains]] → $\zeta = \dfrac{K_d}{2\sqrt{K_p}}$

## Chapter 49 · Wheeled Mobile Robots

- [[49 Derivations#Diff-drive forward speed and turn rate|Diff-drive forward speed and turn rate]] → $\omega = \dfrac{r}{2d}(u_R - u_L)$

## Chapter 50 · SOLIDWORKS UI

- [[50 Derivations#Starting a new part|Starting a new part]] → An empty part with Front, Top and Right planes ready for a sketch.

## Chapter 51 · Support Mount

- [[51 Derivations#Making a simple block with a hole|Making a simple block with a hole]] → A fully defined block with a through hole.

## Chapter 53 · Shaft Bearing Support

- [[53 Derivations#Bearing support model|Bearing support model]] → A fully defined bearing support.

## Chapter 54 · Pulley

- [[54 Derivations#Revolved pulley|Revolved pulley]] → A solid pulley.

## Chapter 55 · Shaft

- [[55 Derivations#Shaft with a keyway|Shaft with a keyway]] → A finished shaft.

## Chapter 56 · Stepped Pulley

- [[56 Derivations#Pulley speed ratio|Pulley speed ratio]] → $N_2 = N_1\dfrac{D_1}{D_2}$

## Chapter 57 · Hexagonal Bolt

- [[57 Derivations#Hex bolt model|Hex bolt model]] → A hex bolt model.

## Chapter 59 · Spatial Tube Frame

- [[59 Derivations#Swept tube frame|Swept tube frame]] → A tube frame.

## Chapter 64 · Helical Compression Spring

- [[64 Derivations#Spring stiffness change|Spring stiffness change]] → $k_{new} = 16k$

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
