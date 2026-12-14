---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 4
page: "cards"
field: "mech"
tags: ["oc/ch04", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 4"]]})
```

> [!tabs]
> [[04 Source Notes|Source]] [[04 Simple Notes|Simple]] [[04 Trainers|Trainers]] [[04 Derivations|Derivs]] **Flashcards** [[04 Practice Questions|Questions]] [[04 Exam Paper|Paper]] [[04 Definitions|Defs]] [[04 Equations|Eqns]] [[03 Flashcards|◀ 3]] [[05 Flashcards|5 ▶]]

# 4 · Engine Ignition and Electrical Systems · Flashcards

> [!lede]
> 76 flashcards for chapter 4. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Magnetos
#flashcards/oc/ch04/magnetos
What is a magneto?::A self-contained engine-driven generator that produces high-voltage ignition sparks.
Why do aircraft piston engines have dual ignition?::Safety (redundancy) and better combustion from two flame fronts.
What happens at the E-gap position?::Primary current is at maximum flux change, so opening the points gives the strongest secondary voltage.
What does the magneto capacitor (condenser) do?::Prevents arcing at the points and speeds the collapse of primary current.
Roughly what voltage does the secondary produce?::About 20 000 V.
How does the ignition switch stop a magneto?::It grounds the primary circuit through the P-lead.
Why is a broken P-lead dangerous?::The magneto stays live (hot) even with the switch off, so turning the propeller could start the engine.
What does the distributor do?::Routes high-tension current to each spark plug in firing order.
What does an impulse coupling do?::Retards the spark and spins the magnet quickly at cranking speed for a hot starting spark.

## Spark plugs
#flashcards/oc/ch04/spark-plugs
Main parts of a spark plug?::Centre electrode, ceramic insulator, metal shell, ground electrode.
What is a hot spark plug?::One with a long insulator nose that retains heat, for low-power engines.
What engine needs a cold plug?::A high-power/high-compression engine (to avoid pre-ignition).
Why rotate spark plugs in service?::To equalise electrode wear caused by polarity and lead fouling at bottom plugs.
Three types of spark plug fouling?::Lead, carbon and oil fouling.

## Timing
#flashcards/oc/ch04/timing
What units is ignition timing set in?::Degrees of crankshaft rotation before top dead centre (BTDC).
Difference between internal and external timing?::Internal: points/E-gap inside the magneto; external: magneto to engine crankshaft position.

## Turbines and wiring
#flashcards/oc/ch04/turbines-and-wiring
When is turbine ignition used?::For starting, and continuously in heavy rain, icing, turbulence or take-off/landing as required.
How is turbine ignition energy rated?::In joules (stored in a capacitor discharge exciter).
Why wait before touching turbine igniter leads?::Exciter capacitors can store a lethal charge.
What is bonding?::Electrically connecting metal parts to give low-resistance current paths, prevent static and reduce radio noise.
Why must wire bundles be laced or clamped?::To prevent chafing and vibration damage and keep them away from heat and fluids.

## Glossary (FAA handbook)
#flashcards/oc/ch04/glossary-faa-handbook
What is meant by “Anodizing” (FAA glossary)?::A hard, airtight, unbroken oxide film electrolytically deposited on an aluminum alloy surface to protect it from corrosion.
What is meant by “BITE” (FAA glossary)?::Built-in test equipment. A troubleshooting system installed in many modern electronic equipment. BITE equipment monitors engine and airframe systems, and when a fault is found, isolates it and provides maintenance personnel with a code that identifies the LRU (line replaceable unit) that contains the fault.
What is meant by “Capacitor” (FAA glossary)?::An electrical component, formerly called a condenser, that consists of two large-area conductors, called plates, separated by an insulator. Electrons stored on one of the plates produces an electrostatic pressure difference between the plates.
What is meant by “Carbon track” (FAA glossary)?::A trail of carbon deposited by an arc across a high-voltage component such as a distributor block. Carbon tracks have a relatively low resistance to the high voltage and can cause misfiring and loss of engine power.
What is meant by “Ceramic” (FAA glossary)?::Any of several hard, brittle, heat-resistant, noncorrosive materials made by shaping and then firing a mineral, such as clay, at a high temperature.
What is meant by “Cigarette” (FAA glossary)?::A commonly used name for a spark plug terminal connector used with a shielded spark plug.
What is meant by “Condenser” (FAA glossary)?::See capacitor.
What is meant by “Distributor” (FAA glossary)?::A high-voltage selector switch that is geardriven from the shaft of the rotating magnet in a magneto. The distributor rotor picks up the high voltage from the secondary winding of the coil and directs it to high-voltage terminals. From here, it is carried by high-tension ignition leads to the spark plugs.
What is meant by “E-gap angle” (FAA glossary)?::The position of the rotating magnet in a magneto when the breaker points are timed to open. The E-gap (efficiency gap) angle is several degrees of magnet rotation beyond the magnet’s neutral position. At this point, the magnetic field stress is the greatest, and the change in flux is the greatest, inducing the maximum voltage in the secondary winding.
What is meant by “EICAS” (FAA glossary)?::Engine indicating and crew alerting system. An electronic instrumentation system that monitors airframe and engine parameters and displays the essential information on a video display on the instrument panel. Only vital information is continually displayed, but when any sensed parameters fall outside of their allowable range of operation, they are automatically displayed.
What is meant by “Electromagnet” (FAA glossary)?::A magnet produced by an electrical current flowing through a coil of wire. The coil is normally wound around a core of soft iron which has an extremely low retentivity, allowing it to lose its magnetism as soon as the current stops flowing.
What is meant by “Electromotive force” (FAA glossary)?::A force that causes electrons to move from one atom to another within an electrical circuit. An electromotive force, or EMF, is the difference in the electrical pressure, or potential, that exists between two points. An EMF may be produced by converting mechanical movement, pressure, chemical, light, or heat energy into electrical energy. The basic unit of EMF is the volt.
What is meant by “Ether” (FAA glossary)?::A volatile, highly flammable liquid that may be used to prime the cylinders of an aircraft engine when starting under extremely cold conditions.
What is meant by “Ethylene dibromide” (FAA glossary)?::A colorless, poisonous liquid BrCH 2 CH 2 Br that is blended with leaded gasoline to help scavenge lead oxides.
What is meant by “Flashover” (FAA glossary)?::An ignition system malfunction in which the high voltage in the magneto distributor jumps to the wrong terminal. Flashover causes the wrong spark plug to fire. This reduces the engine power and produces vibration and excessive heat.
What is meant by “Heli-Coil insert” (FAA glossary)?::The registered trade name of a special helical insert used to restore threads stripped from a bolt hole, or to reinforce the threads in an aluminum casting. The damaged threads are drilled out and new threads are cut with a special oversize tap. A coil of stainless steel wire, with a cross section in the shape of a diamond, is screwed into the hole and serves as the new threads. Heli-Coil inserts are also used to provide durable threads in soft metal castings. Some spark plug holes in aluminum alloy cylinder heads are fitted with Heli-Coil inserts to minimize the wear caused by repeated removal and installation of the spark plugs.
What is meant by “Igniter” (FAA glossary)?::The component in a turbine-engine ignition system that provides a high-energy spark for igniting the air/fuel mixture in the combustion chamber for starting.
What is meant by “Impulse coupling” (FAA glossary)?::A spring-loaded coupling between a magneto shaft and the drive gear inside the engine. When the engine is rotated for starting, the impulse coupling locks the magnet so it cannot turn. The spring in the coupling winds up as the crankshaft continues to turn, and when the piston is near top center, the coupling releases and spins the magnet, producing a hot and retarded spark.
What is meant by “Incandescent” (FAA glossary)?::Glowing because of intense heat.
What is meant by “Internal timing” (FAA glossary)?::The adjustment of the breaker points of a magneto so they will begin to open at the time the magnet is in its E-gap position.
What is meant by “Iridium” (FAA glossary)?::A very hard, brittle, highly corrosion-resistant, whitish-yellow, metallic chemical element. Iridium is used for the fine-wire electrodes in spark plugs that must operate in engines using fuel with an exceptionally high lead content.
What is meant by “Joule” (FAA glossary)?::A measure of energy. In terms of electrical energy, one joule is equal to one watt-second.
What is meant by “Magnetic field” (FAA glossary)?::The invisible, but measurable, force surrounding a permanent magnet or current-carrying conductor. This field is produced when the orbital axes of the electrons of the atoms in the material are all in alignment.
What is meant by “Magnetic flux” (FAA glossary)?::Lines of magnetic force that are assumed to leave a magnet at its north end and return to its south end. Lines of flux tend to be as short as possible and cannot cross each other.
What is meant by “Microprocessor” (FAA glossary)?::A single silicon chip that contains the arithmetic and logic functions of a computer.
What is meant by “Neutral position” (FAA glossary)?::The position of the magnet in a magneto when its poles are between the pole shoes and no lines of flux are flowing through the magnetic circuit.
What is meant by “Permanent magnet” (FAA glossary)?::A piece of hardened steel that has been exposed to a strong magnetizing force which has aligned the spin axes of the electrons surrounding its atoms. The high retentivity of the material causes the electrons to retain their magnetic orientation.
What is meant by “Pole shoe” (FAA glossary)?::Inward extensions from the field frame of a generator around which the field coils are wound.
What is meant by “Porcelain” (FAA glossary)?::A hard, white, translucent ceramic material that was used as the insulator in some of the early aircraft spark plugs.
What is meant by “Primary winding” (FAA glossary)?::The winding in a magneto or ignition coil that is between the source of voltage and the breaker points. The primary winding is normally made of comparatively large diameter wire, and has a small number of turns, typically about 200.
What is meant by “Pulsating DC” (FAA glossary)?::Direct current whose voltage periodically changes, but whose electrons flow in the same direction all of the time.
What is meant by “Reach (spark plug specification)” (FAA glossary)?::The length of the threads on the shell of a spark plug.
What is meant by “Rectifier” (FAA glossary)?::A device that allows electrons to flow in one direction while preventing their flow in the opposite direction. Rectifiers are used to change AC into DC.
What is meant by “Retarded sparks” (FAA glossary)?::The timing of the firing of the spark plugs used to start a reciprocating engine. The sparks for starting occur later in terms of crankshaft rotation than those used for normal operation. Retarding the sparks prevent the engine from kicking back when it is being started.
What is meant by “Run in” (FAA glossary)?::A time of controlled operation of a new or freshly overhauled engine that allows the moving parts to wear together.
What is meant by “Secondary winding” (FAA glossary)?::The winding in a magneto or ignition coil that connects to the distributor rotor. The secondary winding is normally made of very small diameter wire and has a large number of turns, typically about 20,000.
What is meant by “Shielding” (FAA glossary)?::The electrically conductive covering placed around an electrical component to intercept and conduct to ground any electromagnetic energy radiated from the device.
What is meant by “Short circuit” (FAA glossary)?::A low-resistance connection between two points in an electric circuit.
What is meant by “Staggered timing” (FAA glossary)?::Ignition timing that causes the spark plug nearest the exhaust valve to fire a few degrees of crankshaft rotation before the spark plug nearest the intake valve.
What is meant by “Thermal shock” (FAA glossary)?::The sudden change in engine operating temperature that occurs when engine power is suddenly reduced at the same time the airspeed, thus the cooling, is increased. Thermal shock occurs when an aircraft is required to rapidly descend to a lower altitude.
What is meant by “Timing light” (FAA glossary)?::An indicator light used when timing magnetos to an engine to indicate when the breaker points open. Some timing lights incorporate an oscillator or buzzer that changes its pitch when the points open.
What is meant by “Toggle” (FAA glossary)?::A T-shaped handle fitted onto the end of a cable used to engage a simple starter with an overrunning clutch.
What is meant by “Transformer” (FAA glossary)?::An electrical component used to change the voltage and current in an AC circuit.

## Definitions
#flashcards/oc/ch04/definitions
Define: Magneto::A self-contained, engine-driven generator that produces high-voltage ignition current.
Define: Breaker points::Contacts that open and close the magneto primary circuit to trigger the spark.
Define: Capacitor (condenser)::A component across the breaker points that prevents arcing and speeds field collapse.
Define: E-gap::The position of the rotating magnet a few degrees past neutral where opening the points gives the strongest spark.
Define: P-lead::The primary lead from the magneto to the ignition switch, grounded to switch the magneto off.
Define: Impulse coupling::A spring coupling that gives a retarded, intense spark at cranking speed.
Define: Ignition timing::The crankshaft position at which the spark occurs, usually degrees before top dead centre.
Define: Spark plug heat range::The plug's ability to transfer heat from the firing end to the cylinder head.
Define: Exciter::The capacitor-discharge unit providing high-energy sparks for turbine ignition.
Define: Bonding::Electrical connection of metal parts to provide low-resistance paths and prevent static buildup.

## Equations
#flashcards/oc/ch04/equations
Write the equation: Transformer action in the magneto coil::$$\frac{V_s}{V_p} \approx \frac{N_s}{N_p}$$
Write the equation: Exciter energy::$$W = \tfrac12 C V^2$$

> [!pagefoot]
> [[04 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
