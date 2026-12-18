---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Formula and Data Sheet"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] **Data Sheet** [[Data Book|Data Book]] [[Engineering Data Sheet|Exam Sheet]] [[Compare Tables|Compare]] [[Glossary|Glossary]] [[Command Words|Command Words]] [[Units and Conversions|Units]]

# Formula and Data Sheet

> [!lede]
> Every formula from all 196 chapters, grouped by branch. Open a chapter to see its formulae; constants and material data are in the [[Data Book Home|Data Book]].

> [!about]- How this page works
> Each block is one chapter's formula list, taken from its Equations page. Use the search box on [[All Equations]] to find a formula by name. Values for g, E, ρ and so on are in the [[Data Book Home|Data Book]]; conversions are in [[Units and Conversions]].

## ⚙️ Mechanical & Aerospace

> [!sec]- Ch 1 · Aircraft Engines (4)
> **PLANK formula**
> $$\text{ihp} = \frac{P\,L\,A\,N\,K}{33\,000}$$
> where $P$ IMEP (psi), $L$ stroke (ft), $A$ piston area (in²), $N$ power strokes per minute per cylinder (rpm/2), $K$ cylinders.
> Use to find indicated horsepower.
>
> **Compression ratio**
> $$CR = \frac{V_{swept} + V_{clearance}}{V_{clearance}}$$
> where volumes in any unit.
> Use for engine geometry.
>
> **Mechanical efficiency**
> $$\eta_m = \frac{\text{bhp}}{\text{ihp}}$$
> where both in hp.
> Use to find friction losses.
>
> **Gas turbine thrust**
> $$F = \frac{W_a}{g}\,(V_2 - V_1)$$
> where $W_a$ air weight flow, $V_1$ inlet, $V_2$ exhaust velocity.
> Use for basic jet thrust.

> [!sec]- Ch 2 · Engine Fuel and Fuel Metering Systems (2)
> **Fuel/air ratio**
> $$\text{F/A} = \frac{\dot m_{fuel}}{\dot m_{air}}$$
> where flows by weight.
> Use to describe mixture strength.
>
> **Venturi pressure drop (Bernoulli)**
> $$p_1 - p_2 = \tfrac12\rho\,(v_2^2 - v_1^2)$$
> where $v_2$ throat velocity.
> Use for the suction that meters fuel.

> [!sec]- Ch 3 · Induction and Exhaust Systems (1)
> **Pressure ratio (boost)**
> $$PR = \frac{p_{manifold}}{p_{ambient}}$$
> where absolute pressures.
> Use to compare boost with ambient pressure.

> [!sec]- Ch 4 · Engine Ignition and Electrical Systems (2)
> **Transformer action in the magneto coil**
> $$\frac{V_s}{V_p} \approx \frac{N_s}{N_p}$$
> where $N$ turns on secondary and primary.
> Use to see why the secondary gives thousands of volts.
>
> **Exciter energy**
> $$W = \tfrac12 C V^2$$
> where $C$ storage capacitance, $V$ charging voltage.
> Use to estimate igniter spark energy (joules).

> [!sec]- Ch 5 · Engine Starting Systems (1)
> **Starter power**
> $$P = T\omega = T\cdot\frac{2\pi N}{60}$$
> where $T$ torque (N·m), $N$ rpm.
> Use to estimate cranking power.

> [!sec]- Ch 6 · Lubrication and Cooling Systems (1)
> **Heat removed by oil**
> $$\dot Q = \dot m\,c_p\,\Delta T$$
> where $\dot m$ mass flow, $c_p$ specific heat, $\Delta T$ temperature rise.
> Use to size oil coolers.

> [!sec]- Ch 7 · Propellers (3)
> **Geometric pitch**
> $$\text{GP} = 2\pi r\tan\beta$$
> where $r$ blade station radius, $\beta$ blade angle.
> Use to relate blade angle and pitch at a station.
>
> **Propeller efficiency**
> $$\eta_p = \frac{\text{thp}}{\text{shp}} = \frac{T\,V}{P_{shaft}}$$
> where $T$ thrust, $V$ airspeed.
> Use to compare useful power with shaft power.
>
> **Tip speed**
> $$v_{tip} = \sqrt{(\pi D N/60)^2 + V^2}$$
> where $D$ diameter (m), $N$ rpm, $V$ airspeed.
> Use to check tip Mach number.

> [!sec]- Ch 8 · Engine Removal and Replacement (1)
> **Centre of gravity after engine removal**
> $$x_{CG} = \frac{\sum W_i x_i}{\sum W_i}$$
> where $W_i$ weights, $x_i$ arms from datum.
> Use to see why the CG moves aft when the engine is removed.

