---
cssclasses: ["oc-wide", "oc-site", "oc-datasheet"]
tags: ["oc/databook"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Engineering Data Sheet"]]})
```

> [!subnav]
> [[Data Book|Overview]] [[Constants and Units|Constants]] [[Materials|Materials]] [[Electrical Data|Electrical]] [[Components and Commands|Components]] [[Standard Atmosphere|Atmosphere]]

# Engineering Data Sheet

> [!lede]
> The formulae and constants you may use in every Past Paper and mini paper.

## ⚙️ Mechanical & Aerospace
| Quantity | Formula |
|---|---|
| PLANK formula | $\text{ihp} = \frac{P\,L\,A\,N\,K}{33\,000}$ |
| Compression ratio | $CR = \frac{V_{swept} + V_{clearance}}{V_{clearance}}$ |
| Mechanical efficiency | $\eta_m = \frac{\text{bhp}}{\text{ihp}}$ |
| Gas turbine thrust | $F = \frac{W_a}{g}\,(V_2 - V_1)$ |
| Fuel/air ratio | $\text{F/A} = \frac{\dot m_{fuel}}{\dot m_{air}}$ |
| Venturi pressure drop (Bernoulli) | $p_1 - p_2 = \tfrac12\rho\,(v_2^2 - v_1^2)$ |
| Pressure ratio (boost) | $PR = \frac{p_{manifold}}{p_{ambient}}$ |
| Transformer action in the magneto coil | $\frac{V_s}{V_p} \approx \frac{N_s}{N_p}$ |

## 🏗️ Civil & Structural
| Quantity | Formula |
|---|---|
| Hooke's law | $\sigma = E\varepsilon \qquad \tau = G\gamma \qquad G = \frac{E}{2(1+\nu)}$ |
| Euler buckling | $P_{cr} = \frac{\pi^2 EI}{(KL)^2}$ |
| Factored design condition | $\phi R_n \ge \sum \gamma_i Q_i$ |
| Equilibrium in a plane | $\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum M = 0$ |
| Truss determinacy | $m + r \;\gtreqless\; 2j$ |
| Load–shear–moment relationships | $\frac{dV}{dx} = -w \qquad \frac{dM}{dx} = V$ |
| Standard maximum moments | $M_{UDL} = \frac{wL^2}{8} \qquad M_{P,mid} = \frac{PL}{4} \qquad M_{cant} = PL$ |
| Axial member | $\sigma = \frac{P}{A} \qquad \delta = \frac{PL}{AE}$ |

## ⚡ Electrical & Electronics
| Quantity | Formula |
|---|---|
| Ohm's law | $E = IR \qquad I = \frac{E}{R} \qquad R = \frac{E}{I}$ |
| Electrical power | $P = IE = I^2R = \frac{E^2}{R}$ |
| Energy from power | $W = Pt$ |
| Multiplying and dividing powers of ten | $(a\times10^m)(b\times10^n) = ab\times10^{m+n} \qquad \frac{a\times10^m}{b\times10^n} = \frac{a}{b}\times10^{m-n}$ |
| Voltage divider | $E_n = E_T\,\frac{R_n}{R_T}$ |
| Maximum power transfer | $P_{max} = \frac{E_{Th}^2}{4R_{Th}} \quad\text{when } R_L = R_{Th}$ |
| Time constants | $\tau_{RC} = RC \qquad \tau_{RL} = \frac{L}{R}$ |
| Universal time constant formula | $x(t) = x_{start} + (x_{final} - x_{start})\left(1 - e^{-t/\tau}\right)$ |

## 🤖 Robotics
| Quantity | Formula |
|---|---|
| Grübler's formula | $\text{dof} = m(N - 1 - J) + \sum_{i=1}^{J} f_i$ |
| Joint freedoms | $f_R = f_P = f_H = 1,\quad f_C = f_U = 2,\quad f_S = 3$ |
| Pfaffian constraint | $A(\theta)\,\dot\theta = 0$ |
| Rotation matrix properties | $R^TR = I,\quad \det R = 1,\quad R^{-1} = R^T$ |
| Rodrigues' formula | $e^{[\hat\omega]\theta} = I + \sin\theta[\hat\omega] + (1-\cos\theta)[\hat\omega]^2$ |
| Transform inverse | $T = \begin{bmatrix}R&p\\0&1\end{bmatrix},\quad T^{-1} = \begin{bmatrix}R^T&-R^Tp\\0&1\end{bmatrix}$ |
| Twist adjoint | $\mathcal V_a = [\mathrm{Ad}_{T_{ab}}]\mathcal V_b,\quad [\mathrm{Ad}_T] = \begin{bmatrix}R&0\\ [p]R & R\end{bmatrix}$ |
| Power | $P = \mathcal V^T\mathcal F$ |

## 📐 CAD
| Quantity | Formula |
|---|---|
| Belt speed ratio | $\frac{N_2}{N_1} = \frac{D_1}{D_2}$ |
| Hexagon across corners | $AC = \frac{AF}{\cos 30^\circ} = 1.155\,AF$ |
| Helical spring stiffness | $k = \frac{Gd^4}{8D^3n}$ |
| Spring index | $C = \frac{D}{d}$ |

Constants: [[Constants and Units]]. Materials: [[Materials]].

> [!pagefoot]
> [[Data Book|← Data Book]] [[Look Up|Look Up]] [[00 Home|⌂ Home]]
