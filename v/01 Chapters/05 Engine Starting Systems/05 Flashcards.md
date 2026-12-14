---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 5
page: "cards"
field: "mech"
tags: ["oc/ch05", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] [[05 Simple Notes|Simple]] [[05 Trainers|Trainers]] [[05 Derivations|Derivs]] **Flashcards** [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Flashcards|◀ 4]] [[06 Flashcards|6 ▶]]

# 5 · Engine Starting Systems · Flashcards

> [!lede]
> 38 flashcards for chapter 5. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Piston starters
#flashcards/oc/ch05/piston-starters
What type of motor is a typical aircraft electric starter?::A series-wound DC motor (high starting torque).
Why is a starter solenoid needed?::To switch the very large cranking current with a small cockpit switch.
What does a Bendix drive do?::Engages the starter pinion with the ring gear on cranking and disengages when the engine runs.
What does a "starter engaged" warning mean after start?::The starter is still connected and can be damaged.
What is a starter duty cycle?::Limits on cranking time followed by required cooling periods.
What was an inertia starter?::A flywheel spun up by hand or motor then clutched to the crankshaft.

## Turbine starting
#flashcards/oc/ch05/turbine-starting
Why must a turbine be motored after light-up?::It cannot accelerate by itself until it reaches self-sustaining speed.
When does the starter cut out?::At a set percentage of rpm above self-sustaining speed.
Typical turbine start sequence?::Starter on → ignition → fuel at correct rpm → light-up → accelerate → starter cut-out → idle.
What is a starter-generator?::A machine that acts as the starter motor, then as the generator.
What drives an air turbine starter?::Compressed air from an APU, ground cart or another engine.
Where does an ATS connect?::To the engine accessory gearbox.

## Start faults
#flashcards/oc/ch05/start-faults
What is a hot start?::A start where EGT exceeds limits, often from too much fuel or too little airflow.
What is a hung start?::The engine lights but stabilises below idle rpm.
What is a no-start (no light-up)?::Fuel and rotation but no ignition of the mixture.
What should you do on a hot or hung start?::Abort per checklist (fuel off, keep motoring to clear and cool).

## Glossary (FAA handbook)
#flashcards/oc/ch05/glossary-faa-handbook
What is meant by “Cartridge starter” (FAA glossary)?::A self-contained starter used on some military aircraft. A cartridge similar in size to a shotgun shell is ignited in the starter breech. The expanding gases drive a piston attached to a helical spline that converts the linear movement of the piston into rotary motion to rotate the crankshaft.
What is meant by “Commutator” (FAA glossary)?::A mechanical rectifier mounted on the armature shaft of a DC generator or motor. It consists of a cylindrical arrangement of insulated copper bars connected to the armature coils. Carbon brushes ride on the copper bars to carry current into or out of the commutator, providing a unidirectional current from a generator or a reversal of current in the motor coils.
What is meant by “Inertia” (FAA glossary)?::The tendency of a body to resist acceleration. A body at rest will remain at rest or a body in motion will stay in motion in a straight line unless acted on by an outside force.
What is meant by “Inertia starter” (FAA glossary)?::A starter for a large reciprocating engine that uses energy stored in a rapidly spinning flywheel to turn the crankshaft.
What is meant by “Interpole” (FAA glossary)?::A field pole in a compound-wound DC generator used to minimize armature reaction. Interpoles are located between each of the regular field poles, and their coils are in series with the armature winding so all of the armature current flows through them. The magnetic field produced by the interpole coils cancels the distortion caused by the armature field and allows the brushed to remain in the neutral plane where there is no potential difference between the commutator segments. Keeping the brushes in the neutral plane minimizes sparking.
What is meant by “Motor. (verb)” (FAA glossary)?::The act of rotating a turbine engine using the starter, with the ignition system deactivated. An engine is motored to force air through it to purge fuel fumes.
What is meant by “Overrunning clutch” (FAA glossary)?::A type of clutch that couples an input shaft with an output shaft. When the input shaft is driven, the output shaft rotates with it. When the output shaft is driven, the output shaft rotates with it. But when the output shaft is driven, the input shaft does not turn.
What is meant by “Pinion” (FAA glossary)?::A small gear that meshes with and drives a larger gear.
What is meant by “Self-accelerating speed” (FAA glossary)?::The speed attained by a gas turbine engine during start-up that allows it to accelerate to its normal idling speed without assistance from the starter.
What is meant by “Series-wound motor” (FAA glossary)?::An electric motor with field coils connected in series with the armature.
What is meant by “Sprag clutch” (FAA glossary)?::A freewheeling, nonreversible clutch that allows torque to be applied to a driven unit in one direction only.
What is meant by “Worm gear” (FAA glossary)?::A helical gear mounted on a shaft. The worm meshes with a spur gear whose teeth are cut at an angle to its face. A worm gear is an irreversible mechanism. The rotation of the shaft, on which the worm gear locks the spur gear so its shaft cannot be rotated.

## Definitions
#flashcards/oc/ch05/definitions
Define: Electric starter::A DC motor that cranks the engine through a pinion engaging a ring gear.
Define: Starter solenoid::A heavy-duty relay switching the starter motor's high current.
Define: Bendix drive::A starter drive that engages the pinion automatically and disengages when the engine overruns it.
Define: Self-sustaining speed::The rpm at which a gas turbine can accelerate without starter help.
Define: Starter-generator::A single machine serving as starter motor and then as the generator.
Define: Air turbine starter::A small turbine driven by compressed air to start a gas turbine engine.
Define: Hot start::A start in which exhaust gas temperature exceeds the limit.
Define: Hung start::A start in which the engine lights but fails to accelerate to idle.
Define: Duty cycle::The allowed on-time and required cool-down for a starter.

## Equations
#flashcards/oc/ch05/equations
Write the equation: Starter power::$$P = T\omega = T\cdot\frac{2\pi N}{60}$$

> [!pagefoot]
> [[05 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