> [!sec]- Ch 9 · Engine Fire Protection Systems (1)
> **Bottle pressure check (ideal gas trend)**
> $$\frac{p_1}{T_1} = \frac{p_2}{T_2}$$
> where absolute temperatures.
> Use to see why bottle pressure limits depend on temperature.

> [!sec]- Ch 10 · Engine Maintenance and Operation (1)
> **Leak-down percentage**
> $$\text{Leakage}\,\% = \frac{p_{in} - p_{cyl}}{p_{in}}\times100$$
> where $p_{in}$ regulated pressure (80 psi), $p_{cyl}$ cylinder pressure.
> Use to judge cylinder condition (e.g. 80/72 ⇒ 10%).

> [!sec]- Ch 11 · Light-Sport Aircraft Engines (2)
> **Premix ratio**
> $$V_{oil} = \frac{V_{fuel}}{R}$$
> where $R$ is the ratio (e.g. 50 for 50:1).
> Use to mix two-stroke fuel.
>
> **Gear reduction**
> $$N_{prop} = \frac{N_{engine}}{\text{gear ratio}}$$
> where e.g. ratio 2.43 for a Rotax 912.
> Use to find propeller rpm.

## 🏗️ Civil & Structural

> [!sec]- Ch 12 · Introduction to Structural Analysis and Design (1)
> **Factored design condition**
> $$\phi R_n \ge \sum \gamma_i Q_i$$
> where $\phi$ resistance factor, $R_n$ nominal resistance, $\gamma_i$ load factors, $Q_i$ loads.
> Use as the general form of LRFD checks.

> [!sec]- Ch 13 · Equilibrium, Determinacy and Statically Determinate Structures (4)
> **Equilibrium in a plane**
> $$\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum M = 0$$
> where moments may be taken about any point.
> Use to find reactions and internal forces.
>
> **Truss determinacy**
> $$m + r \;\gtreqless\; 2j$$
> where $m$ members, $r$ reactions, $j$ joints.
> Use to classify planar trusses.
>
> **Load–shear–moment relationships**
> $$\frac{dV}{dx} = -w \qquad \frac{dM}{dx} = V$$
> where $w$ distributed load (down positive).
> Use to draw shear and moment diagrams.
>
> **Standard maximum moments**
> $$M_{UDL} = \frac{wL^2}{8} \qquad M_{P,mid} = \frac{PL}{4} \qquad M_{cant} = PL$$
> where simply supported unless stated.
> Use for quick checks.

> [!sec]- Ch 14 · Stresses, Materials and Design for Strength (8)
> **Hooke's law**
> $$\sigma = E\varepsilon \qquad \tau = G\gamma \qquad G = \frac{E}{2(1+\nu)}$$
> where $E$ Young's modulus, $G$ shear modulus, $\nu$ Poisson's ratio.
> Use in the linear elastic range.
>
> **Axial member**
> $$\sigma = \frac{P}{A} \qquad \delta = \frac{PL}{AE}$$
> where $P$ axial force, $L$ length.
> Use for ties, struts, truss members.
>
> **Flexure and beam shear**
> $$\sigma = \frac{My}{I} \qquad \tau = \frac{VQ}{Ib}$$
> where $y$ distance from neutral axis, $Q$ first moment of area above the cut, $b$ width at the cut.
> Use for beams.
>
> **Torsion**
> $$\tau = \frac{Tr}{J} \qquad \phi = \frac{TL}{GJ}$$
> where $J = \pi d^4/32$ for a solid shaft.
> Use for circular shafts.
>
> **Principal stresses**
> $$\sigma_{1,2} = \frac{\sigma_x+\sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}$$
> where plane stress.
> Use before applying a failure criterion.
>
> **von Mises**
> $$\sigma_{vm} = \sqrt{\sigma_1^2 - \sigma_1\sigma_2 + \sigma_2^2}$$
> where plane stress principal values.
> Use for ductile yielding.
>
> **Euler buckling**
> $$P_{cr} = \frac{\pi^2 EI}{(KL)^2}$$
> where $K$ effective length factor.
> Use for slender columns.
>
> **LRFD**
> $$1.2D + 1.6L \le \phi R_n$$
> where $D$ dead, $L$ live, $\phi$ resistance factor.
> Use for strength design.

