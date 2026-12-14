---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 49
page: "cards"
field: "robo"
tags: ["oc/ch49", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 49"]]})
```

> [!tabs]
> [[49 Source Notes|Source]] [[49 Simple Notes|Simple]] [[49 Trainers|Trainers]] [[49 Derivations|Derivs]] **Flashcards** [[49 Practice Questions|Questions]] [[49 Exam Paper|Paper]] [[49 Definitions|Defs]] [[49 Equations|Eqns]] [[48 Flashcards|◀ 48]] [[50 Flashcards|50 ▶]]

# 49 · Wheeled Mobile Robots · Flashcards

> [!lede]
> 25 flashcards for chapter 49. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Types
#flashcards/oc/ch49/types
Omnidirectional mobile robot?::One that can move instantly in any planar direction (3 velocity dof).
Wheels used for omnidirectional bases?::Omniwheels or mecanum wheels.
Mecanum roller angle?::45° to the wheel axis.
Minimum omniwheels for full planar mobility?::Three.
Nonholonomic mobile robot?::One with wheels that cannot slip sideways, e.g. diff-drive or car.

## Kinematics
#flashcards/oc/ch49/kinematics
Unicycle model equations?::ẋ = v cos φ, ẏ = v sin φ, φ̇ = ω.
Diff-drive forward speed?::v = (r/2)(u_R + u_L).
Diff-drive turning rate?::ω = (r/2d)(u_R − u_L), with 2d the wheel separation.
How does a diff-drive turn on the spot?::Wheels spin at equal speeds in opposite directions.
Car-like robot limitation?::Minimum turning radius set by the maximum steering angle.
Dubins vs Reeds–Shepp paths?::Dubins: forward only. Reeds–Shepp: forward and reverse.
Is a diff-drive robot controllable?::Yes: Lie bracket motions generate sideways displacement.

## Odometry and mobile manipulation
#flashcards/oc/ch49/odometry-and-mobile-manipulati
What is odometry?::Pose estimation by integrating wheel encoder measurements.
Why does odometry drift?::Errors from slip and wheel-radius uncertainty accumulate.
How is odometry corrected?::Fusing with other sensors (IMU, GPS, lidar, vision).
Mobile manipulator Jacobian?::Combines base velocities and arm joint velocities, adding redundancy.

## Definitions
#flashcards/oc/ch49/definitions
Define: Omniwheel::A wheel with free rollers around its rim allowing sideways sliding.
Define: Mecanum wheel::A wheel with rollers at 45° enabling omnidirectional motion.
Define: Unicycle model::Simplest nonholonomic kinematic model with forward and angular velocity inputs.
Define: Differential drive::Two independently driven wheels on a common axis.
Define: Odometry::Pose estimation from integrated wheel motion.
Define: Mobile manipulation::Using a manipulator mounted on a mobile base.

## Equations
#flashcards/oc/ch49/equations
Write the equation: Unicycle::$$\dot x = v\cos\phi,\quad \dot y = v\sin\phi,\quad \dot\phi = \omega$$
Write the equation: Differential drive::$$v = \frac{r}{2}(u_R + u_L),\quad \omega = \frac{r}{2d}(u_R - u_L)$$
Write the equation: Odometry increment::$$\Delta s = \frac r2(\Delta\theta_R + \Delta\theta_L),\quad \Delta\phi = \frac{r}{2d}(\Delta\theta_R - \Delta\theta_L)$$

> [!pagefoot]
> [[49 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
