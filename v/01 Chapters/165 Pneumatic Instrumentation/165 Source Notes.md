---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 165
page: "source"
field: "inst"
title: "165 Pneumatic Instrumentation"
pdf_pages: [944, 1001]
tags: ["oc/ch165", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 165"]]})
```

> [!tabs]
> **Source** [[165 Simple Notes|Simple]] [[165 Trainers|Trainers]] [[165 Derivations|Derivs]] [[165 Flashcards|Flashcards]] [[165 Practice Questions|Questions]] [[165 Exam Paper|Paper]] [[165 Definitions|Defs]] [[165 Equations|Eqns]] [[164 Source Notes|◀ 164]] [[166 Source Notes|166 ▶]]

# 165 · Pneumatic Instrumentation

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 165, "strip": true})
```

> [!hero] Chapter 165 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Industrial Instrumentation*. CC BY 4.0. Book pages 944–1001 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 165, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 165})
```

> [!toc]- Contents · 9 sections
> [[#Introduction|Introduction]] [[#14.1 Pneumatic sensing elements|14.1]] [[#14.2 Self-balancing pneumatic instrument principles|14.2]] [[#14.3 Pilot valves and pneumatic amplifying relays|14.3]] [[#14.4 Analogy to opamp circuits|14.4]] [[#14.5 Analysis of practical pneumatic instruments|14.5]] [[#14.6 Proper care and feeding of pneumatic instruments|14.6]] [[#14.7 Advantages and disadvantages of pneumatic instruments|14.7]] [[#14.8 Review of fundamental principles|14.8]]

## Introduction

> [!sec]- Read Introduction
> While electricity is commonly used as a medium for transferring energy across long distances, it is also used in instrumentation to transfer information. A simple 4-20 mA current “loop” uses direct current to represent a process measurement in percentage of span, such as in this example:
>
> ![[c165-001.webp|250]]
>
> ![[c165-002.webp|216]]
>
> The transmitter senses an applied fluid pressure from the process being measured, regulates electric current in the series circuit according to its calibration (4 mA = no pressure ; 20 mA = full pressure), and the indicator (ammeter) registers this measurement on a scale calibrated to read in pressure units. If the calibrated range of the pressure transmitter is 0 to 250 PSI, then the indicator’s scale will be labeled to read from 0 to 250 PSI as well. No human operator reading that scale need worry about how the measurement gets from the process to the indicator – the 4-20 mA signal medium is transparent to the end-user as it should be.
>
> 918 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> Air pressure may be used as an alternative signaling medium to electricity. Imagine a pressure transmitter designed to output a variable air pressure according to its calibration rather than a variable electric current. Such a transmitter would have to be supplied with a source of constantpressure compressed air instead of an electric voltage, and the resulting output signal would be conveyed to the indicator via tubing instead of wires:
>
> ![[c165-003.webp|50]]
>
> ![[c165-004.webp|298]]
>
> The indicator in this case would be a special pressure gauge, calibrated to read in units of process pressure although actuated by the pressure of clean compressed air from the transmitter instead of directly by process fluid. The most common range of air pressure for industrial pneumatic instruments is 3 to 15 PSI. An output pressure of 3 PSI represents the low end of the process measurement scale and an output pressure of 15 PSI represents the high end of the measurement scale. Applied to the previous example of a transmitter calibrated to a range of 0 to 250 PSI, a lack of process pressure would result in the transmitter outputting a 3 PSI air signal and full process pressure would result in an air signal of 15 PSI. The face of this special “receiver” gauge would be labeled from 0 to 250 PSI, while the actual mechanism would operate on the 3 to 15 PSI range output by the transmitter. As with the 4-20 mA loop, the end-user need not know how the information gets transmitted from the process to the indicator. The 3-15 PSI signal medium is once again transparent to the operator.
>
> Typically, a 3 PSI pressure value represents 0% of scale, a 15 PSI pressure value represents 100% of scale, and any pressure value in between 3 and 15 PSI represents a commensurate percentage in between 0% and 100%. The following table shows the corresponding current and percentage values for each 25% increment between 0% and 100%. Every instrument technician tasked with maintaining 3-15 PSI pneumatic instruments commits these values to memory, because they are referenced so often:
>
> Pressure value % of scale 3 PSI 0% 6 PSI 25% 9 PSI 50% 12 PSI 75% 15 PSI 100%
>
> Pneumatic temperature, flow, and level control systems have all been manufactured to use the same principle of 3-15 PSI air pressure signaling. In each case, the transmitter and controller are both supplied clean compressed air at some modest pressure (20 to 25 PSI, usually) and the instrument signals travel via tubing. The following illustrations show what some of these applications look like:
>
> ![[c165-005.webp|450]]
>
> 920 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> ![[c165-006.webp|343]]
>
> ![[c165-007.webp|431]]
>
> Instruments operating on compressed air, and process measurement signals transmitted as air pressures through long runs of metal tubing, was the norm for industrial instrumentation prior to the advent of reliable electronic instruments. In honor of this paradigm, instrument technicians were often referred to as instrument mechanics, for these air-powered devices were mechanically complex and in frequent need of adjustment to maintain high accuracy.
>
> Back in the days of control room panels populated by rows and rows of pneumatic indicators, recorders, and controllers, clean and organized routing of all the instrument signal tubes was a significant concern. By contrast, electrical wires are relatively easy to organize through the use of marshaling panels and terminal blocks – bundles of tubes (especially metal tubes!) are not. A photograph taken of the upper rear portion of an old control room panel shows a portion of a marshaling board where dozens of bulkhead-style 1/4 inch instrument tube fittings are organized in neat rows1, where a multitude of pneumatic instrument signal lines once attached:
>
> ![[c165-008.webp|450]]
>
> Each bulkhead fitting bears a numbered tag2, for easy identification and documentation of tube connections. Loop diagrams of pneumatic control systems documented each bulkhead fitting where an instrument signal passed, in the same way that modern loop diagrams document each terminal block where an electrical signal connection is made.
>
> ![[c165-009.webp|540]]
>
> 922 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> Pneumatic instruments still find wide application in industry, although it is increasingly rare to encounter completely pneumatic control loops. One of the most common applications for pneumatic control system components is control valve actuation, where pneumatic technology still dominates. Not only is compressed air used to create the actuation force in many control valve mechanisms, it is still often the signal medium employed to command the valve’s position. Quite often this pneumatic signal originates from a device called an I/P transducer, or current-to-pressure converter, taking a 4-20 mA control signal from the output of an electronic controller and translating that information as a pneumatic 3-15 PSI signal to the control valve’s positioner or actuator.
>
> 14.1. PNEUMATIC SENSING ELEMENTS 923

## 14.1 Pneumatic sensing elements

> [!sec]- Read 14.1
> Most pneumatic instruments use a simple but highly sensitive mechanism for converting mechanical motion into variable air pressure: the baﬄe-and-nozzle assembly (sometimes referred to as a flapperand-nozzle assembly). A baﬄe is nothing more than a flat object obstructing the flow of air out of a small nozzle by close proximity:
>
> ![[c165-010.webp|418]]
>
> The physical distance between the baﬄe and the nozzle alters the resistance of air flow through the nozzle. This in turn aﬀects the air pressure built up inside the nozzle (called the nozzle backpressure). Like a voltage divider circuit formed by one fixed resistor and one variable resistor, the baﬄe/nozzle mechanism “divides” the pneumatic source pressure to a lower value based on the ratio of restrictiveness between the nozzle and the fixed orifice.
>
> This crude assemblage is surprisingly sensitive, as shown by the graph. With a small enough orifice, just a few thousandths of an inch of motion is enough to drive the pneumatic output between its saturation limits. Pneumatic transmitters typically employ a small sheet-metal lever as the baﬄe. The slightest motion imparted to this baﬄe by changes in the process variable (pressure,
>
> 924 CHAPTER 14. PNEUMATIC INSTRUMENTATION temperature, flow, level, etc.) detected by some sensing element will cause the air pressure to change in response.
>
> The principle behind the operation of a baﬄe/nozzle mechanism is often used directly in qualitycontrol work, checking for proper dimensioning of machined metal parts. Take for instance this shaft diameter checker, using air to determine whether or not a machined shaft inserted by a human operator is of the proper diameter after being manufactured on an assembly line:
>
> ![[c165-011.webp|117]]
>
> ![[c165-012.webp|259]]
>
> If the shaft diameter is too small, there will be excessive clearance between the shaft and the inside diameter of the test jig, causing less air pressure to register on the gauge. Conversely, if the shaft diameter is too large, the clearance will be less and the gauge will register a greater air pressure because the flow of air will be obstructed by the reduced clearance. The exact pressure is of no particular consequence to the quality-control operator reading the gauge. What does matter is that the pressure falls within an acceptable range, reflecting proper manufacturing tolerances for the shaft. In fact, just like the 3-15 PSI “receiver gauges” used as pneumatic instrument indicators, the face of this pressure gauge might very well lack pressure units (such as kPa or PSI), but rather be labeled with a colored band showing acceptable limits of mechanical fit:
>
> ![[c165-013.webp|168]]
>
> This is another example of the analog nature of pneumatic pressure signals: the pressure registered by this gauge is analogous to a completely diﬀerent variable, in this case the mechanical fit of the shaft to the test jig.
>
> 14.2. SELF-BALANCING PNEUMATIC INSTRUMENT PRINCIPLES 925
>
> Although it is possible to construct a pneumatic instrument consisting only of a baﬄe/nozzle mechanism, this is rarely done. Usually the baﬄe/nozzle mechanism is just one of several components comprising a “balancing” mechanism in a pneumatic instrument. It is this concept of self-balancing that we will study next.

## 14.2 Self-balancing pneumatic instrument principles

> [!sec]- Read 14.2
> A great many precision instruments use the principle of balance to measure some quantity. Perhaps the simplest example of a balance-based instrument is the common balance-beam scale used to measure mass in a laboratory:
>
> ![[c165-014.webp|348]]
>
> A specimen of unknown mass is placed in one pan of the scale, and precise weights are placed in the other pan until the scale achieves a condition of balance. When balance is achieved, the mass of the specimen is known to be equal to the sum total of mass in the other pan. An interesting detail to note about the scale itself is that it has no need of routine calibration. There is nothing to “drift” out of spec which would cause the scale to read inaccurately. In fact, the scale itself doesn’t even have a gauge to register the mass of the specimen: all it has is a single mark indicating a condition of balance. To express this more precisely, the balance beam scale is actually a diﬀerential mass comparison device, and it only needs to be accurate at a single point: zero. In other words, it only has to be correct when it tells you there is zero diﬀerence in mass between the specimen and the standard masses piled on the other pan.
>
> The elegance of this mechanism allows it to be quite accurate. The only real limitation to accuracy is the certainty to which we know the masses of the balancing weights.
>
> Imagine being tasked with the challenge of automating this laboratory scale. Suppose we grew weary of employing a lab technician to place standard weights on the scale to balance it for every new measurement, and we decided to find a way for the scale to balance itself. Where would we start? First we would need some sort of mechanism to sense when the scale was out of balance, and another mechanism to apply more or less downward force on the other pan whenever an outof-balance condition was detected.
>
> 926 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> The baﬄe/nozzle mechanism previously discussed would suﬃce quite well as a detection mechanism: simply attach a baﬄe to the end of the pointer on the scale, and attach a nozzle adjacent to the baﬄe at the “zero” position (where the pointer should come to a rest at balance). Such a mechanism might look like this:
>
> ![[c165-015.webp|351]]
>
> ![[c165-016.webp|68]]
>
> Now we have a highly sensitive means of indicating when the scale is balanced, but we still have not yet achieved full automation. The scale cannot balance itself, at least not yet.
>
> Suppose now instead of using precise, machined, brass weights placed on the other pan to counter the mass of the specimen, we employ a pneumatically-actuated force generator operated by the backpressure of the nozzle. An example of such a “force generator” is a bellows: a device made of thin sheet metal with circular corrugations in it, such that it resembles the bellows on an accordion. Pneumatic pressure applied to the interior of the bellows causes it to elongate, the amount of force applied to the bellows’ end being the product of air pressure and the end surface area:
>
> ![[c165-017.webp|117]]
>
> ![[c165-018.webp|168]]
>
> 14.2. SELF-BALANCING PNEUMATIC INSTRUMENT PRINCIPLES 927
>
> A photograph of a brass bellows unit appears here, taken from a Foxboro model 130 pneumatic controller:
>
> ![[c165-019.webp|360]]
>
> If the bellows’ expansion is externally restrained so it does not stretch appreciably – and therefore the metal never stretches enough to act as a restraining spring – the force exerted by the bellows on that restraining object will exactly equal the pneumatic pressure multiplied by the cross-sectional area of the bellows’ end.
>
> Applying this to the problem of the self-balancing laboratory scale, imagine fixing a bellows to the frame of the scale so it presses downward on the pan where the brass weights normally go, then connecting the bellows to the nozzle backpressure:
>
> ![[c165-020.webp|351]]
>
> ![[c165-021.webp|68]]
>
> Now the scale will self-balance. When mass is added to the left-hand pan, the pointer (baﬄe) will move ever so slightly toward the nozzle until enough backpressure builds up behind the nozzle to make the bellows exert an equal and opposing force to re-balance the mechanism. This balancing action is entirely automatic: the nozzle backpressure adjusts to whatever value is necessary to
>
> 928 CHAPTER 14. PNEUMATIC INSTRUMENTATION maintain the pointer in the balanced position, applying or venting pressure to the bellows as needed to keep the system in a condition of equilibrium. What we have created is a negative feedback system, where the output of the system (nozzle backpressure) continuously adjusts to match and balance the input (the applied weight).
>
> This is all well and good, but how does this help us determine the weight of the specimen in the left-hand pan? What good is this self-balancing scale if we cannot read the balancing force? All we have achieved so far is to make the scale self-balancing. The next step is making the balancing force readable to a human operator.
>
> Before we add the final piece to this automated scale, it is worthwhile to reflect on what has been done so far. By adding the baﬄe/nozzle and bellows mechanisms to the scale, we have abolished the need for brass weights and instead have substituted air pressure. In eﬀect, the scale translates applied weight into a proportional air pressure: air pressure has now become an analogue for specimen weight. What we really need is a way to now translate that air pressure into a human-readable indication of weight.
>
> 14.2. SELF-BALANCING PNEUMATIC INSTRUMENT PRINCIPLES 929
>
> To make this air pressure readable to a human operator, all we must add to the system is a pressure gauge. The gauge operates on air pressure, but now the air pressure is proportionately equivalent to specimen weight. In honor of this proportionality, we may label the face of the pressure gauge in units of ounces or grams instead of PSI or kPa:
>
> ![[c165-022.webp|440]]
>
> It is very important to note how the pressure gauge performs an entirely diﬀerent function with the feedback bellows in place. With just a baﬄe-nozzle mechanism at work, the pressure gauge was hyper-sensitive to any motion of the scale’s balance beam – it served only as a highly sensitive indicator of balance. Now, with the addition of the feedback bellows, the pressure gauge actually indicates how much weight is in the specimen pan, not merely whether the scale is balanced or not. As we add more mass to the specimen pan, the gauge’s indication proportionately increases. As we take away mass from the specimen pan, the gauge’s indication proportionately decreases.
>
> Although it may seem as though we are done with the task of fully automating the laboratory scale, we can go a step further. Building this pneumatic negative-feedback balancing system provides us with a capability the old manually-operated scale never had: remote indication. There is no reason why the indicating gauge must be located near the scale. Nothing prevents us from locating the receiver gauge some distance from the scale, and using long lengths of tubing to connect the two:
>
> ![[c165-023.webp|443]]
>
> By equipping the scale with a pneumatic self-balancing apparatus, we have turned it into a pneumatic weight transmitter 3, capable of relaying the weight measurement in analog pneumatic
>
> 930 CHAPTER 14. PNEUMATIC INSTRUMENTATION form to an indicating gauge far away. This is the basic force-balance principle used in most pneumatic industrial transmitters to convert some process measurement into a 3-15 PSI pneumatic signal.

## 14.3 Pilot valves and pneumatic amplifying relays

> [!sec]- Read 14.3
> Self-balancing mechanisms consisting solely of a baﬄe/nozzle detector coupled to a feedback bellows, while functional, are not always practical as field instruments. Nozzles and orifices must be made rather small in diameter in order to minimize compressed air usage4, but this means the mechanism will require significant time to alter its output pressure (i.e. to fill and empty the bellows and associated air tubing). Such a pneumatic mechanism will be impractically slow if connected to a remote indicating instrument through a long run of tubing, owing to the relatively large volume of that tube.
>
> A practical solution to the compromise between air consumption and responsiveness inherent to simple baﬄe/nozzle/bellows mechanisms is to boost the nozzle backpressure (and volume) using a pneumatic “amplifier” device. With a pneumatic amplifier in place, the detector (baﬄe/nozzle) need not leak great quantities of compressed air, since the amplifier will provide the volume boost necessary to quickly fill (and vent) the bellows and signal tubing.
>
> The design challenge for us, then, is how to construct such a pneumatic amplifier: a mechanism to amplify small pneumatic signal changes into larger pneumatic signal changes. In essence, we need to find a pneumatic equivalent of the electronic transistor: a device that lets a small signal control a larger signal.
>
> ![[c165-024.webp|540]]
>
> 14.3. PILOT VALVES AND PNEUMATIC AMPLIFYING RELAYS 931
>
> First, let us analyze the following pneumatic mechanism and its electrical analogue (as shown on the right):
>
> ![[c165-025.webp|424]]
>
> As the control rod is moved up and down by an outside force, the distance between the plug and the seat changes. This changes the amount of resistance experienced by the escaping air, thus causing the pressure gauge to register varying amounts of pressure. Moving the control rod up opens the variable restriction formed by the plug and seat, venting air more easily and decreasing the output pressure. Moving the control rod down closes oﬀthe vent, causing output pressure to rise. These up-and-down rod motions are analogous to the variable resistor decreasing and increasing resistance, respectively, causing the output voltage to change in direct relation to the variable resistance.
>
> There is little functional diﬀerence between this mechanism and a baﬄe/nozzle mechanism. Both work on the principle of one variable restriction and one fixed restriction (the orifice) “dividing” the pressure of the compressed air source to some lesser value.
>
> 932 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> The sensitivity of this pneumatic mechanism may be improved by extending the control rod and adding a second plug/seat assembly. The resulting mechanism, with dual plugs and seats, is known as a pneumatic pilot valve. An illustration of a pilot valve is shown here, along with its electrical analogue (on the right):
>
> ![[c165-026.webp|418]]
>
> As the control rod is moved up and down, both variable restrictions change in complementary fashion. As the control rod moves up, the upper restriction closes oﬀ(restricting supply air) while the lower restriction opens up (venting more), causing the output pressure signal to decrease. As the rod moves down, the upper restriction opens (allowing more supply air in) and the lower restriction closes oﬀ(venting less), causing the output pressure to rise. The combination of two restrictions changing in opposite direction results in a much more aggressive change in output pressure for a given amount of rod motion than the previous mechanism with its fixed restriction and single variable restriction.
>
> 14.3. PILOT VALVES AND PNEUMATIC AMPLIFYING RELAYS 933
>
> A similar design of pilot valve reverses the directions of the two plugs and seats. The only operational diﬀerence between this pilot valve and the previous design is an inverse relationship between control rod motion and pressure:
>
> ![[c165-027.webp|222]]
>
> ![[c165-028.webp|146]]
>
> Now, moving the control rod up increases pressure while moving it down decreases pressure: precisely opposite the action of the previous pilot valve.
>
> At this point, all we’ve managed to accomplish is build a better baﬄe/nozzle mechanism. We still do not yet have a pneumatic equivalent of an electronic transistor. To accomplish that, we must have some way of allowing an air pressure signal to control the motion of a pilot valve’s control rod.
>
> 934 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> If we add a diaphragm to the pilot mechanism, we will create a proper pneumatic relay. The following relay and its electronic analogue are shown here:
>
> ![[c165-029.webp|439]]
>
> The diaphragm is nothing more than a thin disk of sheet metal, upon which an incoming air pressure signal presses. Force on the diaphragm is a simple function of signal pressure (P) and diaphragm area (A), as described by the standard force-pressure-area equation:
>
> If the diaphragm is taut, the elasticity of the metal allows it to also function as a spring. This allows the force to translate into displacement (motion), forming a definite relationship between applied air pressure and control rod position. Thus, the applied air pressure input will exert control over the output pressure.
>
> 14.3. PILOT VALVES AND PNEUMATIC AMPLIFYING RELAYS 935
>
> It is easy to see how the input air signal exerts control over the output air signal in these two illustrations:
>
> ![[c165-030.webp|207]]
>
> ![[c165-031.webp|203]]
>
> Since there is a direct relationship between input pressure and output pressure in this pneumatic relay, we classify it as a direct-acting relay. If we were to add an actuating diaphragm to the first pilot valve design, we would have a reverse-acting relay as shown here:
>
> ![[c165-032.webp|79]]
>
> ![[c165-033.webp|204]]
>
> 936 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> The gain (A) of any pneumatic relay is defined just the same as the gain of any electronic amplifier circuit, the ratio of output change to input change:
>
> A = ∆Output
>
> ∆Input
>
> For example, if an input pressure change of ∆2 PSI results in an output pressure change of ∆12.9 PSI, the gain of the pneumatic relay is 6.45.
>
> Whether or not a pneumatic relay provides a pressure gain, it is guaranteed to provide a volume gain which is necessary to make pneumatic field instruments practical. Note how the diaphragm chamber where the input pressure goes is sealed oﬀ: this means there will be no continual draw (or leakage) of input signal air volume. Any pneumatic sensing element sending a pressure signal to the input of a pneumatic relay will not be “loaded” by the relay. The relay, on the other hand, is able to supply or vent a continual flow of air at its output port as needed. Just as a transistor amplifier circuit presents a light load to the input signal and a comparatively “heavy” source/sink capacity to any load connecting to its output terminals, pneumatic relays similarly boost the volume capacity of a pneumatic signal. Recall that this was precisely our goal for increasing the responsiveness of a baﬄe/nozzle mechanism: to have a pneumatic amplifier capable of boosting the nozzle’s backpressure signal.
>
> 14.3. PILOT VALVES AND PNEUMATIC AMPLIFYING RELAYS 937
>
> Adding a pneumatic pressure-amplifying relay to a force-balance system such as our hypothetical laboratory scale improves the performance of that pneumatic system in multiple ways:
>
> ![[c165-034.webp|438]]
>
> The pressure gain of the pneumatic amplifying relay makes the force-balancing bellows respond more aggressively to changes in baﬄe position than it could on its own. This makes the scale more sensitive, better able to sense small changes in applied weight.
>
> The volume gain of the pneumatic amplifying relay results in greatly decreased response time to changes in applied weight. Without a relay in the system, the rate at which the force-balance bellows fills and empties with compressed air is a direct function of the orifice’s and nozzle’s restrictiveness, respectively. Nozzles and orifices designed for high restriction (small diameters) work well to conserve air usage over time, but they also limit the rate of air flow in or out of the feedback bellows. With an amplifying relay in place, however, we get the best of both worlds: the nozzle and orifice bores may be minimized for minimum air consumption, while the relay’s valves may be made large enough to ensure high flow capacity to and from the bellows for quick response.
>
> It should be noted that the principles of self-balancing mechanisms, baﬄes and nozzles, amplifying relays, and the like are not limited to pneumatic systems. It is also possible to build selfbalancing hydraulic systems using all the same principles, the only diﬀerence being the use of liquid (oil) as the working fluid instead of gas (air). An example of a force-balance hydraulic system is the ASCO model NH90 “Hydramotor” linear actuator, which uses a self-contained hydraulic pump and reservoir to provide pressurized oil for the mechanism, a baﬄe/nozzle mechanism to detect out-of-balance conditions, and a hydraulic amplifying relay to boost the nozzle backpressure signal to perform useful work through a hydraulic actuating cylinder.
>
> 938 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> The Foxboro corporation designed a great many of their pneumatic instruments using just one style of (highly sensitive) amplifying relay:
>
> ![[c165-035.webp|255]]
>
> ![[c165-036.webp|197]]
>
> The motion of the diaphragm actuates a pair of valves: one with a cone-shaped plug and the other with a metal ball for a plug. The ball-plug admits supply air to the output port, while the cone-shaped “stem valve” plug vents excess air pressure to the vent port.
>
> The following photograph shows one of these relay units:
>
> ![[c165-037.webp|360]]
>
> Two slotted-drive screws attach the relay to the rest of the controller mechanism, while two smaller (Phillips-drive) screws hold the relay assembly together.
>
> 14.3. PILOT VALVES AND PNEUMATIC AMPLIFYING RELAYS 939
>
> The Fisher corporation used a diﬀerent style of amplifying relay in some of their legacy pneumatic instruments:
>
> ![[c165-038.webp|273]]
>
> The following photograph shows one of these relay units (colored black) attached to the back of a model 546 I/P transducer (colored grey):
>
> ![[c165-039.webp|270]]
>
> The pressure gain of this Fisher relay is much less than that of the Foxboro relay, since output pressure in the Fisher relay acts against input pressure by exerting force on a sizable diaphragm. The movable vent seat in the Fisher relay makes this design a “non-bleeding” type, meaning it possesses the ability to close both supply and vent valves at the same time, allowing it to hold an output air pressure between saturation limits without bleeding a substantial amount of compressed air to atmosphere through the vent. The Foxboro relay design, by contrast, is a “bleeding type,” whose ball and stem valves cannot close simultaneously, and thus always bleeds some compressed air to atmosphere so long as the output pressure remains somewhere between saturation limits.
>
> 940 CHAPTER 14. PNEUMATIC INSTRUMENTATION

## 14.4 Analogy to opamp circuits

> [!sec]- Read 14.4
> Self-balancing pneumatic instrument mechanisms are very similar to negative-feedback operational amplifier circuits, in that negative feedback is used to generate an output signal in precise proportion to an input signal. This section compares simple operational amplifier (“opamp”) circuits with analogous pneumatic mechanisms for the purpose of illustrating how negative feedback works, and learning how to generally analyze pneumatic mechanisms.
>
> In the following illustration, we see an opamp with no feedback (open loop), next to a baﬄe/nozzle mechanism with no feedback (open loop):
>
> ![[c165-040.webp|526]]
>
> For each system there is an input and an output. For the opamp, input and output are both electrical (voltage) signals: Vin is the diﬀerential voltage between the two input terminals, and Vout is the single-ended voltage measured between the output terminal and ground. For the baﬄe/nozzle, the input is the physical gap between the baﬄe and nozzle (xin) while the output is the backpressure indicated by the pressure gauge (Pout).
>
> Both systems have very large gains. Operational amplifier open-loop gains typically exceed 200000 (over 100 dB), and we have already seen how just a few thousandths of an inch of baﬄe motion is enough to drive the backpressure of a nozzle nearly to its limits (supply pressure and atmospheric pressure, respectively).
>
> Gain (A) is always defined as the ratio between output and input for a system. Mathematically, it is the quotient of output change and input change, with “change” represented by the triangular Greek capital-letter delta (∆)5:
>
> Gain = A = ∆Output
>
> ∆Input
>
> Normally, gain is a unitless ratio. We can easily see this for the opamp circuit, since both output and input are voltages, any unit of measurement for voltage would cancel in the quotient, leaving a unitless quantity. This is not so evident in the baﬄe/nozzle system, with the output represented in units of pressure and the input represented in units of distance.
>
> ![[c165-041.webp|524]]
>
> 14.4. ANALOGY TO OPAMP CIRCUITS 941
>
> If we were to add a bellows to the baﬄe/nozzle mechanism, we would have a system that inputs and outputs fluid pressure, allowing us to more formally define the gain of the system as a unitless ratio of ∆Pout
>
> ![[c165-042.webp|372]]
>
> We may modify this mechanism slightly to make it an even more realistic analogue of an operational amplifier circuit by adding a second input bellows in direct opposition to the first:
>
> ![[c165-043.webp|390]]
>
> Now our mechanism is a diﬀerential-input pneumatic relay. Pressure applied to the “noninverting” input bellows presses the baﬄe toward the nozzle, causing the output pressure to rise dramatically. Pressure applied to the “inverting” input bellows presses the baﬄe away from the nozzle, causing the output pressure to fall dramatically. Exactly equal pressures simultaneously applied to both bellows causes no baﬄe motion at all, resulting in no change in output pressure. This is analogous to an electronic operational amplifier: positive voltage applied to the noninverting (+) input strongly drives the output voltage more positive, while positive voltage applied to the inverting (−) input strongly drives the output voltage more negative.
>
> Given the extreme sensitivity of a baﬄe/nozzle mechanism, the pneumatic gain of this device will be quite large. Like its electronic counterpart – the opamp circuit – miniscule input signal levels are suﬃcient to fully saturate the output.
>
> 942 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> Electronic operational amplifiers and pneumatic relays find their greatest application where we use feedback, sending all or part of the output signal back to one of the inputs of the device. The most common form of feedback is negative feedback, where the output signal works in such a way as to negate (compensate) itself. The general eﬀect of negative feedback is to decrease the gain of a system, and also make that system’s response more linear over the operating range. This is not an easy concept to grasp, however, and so we will explore the eﬀect of adding negative feedback in detail for both systems.
>
> The simplest implementation of negative feedback is a condition where the entire strength of the output signal gets “fed back” to the amplifier system in degenerative fashion. For an opamp, this simply means connecting the output terminal directly to the inverting input terminal, to form a circuit known as a voltage follower:
>
> ![[c165-044.webp|142]]
>
> We call this “negative” or “degenerative” feedback because its eﬀect is counteractive in nature. If the output voltage rises too high, the eﬀect of feeding this signal to the inverting input will be to bring the output voltage back down again. Likewise, if the output voltage is too low, the inverting input will sense this and act to bring it back up again. Self-correction is the hallmark of any negative-feedback system.
>
> Having connected the inverting input directly to the output of the opamp leaves us with the noninverting terminal as the sole input. Thus, our input voltage signal is a ground-referenced voltage just like the output. Electronics students learn that the voltage gain of this circuit is unity (1), meaning that the output will assume whatever voltage level is present at the input, within the limits of the opamp’s power supply. This is why the circuit is called a “voltage follower”: the output voltage mimics, or follows, the input voltage. If we were to send a voltage signal of 5 volts to the noninverting terminal of this opamp circuit, it would output 5 volts, provided that the power supply exceeds 5 volts in potential from ground. What is not always taught to electronics students is why this is true.
>
> 14.4. ANALOGY TO OPAMP CIRCUITS 943
>
> Let’s mathematically analyze why the gain of a “voltage follower” opamp circuit is unity. First, we will start with the equation representing the open-loop output of an opamp, as a function of its diﬀerential input voltage:
>
> ![[c165-045.webp|154]]
>
> As stated before, the open-loop voltage gain of an opamp is typically very large (AOL = 200000 or more!) which means only a tiny voltage diﬀerence between the noninverting and inverting inputs (Vin(+) −Vin(−)) is necessary to drive the opamp’s output voltage to saturation.
>
> Connecting the opamp’s output terminal to its own inverting input terminal simplifies the scenario because it makes those two terminals equipotential to each other (i.e. the output and inverting input terminals now have the same potential at all times):
>
> ![[c165-046.webp|142]]
>
> With these two terminals directly connected, Vout and Vin(−) are now one and the same. This means we may substitute Vout for Vin(−) in the equation, while Vin(+) simply becomes Vin since it is now the only remaining input. Reducing the equation to the two variables of Vout and Vin and a constant (AOL) allows us to solve for overall voltage gain ( Vout
>
> Vin ) as a function of the opamp’s internal voltage gain (AOL). The following sequence of algebraic manipulations shows how this is done:
>
> ![[c165-047.webp|128]]
>
> ![[c165-048.webp|142]]
>
> Overall gain = Vout
>
> ![[c165-049.webp|85]]
>
> 944 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> If we assume an internal opamp gain of 200000, the overall gain will be very nearly equal to unity (0.999995). Moreover, this near-unity gain will remain quite stable despite large changes in the opamp’s internal (open-loop) gain. The following table shows the eﬀect of major AOL changes on overall voltage gain (AV ):
>
> AOL AV Internal gain Overall gain 100000 0.99999 200000 0.999995 300000 0.999997 500000 0.999998 1000000 0.999999
>
> Note how an order of magnitude change6 in AOL (from 100000 to 1000000) results is a miniscule change in overall voltage gain (from 0.99999 to 0.999999). Negative feedback clearly has a stabilizing eﬀect on the closed-loop gain: the internal gain of the operational amplifier may drift considerably over time with negligible eﬀect on the voltage follower circuit’s overall gain. It was this principle that led Harold Black in the late 1920’s to apply negative feedback to the design of very stable telephone amplifier circuits. His discovery led to the development of electronic amplifiers exhibiting very stable gains despite internal changes such as vacuum tube aging, power supply drift, etc.
>
> ![[c165-050.webp|540]]
>
> 14.4. ANALOGY TO OPAMP CIRCUITS 945
>
> If we subject our voltage follower circuit to a constant input voltage of exactly 5 volts, we may expand the table to show the eﬀect of changing open-loop gain on the output voltage, and also the diﬀerential voltage appearing between the opamp’s two input terminals:
>
> ![[c165-051.webp|392]]
>
> AOL AV Vout Vin(+) −Vin(−) Internal gain Overall gain Output voltage Diﬀerential voltage 100000 0.99999 4.99995 0.00005 200000 0.999995 4.999975 0.000025 300000 0.999997 4.99998 0.00002 500000 0.999998 4.99999 0.00001 1000000 0.999999 4.999995 0.000005
>
> With such extremely high open-loop voltage gains, it hardly requires any diﬀerence in voltage between the two input terminals to generate the necessary output voltage to match the input. Negative feedback has “tamed” the opamp’s extremely large gain to a value that is nearly 1. Thus, Vout = Vin for all practical purposes, and the opamp’s diﬀerential voltage input is zero for all practical purposes.
>
> 946 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> One of the “simplifying assumptions” electronics technicians and engineers make when analyzing opamp circuits is that the diﬀerential input voltage in any negative feedback circuit is zero. As we see in the above table, this assumption is very nearly true7. Following this assumption to its logical consequence allows us to predict the output voltage of any negative feedback opamp circuit quite simply. For example:
>
> ![[c165-052.webp|236]]
>
> ![[c165-053.webp|227]]
>
> ![[c165-054.webp|99]]
>
> Building on this assumption, we may conclude that the opamp will output whatever voltage it must to maintain zero diﬀerential voltage between its inputs. In other words, we assume zero volts between the two input terminals of the opamp, then calculate what the output voltage must be in order for that condition to remain true. If we assume there will be zero diﬀerential voltage between the two input terminals of the opamp, we see that the output voltage will exactly equal the input voltage, for that is what must happen here in order for the two opamp input terminals to see equal potentials. We don’t even need to evaluate a mathematical formula to tell what the voltage follower will do with a 5 volt input – the simplifying assumption lets us directly conclude Vout = Vin.
>
> ![[c165-055.webp|540]]
>
> 14.4. ANALOGY TO OPAMP CIRCUITS 947
>
> Now let us apply negative feedback to our diﬀerential-input pneumatic relay and analyze it similarly. The simplest and most direct form of negative feedback is to connect the output pressure line to the inverting bellows. This leaves only one input pressure port remaining:
>
> ![[c165-056.webp|195]]
>
> It should be clear that the inverting bellows, which now experiences the same pressure (Pout) as the pressure gauge, introduces negative feedback into the system. If the output pressure happens to rise too high, the baﬄe will be pushed away from the nozzle by the force of the feedback bellows, causing backpressure to decrease and stabilize. Likewise, if the output pressure happens to go too low, the baﬄe will move closer to the nozzle and cause the backpressure to rise again.
>
> As we have seen already, the baﬄe/nozzle is exceptionally sensitive: only a few thousandths of an inch of motion being suﬃcient to saturate the nozzle backpressure to either extreme (supply air pressure or zero, depending on which direction the baﬄe moves). This is analogous to the high gain of an operational amplifier, requiring only a few microvolts of potential diﬀerence between the input terminals to saturate the amplifier’s output to full “rail” voltage. This being the case, we may conclude the nozzle backpressure can assume any value needed with negligible pressure diﬀerence between the two opposed bellows. From this we may conclude the system naturally seeks a condition where the pressure inside the feedback bellows matches the pressure inside the “input” bellows. In other words, Pout will (very nearly) equal Pin with negative feedback in eﬀect.
>
> Introducing negative feedback to the opamp led to a condition where the diﬀerential input voltage was held to (nearly) zero. In fact, this potential was so small as to safely consider it a constant zero microvolts for the purpose of more easily analyzing the output response of the system. We may make the exact same “simplifying assumption” for the pneumatic mechanism: we will assume zero baﬄe/nozzle gap motion (i.e. the gap remains constant) so long as negative feedback is at work.
>
> Building on this assumption, we may conclude the nozzle backpressure will rise or fall to whatever value it must in order to maintain a constant baﬄe/nozzle gap at all times. In other words, we may analyze the operation of a pneumatic feedback mechanism for any given input condition by assuming a constant baﬄe/nozzle gap, then calculate what the output pressure must be in order for that assumption to remain true.
>
> If we simply assume the baﬄe/nozzle gap will be held constant through the action of negative feedback, we may conclude in this case that the output pressure is exactly equal to the input pressure, since that is what must happen in order for the two pressures to exactly oppose each other through two identical bellows to hold the baﬄe at a constant gap from the nozzle.
>
> 948 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> The analytical technique of assuming perfect balance in a negative feedback system works just as well for more complicated systems. Consider the following opamp circuit:
>
> ![[c165-057.webp|227]]
>
> Here, negative feedback occurs through a voltage divider from the output terminal to the inverting input terminal, such that only one-half of the output voltage gets “fed back” degeneratively. If we follow our simplifying assumption that perfect balance (zero diﬀerence of voltage) will be achieved between the two opamp input terminals due to the balancing action of negative feedback, we conclude Vout must be exactly twice the magnitude of Vin. In other words, the output voltage must increase to twice the value of the input voltage in order for the divided feedback signal to exactly match the input signal. Thus, feeding back half the output voltage yields an overall voltage gain of two.
>
> If we make the same (analogous) change to the pneumatic system, we see the same eﬀect:
>
> ![[c165-058.webp|195]]
>
> Here, the feedback bellows has half the surface area of the input bellows. This results in half the amount of force applied to the beam for the same amount of pressure. If we follow our simplifying assumption that perfect balance (zero baﬄe motion) will be achieved due to the balancing action of negative feedback, we conclude Pout must be exactly twice the magnitude of Pin. In other words, the output pressure must increase to twice the value of the input pressure in order for the divided feedback force to exactly match the input force and prevent the baﬄe from moving. Thus, our pneumatic mechanism has a pressure gain of two, just like the opamp circuit with divided feedback had a voltage gain of two.
>
> 14.4. ANALOGY TO OPAMP CIRCUITS 949
>
> We could have achieved the same eﬀect by moving the feedback bellows to a lower position on the force beam instead of changing its surface area:
>
> ![[c165-059.webp|195]]
>
> This arrangement eﬀectively reduces the feedback force by placing the feedback bellows at a mechanical disadvantage to the input bellows. If the distance between the feedback bellows tip and the force beam pivot is exactly half the distance between the input bellows tip and the force beam pivot, the eﬀective force ratio will be one-half. The result of this “divided” feedback force is that the output pressure must rise to twice the value of the input pressure, since the output pressure is at a mechanical disadvantage to the input. Once again, we see a balancing mechanism with a gain of two.
>
> Pneumatic instruments built such that bellows’ forces directly oppose one another in the same line of action to constrain the motion are known as “force balance” systems. Instruments built such that bellows’ forces oppose one another through diﬀerent lever lengths pivoting around the same fulcrum point (such as in the last system) are technically known as “moment8 balance” systems. Instead of two equal forces balancing, we have two equal “moments” or torques balancing. However, one will often find that “moment balance” instruments are commonly referred to as “force balance” because the two principles are so similar. In either case, the result of the balance is that actual motion is constrained to an absolute minimum, like a tug-of-war where the two sides are perfectly matched in pulling force.
>
> ![[c165-060.webp|539]]
>
> 950 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> An entirely diﬀerent classification of pneumatic instrument is known as motion balance. The same “simplifying assumption” of zero baﬄe/nozzle gap motion holds true for the analysis of these mechanisms as well:
>
> ![[c165-061.webp|237]]
>
> In this particular mechanism there is no fixed pivot for the beam. Instead, the beam hangs between the ends of two bellows units, aﬃxed by pivoting links. As input pressure increases, the input bellows expands outward, attempting to push the beam closer to the nozzle. However, if we follow our assumption that negative feedback holds the nozzle gap constant, we see that the feedback bellows must expand the same amount, and thus (if it has the same area and spring characteristics9 as the input bellows) the output pressure must equal the input pressure:
>
> ![[c165-062.webp|237]]
>
> We call this a motion balance system instead of a force balance system because we see two motions working in complementary fashion to maintain a constant baﬄe/nozzle gap instead of two forces working against each other to maintain all components in their original positions.
>
> The distinction between motion-balance and force-balance is a source of confusion for many people, but it is an important concept to master in order to analyze the responses of each and to understand how to calibrate each type of instrument. Perhaps the easiest way to distinguish one from the other is to apply the “simplifying assumption” of a constant baﬄe/nozzle gap and ask the question, “Must the components move as the signal pressures explore their full ranges?” An analogy to help distinguish force-balance from motion-balance is that of tug-of-war contestants versus ballroom dancers. Two people competing in a tug-of-war maintain a steady gap between themselves and the line only by precisely countering each other’s force: if their forces are perfectly balanced (equal and opposite), they will not move relative to the line. By contrast, two ballroom dancers maintain a steady gap between themselves only by moving the same distance: if their motions are perfectly balanced, the gap between them will not change. Again, the same question applies: do
>
> ![[c165-063.webp|540]]
>
> 14.4. ANALOGY TO OPAMP CIRCUITS 951 the people actually move in the act of maintaining equilibrium? If so, theirs is a motion-balance system; if not, theirs is a force-balance system.
>
> In a force-balance pneumatic mechanism, the components (ideally) do not move. In fact, if there were such a thing as an infinitely sensitive baﬄe/nozzle mechanism (where the baﬄe/nozzle gap held perfectly constant at all times), there would be absolutely no motion at all occurring in a force-balance mechanism! However, even with an infinitely sensitive baﬄe/nozzle detector, a motionbalance mechanism would still visibly move in its eﬀort to keep the baﬄe-nozzle gap constant as the pneumatic pressures rose and fell over their respective ranges. This is the most reliable “test” I have found to distinguish one type of mechanism from the other10.
>
> The gain of a motion-balance pneumatic instrument may be changed by altering the bellows-tonozzle distance such that one of the two bellows has more eﬀect than the other. For instance, this system has a gain of 2, since the feedback bellows must move twice as far as the input bellows in order to maintain a constant nozzle gap:
>
> ![[c165-064.webp|237]]
>
> Force-balance (and moment-balance) instruments are generally considered more accurate than motion-balance instruments because motion-balance instruments rely on the pressure elements (bellows, diaphragms, or bourdon tubes) possessing predictable spring characteristics. Since pressure must accurately translate to motion in a motion-balance system, there must be a predictable relationship between pressure and motion in order for the instrument to maintain accuracy. If anything happens to aﬀect this pressure/motion relationship such as metal fatigue or temperature change, the instrument’s calibration will drift. Since there is negligible motion in a force-balance system, pressure element spring characteristics are irrelevant to the operation of these devices, and their calibrations remain more stable over time.
>
> ![[c165-065.webp|540]]
>
> 952 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> Both force- and motion-balance pneumatic instruments are usually equipped with an amplifying relay between the nozzle backpressure chamber and the feedback bellows. The purpose of an amplifying relay in a self-balancing pneumatic system is twofold: first, it boosts the open-loop gain of the mechanism so that its overall gain may be more predictable and stable; second, it provides additional flow capacity to fill and empty long pneumatic signal tubes necessary to convey the output air pressure signal to remote locations. The following illustration shows how a pneumatic amplifying relay may be used to improve the performance of our demonstration force-balance mechanism:
>
> ![[c165-066.webp|379]]
>
> Adding a relay to a self-balancing pneumatic system is analogous to increasing the open-loop voltage gain of an opamp (AOL) by several-fold: it makes the overall gain closer to ideal. The overall gain of the system, though, is dictated by the ratio of bellows leverage on the force beam, just like the overall gain of a negative-feedback opamp circuit is dictated by the feedback network and not by the opamp’s internal (open-loop) voltage gain.

## 14.5 Analysis of practical pneumatic instruments

> [!sec]- Read 14.5
> To better understand the design and operation of self-balancing pneumatic mechanisms, it is helpful to examine the workings of some actual instruments. In this section, we will explore three diﬀerent pneumatic instruments: the Foxboro model 13A diﬀerential pressure transmitter, the Foxboro model E69 I/P (electro-pneumatic) transducer, the Fisher model 546 I/P (electro-pneumatic) transducer, and the Fisher-Rosemount model 846 I/P (electro-pneumatic) transducer.
>
> 14.5. ANALYSIS OF PRACTICAL PNEUMATIC INSTRUMENTS 953
>
> #### 14.5.1 Foxboro model 13A diﬀerential pressure transmitter
>
> Perhaps one of the most popular pneumatic industrial instruments ever manufactured is the Foxboro model 13 diﬀerential pressure transmitter. A photograph of one with the cover removed is shown here:
>
> ![[c165-067.webp|450]]
>
> 954 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> A functional illustration of this instrument identifies its major components:
>
> ![[c165-068.webp|428]]
>
> Part of the reason for this instrument’s popularity is the extreme utility of diﬀerential pressure transmitters in general. A “DP cell” may be used to measure pressure, vacuum, pressure diﬀerential,
>
> 14.5. ANALYSIS OF PRACTICAL PNEUMATIC INSTRUMENTS 955 liquid level, liquid or gas flow, and even liquid density. A reason for this particular diﬀerential transmitter’s popularity is its excellent design: the Foxboro model 13 transmitter is rugged, easy to calibrate, and quite accurate.
>
> Like so many pneumatic instruments, the model 13 transmitter uses the force-balance (more precisely, the moment-balance) principle whereby any shift in position is sensed by a detector (the baﬄe/nozzle assembly) and immediately corrected through negative feedback to restore equilibrium. As a result, the output air pressure signal becomes an analogue of the diﬀerential process fluid pressure sensed by the diaphragm capsule. In the following photograph you can see my index finger pointing to the baﬄe/nozzle mechanism at the top of the transmitter:
>
> ![[c165-069.webp|270]]
>
> Let’s analyze the behavior of this transmitter step-by-step as it senses an increasing pressure on the “High pressure” input port. As the pressure here increases, the large diaphragm capsule is forced to the right. The same eﬀect would occur if the pressure on the “Low pressure” input port were to decrease. This is a diﬀerential pressure transmitter, meaning it responds to fluid pressure diﬀerences sensed between the two input ports.
>
> This resultant motion of the capsule tugs on the thin flexure connecting it to the force bar. The force bar pivots at the fulcrum (where the small diaphragm seal is located) in a counter-clockwise rotation, tugging the flexure at the top of the force bar. This motion causes the range bar to also pivot at its fulcrum (the sharp-edged “range wheel”), moving the baﬄe closer to the nozzle.
>
> As the baﬄe approaches the nozzle, air flow through the nozzle becomes more restricted, accumulating backpressure in the nozzle. This backpressure increase is greatly amplified in the relay, sending an increasing air pressure signal both to the output line and to the bellows at the bottom of the range bar. Increasing pneumatic pressure in the bellows causes it to push harder on the bottom of the range bar, negating the initial motion11 and returning the range bar (and force
>
> ![[c165-070.webp|540]]
>
> 956 CHAPTER 14. PNEUMATIC INSTRUMENTATION bar) to their near-original positions.
>
> Calibration of this instrument is accomplished through two adjustments: the zero screw and the range wheel. The zero screw simply adds tension to the bottom of the range bar, pulling it in such a direction as to further oppose the bellows’ force as the zero screw is turned clockwise. This action attempts to push the baﬄe closer to the nozzle and therefore increases air pressure to the bellows to achieve equilibrium. Turning the range wheel alters the lever ratio of the range bar, changing the ratio of capsule force to bellows force and thereby adjusting the transmitter’s span. The following photograph shows the range bar and range wheel of the instrument:
>
> ![[c165-071.webp|269]]
>
> 14.5. ANALYSIS OF PRACTICAL PNEUMATIC INSTRUMENTS 957
>
> As in all instruments, the zero adjustment works by adding or subtracting a quantity, while the span adjustment works by multiplying or dividing a quantity. In the Foxboro model 13 pneumatic transmitter, the quantity in question is force, since this is a force-balance mechanism. The zero screw adds or subtracts force to the mechanical system by tensioning a spring, while the range wheel multiplies or divides force in the system by changing the mechanical advantage (force ratio) of a lever.
>
> ![[c165-072.webp|284]]
>
> 958 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> #### 14.5.2 Foxboro model E69 “I/P” electro-pneumatic transducer
>
> The purpose of any “I/P” transducer is to convert an electrical signal into a corresponding pneumatic signal. In most cases, this means an input of 4-20 mA DC and an output of 3-15 PSI, but alternative ranges do exist.
>
> An example of an I/P transducer manufactured by Foxboro is the model E69, shown here:
>
> ![[c165-073.webp|450]]
>
> Two pressure gauges indicate supply and output pressure, respectively. Wires convey the 4-20 mA electrical signal into the coil unit inside the transducer.
>
> 14.5. ANALYSIS OF PRACTICAL PNEUMATIC INSTRUMENTS 959
>
> A view with the cover removed shows the balancing mechanism used to generate a pneumatic pressure signal from the electric current input. The baﬄe/nozzle may be seen at the left of the mechanism, the nozzle located at the end of a bent tube, facing the flat baﬄe on the surface of the circular coil unit:
>
> ![[c165-074.webp|450]]
>
> As electric current passes through the coil, it produces a magnetic field which reacts against a permanent magnet’s field to generate a torque. This torque causes the coil to rotate counterclockwise (as viewed in the picture), with the baﬄe connected to the rotating assembly. Thus, the baﬄe moves like the needle of an analog electric meter movement in response to current: the more current through the coil, the more the coil assembly moves (and the baﬄe moves with it).
>
> The nozzle faces this baﬄe, so when the baﬄe begins to move toward the nozzle, backpressure within the nozzle rises. This rising pressure is amplified by the relay, with the output pressure applied to a bellows. As the bellows expands, it draws the nozzle away from the advancing baﬄe, achieving balance by matching one motion (the baﬄe’s) with another motion (the nozzle’s). In other words, the nozzle “backs away” as the baﬄe “advances toward:” the motion of one is matched by the motion of the other, making this a motion-balance instrument.
>
> 960 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> A closer view shows the baﬄe and nozzle in detail:
>
> ![[c165-075.webp|270]]
>
> Increased current through the wire coil causes the baﬄe to move toward the right (as pictured) toward the nozzle. The nozzle in response backs away (also to the right) to hold the baﬄe/nozzle gap constant.
>
> Interestingly, the model E69 transducer employs the same pneumatic amplifying relay used in virtually every Foxboro pneumatic instrument:
>
> ![[c165-076.webp|270]]
>
> This amplifying relay makes the system more responsive than it would be otherwise, increasing sensitivity and precision. The relay also serves as an air volume amplifier, either sourcing (supplying) or sinking (venting) air to and from a control valve actuator much more rapidly than the nozzle and orifice could do alone.
>
> 14.5. ANALYSIS OF PRACTICAL PNEUMATIC INSTRUMENTS 961
>
> As in all instruments, the zero adjustment works by adding or subtracting a quantity, while the span adjustment works by multiplying or dividing a quantity. In the Foxboro model E69 transducer, the quantity in question is motion, since this is a motion-balance mechanism. The zero adjustment adds or subtracts motion by oﬀsetting the position of the nozzle closer to or farther away from the baﬄe. A close-up photograph of the zero adjustment screw shows it pressing against a tab to rotate the mounting baseplate upon which the coil unit is fixed. Rotating this baseplate add or subtracts angular displacement to/from the baﬄe’s motion:
>
> ![[c165-077.webp|450]]
>
> 962 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> The span adjustment consists of changing the position of the nozzle relative to the baﬄe’s center of rotation (axis), so that a given amount of rotation equates to a diﬀerent amount of balancing motion required of the nozzle. If the nozzle is moved farther away from the baﬄe’s axis, the same rotation (angle) will result in greater nozzle motion (more output pressure) because the nozzle “sees” greater baﬄe movement. If the nozzle is moved closer toward the baﬄe’s axis, the same rotation (angle) will result in less nozzle motion (less output pressure) because the nozzle “sees” less baﬄe movement12. The eﬀect is not unlike the diﬀerence between a baseball striking the tip of a swung bat versus striking in the middle of a swung bat: the baseball struck by the tip of the bat “sees” a faster-moving bat than the baseball struck by the middle of the bat.
>
> This span adjustment in the E69 mechanism consists of a pair of nuts locking the base of the bellows unit at a fixed distance from the baﬄe’s axis. Changing this distance alters the eﬀective radius of the baﬄe as it swings around its center, therefore altering the gain (or span) of the motionbalance system:
>
> ![[c165-078.webp|450]]
>
> ![[c165-079.webp|540]]
>
> 14.5. ANALYSIS OF PRACTICAL PNEUMATIC INSTRUMENTS 963
>
> #### 14.5.3 Fisher model 546 “I/P” electro-pneumatic transducer
>
> The Fisher model 546 I/P transducer performs the same signal-conversion function (mA into PSI) as the Foxboro model E69, but it does so quite diﬀerently. The following photograph shows the internal mechanism of the model 546 transducer with its cover removed:
>
> ![[c165-080.webp|450]]
>
> 964 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> This particular instrument’s construction tends to obscure its function, so I will use an illustrative diagram to describe its operation:
>
> ![[c165-081.webp|393]]
>
> The heart of this mechanism is a ferrous13 beam, located between the poles of a permanent magnet assembly, and centered within an electromagnet coil (solenoid). Current passing through the electromagnet coil imparts magnetic poles to the ends of the beam. Following the arrow head/tail convention shown in the coil windings (the dots versus X marks) representing conventional flow vectors pointing out of the page (top) and going into the page (bottom) for the coil wrapped around the beam, the right-hand rule tells us that the beam will magnetize with the right-hand side being “North” and the left-hand side being “South.” This electro-magnetic polarity interacts with the permanent-magnetic poles to torque the beam clockwise around its pivot point (fulcrum), pushing the right-hand side down toward the nozzle.
>
> 14.5. ANALYSIS OF PRACTICAL PNEUMATIC INSTRUMENTS 965
>
> Any advance of the beam toward the nozzle will increase nozzle backpressure, which is then fed to the balancing bellows at the other end of the beam. That bellows provides a restoring force to the beam to return it (nearly) to its original position. The phenomenon of an input force being counter-acted by a balancing force to ensure negligible motion is the defining characteristic of a force-balance system. This is the same basic principle applied in the Foxboro model 13 diﬀerential pressure transmitter: an input force countered by an output force.
>
> If you examine the diagram carefully, you will notice that this instrument’s amplifying relay is not located within the force-balance feedback loop. The nozzle’s backpressure is directly fed back to the balancing bellows with no amplification at all. A relay does exist, but its purpose is to provide a modest (approximately 2:1) pressure gain to raise the nozzle backpressure to standard levels (3-15 PSI, or 6-30 PSI).
>
> 966 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> The next photograph shows the solenoid coil, force beam, and nozzle. If you look closely, you can see the copper-colored windings of the coil buried within the mechanism. The zero-adjustment spring is located above the beam, centered with the nozzle (below the beam):
>
> ![[c165-082.webp|450]]
>
> Fisher manufactured these I/P transducers with two diﬀerent pneumatic ranges: 3-15 PSI and 6-30 PSI. The mechanical diﬀerence between the two models was the size of feedback bellows used in each. In order to achieve the greater pressure range (6-30 PSI), a smaller feedback bellows was used. This may seem backward at first, but it makes perfect sense if you mentally follow the operation of the force-balance mechanism. In order to generate a greater air pressure for a given electric current through the coil, we must place the air pressure at a mechanical disadvantage to force it to rise higher than it ordinarily would in achieving balance. One way to do this is to decrease the eﬀective area of the bellows14, so that it takes a greater air pressure to generate the same amount of balancing force on the beam.
>
> ![[c165-083.webp|540]]
>
> 14.5. ANALYSIS OF PRACTICAL PNEUMATIC INSTRUMENTS 967
>
> A 3-15 PSI bellows (left) is contrasted against a 6-30 PSI bellows (right) in this pair of photographs:
>
> ![[c165-084.webp|227]]
>
> ![[c165-085.webp|231]]
>
> The span adjustment for this I/P transducer functions by varying the permanent-magnetic field strength acting against the beam’s electro-magnetic field. Adjustment occurs through the use of a magnetic shunt: a ferrous plate moved closer to or farther away from the permanent magnets, providing an alternate (shunt, or bypass) path for magnetic flux away from the force beam. Moving the shunt farther away from the magnets strengthens the magnetic field “seen” by the beam, resulting in a multiplication of force on the beam and therefore a multiplication of output pressure. Moving the shunt closer to the magnets bypasses more of the magnetic flux, weakening the magnetic field “seen” by the beam and thereby diminishing the reaction force and also the output pressure.
>
> A view of the mechanism’s other side reveals the magnetic shunt plate, complete with an instructional arrow showing the correct direction to turn the adjustment screw to increase output span:
>
> ![[c165-086.webp|270]]
>
> 968 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> #### 14.5.4 Fisher-Rosemount model 846 “I/P” electro-pneumatic transducer
>
> The Fisher-Rosemount model 846 is a more modern I/P transducer than either the Foxboro model E69 or the Fisher model 546. It employs neither the force-balance nor the motion-balance principle in its operation, which makes it unique to analyze. This I/P unit is also unique in that it features a modular design allowing very convenient replacement of internal components when in service.
>
> This next photograph shows three model 846 I/P transducers attached to a metal panel, below a set of five Rosemount model 1151 pressure transmitters:
>
> ![[c165-087.webp|450]]
>
> A closer photograph reveals the unit in more detail:
>
> ![[c165-088.webp|270]]
>
> 14.5. ANALYSIS OF PRACTICAL PNEUMATIC INSTRUMENTS 969
>
> When one of the end-covers is unscrewed, the internal workings of the I/P may be removed as a single module. Both the removed module and the housing are shown in this photograph:
>
> ![[c165-089.webp|270]]
>
> Shown separately, you can see where the module’s current input terminals connect with matching pins in the housing. Even the zero and span adjustment potentiometers on the module circuit board are equipped with Velcro (hook and loop) pads, matching with pads attached to calibration screws on the housing. This simple yet eﬀective mechanical coupling allows screws located on the exterior housing to adjust resistances on the module’s circuit board for zero and span calibration, yet without exposing those delicate potentiometers to ambient weather conditions:
>
> ![[c165-090.webp|225]]
>
> ![[c165-091.webp|225]]
>
> Pneumatic (air) connections are made to the housing through standard 1/4 inch female NPT pipe threads. Compressed air passes to the module (and from the module back out to the housing) through ports, sealed from each other by O-rings15 located on the module.
>
> The primary benefit of this modular design is ease of maintenance in the field. If a module fails for any reason, it may be very quickly removed and replaced, with no disconnection and re-connection of signal wires or pneumatic tubes necessary.
>
> ![[c165-092.webp|539]]
>
> 970 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> As mentioned before, the feedback mechanism for this particular I/P transducer employs neither the force-balance nor the motion-balance principle. Rather, the negative feedback and balancing of this unit is done electronically rather than mechanically. The following diagram shows how this works:
>
> ![[c165-093.webp|349]]
>
> An electronic pressure sensor continuously monitors the output pressure, with its signal being electronically compared to the input (4-20 mA) signal by the control circuit to check for equivalence. If the output does not match the input, the control circuit drives the deflector motor with more or less current as needed, to deflect the air jet more or less as it exits one nozzle and is intercepted by the other to stimulate the pneumatic amplifying relay. Thus, we see the “balancing” internal to this I/P is done electronically rather than mechanically as it was in the other I/P relays (Foxboro model E69, Fisher model 546) explored in this section.
>
> Electronic components are less likely to drift in their calibration, and are less susceptible to the eﬀects of mechanical vibration and mounting orientation, than mechanical balancing components.
>
> 14.6. PROPER CARE AND FEEDING OF PNEUMATIC INSTRUMENTS 971

## 14.6 Proper care and feeding of pneumatic instruments

> [!sec]- Read 14.6
> Perhaps the most important rule to obey when using pneumatic instruments is to maintain clean and dry instrument air. Compressed air containing dirt, rust, oil, water, or other contaminants will cause operational problems for pneumatic instruments. First and foremost is the concern that tiny orifices and nozzles inside the pneumatic mechanisms will clog over time. Clogged orifices tend to result in decreased output pressure, while clogged nozzles tend to result in increased output pressure. In either case, the “first aid” repair is to pass a welding torch tip cleaner through the plugged hole to break loose the residue or debris plugging it.
>
> Moisture in compressed air tends to corrode metal parts inside pneumatic mechanisms. This corrosion may break loose to form debris that plugs orifices and nozzles, or it may simply eat through thin diaphragms and bellows until air leaks develop. Grossly excessive moisture will cause erratic operation as “plugs” of liquid travel through thin tubes, orifices, and nozzles designed only for air passage.
>
> A common mistake made when installing pneumatic instruments is to connect them to a generalservice (“utility”) compressed air supply instead of a dedicated instrument-service compressed air system. Utility air systems are designed to supply air tools and large air-powered actuators with pneumatic power. These high-flow compressed air systems are often seeded with antifreeze and/or lubricating chemicals to prolong the operating life of the piping and air-consuming devices, but the same liquids will wreak havoc on sensitive instrumentation. Instrument air supplies should be sourced by their own dedicated air compressor(s), complete with automatic air-dryer equipment, and distributed through stainless steel, copper, or plastic tubing (never black iron or galvanized iron pipe!).
>
> The worst example of moisture in an instrument air system I have ever witnessed is an event that happened at an oil refinery where I worked as an instrument technician. Someone on the operations staﬀdecided they would use 100 PSI instrument air to purge a process pipe filled with acid. Unfortunately, the acid pressure in the process pipe exceeded 100 PSI, and as a result acid flushed backward into the instrument air system. Within days most of the pneumatic instruments in that section of the refinery failed due to accelerated corrosion of metal components within the instruments. The total failure of multiple instruments over such a short time could have easily resulted in a disaster, but fortunately the crisis was minimal. Once the first couple of faulty instruments were disassembled after removal, the cause of failure became evident and the technicians took action to flush the lines of acid before too many more instruments suﬀered the same fate.
>
> Pneumatic instruments must be fed compressed air of the proper pressure as well. Just as electronic circuits require power supply voltages within specified limits, pneumatic instruments do not operate well if their air supply pressure is too low or too high. If the supply pressure is too low, the instrument cannot generate a full-scale output signal. If the supply pressure is too high, internal failure may result from ruptured diaphragms, seals, or bellows. Many pneumatic instruments are equipped with their own local pressure regulators directly attached to ensure each instrument receives the correct pressure despite pressure fluctuations in the supply line.
>
> Another “killer” of pneumatic instruments is mechanical vibration. These are precision mechanical devices, so they do not generally respond well to repeated shaking. At the very least, calibration adjustments may loosen and shift, causing the instrument’s accuracy to suﬀer. At worst, actual failure may result from component breakage16.
>
> 972 CHAPTER 14. PNEUMATIC INSTRUMENTATION

## 14.7 Advantages and disadvantages of pneumatic instruments

> [!sec]- Read 14.7
> The disadvantages of pneumatic instruments are painfully evident to anyone familiar with both pneumatic and electronic instruments. Sensitivity to vibration, changes in temperature, mounting position, and the like aﬀect calibration accuracy to a far greater degree for pneumatic instruments than electronic instruments. Compressed air is an expensive utility – much more expensive per equivalent watt-hour than electricity – making the operational cost of pneumatic instruments far greater than electronic. The installed cost of pneumatic instruments can be quite high as well, given the need for special (stainless steel, copper, or tough plastic) tubes to carry supply air and pneumatic signals to distant locations. The volume of air tubes used to convey pneumatic signals over distances acts as a low-pass filter, naturally damping the instrument’s response and thereby reducing its ability to respond quickly to changing process conditions. Pneumatic instruments cannot be made “smart” like electronic instruments, either. With all these disadvantages, one might wonder why pneumatic instruments are still used at all in modern industry.
>
> Part of the answer is legacy. For an industrial facility built decades ago, it makes little sense to replace instruments that still work just fine. The cost of labor to remove old tubing, install new conduit and wires, and configure new (expensive) electronic instruments often is not worth the benefits.
>
> However, pneumatic instruments actually enjoy some definite technical advantages which secure their continued use in certain applications even in the 21st century. One decided advantage is the intrinsic safety of pneumatic field instruments. Instruments that do not run on electricity cannot generate electrical sparks. This is of utmost importance in “classified” industrial environments where explosive gases, liquids, dusts, and powders exist. Pneumatic instruments are also self-purging. Their continual bleeding of compressed air from vent ports in pneumatic relays and nozzles acts as a natural clean-air purge for the inside of the instrument, preventing the intrusion of dust and vapor from the outside with a slight positive pressure inside the instrument case. It is not uncommon to find a field-mounted pneumatic instrument encrusted with corrosion and filth on the outside, but factory-clean on the inside due to this continual purge of clean air. Pneumatic instruments mounted inside larger enclosures with other devices tend to protect them all by providing a positive-pressure air purge for the entire enclosure.
>
> Some pneumatic instruments can also function in high-temperature and high-radiation environments that would damage electronic instruments. Although it is often possible to “harden” electronic field instruments to such harsh conditions, pneumatic instruments are practically immune by nature.
>
> An interesting feature of pneumatic instruments is that they may operate on compressed gases other than air. This is an advantage in remote natural gas installations, where the natural gas itself is sometimes used as a source of pneumatic “power” for instruments. So long as there is compressed natural gas in the pipeline to measure and to control, the instruments will operate. No air compressor or electrical power source is needed in these installations. What is needed, however,
>
> ![[c165-094.webp|540]]
>
> 14.8. REVIEW OF FUNDAMENTAL PRINCIPLES 973 is good filtering equipment to prevent contaminants in the natural gas (dirt, debris, liquids) from causing problems within the sensitive instrument mechanisms.

## 14.8 Review of fundamental principles

> [!sec]- Read 14.8
> Shown here is a partial listing of principles applied in the subject matter of this chapter, given for the purpose of expanding the reader’s view of this chapter’s concepts and of their general interrelationships with concepts elsewhere in the book. Your abilities as a problem-solver and as a life-long learner will be greatly enhanced by mastering the applications of these principles to a wide variety of topics, the more varied the better.
>
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to instrument input/output scaling.
>
> - Pascal’s principle: changes in fluid pressure are transmitted evenly throughout an enclosed fluid volume. Relevant to pneumatic signaling, where air pressure is evenly distributed throughout a signal tube so that the pressure at one end will be equal to the pressure at the other.
>
> - Amplification: the control of a relatively large signal by a relatively small signal. Relevant to the role of pneumatic relays, controlling relatively large amounts of air pressure and air flow based on the command of a much smaller air pressure signal generated by a baﬄe/nozzle assembly.
>
> - Negative feedback: when the output of a system is degeneratively fed back to the input of that same system, the result is decreased (overall) gain and greater stability. Relevant to the internal construction of pneumatic instruments, where negative feedback is used in the form of either force-balance or motion-balance to achieve a highly linear response between input and output.
>
> - Self-balancing pneumatic mechanisms: all self-balancing pneumatic instruments work on the principle of negative feedback maintaining a nearly constant baﬄe-nozzle gap. Forcebalance mechanisms maintain this constant gap by balancing force against force with negligible motion, like a tug-of-war. Motion-balance mechanisms maintain this constant gap by balancing one motion with another motion, like two dancers moving in unison.
>
> - Self-balancing opamp circuits: all self-balancing operational amplifier circuits work on the principle of negative feedback maintaining a nearly zero diﬀerential input voltage to the opamp. Making the “simplifying assumption” that the opamp’s diﬀerential input voltage is exactly zero assists in circuit analysis, as does the assumption that the input terminals draw negligible current.
>
> 974 CHAPTER 14. PNEUMATIC INSTRUMENTATION
>
> #### References
>
> “13A d/p Cell Transmitter”, instruction manual (document MI 022-310), The Foxboro Company, Foxboro, MA, 1999.
>
> “ASCO Nuclear Catalog”, ASCO Valve, Inc.
>
> Black, Harold S., “Wave Translation System”, US Patent 2,102,671, filed 22 April 1932, issued to Bell Labs on 21 December 1937.
>
> “E69 Current-to-Pneumatic Signal Converter”, instruction manual (document MI 018-430), The Foxboro Company, Foxboro, MA, 1995.
>
> Patrick, Dale R. and Patrick, Steven R., Pneumatic Instrumentation, Delmar Publishers, Inc., Albany, NY, 1993.
>
> “Type 546, 546S, and 546NS Electro-Pneumatic Transducers”, instruction manual form 1783, Fisher Controls International, Marshalltown, IA, 1997.

> [!pagefoot]
> [[165 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