> [!sec]- Ch 15 · Deflections and Energy Methods (4)
> **Moment–curvature**
> $$EI\frac{d^2v}{dx^2} = M(x)$$
> where $v$ deflection, $EI$ flexural rigidity.
> Use by integrating twice.
>
> **Standard deflections**
> $$\delta_{UDL} = \frac{5wL^4}{384EI} \quad \delta_{P} = \frac{PL^3}{48EI} \quad \delta_{cant,P} = \frac{PL^3}{3EI} \quad \delta_{cant,w} = \frac{wL^4}{8EI}$$
> where first two simply supported, mid-span.
> Use for serviceability checks.
>
> **Strain energy**
> $$U = \sum\frac{N^2L}{2AE} + \int\frac{M^2}{2EI}dx$$
> where axial and bending parts.
> Use with Castigliano.
>
> **Unit load method**
> $$\Delta = \int\frac{Mm}{EI}dx \qquad \Delta = \sum\frac{NnL}{AE}$$
> where $m, n$ from a unit load.
> Use for beams/frames and trusses.

> [!sec]- Ch 16 · Statically Indeterminate Structures: Force and Slope-Deflection Methods (4)
> **Compatibility (one redundant)**
> $$\Delta_{10} + f_{11}R_1 = 0$$
> where $\Delta_{10}$ displacement of primary structure under loads.
> Use in the force method.
>
> **Flexibility matrix**
> $$[f]\{R\} = -\{\Delta_0\}, \qquad f_{ij} = f_{ji}$$
> where several redundants.
> Use for higher degrees.
>
> **Slope-deflection**
> $$M_{AB} = \frac{2EI}{L}(2\theta_A + \theta_B - 3\psi) + FEM_{AB}$$
> where $\psi = \Delta/L$.
> Use for beams and frames.
>
> **Fixed-end moments**
> $$FEM_{UDL} = \frac{wL^2}{12} \qquad FEM_{P,mid} = \frac{PL}{8}$$
> where fixed–fixed member.
> Use in slope-deflection and moment distribution.

> [!sec]- Ch 17 · Matrix Structural Analysis and the Finite Element Method (4)
> **Global system**
> $$[K]\{D\} = \{F\}$$
> where $K$ stiffness, $D$ displacements, $F$ loads.
> Use after assembly and boundary conditions.
>
> **Truss element (local)**
> $$k = \frac{AE}{L}\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$$
> where axial DOFs only.
> Use for bar elements.
>
> **Truss member force**
> $$N = \frac{AE}{L}\left[c(u_2-u_1) + s(v_2-v_1)\right]$$
> where $c=\cos\theta$, $s=\sin\theta$.
> Use after solving displacements.
>
> **Potential energy**
> $$\Pi = \tfrac12 \{D\}^T[K]\{D\} - \{D\}^T\{F\}$$
> where stationary ⇒ $KD = F$.
> Use to derive element equations.

> [!sec]- Ch 18 · Modelling Structures for Computer Analysis (3)
> **Single-DOF natural frequency**
> $$\omega = \sqrt{\frac{k}{m}} \qquad f = \frac{\omega}{2\pi} \qquad T = \frac{1}{f}$$
> where $k$ stiffness, $m$ mass.
> Use for quick dynamic checks.
>
> **Modal eigenproblem**
> $$\left([K] - \omega^2[M]\right)\{\phi\} = 0$$
> where $M$ mass matrix.
> Use for natural frequencies.
>
> **Buckling eigenproblem**
> $$\left([K] + \lambda[K_G]\right)\{\phi\} = 0$$
> where $K_G$ geometric stiffness.
> Use for critical load factor.

> [!sec]- Ch 19 · Structural Design and Optimisation (4)
> **Standard optimisation problem**
> $$\min f(\mathbf{x}) \text{ s.t. } g_j(\mathbf{x}) \le 0,\; \mathbf{x}_L \le \mathbf{x} \le \mathbf{x}_U$$
> where $\mathbf x$ design variables.
> Use to state any design problem.
>
> **Kuhn–Tucker conditions**
> $$\nabla f + \sum_j \lambda_j\nabla g_j = 0,\quad \lambda_j \ge 0,\quad \lambda_j g_j = 0$$
> where $\lambda_j$ Lagrange multipliers.
> Use to test optimality.
>
> **Fully stressed design**
> $$A^{(k+1)} = A^{(k)}\frac{\sigma^{(k)}}{\sigma_{allow}}$$
> where iteration k.
> Use for truss sizing.
>
> **Truss weight**
> $$W = \rho\sum A_i L_i$$
> where $\rho$ density.
> Use as objective.

