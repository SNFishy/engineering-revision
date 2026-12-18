---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 49
page: "simple"
field: "robo"
tags: ["oc/ch49", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 49"]]})
```

> [!tabs]
> [[49 Source Notes|Source]] **Simple** [[49 Trainers|Trainers]] [[49 Derivations|Derivs]] [[49 Flashcards|Flashcards]] [[49 Practice Questions|Questions]] [[49 Exam Paper|Paper]] [[49 Definitions|Defs]] [[49 Equations|Eqns]] [[48 Simple Notes|◀ 48]] [[50 Simple Notes|50 ▶]]

# 49 · Wheeled Mobile Robots (simple)

> [!lede]
> Notes for chapter 49 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 49, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 49, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 49})
```

> [!oneline] In one sentence
> Omnidirectional bases can move any way at once, nonholonomic bases (diff-drive, car) cannot slide sideways but can still reach any pose, and odometry integrates wheel motion to estimate position.

## Types (13.1–13.2)
- [[49 Definitions#Omniwheel|Omni]]/[[49 Definitions#Mecanum wheel|mecanum]]: 3 velocity dof. $u = H(\phi)\mathcal V_b$.

## Nonholonomic (13.3)
- [[49 Definitions#Unicycle model|Unicycle]]: $\dot x = v\cos\phi$, $\dot y = v\sin\phi$, $\dot\phi = \omega$.
- [[49 Definitions#Differential drive|Diff-drive]]: $v = \frac r2(u_R+u_L)$, $\omega = \frac{r}{2d}(u_R-u_L)$.
- Car-like: min turning radius; Dubins/Reeds–Shepp paths.

## Odometry (13.4)
- [[49 Definitions#Odometry|Odometry]] integrates encoder increments; drift accumulates.

## Mobile manipulation (13.5)
- Base + arm Jacobian → redundancy.

## Types of wheeled robots
Wheeled mobile robots fall into two main groups. **Omnidirectional** robots use special wheels (omniwheels or mecanum wheels, with small rollers around their rims) that can roll freely sideways, so the robot can move in any direction and rotate at the same time. **Nonholonomic** robots use conventional wheels that cannot slide sideways, such as **differential-drive** robots (two driven wheels on one axle plus a caster, like many vacuum robots) and **car-like** robots that steer their front wheels.

## Kinematic models
For a differential-drive robot with wheel radius r and wheels a distance 2d apart, the forward speed is v = r(ω_R + ω_L)/2 and the turning rate is ω = r(ω_R − ω_L)/(2d). Equal wheel speeds drive straight; opposite wheel speeds spin the robot on the spot. The robot can never move sideways directly, which is the **nonholonomic constraint**.

*Worked example.* Wheels of radius 0.05 m spinning at 10 rad/s (right) and 6 rad/s (left), with 2d = 0.4 m: v = 0.05 × 16/2 = 0.4 m/s and ω = 0.05 × 4/0.4 = 0.5 rad/s, so the robot drives forward while turning left on a circle of radius v/ω = 0.8 m.

## Controllability and motion planning
Even though a car-like robot can't slide sideways, it can still reach any position and heading by manoeuvring back and forth, like parallel parking. This is called being **controllable**. Planning for nonholonomic robots must respect the constraint, for example using shortest paths made of arcs and straight lines (Reeds–Shepp curves) rather than straight lines in C-space.

## Odometry and localisation
**Odometry** estimates the robot's position by integrating wheel rotations measured by encoders. It is simple but errors accumulate: wheel slip and small differences in wheel size make the estimate drift. Real robots correct the drift by combining odometry with other sensors, such as cameras, laser scanners, GPS or beacons, using estimation methods like the Kalman filter.

## Mobile manipulation
A **mobile manipulator** puts an arm on a mobile base, extending its reach enormously. The combined system has the base's motion plus the arm's joints, and its Jacobian can combine both, so the robot can coordinate driving and arm motion to follow a tool path smoothly.

> [!mistake] Common mistakes
> - Using wheel separation 2d where the formula needs d (or vice versa).
> - Believing nonholonomic robots cannot reach sideways positions.

> [!pagefoot]
> [[49 Source Notes|← Source notes]] [[49 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