> [!sec]- Ch 20 · Code-Based Design of Steel and Concrete (2)
> **Element length and cosines**
> $$L = \sqrt{(x_j-x_i)^2 + (y_j-y_i)^2},\quad c = \frac{x_j-x_i}{L},\quad s = \frac{y_j-y_i}{L}$$
> where nodes i and j.
> Use for each element.
>
> **Semi-bandwidth (2 DOF/node)**
> $$b = 2\,(\max|n_j - n_i| + 1)$$
> where $n$ node numbers.
> Use to judge node numbering.

## ⚡ Electrical & Electronics

> [!sec]- Ch 21 · Basic Concepts of Electricity (2)
> **Current as rate of charge flow**
> $$I = \frac{Q}{t}$$
> where $I$ current (A), $Q$ charge (C), $t$ time (s).
> Use to convert between charge and current.
>
> **Voltage as energy per charge**
> $$V = \frac{E}{Q}$$
> where $V$ voltage (V), $E$ energy (J), $Q$ charge (C).
> Use to find the energy delivered to charge moving through a voltage.

> [!sec]- Ch 22 · Ohm's Law (3)
> **Ohm's law**
> $$E = IR \qquad I = \frac{E}{R} \qquad R = \frac{E}{I}$$
> where $E$ voltage (V), $I$ current (A), $R$ resistance (Ω).
> Use for any linear resistance when two of the three are known.
>
> **Electrical power**
> $$P = IE = I^2R = \frac{E^2}{R}$$
> where $P$ power (W).
> Use the form that contains the two quantities you know.
>
> **Energy from power**
> $$W = Pt$$
> where $W$ energy (J or kWh), $t$ time (s or h).
> Use to cost electricity: kWh × price per kWh.

> [!sec]- Ch 23 · Electrical Safety (1)
> **Body current**
> $$I_{body} = \frac{E}{R_{body}}$$
> where $E$ contact voltage (V), $R_{body}$ body plus contact resistance (Ω).
> Use to estimate shock current; wet skin can make $R$ very small.

> [!sec]- Ch 24 · Scientific Notation and Metric Prefixes (1)
> **Multiplying and dividing powers of ten**
> $$(a\times10^m)(b\times10^n) = ab\times10^{m+n} \qquad \frac{a\times10^m}{b\times10^n} = \frac{a}{b}\times10^{m-n}$$
> where $a, b$ coefficients, $m, n$ exponents.
> Use for quick estimates and checking calculator answers.

> [!sec]- Ch 25 · Series and Parallel Circuits (3)
> **Series resistance**
> $$R_T = R_1 + R_2 + \cdots + R_n$$
> where $R_T$ total resistance (Ω).
> Use for components in one path; the current is common.
>
> **Parallel resistance**
> $$\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_T = \frac{R_1R_2}{R_1+R_2}$$
> where branches share one voltage.
> Use for branches across the same two points.
>
> **Conductance**
> $$G = \frac{1}{R} \qquad G_T = G_1 + G_2 + \cdots \text{ (parallel)}$$
> where $G$ in siemens.
> Use to simplify parallel calculations.

> [!sec]- Ch 26 · Divider Circuits and Kirchhoff's Laws (3)
> **Voltage divider**
> $$E_n = E_T\,\frac{R_n}{R_T}$$
> where $E_n$ voltage across $R_n$, $R_T$ total series resistance.
> Use for unloaded series resistor chains.
>
> **Current divider**
> $$I_n = I_T\,\frac{R_T}{R_n} \qquad I_1 = I_T\,\frac{R_2}{R_1+R_2}$$
> where $R_T$ total parallel resistance.
> Use to split a known total current between parallel branches.
>
> **Kirchhoff's laws**
> $$\sum_{\text{loop}} E = 0 \qquad \sum_{\text{node}} I = 0$$
> where signs follow a chosen direction.
> Use to write equations for any circuit.

> [!sec]- Ch 27 · Series-parallel Combination Circuits (1)
> **Reduction steps**
> $$R_{s} = R_a + R_b \qquad R_{p} = \frac{R_aR_b}{R_a+R_b}$$
> where groups are collapsed one at a time.
> Use repeatedly until one equivalent resistance remains.

> [!sec]- Ch 28 · DC Metering Circuits (3)
> **Voltmeter multiplier**
> $$R_{mult} = \frac{E_{FS}}{I_{FSD}} - R_{coil}$$
> where $E_{FS}$ full-scale voltage, $I_{FSD}$ movement full-scale current, $R_{coil}$ coil resistance.
> Use to design a voltmeter range.
>
> **Ammeter shunt**
> $$R_{shunt} = \frac{I_{FSD}R_{coil}}{I_{FS} - I_{FSD}}$$
> where $I_{FS}$ desired full-scale current.
> Use to design an ammeter range.
>
> **Wheatstone bridge balance**
> $$\frac{R_1}{R_2} = \frac{R_3}{R_x} \;\Rightarrow\; R_x = \frac{R_2R_3}{R_1}$$
> where the null detector reads zero.
> Use to find an unknown resistance precisely.

> [!sec]- Ch 29 · Electrical Instrumentation Signals (3)
> **4–20 mA scaling**
> $$\% = \frac{I - 4}{16}\times100 \qquad I = 4 + 16\,\frac{\%}{100}$$
> where $I$ loop current (mA).
> Use to convert between loop current and percentage of range.
>
> **Strain gauge**
> $$\frac{\Delta R}{R} = GF\cdot\varepsilon$$
> where $GF$ gauge factor (≈ 2), $\varepsilon$ strain.
> Use to find resistance change from strain.
>
> **pH electrode**
> $$E \approx 59\text{ mV}\times(7 - \text{pH}) \text{ at } 25^\circ\text{C}$$
> where $E$ electrode voltage.
> Use to estimate probe output.

> [!sec]- Ch 30 · DC Network Analysis (4)
> **Millman's theorem**
> $$V = \frac{\sum E_n/R_n}{\sum 1/R_n}$$
> where each branch has source $E_n$ in series with $R_n$.
> Use for parallel source branches.
>
> **Thévenin and Norton**
> $$I_L = \frac{E_{Th}}{R_{Th}+R_L} \qquad E_{Th} = I_N R_N \qquad R_N = R_{Th}$$
> where $R_L$ load resistance.
> Use to find load current for any load quickly.
>
> **Maximum power transfer**
> $$P_{max} = \frac{E_{Th}^2}{4R_{Th}} \quad\text{when } R_L = R_{Th}$$
> where $P_{max}$ largest load power.
> Use to size a load for maximum power.
>
> **Delta to star**
> $$R_a = \frac{R_{ab}R_{ac}}{R_{ab}+R_{bc}+R_{ca}}$$
> where $R_a$ is the star arm at terminal a.
> Use to simplify bridge networks.

> [!sec]- Ch 31 · Batteries and Power Systems (3)
> **Terminal voltage**
> $$V = E - Ir$$
> where $E$ open-circuit EMF, $I$ load current, $r$ internal resistance.
> Use to find voltage under load.
>
> **Capacity and run time**
> $$t \approx \frac{C_{Ah}}{I}$$
> where $C_{Ah}$ capacity (A·h), $I$ current (A).
> Use for a rough run-time estimate (less at high currents).
>
> **Stored energy**
> $$W = V\times C_{Ah}$$
> where $W$ in W·h.
> Use to compare batteries.

> [!sec]- Ch 32 · Physics of Conductors and Insulators (3)
> **Resistance from resistivity**
> $$R = \frac{\rho L}{A}$$
> where $\rho$ resistivity (Ω·m), $L$ length (m), $A$ area (m²).
> Use to find wire resistance; 1 mm² = 10⁻⁶ m².
>
> **Temperature coefficient**
> $$R_T = R_{ref}\left[1 + \alpha\,(T - T_{ref})\right]$$
> where $\alpha$ per °C.
> Use to correct resistance for temperature.
>
> **Breakdown voltage**
> $$V_{bd} = E_{bd}\times d$$
> where $E_{bd}$ dielectric strength (kV/mm), $d$ thickness (mm).
> Use to estimate insulation limits.

> [!sec]- Ch 33 · Capacitors (5)
> **Capacitance**
> $$C = \frac{Q}{V}$$
> where $Q$ charge (C), $V$ voltage (V).
> Use to relate charge and voltage.
>
> **Capacitor current**
> $$i = C\,\frac{dv}{dt}$$
> where $dv/dt$ rate of change of voltage (V/s).
> Use for current with a changing voltage.
>
> **Parallel-plate capacitance**
> $$C = \frac{\varepsilon_0\varepsilon_r A}{d}$$
> where $A$ plate area (m²), $d$ gap (m).
> Use to see what sets capacitance.
>
> **Stored energy**
> $$W = \tfrac12 CV^2$$
> where $W$ energy (J).
> Use for energy in a charged capacitor.
>
> **Series and parallel**
> $$C_{par} = C_1 + C_2 \qquad \frac{1}{C_{ser}} = \frac{1}{C_1} + \frac{1}{C_2}$$
> where combinations reverse the resistor rules.
> Use to combine capacitors.

> [!sec]- Ch 34 · Magnetism and Electromagnetism (3)
> **Magnetic circuit**
> $$\mathcal{F} = NI \qquad \Phi = \frac{\mathcal{F}}{\mathcal{R}} \qquad B = \frac{\Phi}{A} \qquad H = \frac{NI}{l}$$
> where $N$ turns, $l$ path length (m), $A$ area (m²).
> Use like Ohm's law for magnetic circuits.
>
> **Permeability**
> $$\mu = \frac{B}{H} = \mu_0\mu_r$$
> where $\mu_0 = 4\pi\times10^{-7}$ H/m.
> Use to relate field intensity and flux density.
>
> **Faraday's law**
> $$v = N\,\frac{d\Phi}{dt}$$
> where $v$ induced voltage (V).
> Use for induced voltage from changing flux.

> [!sec]- Ch 35 · Inductors (4)
> **Inductor voltage**
> $$v = L\,\frac{di}{dt}$$
> where $L$ inductance (H), $di/dt$ rate of change of current (A/s).
> Use for the voltage across a coil.
>
> **Inductance of a coil**
> $$L = \frac{N^2\mu A}{l}$$
> where $N$ turns, $\mu$ permeability, $A$ area, $l$ length.
> Use to see what sets inductance.
>
> **Stored energy**
> $$W = \tfrac12 L I^2$$
> where $W$ energy (J).
> Use for energy in an inductor.
>
> **Series and parallel inductors**
> $$L_{ser} = L_1 + L_2 \qquad \frac{1}{L_{par}} = \frac{1}{L_1} + \frac{1}{L_2}$$
> where there is no mutual coupling.
> Use to combine inductors.

> [!sec]- Ch 36 · RC and L/R Time Constants (3)
> **Time constants**
> $$\tau_{RC} = RC \qquad \tau_{RL} = \frac{L}{R}$$
> where $\tau$ seconds.
> Use to find how fast a transient happens.
>
> **Universal time constant formula**
> $$x(t) = x_{start} + (x_{final} - x_{start})\left(1 - e^{-t/\tau}\right)$$
> where $x$ any voltage or current.
> Use for any first-order RC or RL transient.
>
> **Solving for time**
> $$t = \tau\,\ln\frac{x_{final} - x_{start}}{x_{final} - x(t)}$$
> where the logarithm is natural.
> Use to find when a value is reached.

## 🤖 Robotics

> [!sec]- Ch 37 · Preview (1)
> **Joint freedoms**
> $$f_R = f_P = f_H = 1,\quad f_C = f_U = 2,\quad f_S = 3$$
> where R revolute, P prismatic, H helical, C cylindrical, U universal, S spherical.
> Use in Grübler's formula.

> [!sec]- Ch 38 · Configuration Space (2)
> **Grübler's formula**
> $$\text{dof} = m(N - 1 - J) + \sum_{i=1}^{J} f_i$$
> where $m=3$ planar, 6 spatial; N links incl. ground; J joints.
> Use for mechanism mobility.
>
> **Pfaffian constraint**
> $$A(\theta)\,\dot\theta = 0$$
> where $A$ constraint matrix.
> Use for velocity constraints.

> [!sec]- Ch 39 · Rigid-Body Motions (5)
> **Rotation matrix properties**
> $$R^TR = I,\quad \det R = 1,\quad R^{-1} = R^T$$
> where $R \in SO(3)$.
> Use to check and invert orientations.
>
> **Rodrigues' formula**
> $$e^{[\hat\omega]\theta} = I + \sin\theta[\hat\omega] + (1-\cos\theta)[\hat\omega]^2$$
> where $\hat\omega$ unit axis.
> Use to build rotations from axis-angle.
>
> **Transform inverse**
> $$T = \begin{bmatrix}R&p\\0&1\end{bmatrix},\quad T^{-1} = \begin{bmatrix}R^T&-R^Tp\\0&1\end{bmatrix}$$
> where $T \in SE(3)$.
> Use to change reference frames.
>
> **Twist adjoint**
> $$\mathcal V_a = [\mathrm{Ad}_{T_{ab}}]\mathcal V_b,\quad [\mathrm{Ad}_T] = \begin{bmatrix}R&0\\ [p]R & R\end{bmatrix}$$
> where $[p]$ skew matrix of p.
> Use to change twist frames.
>
> **Power**
> $$P = \mathcal V^T\mathcal F$$
> where twist and wrench in the same frame.
> Use for statics and wrench transforms.

> [!sec]- Ch 40 · Forward Kinematics (4)
> **Space PoE**
> $$T(\theta) = e^{[\mathcal S_1]\theta_1}e^{[\mathcal S_2]\theta_2}\cdots e^{[\mathcal S_n]\theta_n}M$$
> where $\mathcal S_i$ in space frame at home.
> Use for FK.
>
> **Body PoE**
> $$T(\theta) = M e^{[\mathcal B_1]\theta_1}\cdots e^{[\mathcal B_n]\theta_n}$$
> where $\mathcal B_i = [\mathrm{Ad}_{M^{-1}}]\mathcal S_i$.
> Use for FK in end-effector frame.
>
> **Revolute screw axis**
> $$\mathcal S = \begin{bmatrix}\omega\\ -\omega\times q\end{bmatrix}$$
> where $q$ point on axis.
> Use to build PoE.
>
> **Planar 2R**
> $$x = L_1c_1 + L_2c_{12},\quad y = L_1s_1 + L_2s_{12}$$
> where $c_{12} = \cos(\theta_1+\theta_2)$.
> Use for quick FK.

> [!sec]- Ch 41 · Velocity Kinematics and Statics (4)
> **Velocity kinematics**
> $$\mathcal V = J(\theta)\dot\theta$$
> where $J$ is 6×n.
> Use for end-effector velocity.
>
> **Statics**
> $$\tau = J^T(\theta)\mathcal F$$
> where $\mathcal F$ end-effector wrench.
> Use for force control and payload torques.
>
> **Planar 2R Jacobian**
> $$J = \begin{bmatrix}-L_1s_1 - L_2s_{12} & -L_2s_{12}\\ L_1c_1 + L_2c_{12} & L_2c_{12}\end{bmatrix},\quad \det J = L_1L_2 s_2$$
> where tip position only.
> Use for 2R arms.
>
> **Manipulability**
> $$\mu_1 = \sqrt{\frac{\lambda_{max}}{\lambda_{min}}},\quad \mu_3 = \sqrt{\det(JJ^T)}$$
> where eigenvalues of $JJ^T$.
> Use to rate configurations.

> [!sec]- Ch 42 · Inverse Kinematics (3)
> **2R inverse kinematics**
> $$\cos\theta_2 = \frac{x^2+y^2-L_1^2-L_2^2}{2L_1L_2},\quad \theta_1 = \text{atan2}(y,x) - \text{atan2}(L_2s_2, L_1+L_2c_2)$$
> where two signs of $\theta_2$.
> Use for planar arms.
>
> **Newton–Raphson**
> $$\theta^{k+1} = \theta^k + J^\dagger(\theta^k)\mathcal V_b$$
> where $[\mathcal V_b] = \log(T_{sb}^{-1}T_{sd})$.
> Use for numerical IK.
>
> **Pseudoinverse**
> $$J^\dagger = J^T(JJ^T)^{-1}$$
> where J has full row rank.
> Use for redundant robots.

> [!sec]- Ch 43 · Kinematics of Closed Chains (2)
> **Stewart platform leg length**
> $$l_i = \left\| p + R\,b_i - a_i \right\|$$
> where $a_i$ base point, $b_i$ platform point.
> Use for parallel IK.
>
> **Parallel statics**
> $$\mathcal F = J^{-T}\tau$$
> where $\tau$ leg forces.
> Use for platform loads.

> [!sec]- Ch 44 · Dynamics of Open Chains (4)
> **Euler–Lagrange**
> $$\tau_i = \frac{d}{dt}\frac{\partial\mathcal L}{\partial\dot\theta_i} - \frac{\partial\mathcal L}{\partial\theta_i}$$
> where $\mathcal L = K - P$.
> Use to derive equations of motion.
>
> **Robot dynamics**
> $$\tau = M(\theta)\ddot\theta + c(\theta,\dot\theta) + g(\theta)$$
> where $M$ mass matrix.
> Use for control and simulation.
>
> **Euler's rotation equation**
> $$m = \mathcal I\dot\omega + \omega\times\mathcal I\omega$$
> where body frame at CoM.
> Use for single rigid bodies.
>
> **Gearing**
> $$\tau_{out} = G\tau_m,\quad \omega_{out} = \omega_m/G,\quad I_{refl} = G^2I_{rotor}$$
> where $G$ gear ratio.
> Use for actuator sizing.

> [!sec]- Ch 45 · Trajectory Generation (3)
> **Cubic time scaling**
> $$s(t) = 3\left(\frac{t}{T}\right)^2 - 2\left(\frac{t}{T}\right)^3,\quad \dot s_{max} = \frac{3}{2T},\quad \ddot s_{max} = \frac{6}{T^2}$$
> where rest to rest.
> Use for simple point-to-point moves.
>
> **Quintic time scaling**
> $$s(t) = 10\tau^3 - 15\tau^4 + 6\tau^5,\quad \tau = t/T$$
> where zero end velocity and acceleration.
> Use for smooth moves.
>
> **Trapezoidal profile**
> $$T = \frac{a + v^2}{va}$$
> where s from 0 to 1, requires $v^2/a \le 1$.
> Use for industrial motion.

> [!sec]- Ch 46 · Motion Planning (2)
> **A* evaluation**
> $$f(n) = g(n) + h(n)$$
> where $h$ admissible heuristic.
> Use for optimal graph search.
>
> **Potential field**
> $$P(q) = P_{att}(q) + P_{rep}(q),\quad \dot q = -\nabla P(q)$$
> where $P_{att} = \tfrac12 k\|q-q_{goal}\|^2$.
> Use for reactive planning.

> [!sec]- Ch 47 · Robot Control (5)
> **Second-order error dynamics**
> $$\ddot\theta_e + K_d\dot\theta_e + K_p\theta_e = 0,\quad \omega_n = \sqrt{K_p},\quad \zeta = \frac{K_d}{2\sqrt{K_p}}$$
> where unit inertia.
> Use to choose gains.
>
> **Overshoot and settling**
> $$M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}},\quad t_s \approx \frac{4}{\zeta\omega_n}$$
> where underdamped.
> Use to meet specs.
>
> **PID**
> $$\tau = K_p\theta_e + K_i\int\theta_e\,dt + K_d\dot\theta_e$$
> where joint error.
> Use for joint control.
>
> **Computed torque**
> $$\tau = \hat M(\theta)\left(\ddot\theta_d + K_p\theta_e + K_d\dot\theta_e\right) + \hat h(\theta,\dot\theta)$$
> where model estimates.
> Use for high-performance tracking.
>
> **Impedance**
> $$M\ddot x + B\dot x + Kx = f_{ext}$$
> where virtual parameters.
> Use for safe contact.

> [!sec]- Ch 48 · Grasping and Manipulation (2)
> **Coulomb friction**
> $$|f_t| \le \mu f_n$$
> where sliding at equality.
> Use for contact forces.
>
> **Friction cone half-angle**
> $$\alpha = \tan^{-1}\mu$$
> where $\mu$ friction coefficient.
> Use to sketch cones.

> [!sec]- Ch 49 · Wheeled Mobile Robots (3)
> **Unicycle**
> $$\dot x = v\cos\phi,\quad \dot y = v\sin\phi,\quad \dot\phi = \omega$$
> where $v$ forward speed.
> Use for nonholonomic robots.
>
> **Differential drive**
> $$v = \frac{r}{2}(u_R + u_L),\quad \omega = \frac{r}{2d}(u_R - u_L)$$
> where $u$ wheel angular speeds, $2d$ wheel separation.
> Use for diff-drive bases.
>
> **Odometry increment**
> $$\Delta s = \frac r2(\Delta\theta_R + \Delta\theta_L),\quad \Delta\phi = \frac{r}{2d}(\Delta\theta_R - \Delta\theta_L)$$
> where encoder increments.
> Use for dead reckoning.

## 📐 CAD

> [!sec]- Ch 56 · Stepped Pulley (1)
> **Belt speed ratio**
> $$\frac{N_2}{N_1} = \frac{D_1}{D_2}$$
> where $N$ speed (rpm), $D$ pitch diameter.
> Use to choose pulley steps.

> [!sec]- Ch 57 · Hexagonal Bolt (1)
> **Hexagon across corners**
> $$AC = \frac{AF}{\cos 30^\circ} = 1.155\,AF$$
> where $AF$ across flats.
> Use for hex sizes.

> [!sec]- Ch 64 · Helical Compression Spring (2)
> **Helical spring stiffness**
> $$k = \frac{Gd^4}{8D^3n}$$
> where $d$ wire diameter, $D$ mean coil diameter, $n$ active coils, $G$ shear modulus.
> Use to size springs.
>
> **Spring index**
> $$C = \frac{D}{d}$$
> where usually 4–12.
> Use to check manufacturability.

## 🧱 Statics & Mechanics

## 🔥 Thermofluids

## ✈️ Aerodynamics & Flight

## 🛩️ Airframe & Aircraft Systems

## 🔌 AC Power & Machines

## 💡 Electronics

## 🔢 Digital & Logic

## 🎛️ Instrumentation & Control

## 🏭 Additive Manufacturing

## 📈 Engineering Statistics

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
