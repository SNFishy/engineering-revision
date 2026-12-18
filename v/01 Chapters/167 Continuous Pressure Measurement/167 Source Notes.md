---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 167
page: "source"
field: "inst"
title: "167 Continuous Pressure Measurement"
pdf_pages: [1338, 1433]
tags: ["oc/ch167", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 167"]]})
```

> [!tabs]
> **Source** [[167 Simple Notes|Simple]] [[167 Trainers|Trainers]] [[167 Derivations|Derivs]] [[167 Flashcards|Flashcards]] [[167 Practice Questions|Questions]] [[167 Exam Paper|Paper]] [[167 Definitions|Defs]] [[167 Equations|Eqns]] [[166 Source Notes|◀ 166]] [[168 Source Notes|168 ▶]]

# 167 · Continuous Pressure Measurement

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 167, "strip": true})
```

> [!hero] Chapter 167 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Industrial Instrumentation*. CC BY 4.0. Book pages 1338–1433 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 167, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 167})
```

> [!toc]- Contents · 8 sections
> [[#Introduction|Introduction]] [[#19.1 Manometers|19.1]] [[#19.2 Mechanical pressure elements|19.2]] [[#19.3 Electrical pressure elements|19.3]] [[#19.4 Force-balance pressure transmitters|19.4]] [[#19.6 Pressure sensor accessories|19.6]] [[#19.7 Process/instrument suitability|19.7]] [[#19.8 Review of fundamental principles|19.8]]

## Introduction

> [!sec]- Read Introduction
> In many ways, pressure is the primary variable for a wide range of process measurements. Many types of industrial measurements are actually inferred from pressure, such as:
>
> - Flow (measuring the pressure dropped across a restriction)
>
> - Liquid level (measuring the pressure created by a vertical liquid column)
>
> - Liquid density (measuring the pressure diﬀerence across a fixed-height liquid column)
>
> - Weight (hydraulic load cell)
>
> Even temperature may be inferred from pressure measurement, as in the case of a fluid-filled chamber where fluid pressure and fluid temperature are directly related. As such, pressure is a very important quantity to measure, and measure accurately. This section describes diﬀerent technologies for the measurement of pressure.
>
> 1311
>
> 1312 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT

## 19.1 Manometers

> [!sec]- Read 19.1
> A very simple device used to measure pressure is the manometer: a fluid-filled tube where an applied gas pressure causes the fluid height to shift proportionately. This is why pressure is often measured in units of liquid height (e.g. inches of water, inches of mercury). As you can see, a manometer is fundamentally an instrument of diﬀerential pressure measurement, indicating the diﬀerence between two pressures by a shift in liquid column height:
>
> ![[c167-001.webp|263]]
>
> Of course, it is entirely acceptable to simply vent one tube of a manometer and use it as a gauge pressure instrument, comparing the applied pressure at one tube against atmospheric pressure in the other.
>
> 19.1. MANOMETERS 1313
>
> Liquid column height in a manometer should always be interpreted at the centerline of the liquid column, regardless of the shape of the liquid’s meniscus (the curved air/liquid interface):
>
> ![[c167-002.webp|303]]
>
> 1314 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Manometers come in a variety of forms, the most common being the U-tube, well (sometimes called a cistern), raised well, and inclined:
>
> ![[c167-003.webp|217]]
>
> ![[c167-004.webp|230]]
>
> ![[c167-005.webp|276]]
>
> ![[c167-006.webp|168]]
>
> 19.1. MANOMETERS 1315
>
> U-tube manometers are very inexpensive, and are generally made from clear plastic (see the lefthand photo). Cistern-style manometers are the norm for calibration bench work, and are typically constructed from metal cisterns and glass tubes (see the right-hand photo):
>
> ![[c167-007.webp|179]]
>
> ![[c167-008.webp|179]]
>
> 1316 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Inclined manometers are used to measure very low pressures, owing to their exceptional sensitivity (note the fractional scale for inches of water column in the following photograph, extending from 0 to 1.5 inches on the scale, reading left to right):
>
> ![[c167-009.webp|450]]
>
> Note that venting one side of a manometer is standard practice when using it as a gauge pressure indicator (responding to pressure in excess of atmospheric). Both pressure ports will be used if the manometer is applied to the measurement of diﬀerential pressure, just as in the case of the U-tube manometer first shown in this section. Absolute pressure may also be measured by a manometer, if one of the pressure ports connects to a sealed vacuum chamber. This is how a mercury barometer is constructed for the measurement of absolute ambient air pressure: by sealing oﬀone side of a manometer and removing all the air in that side, such that the applied (atmospheric) pressure is always compared against a vacuum.
>
> Manometers incorporating a “well” have the advantage of single-point reading: one need only compare the height of one liquid column, not the diﬀerence in height between two liquid columns. The cross-sectional area of the liquid column in the well is so much greater than that within the transparent manometer tube that the change in height within the well is usually negligible. In cases where the diﬀerence is significant, the spacing between divisions on the manometer scale may be skewed to compensate1.
>
> Inclined manometers enjoy the advantage of increased sensitivity. Since manometers fundamentally operate on the principle of pressure balanced by liquid height, and this liquid height is always measured parallel to the line of gravitational pull (perfectly vertical), inclining the manometer tube means that liquid must travel farther along the tube to generate the same change in (purely)
>
> ![[c167-010.webp|540]]
>
> 19.1. MANOMETERS 1317 vertical height than it would in a vertical manometer tube. Thus, an inclined manometer tube causes an amplification in liquid motion for a given amount of pressure change, allowing measurements of greater resolution.
>
> 1318 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT

## 19.2 Mechanical pressure elements

> [!sec]- Read 19.2
> Mechanical pressure-sensing elements include the bellows, the diaphragm, and the bourdon tube. Each of these devices converts a fluid pressure into a force. If unrestrained, the natural elastic properties of the element will produce a motion proportional to the applied pressure.
>
> ![[c167-011.webp|167]]
>
> ![[c167-012.webp|96]]
>
> ![[c167-013.webp|144]]
>
> Bellows resemble an accordion constructed from metal instead of fabric. Increasing pressure inside a bellows unit causes it to elongate. A photograph of a bellows is shown here:
>
> ![[c167-014.webp|360]]
>
> A diaphragm is nothing more than a thin disk of material which bows outward under the influence of a fluid pressure. Many diaphragms are constructed from metal, which gives them spring-like qualities. Some diaphragms are intentionally constructed out of materials with little strength, such that there is negligible spring eﬀect. These are called slack diaphragms, and they are used in
>
> 19.2. MECHANICAL PRESSURE ELEMENTS 1319 conjunction with external mechanisms (e.g. springs) producing the necessary restraining force to prevent damage from applied pressure.
>
> The following photograph shows the mechanism of a small pressure gauge using a brass diaphragm as the sensing element:
>
> ![[c167-015.webp|450]]
>
> As pressure is applied to the rear of the diaphragm, it distends upward (away from the table on which it rests as shown in the photograph), causing a small shaft to twist in response. This twisting motion is transferred to a lever which pulls on a tiny link chain wrapped around the pointer shaft, causing it to rotate and move the pointer needle around the gauge scale. Both the needle and scale on this gauge mechanism have been removed for easier viewing of diaphragm and mechanism.
>
> Bourdon tubes are made of spring-like metal alloys bent into a circular shape. Under the influence of internal pressure, a bourdon tube “tries” to straighten out into its original shape before being bent at the time of manufacture.
>
> Most pressure gauges use a bourdon tube as their pressure-sensing element. Most pressure transmitters use a diaphragm as their pressure-sensing element. Bourdon tubes may be made in spiral or helical forms for greater motion (and therefore greater gauge resolution).
>
> 1320 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The Bourdon tube pressure element is a very robust and time-tested design. An illustration taken from page 471 of volume 1 of Cassier’s Magazine published in the year 1891 shows a typical C-shaped bourdon tube pressure gauge mechanism complete with gears and pointing needle:
>
> ![[c167-016.webp|532]]
>
> Looking closely at the labeled components of this mechanism, we see a circular “pinion” touching a curved “sector”. Both of these are gears meshing with one another, but as is typical with mechanical drawings the individual teeth of the meshing gears are not shown.
>
> It is a useful mental exercise to imagine the components of this gauge moving under the influence
>
> 19.2. MECHANICAL PRESSURE ELEMENTS 1321 of a rising fluid pressure. The bourdon tube will straighten, resulting in its tip extending outward from center (up and right) as its socket remains stationary (anchored to the gauge body). This pulls on the link, which in turn causes the sector gear to rotate counter-clockwise on its bearing axis (that axis anchored on the backing plate of the gauge). This causes the pinion gear to rotate clockwise, driving the needle (the “indexing hand”) clockwise as well, so that the needle’s tip rises up the numerical scale printed on the gauge face.
>
> A photograph of a C-tube pressure gauge mechanism (taken from the rear of the gauge, behind the pointer and scale) reveals its mechanical workings:
>
> ![[c167-017.webp|269]]
>
> The dark, C-shaped tube is the bourdon tube sensing element, while the shiny metal parts are the linkage, lever, and gear assembly.
>
> 1322 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The next photograph shows a spiral bourdon tube, designed to produce a wider range of motion than a C-tube bourdon:
>
> ![[c167-018.webp|360]]
>
> It should be noted that bellows, diaphragms, and bourdon tubes alike may all be used to measure diﬀerential and/or absolute pressure in addition to gauge pressure. All that is needed for these other functionalities is to subject the other side of each pressure-sensing element to either another applied pressure (in the case of diﬀerential measurement) or to a vacuum chamber (in the case of absolute pressure measurement).
>
> 19.2. MECHANICAL PRESSURE ELEMENTS 1323
>
> This next set of illustrations shows how bellows, diaphragms, and bourdon tubes may be used as diﬀerential pressure-sensing elements:
>
> ![[c167-019.webp|432]]
>
> ![[c167-020.webp|152]]
>
> ![[c167-021.webp|143]]
>
> ![[c167-022.webp|71]]
>
> ![[c167-023.webp|248]]
>
> The challenge in doing this, of course, is how to extract the mechanical motion of the pressuresensing element to an external mechanism (such as a pointer) while maintaining a good pressure seal. In gauge pressure mechanisms, this is no problem because one side of the pressure-sensing element must be exposed to atmospheric pressure anyway, and so that side is always available for mechanical connection.
>
> A diﬀerential pressure gauge is shown in the next photograph. The two pressure ports are clearly evident on either side of the gauge:
>
> ![[c167-024.webp|270]]
>
> 1324 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT

## 19.3 Electrical pressure elements

> [!sec]- Read 19.3
> Several diﬀerent technologies exist for the conversion of fluid pressure into an electrical signal response. These technologies form the basis of electronic pressure transmitters: devices designed to measure fluid pressure and transmit that information via electrical signals such as the 4-20 mA analog standard, or in digital form such as HART or FOUNDATION Fieldbus.
>
> A brief survey of electronic pressure transmitters in contemporary2 use reveals a diverse representation of electrical pressure-sensing elements:
>
> Manufacturer Model Pressure sensor technology ABB/Bailey PTSD Diﬀerential reluctance ABB/Bailey PTSP Piezoresistive (strain gauge) Foxboro IDP10 Piezoresistive (strain gauge) Honeywell ST3000 Piezoresistive (strain gauge) Rosemount 1151 Diﬀerential capacitance Rosemount 3051 Diﬀerential capacitance Rosemount 3095 Diﬀerential capacitance Yokogawa EJX series Mechanical resonance
>
> 19.3. ELECTRICAL PRESSURE ELEMENTS 1325
>
> #### 19.3.1 Piezoresistive (strain gauge) sensors
>
> Piezoresistive means “pressure-sensitive resistance,” or a resistance that changes value with applied pressure. The strain gauge is a classic example of a piezoresistive element, a typical strain gauge element shown here on the tip of my finger:
>
> ![[c167-025.webp|360]]
>
> In order to be practical, a strain gauge must be glued (bonded) on to a larger specimen capable of withstanding an applied force (stress):
>
> ![[c167-026.webp|418]]
>
> As the test specimen is stretched or compressed by the application of force, the conductors of the strain gauge are similarly deformed. Electrical resistance of any conductor is proportional to the ratio of length over cross-sectional area (R ∝ l A), which means that tensile deformation (stretching)
>
> 1326 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT will increase electrical resistance by simultaneously increasing length and decreasing cross-sectional area while compressive deformation (squishing) will decrease electrical resistance by simultaneously decreasing length and increasing cross-sectional area.
>
> Attaching a strain gauge to a diaphragm results in a device that changes resistance with applied pressure. Pressure forces the diaphragm to deform, which in turn causes the strain gauge to change resistance. By measuring this change in resistance, we can infer the amount of pressure applied to the diaphragm.
>
> The classic strain gauge system represented in the previous illustration is made of metal (both the test specimen and the strain gauge itself). Within its elastic limits, many metals exhibit good spring characteristics. Metals, however, are subject to fatigue over repeated cycles of strain (tension and compression), and they will begin to “flow” if strained beyond their elastic limit. This is a common source of error in metallic piezoresistive pressure instruments: if overpressured, they tend to lose accuracy due to damage of the spring and strain gauge elements.3
>
> Modern manufacturing techniques have made possible the construction of strain gauges made of silicon instead of metal. Silicon exhibits very linear spring characteristics over its narrow range of motion, and a high resistance to fatigue. When a silicon strain gauge is over-stressed, it fails completely rather than “flows” as is the case with metal strain gauges. This is generally considered a better result, as it clearly indicates the need for sensor replacement (whereas a metallic strain sensor may give the false impression of continued function following an over-stress event).
>
> ![[c167-027.webp|539]]
>
> 19.3. ELECTRICAL PRESSURE ELEMENTS 1327
>
> Thus, most modern piezoresistive-based pressure instruments use silicon strain gauge elements to sense deformation of a diaphragm due to applied fluid pressure. A simplified illustration of a diaphragm / strain gauge pressure sensor is shown here:
>
> ![[c167-028.webp|301]]
>
> ![[c167-029.webp|54]]
>
> As the diaphragm bows outward with applied fluid pressure, the strain gauge stretches to a greater length, causing its resistance to increase. This change in resistance imbalances the bridge circuit, causing a voltage (Vout) proportional to the amount of applied pressure. Thus, the strain gauge works to convert an applied pressure into a measurable voltage signal which may be amplified and converted into a 4-20 mA loop current signal (or into a digital “fieldbus” signal).
>
> 1328 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> In some designs, a single silicon wafer serves as both the diaphragm and the strain gauge so as to fully exploit the excellent mechanical properties of silicon (high linearity and low fatigue). However, silicon is not chemically compatible with many process fluids, and so pressure must be transferred to the silicon diaphragm/sensor via a non-reactive fill fluid (commonly a silicone-based or fluorocarbon-based liquid). A metal isolating diaphragm transfers process fluid pressure to the fill fluid, which in turn transfers pressure to the silicon wafer. Another simplified illustration shows how this works:
>
> ![[c167-030.webp|297]]
>
> ![[c167-031.webp|54]]
>
> The isolating diaphragm is designed to be much more flexible (less rigid) than the silicon diaphragm, because its purpose is to seamlessly transfer fluid pressure from the process fluid to the fill fluid, not to act as a spring element. In this way, the silicon sensor experiences the same pressure that it would if it were directly exposed to the process fluid, without having to contact the process fluid. The flexibility of the metal isolating diaphragm also means it experiences much less stress than the silicon sensing diaphragm, which avoiding the problems of metal fatigue experienced by transmitter designs using metal as the sensing (spring) element.
>
> This use of a fill fluid to transfer pressure from an isolating diaphragm to a sensing diaphragm inside the transmitter is used in most if not all modern pressure transmitter designs, even those that are not piezoresistive.
>
> 19.3. ELECTRICAL PRESSURE ELEMENTS 1329
>
> An example of a pressure instrument utilizing a silicon strain gauge element is the Foxboro model IDP10 diﬀerential pressure transmitter, shown in the following photograph:
>
> ![[c167-032.webp|269]]
>
> 1330 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> #### 19.3.2 Diﬀerential capacitance sensors
>
> Another common electrical pressure sensor design works on the principle of diﬀerential capacitance. In this design, the sensing element is a taut metal diaphragm located equidistant between two stationary metal surfaces4, comprising three plates for a complementary pair of capacitors. An electrically insulating fill fluid (usually a liquid silicone compound) transfers motion from the isolating diaphragms to the sensing diaphragm, and also doubles as an eﬀective dielectric for the two capacitors:
>
> ![[c167-033.webp|348]]
>
> Any diﬀerence of pressure across the cell causes the diaphragm to flex in the direction of least pressure. The sensing diaphragm is a precision-manufactured spring element, meaning that its displacement is a predictable function of applied force. The applied force in this case can only be a function of diﬀerential pressure acting against the surface area of the diaphragm in accordance with the standard force-pressure-area equation F = PA. In this case, we have two forces caused by two fluid pressures working against each other, so our force-pressure-area equation may be rewritten to describe resultant force as a function of diﬀerential pressure (P1 −P2) and diaphragm area: F = (P1 −P2)A. Since diaphragm area is constant, and force is predictably related to diaphragm displacement, all we need now in order to infer diﬀerential pressure is to accurately measure displacement of the diaphragm.
>
> ![[c167-034.webp|540]]
>
> 19.3. ELECTRICAL PRESSURE ELEMENTS 1331
>
> The diaphragm’s secondary function as one plate of two capacitors provides a convenient method for measuring displacement. Since capacitance between conductors is inversely proportional to the distance separating them, capacitance on the low-pressure side will increase while capacitance on the high-pressure side will decrease:
>
> ![[c167-035.webp|465]]
>
> A capacitance detector circuit connected to this cell uses a high-frequency AC excitation signal to measure the diﬀerent in capacitance between the two halves, translating that into a DC signal which ultimately becomes the signal output by the instrument representing pressure.
>
> These pressure sensors are highly accurate, stable, and rugged. An interesting feature of this design – using two isolating diaphragms to transfer process fluid pressure to a single sensing diaphragm through an internal “fill fluid” – is that the solid frame bounds the motion of the two isolating diaphragms such that neither one is able to force the sensing diaphragm past its elastic limit. As the illustration shows, the higher-pressure isolating diaphragm gets pushed toward the metal frame, transferring its motion to the sensing diaphragm via the fill fluid. If too much pressure is applied to that side, the isolating diaphragm will merely “flatten” against the solid frame of the capsule and stop moving. This positively limits the isolating diaphragm’s motion so that it cannot possibly exert any more force on the sensing diaphragm, even if additional process fluid pressure is applied. This use of isolating diaphragms and fill fluid to transfer motion to the sensing diaphragm, employed in other styles of diﬀerential pressure sensor as well, gives modern diﬀerential pressure instruments excellent resistance to overpressure damage.
>
> It should be noted that the use of a liquid fill fluid is key to this overpressure-resistant design. In order for the sensing diaphragm to accurately translate applied pressure into a proportional capacitance, it must not contact the conductive metal frame surrounding it. In order for any diaphragm to be protected against overpressure, however, it must contact a solid backstop to limit further travel. Thus, the need for non-contact (capacitance) and for contact (overpressure protection) are mutually exclusive, making it nearly impossible to perform both functions with a single sensing diaphragm. Using fill fluid to transfer pressure from isolating diaphragms to the sensing diaphragm allows us to separate the function of capacitive measurement (sensing diaphragm) from the function
>
> 1332 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT of overpressure protection (isolation diaphragms) so that each diaphragm may be optimized for a separate purpose.
>
> A classic example of a pressure instrument based on the diﬀerential capacitance sensor is the Rosemount model 1151 diﬀerential pressure transmitter, shown in assembled form in the following photograph:
>
> ![[c167-036.webp|450]]
>
> 19.3. ELECTRICAL PRESSURE ELEMENTS 1333
>
> By removing four bolts from the transmitter, we are able to remove two flanges from the pressure capsule, exposing the isolating diaphragms to plain view:
>
> ![[c167-037.webp|450]]
>
> A close-up photograph shows the construction of one of the isolating diaphragms, which unlike the sensing diaphragm is designed to be very flexible. The concentric corrugations in the metal of the diaphragm allow it to easily flex with applied pressure, transmitting process fluid pressure through the silicone fill fluid to the taut sensing diaphragm inside the diﬀerential capacitance cell:
>
> ![[c167-038.webp|360]]
>
> 1334 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The interior of the same diﬀerential capacitance sensor (revealed by cutting a Rosemount model 1151 sensor in half with a chop saw5) shows the isolating diaphragms, the sensing diaphragm, and the ports connecting them together:
>
> ![[c167-039.webp|360]]
>
> Here, the left-side isolating diaphragm is clearer to see than the right-side isolating diaphragm. A feature clearly evident in this photograph is the small clearance between the left-side isolating diaphragm and the internal metal frame, versus the spacious chamber in which the sensing diaphragm resides. Recall that these internal spaces are normally occupied by fill fluid, the purpose of which is to transfer pressure from the isolating diaphragms to the sensing diaphragm. As mentioned before, the solid metal frame limits the travel of each isolating diaphragm in such a way that the higherpressure isolating diaphragm “bottoms out” on the metal frame before the sensing diaphragm can be pushed past its elastic limit. In this way, the sensing diaphragm is protected against damage from overpressure because the isolating diaphragms are simply not allowed to move any farther.
>
> ![[c167-040.webp|540]]
>
> 19.3. ELECTRICAL PRESSURE ELEMENTS 1335
>
> The diﬀerential capacitance sensor inherently measures diﬀerences in pressure applied between its two sides. In keeping with this functionality, this pressure instrument has two threaded ports into which fluid pressure may be applied. A later section in this chapter will elaborate on the utility of diﬀerential pressure transmitters (section 19.5 beginning on page 1345). All the electronic circuitry necessary for converting the sensor’s diﬀerential capacitance into an electronic signal representing pressure is housed in the blue-colored structure above the capsule and flanges.
>
> A more modern realization of the diﬀerential capacitance pressure-sensing principle is the Rosemount model 3051 diﬀerential pressure transmitter:
>
> ![[c167-041.webp|450]]
>
> As is the case with all diﬀerential pressure devices, this instrument has two ports through which fluid pressure may be applied to the sensor. The sensor, in turn, responds only to the diﬀerence in pressure between the ports.
>
> 1336 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The diﬀerential capacitance sensor construction is more complex in this particular pressure instrument, with the plane of the sensing diaphragm perpendicular to the plane of the two isolating diaphragms. This “coplanar” design is more compact than the older style of sensor, and more importantly it isolates the sensing diaphragm from flange bolt stress – one of the main sources of error in the previous design6.
>
> ![[c167-042.webp|426]]
>
> Take particular note of how the sensor assembly is not embedded in the solid metal frame as was the case with the original Rosemount design. Instead, the sensor assembly is relatively isolated from the frame, connected only by two capillary tubes joining it to the isolating diaphragms. This way, stresses inside the metal frame imparted by flange bolts have virtually no eﬀect on the sensor.
>
> ![[c167-043.webp|539]]
>
> 19.3. ELECTRICAL PRESSURE ELEMENTS 1337
>
> A cutaway model of a Rosemount model 3051S (“supermodule”) DP transmitter shows how this all looks in real life:
>
> ![[c167-044.webp|450]]
>
> Process fluid pressure applied to the isolating diaphragm(s) transfers to fill fluid inside the capillary tubes, conveying pressure to the taut diaphragm inside the diﬀerential capacitance sensor. Like the classic Rosemount model 1151 design, we see the fill fluid performing multiple functions:
>
> - The fill fluid protects the delicate sensing diaphragm from contact with unclean or corrosive process fluids
>
> - The fill fluid allows the isolating diaphragms to provide overpressure protection for the sensing diaphragm
>
> - The fill fluid provides a medium of constant permittivity for the diﬀerential capacitance circuit to function
>
> The “supermodule” series of Rosemount pressure transmitters shares the same coplanar design as the earlier 3051 models, but adds a new design feature: inclusion of the electronics within the stainless-steel module rather than the blue-painted upper housing. This feature allows the transmitter size to be significantly reduced if needed for applications with limited space.
>
> 1338 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> #### 19.3.3 Resonant element sensors
>
> As any guitarist, violinist, or other stringed-instrument musician can tell you, the natural frequency of a tensed string increases with tension. This, in fact, is how stringed instruments are tuned: the tension on each string is precisely adjusted to achieve the desired resonant frequency.
>
> Mathematically, the resonant frequency of a string may be described by the following formula:
>
> f = 1
>
> Where, f = Fundamental resonant frequency of string (Hertz) L = String length (meters) FT = String tension (newtons) µ = Unit mass of string (kilograms per meter)
>
> It stands to reason, then, that a string may serve as a force sensor. All that is needed to complete the sensor is an oscillator circuit to keep the string vibrating at its resonant frequency, and that frequency becomes an indication of tension (force). If the force originates from pressure applied to some sensing element such as a bellows or diaphragm, the string’s resonant frequency will indicate fluid pressure. A proof-of-concept device based on this principle might look like this:
>
> ![[c167-045.webp|420]]
>
> It should be noted that this principle of force measurement is nonlinear7, as indicated by the equation for resonant frequency (tension force F lies inside the radicand). This means the pressure transmitter must be designed with an electronic characterizing function to “linearize” the frequency measurement into a pressure measurement.
>
> ![[c167-046.webp|540]]
>
> 19.3. ELECTRICAL PRESSURE ELEMENTS 1339
>
> The Foxboro company pioneered this concept in an early resonant wire design of pressure transmitter. Later, the Yokogawa corporation of Japan applied the concept using a pair of micromachined8 silicon resonator structures bonded to a single sensing diaphragm, which became the basis for their successful line of “DPharp” pressure transmitters.
>
> A photograph of a Yokogawa model EJA110 pressure transmitter with this technology is seen here:
>
> ![[c167-047.webp|269]]
>
> Process pressure enters through ports in two flanges, presses against a pair of isolating diaphragms, transferring motion to a single sensing diaphragm via fill fluid where the resonant elements change frequency with diaphragm strain. Motion of the sensing diaphragm in either direction tenses one resonant element and compresses the other, causing their frequencies to deviate from each other. Electronic circuits within the upper housing measure the two resonant elements’ frequencies and generate an output signal proportional to their frequency diﬀerence. This, of course, is a representation of applied diﬀerential pressure.
>
> 1340 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Even when disassembled, the transmitter does not look much diﬀerent from the more common diﬀerential capacitance sensor design.
>
> ![[c167-048.webp|360]]
>
> The important design diﬀerences are hidden from view, inside the sensing capsule. Functionally, though, this transmitter is much the same as its diﬀerential-capacitance and piezoresistive cousins. This design even uses fill fluid to protect the delicate silicon resonators from potentially destructive process fluids, just like diﬀerential capacitance sensors and most piezoresistive sensor designs.
>
> An interesting advantage of the resonant element pressure sensor is that the sensor signal is easily digitized. The vibration of each resonant element is sensed by the electronics package as an AC frequency. This frequency signal is “counted” by a digital counter circuit over a given span of time and converted to a binary digital representation without any need for an analog-to-digital converter (ADC) circuit. Quartz crystal electronic oscillators are extremely precise, providing the stable frequency reference necessary for comparison in any frequency-based instrument.
>
> In the Yokogawa “DPharp” design, the two resonant elements oscillate at a nominal frequency of approximately 90 kHz. As the sensing diaphragm deforms with applied diﬀerential pressure, one resonator experiences tension while the other experiences compression, causing the frequency of the former to shift up and the latter to shift down (as much as ± 20 kHz). The signal conditioning electronics inside the transmitter measures this diﬀerence in resonator frequency to infer applied pressure.
>
> 19.3. ELECTRICAL PRESSURE ELEMENTS 1341
>
> #### 19.3.4 Mechanical adaptations
>
> Most modern electronic pressure sensors convert very small diaphragm motions into electrical signals through the use of sensitive motion-sensing techniques (strain gauge sensors, diﬀerential capacitance cells, etc.). Diaphragms made from elastic materials behave as springs, but circular diaphragms exhibit very nonlinear behavior when significantly stretched unlike classic spring designs such as coil and leaf springs which exhibit linear behavior over a wide range of motion. Therefore, in order to yield a linear response to pressure, a diaphragm-based pressure sensor must be designed in such a way that the diaphragm stretches very little over the normal range of operation. Limiting the displacement of a diaphragm necessitates highly sensitive motion-detection techniques such as strain gauge sensors, diﬀerential capacitance cells, and mechanical resonance sensors to convert that diaphragm’s very slight motion into an electronic signal.
>
> An alternative approach to electronic pressure measurement is to use mechanical pressuresensing elements with more linear pressure-displacement characteristics – such as bourdon tubes and spring-loaded bellows – and then detect the large-scale motion of the pressure element using a less-sophisticated electrical motion-sensing device such as a potentiometer, LVDT, or Hall Eﬀect sensor. In other words, we take the sort of mechanism commonly found in a direct-reading pressure gauge and attach it to a potentiometer (or similar device) to derive an electrical signal from the pressure measurement.
>
> The following photographs show front and rear views of an electronic pressure transmitter using a large C-shaped bourdon tube as the sensing element (seen in the left-hand photograph):
>
> ![[c167-049.webp|225]]
>
> ![[c167-050.webp|225]]
>
> This alternative approach is undeniably simpler and less expensive to manufacture than the more sophisticated approaches used with diaphragm-based pressure instruments, but is prone to greater inaccuracies. Even bourdon tubes and bellows are not perfectly linear spring elements, and the substantial motions involved with using such pressure elements introduces the possibility of hysteresis errors (where the instrument does not respond accurately during reversals of pressure, where the mechanism changes direction of motion) due to mechanism friction, and deadband errors due to backlash (looseness) in mechanical connections.
>
> You are likely to encounter this sort of pressure instrument design in direct-reading gauges equipped with electronic transmitting capability. An instrument manufacturer will take a proven product line of pressure gauge and add a motion-sensing device to it that generates an electric signal proportional to mechanical movement inside the gauge, resulting in an inexpensive pressure transmitter that happens to double as a direct-reading pressure gauge.
>
> 1342 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT

## 19.4 Force-balance pressure transmitters

> [!sec]- Read 19.4
> An important legacy technology for all kinds of continuous measurement is the self-balancing system. A “self-balance” system continuously balances an adjustable quantity against a sensed quantity, the adjustable quantity becoming an indication of the sensed quantity once balance is achieved. A common manual-balance system is the type of scale used in laboratories to measure mass:
>
> ![[c167-051.webp|388]]
>
> Here, the unknown mass is the sensed quantity, and the known masses are the adjustable quantity. A human lab technician applies as many masses to the left-hand side of the scale as needed to achieve balance, then counts up the sum total of those masses to determine the quantity of the unknown mass.
>
> Such a system is perfectly linear, which is why these balance scales are popularly used for scientific work. The scale mechanism itself is the very model of simplicity, and the only thing the pointer needs to accurately sense is a condition of balance (equality between masses).
>
> If the task of balancing is given to an automatic mechanism, the adjustable quantity will continuously change and adapt as needed to balance the sensed quantity, thereby becoming a representation of that sensed quantity. In the case of pressure instruments, pressure is easily converted into force by acting on the surface area of a sensing element such as a diaphragm or a bellows. A balancing force may be generated to exactly cancel the process pressure’s force, making a force-balance pressure instrument. Like the laboratory balance scale, an industrial instrument built on the principle of balancing a sensed quantity with an adjustable quantity will be inherently linear, which is a tremendous advantage for measurement purposes.
>
> 19.4. FORCE-BALANCE PRESSURE TRANSMITTERS 1343
>
> Here, we see a diagram of a force-balance pneumatic pressure transmitter9, balancing a sensed diﬀerential pressure with an adjustable air pressure which becomes a pneumatic output signal:
>
> ![[c167-052.webp|306]]
>
> Diﬀerential pressure is sensed by a liquid-filled diaphragm “capsule,” which transmits force to a “force bar.” If the force bar moves out of position due to this applied force, a highly sensitive “baﬄe” and “nozzle” mechanism senses it and causes a pneumatic amplifier (called a “relay”) to send a diﬀerent amount of air pressure to a bellows unit. The bellows presses against the “range bar” which pivots to counter-act the initial motion of the force bar. When the system returns to equilibrium, the air pressure inside the bellows will be a direct, linear representation of the process fluid pressure applied to the diaphragm capsule.
>
> 1344 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> With minor modifications to the design of this pressure transmitter10, we may convert it from pneumatic to electronic force-balancing:
>
> ![[c167-053.webp|417]]
>
> Diﬀerential pressure is sensed by the same type of liquid-filled diaphragm capsule, which transmits force to the force bar. If the force bar moves out of position due to this applied force, a highly sensitive electromagnetic sensor detects it and causes an electronic amplifier to send a diﬀerent amount of electric current to a force coil. The force coil presses against the range bar which pivots to counteract the initial motion of the force bar. When the system returns to equilibrium, the milliampere current through the force coil will be a direct, linear representation of the process fluid pressure applied to the diaphragm capsule.
>
> A distinct advantage of force-balance pressure instruments (besides their inherent linearity) is the constraining of sensing element motion. Unlike a modern diaphragm-based pressure transmitter which relies on the spring characteristics of the diaphragm to convert pressure into force and then
>
> ![[c167-054.webp|540]]
>
> 19.5. DIFFERENTIAL PRESSURE TRANSMITTERS 1345 into motion (displacement) which is sensed and converted into an electronic signal, a force-balance transmitter works best when the diaphragm is slack and has no spring characteristics at all. Balance with the force of the process fluid pressure is achieved by the application of either an adjustable air pressure or an adjustable electric current, not by the natural tensing of a spring element. This makes a force-balance instrument far less susceptible to errors due to metal fatigue or any other degradation of spring characteristics.
>
> Unfortunately, force-balance instruments have significant disadvantages as well. Force-balance mechanisms tend to be bulky11, and they translate external vibration into inertial force which adds “noise” to the output signal. Also, the amount of electrical power necessary to provide adequate balancing force in an electronic force-balance transmitter is such that it is nearly impossible to limit below the level necessary to ensure intrinsic safety (protection against the accidental ignition of explosive atmospheres by limiting the amount of energy the instrument could possibly discharge into a spark).
>
> #### 19.5 Diﬀerential pressure transmitters
>
> One of the most common, and most useful, pressure measuring instruments in industry is the diﬀerential pressure transmitter. This device senses the diﬀerence in pressure between two ports and outputs a signal representing that pressure in relation to a calibrated range. Diﬀerential pressure transmitters may be based on any of the previously discussed pressure-sensing technologies, so this section focuses on application rather than theory.
>
> ![[c167-055.webp|539]]
>
> 1346 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> #### 19.5.1 DP transmitter construction and behavior
>
> Diﬀerential pressure transmitters constructed for industrial measurement applications typically consist of a strong (forged metal) body housing the sensing element(s), topped by a compartment housing the mechanical and/or electronic components necessary to translate the sensed pressure into a standard instrumentation signal (e.g. 3-15 PSI, 4-20 mA, digital fieldbus codes):
>
> ![[c167-056.webp|462]]
>
> Two models of electronic diﬀerential pressure transmitter appear in the following photographs, the Rosemount model 1151 (left) and model 3051 (right):
>
> ![[c167-057.webp|225]]
>
> ![[c167-058.webp|225]]
>
> 19.5. DIFFERENTIAL PRESSURE TRANSMITTERS 1347
>
> Two more models of electronic diﬀerential pressure transmitter are shown in the next photograph, the Yokogawa EJA110 (left) and the Foxboro IDP10 (right):
>
> ![[c167-059.webp|134]]
>
> ![[c167-060.webp|134]]
>
> In each of these diﬀerential pressure transmitter examples, the pressure-sensing element is housed in the bottom half of the device (the forged-steel structure) while the electronics are housed in the top half (the colored, round, cast-aluminum structure).
>
> Regardless of make or model, every diﬀerential pressure (“DP”, “d/p”, or ∆P)12 transmitter has two pressure ports to sense diﬀerent process fluid pressures. These ports typically have 1
>
> 4 inch female NPT threads for convenient connection to the process. One of these ports is labeled “high” and the other is labeled “low”. This labeling does not necessarily mean that the “high” port must always be at a greater pressure than the “low” port. What these labels represent is the eﬀect any increasing fluid pressure applied to that port will have on the direction of the output signal’s change.
>
> ![[c167-061.webp|360]]
>
> ![[c167-062.webp|540]]
>
> 1348 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The most common sensing element used by modern DP transmitters is the diaphragm. One side of this diaphragm receives process fluid pressure from the “high” port, while the other receives process fluid pressure from the “low” port. Any diﬀerence of pressure between the two ports causes the diaphragm to flex from its normal resting (center) position. This flexing is then translated into an output signal by any number of diﬀerent technologies, depending on the manufacturer and model of the transmitter:
>
> ![[c167-063.webp|525]]
>
> The concept of diﬀerential pressure instrument port labeling is very similar to the “inverting” and “noninverting” labels applied to operational amplifier input terminals:
>
> ![[c167-064.webp|56]]
>
> The “+” and “−” symbols do not imply polarity of the input voltage(s); i.e. it is not as though the “+” input must be more positive than the “−” input. These symbols merely represent the diﬀerent direction each input tends to drive the output signal. An increasing potential applied to the “+” input drives the opamp’s output positive, while an increasing potential applied to the “−” input drives the opamp’s output negative. Phrasing this in terms common to closed-loop control systems, we could say that the “+” input is direct-acting while the “−” input is reverse-acting.
>
> 19.5. DIFFERENTIAL PRESSURE TRANSMITTERS 1349
>
> Similarly, the “H” and “L” labels on a DP transmitter’s ports do not imply magnitude of input pressures; i.e. it is not as though the “H” port’s pressure must be greater than the “L” port’s pressure. These symbols merely represent the diﬀerent eﬀects on the output signal resulting from pressure applied to each port. An increasing pressure applied to the “high” port of a DP transmitter will drive the output signal to a greater level (up), while an increasing pressure applied to the “low” port of a DP transmitter will drive the output signal to a lesser level (down)13:
>
> ![[c167-065.webp|389]]
>
> The ability to arbitrarily connect a DP transmitter to a process in such a way that it is either direct-acting or reverse-acting is a great advantage, as we will later see.
>
> In the world of electronics, we refer to the ability of a diﬀerential voltage sensor (such as an operational amplifier) to sense small diﬀerences in voltage while ignoring large potentials measured with reference to ground by the phrase common-mode rejection. An ideal operational amplifier completely ignores the amount of voltage common to both input terminals, responding only to the diﬀerence in voltage between those terminals. This is precisely what a well-designed DP instrument does, except with fluid pressure instead of electrical voltage. A DP instrument ignores gauge pressure common to both ports, while responding only to diﬀerences in pressure between those two ports. Stated in other words, a diﬀerential pressure instrument (ideally14) responds only to diﬀerential pressure while ignoring common-mode pressure.
>
> ![[c167-066.webp|540]]
>
> 1350 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> To illustrate, we may connect the “high” and “low” ports of a diﬀerential pressure transmitter together using pipe or tube, then expose both ports simultaneously to a source of fluid pressure such as pressurized air from an air compressor. If the transmitter is in good working order, it should continue to register zero diﬀerential pressure even as we vary the amount of static pressure applied to both ports. So long as the applied pressures to each port are equal, the transmitter’s sensing diaphragm should experience zero net force pushing left or right. All force applied to the diaphragm from the “high” port’s fluid pressure should be precisely countered (canceled) by force applied to the diaphragm from the “low” port’s fluid pressure.
>
> An electrical analogy to this would be connecting both red and black test leads of a voltmeter to a common point in an electrical circuit, then varying the amount of voltage between that point and earth ground. Since the voltmeter only registers diﬀerences of potential between its test leads, and those test leads are now electrically common to one another, the magnitude of common-mode voltage between that one point of the circuit and earth ground is irrelevant from the perspective of the voltmeter:
>
> ![[c167-067.webp|233]]
>
> ![[c167-068.webp|275]]
>
> In each case the diﬀerential measurement device rejects the common-mode value, registering only the amount of diﬀerence (zero) between its sensing points.
>
> 19.5. DIFFERENTIAL PRESSURE TRANSMITTERS 1351
>
> The same common-mode rejection principle reveals itself in more complex fluid and electrical circuits. Consider the case of a DP transmitter and a voltmeter, both used to measure diﬀerential quantities in a “divider” circuit15:
>
> ![[c167-069.webp|523]]
>
> In each case the diﬀerential measurement device responds only to the diﬀerence between the two measurement points, rejecting the common-mode value (97.5 PSI for the pressure transmitter, 97.5 volts for the voltmeter). Just to make things interesting in this example, the “high” side of each measuring instrument connects to the point of lesser value, such that the measured diﬀerence is a negative quantity. Like digital voltmeters, modern DP transmitters are equally capable of accurately measuring negative pressure diﬀerences as well as positive pressure diﬀerences.
>
> ![[c167-070.webp|540]]
>
> 1352 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> A vivid contrast between diﬀerential pressure and common-mode pressure for a DP instrument is seen in the pressure ratings shown on the nameplate of a Foxboro model 13A diﬀerential pressure transmitter:
>
> ![[c167-071.webp|450]]
>
> This nameplate tells us that the transmitter has a calibrated diﬀerential pressure range of 50” H2O (50 inches water column, which is only about 1.8 PSI). However, the nameplate also tells us that the transmitter has a maximum working pressure (MWP) of 1500 PSI. “Working pressure” refers to the amount of gauge pressure common to each port, not the diﬀerential pressure between ports. Taking these figures at face value means this transmitter will register zero (no diﬀerential pressure) even if the gauge pressure applied equally to both ports is a full 1500 PSI! In other words, this diﬀerential pressure transmitter will reject up to 1500 PSI of common-mode gauge pressure, and respond only to small diﬀerences in pressure between the ports (1.8 PSI diﬀerential being enough to stimulate the transmitter to full scale output).
>
> 19.5. DIFFERENTIAL PRESSURE TRANSMITTERS 1353
>
> #### 19.5.2 DP transmitter applications
>
> The combination of two diﬀerential pressure ports makes the DP transmitter very versatile as a pressure-measuring device. This one instrument may be used to measure pressure diﬀerences, positive (gauge) pressures, negative (vacuum) pressures, and even absolute pressures, just by connecting the “high” and “low” sensing ports diﬀerently.
>
> In every DP transmitter application, there must be some means of connecting the transmitter’s pressure-sensing ports to the points in a process. Metal or plastic tubes (or pipes) work well for this purpose, and are commonly called impulse lines, or gauge lines, or sensing lines16. This is equivalent to the test wires used to connect a voltmeter to points in a circuit for measuring voltage. Typically, these tubes are connected to the transmitter and to the process by means of compression fittings which allow for relatively easy disconnection and reconnection of tubes. For more information on instrument tube fittings, refer to section 8.2.1 beginning on page 580.
>
> 1354 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Measuring process vessel clogging
>
> We may use the DP transmitter to measure an actual diﬀerence of pressure across a process vessel such as a filter, a heat exchanger, or a chemical reactor. The following illustration shows how a diﬀerential pressure transmitter may be used to measure clogging of a water filter:
>
> ![[c167-072.webp|511]]
>
> Note how the high side of the DP transmitter connects to the upstream side of the filter, and the low side of the transmitter to the downstream side of the filter. This way, increased filter clogging will result in an increased transmitter output. Since the transmitter’s internal pressuresensing diaphragm only responds to diﬀerences in pressure between the “high” and “low” ports, the pressure in the filter and pipe relative to the atmosphere is completely irrelevant to the transmitter’s output signal. The filter could be operating at a line pressure of 10 PSI or 10000 PSI – the only variable the DP transmitter measures is the pressure drop across the filter. If the upstream side is at 10 PSI and the downstream side is at 9 PSI, the diﬀerential pressure will be 1 PSI (sometimes labeled as PSID, “D” for diﬀerential). If the upstream pressure is 10000 PSI and the downstream pressure is 9999 PSI, the DP transmitter will still see a diﬀerential pressure of just 1 PSID. Likewise, the technician calibrating the DP transmitter on the workbench could use a precise air pressure of just 1 PSI (applied to the “high” port, with the “low” port vented to atmosphere) to simulate either of these real-world conditions. The DP transmitter simply cannot tell the diﬀerence between these three scenarios, nor should it be able to tell the diﬀerence if its purpose is to exclusively measure diﬀerential pressure.
>
> 19.5. DIFFERENTIAL PRESSURE TRANSMITTERS 1355
>
> Measuring positive gauge pressure
>
> DP instruments may also serve as simple gauge pressure instruments if needed, responding to pressures in excess of atmosphere. If we simply connect the “high” side of a DP instrument to a process vessel using an impulse tube, while leaving the “low” side vented to atmosphere, the instrument will interpret any positive pressure in the vessel as a positive diﬀerence between the vessel and atmosphere:
>
> ![[c167-073.webp|496]]
>
> Although this may seem like a waste of the transmitter’s abilities (why not just use a simpler gauge pressure transmitter with just one port?), it is actually a very common application for DP transmitters. This usage of a diﬀerential device may not actually be a “waste” if true-diﬀerential applications exist at the same facility for that pressure transmitter, which means only one spare transmitter need be stocked in the facility’s warehouse instead of two spare transmitters (one of each type).
>
> 1356 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Most DP instrument manufacturers oﬀer “gauge pressure” versions of their diﬀerential instruments, with the “high” side port open for connection to an impulse line and the “low” side of the sensing element capped oﬀwith a special vented flange, eﬀectively performing the same function we see in the above example at a slightly lesser cost. A close-up photograph of a Rosemount model 1151GP gauge pressure transmitter shows the port-less flange on the “low” side of the pressuresensing module. Only the “high” side of the sensor has a place for an impulse line to connect:
>
> ![[c167-074.webp|360]]
>
> A closer look at this flange reveals a vent near the bottom, ensuring the “low” side of the pressure-sensing capsule always senses ambient (atmospheric) pressure:
>
> ![[c167-075.webp|360]]
>
> 19.5. DIFFERENTIAL PRESSURE TRANSMITTERS 1357
>
> Measuring absolute pressure
>
> Absolute pressure is defined as the diﬀerence between a given fluid pressure and a perfect vacuum, as opposed to gauge pressure which is the diﬀerence between a fluid’s pressure and the atmospheric air pressure. We may build an absolute pressure sensing instrument by taking a DP instrument and sealing the “low” side of its pressure-sensing element in connection to a vacuum chamber. This way, any pressure greater than a perfect vacuum will register as a positive diﬀerence:
>
> ![[c167-076.webp|280]]
>
> Most absolute pressure transmitters resemble “gauge pressure” adaptations of DP transmitters, with only one port available to connect an impulse line. Unlike gauge pressure transmitters, though, absolute pressure transmitters do not have vent holes on their “low” sides. The “low” side of an absolute pressure transmitter must be a sealed vacuum in order to accurately measure the “high” side fluid pressure in absolute terms.
>
> Absolute pressure measurement is important for a variety of process applications, including boiling-point control and mass flow measurement of gases. The boiling temperature of any liquid is a function of the absolute pressure it experiences, and in applications where boiling temperature must be precisely controlled in order to achieve a certain outcome (e.g. vacuum distillation of crude oil, for example) the best type of pressure measurement to use absolute. When computing the mass flow rate of gases in a pipe, the relationship between volume and molecular count is a function of both temperature and pressure (both absolute), and so absolute pressure measurement is indispensable here as well.
>
> 1358 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Measuring vacuum
>
> The same principle of connecting one port of a DP device to a process and venting the other works well as a means of measuring vacuum (pressures below that of atmosphere). All we need to do is connect the “low” side to the vacuum process and vent the “high” side to atmosphere:
>
> ![[c167-077.webp|496]]
>
> Any pressure in the process vessel less than atmospheric will register to the DP transmitter as a positive diﬀerence (with Phigh greater than Plow). Thus, the stronger the vacuum in the process vessel, the greater the signal output by the transmitter.
>
> This last statement deserves some qualification. It used to be, the way analog pneumatic and electronic transmitters were designed many years ago, that the only way to obtain an increasing signal from a DP instrument was to ensure the “high” port pressure rose in relation to the “low” port pressure (or conversely stated, to ensure the “low” port pressure dropped in relation to the “high” side pressure). However, with the advent of digital electronic technology, it became rather easy to program a DP instrument with a negative range, for example 0 to −10 PSI. This way, a decreasing pressure as interpreted by the transmitter would yield an increasing output signal.
>
> It is rare to find a pressure transmitter calibrated in such a way, but bear in mind that it is possible. This opens the possibility of using a regular “gauge” pressure transmitter (where the
>
> 19.5. DIFFERENTIAL PRESSURE TRANSMITTERS 1359
>
> “high” port connects to the process vessel and the “low” port is always vented to atmosphere by virtue of a special flange on the instrument) as a vacuum instrument. If a gauge pressure transmitter is given a negative calibration span, any decreasing pressure seen at the “high” port will yield an increasing output signal.
>
> #### 19.5.3 Inferential measurement applications
>
> A very common technique in industrial instrumentation is to calculate the value of a process variable from the values of related variables which are easier to measure17. As it so happens, there are a host of variables which one may infer from readings of diﬀerential pressure. This makes DP transmitters very versatile devices, not just limited to measuring process variables of pressure and vacuum. This portion of the book will explore some of the more common inferred measurements possible with DP instruments.
>
> ![[c167-078.webp|539]]
>
> 1360 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Inferring liquid level
>
> Liquids generate pressure proportional to height (depth) due to their weight. The pressure generated by a vertical column of liquid is proportional to the column height (h), and liquid’s mass density (ρ), and the acceleration of gravity (g):
>
> Knowing this, we may use a DP transmitter as a liquid level-sensing device if we know the density of the liquid remains fairly constant18:
>
> ![[c167-079.webp|189]]
>
> ![[c167-080.webp|129]]
>
> As liquid level in the vessel increases, the amount of hydrostatic pressure applied to the transmitter’s “high” port increases in direct proportion. The width of the vessel is irrelevant to the amount of pressure produced – only the liquid height (h), density (ρ), and Earth’s gravity (g) are significant. Thus, the transmitter’s increasing signal represents the height of liquid inside the vessel, no matter the size or shape of the vessel:
>
> 19.5. DIFFERENTIAL PRESSURE TRANSMITTERS 1361
>
> This simple technique works even if the vessel is under pressure from a gas or a vapor (rather than being vented as was the case in the previous example). All we need to do to compensate for this other pressure is to connect the DP transmitter’s “low” port to the top of the vessel so it senses nothing but the gas pressure:
>
> ![[c167-081.webp|189]]
>
> ![[c167-082.webp|122]]
>
> Since the transmitter responds only to diﬀerences of pressure between its two sensing ports, and the only cause for a diﬀerence of pressure in this application will be pressure generated by the height of a liquid column, the transmitter’s signal becomes an exclusive representation of liquid level in the vessel, rejecting potential measurement errors caused by changes in gas pressure within the vessel. Any gas pressure within the vessel will be sensed equally by both ports on the transmitter as a “common-mode” pressure, thus canceling each other and having no eﬀect on the diﬀerential pressure measurement. Only changes in liquid level within the vessel will cause the “high” port pressure to change independently of the “low” port pressure, changing the transmitter’s output signal.
>
> 1362 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Inferring gas and liquid flow
>
> Another common inferential measurement using DP transmitters is the measurement of fluid flow through a pipe. Pressure dropped across a constriction in the pipe varies in relation to flow rate (Q) and fluid density (ρ). So long as fluid density remains fairly constant, we may measure pressure drop across a piping constriction and use that measurement to infer flow rate.
>
> The most common form of constriction used for this purpose is called an orifice plate, being nothing more than a metal plate with a precisely machined hole in the center. As fluid passes through this hole, its velocity changes, causing a pressure drop to form:
>
> ![[c167-083.webp|326]]
>
> Once again, we see the common-mode rejection abilities of the pressure transmitter used for practical advantage. Since both ports of the transmitter connect to the same process line, static fluid pressure within that line has no eﬀect on the measurement. Only diﬀerences of pressure between the upstream and downstream sides of the constriction (orifice plate) cause the transmitter to register flow.

## 19.6 Pressure sensor accessories

> [!sec]- Read 19.6
> Multiple accessories exist for pressure-sensing devices to function optimally in challenging process environments. Sometimes, we must use special accessories to protect the pressure instrument against hazards of certain process fluids. One such hazard is pressure pulsation, for example at the discharge of a piston-type (positive-displacement) high-pressure pump. Pulsating pressure can quickly damage mechanical sensors such as bourdon tubes, either by wear of the mechanism transferring pressure element motion to an indicating needle, and/or fatigue of the metal element itself.
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1363
>
> #### 19.6.1 Valve manifolds
>
> An important accessory to the DP transmitter is the valve manifold. This device incorporates manual valves to isolate and equalize pressure from the process to the transmitter, for maintenance and calibration purposes.
>
> The following illustration shows the three valves comprising a three-valve manifold (within the dotted-line box), as well as a fourth valve called a “bleed” valve used to vent trapped fluid pressure to atmosphere:
>
> ![[c167-084.webp|326]]
>
> While this illustration shows the three valves as separate devices, connected together and to the transmitter by tubing, three-valve manifolds are more commonly manufactured as monolithic devices: the three valves cast together into one block of metal, attaching to the pressure transmitter by way of a flanged face with O-ring seals. Bleed valves are most commonly found as separate devices threaded into one or more of the ports on the transmitter’s diaphragm chambers.
>
> 1364 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The following photograph shows a three-valve manifold bolted to a Honeywell model ST3000 diﬀerential pressure transmitter. A bleed valve fitting may be seen inserted into the upper port on the nearest diaphragm capsule flange:
>
> ![[c167-085.webp|450]]
>
> In normal operation, the two block valves are left open to allow process fluid pressure to reach the transmitter. The equalizing valve is left tightly shut so no fluid can pass between the “high” and “low” pressure sides. To isolate the transmitter from the process for maintenance, one must close the block valves and open the equalizing valve. The best sequence to follow is to first close the high-pressure block valve, then open the equalizing valve, then close the low-pressure block valve. This sequence ensures the transmitter cannot be exposed to a high diﬀerential pressure during the isolation procedure, and that the trapped fluid pressure inside the transmitter will be as low as possible prior to “venting” to atmosphere. Finally, the “bleed” valve is opened at the very last step to relieve pent-up fluid pressure within the manifold and transmitter chambers19:
>
> ![[c167-086.webp|540]]
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1365
>
> Final valve positions for both states are shown in the following illustrations:
>
> ![[c167-087.webp|342]]
>
> For added safety, shut block valves should be tagged (and possibly locked) so that no unauthorized people will open them up in a state when the transmitter is vented or removed from the manifold. In other words, the same safety procedure of lock-out/tag-out (LOTO) common to electrical maintenance work is applicable to isolation valves as well.
>
> 1366 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> A variation on this theme is the five-valve manifold, shown in this illustration:
>
> ![[c167-088.webp|410]]
>
> The presence of a built-in bleed valve in the five-valve manifold allows the technician to vent trapped pressure through a tube to some remote location, rather than directly venting at the transmitter. Valve positions for normal operation and maintenance on this manifold are as follows:
>
> ![[c167-089.webp|174]]
>
> ![[c167-090.webp|174]]
>
> It is critically important that the equalizing valve(s) never be open on any transmitter manifold while both block valves are open! Doing so will allow process fluid to flow through the equalizing valve(s) from the high-pressure side of the process to the low-pressure side of the process. If the impulse tubes connecting the manifold to the process are intentionally filled with a fill fluid (such as glycerin, to displace process water from entering the impulse tubes; or water in a steam system), this fill fluid will be lost. Also, if the process fluid is dangerously hot or radioactive, a combination of open equalizing and block valves will let that dangerous fluid reach the transmitter and manifold, possibly causing damage or creating a personal hazard. Speaking from personal experience, I once
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1367 made this mistake on a DP transmitter connected to a steam system, causing hot steam to flow through the manifold and overheat the equalizing valve so that it seized open and could not be shut again! The only way I was able to stop the flow of hot steam through the manifold was to locate and shut a sliding-gate hand valve between the impulse tube and the process pipe. Fortunately, this cast steel valve was not damaged by the heat and was still able to shut oﬀthe flow.
>
> Pressure transmitter valve manifolds also come in single block-and-bleed configurations, for gauge pressure applications. Here, the “low” pressure port of the transmitter is vented to atmosphere, with only the “high” pressure port connected to the impulse line:
>
> ![[c167-091.webp|269]]
>
> 1368 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The following photograph shows a bank of eight pressure transmitters, seven out of the eight being equipped with a single block-and-bleed manifold. The eighth transmitter (bottom row, second-from left) sports a 5-valve manifold:
>
> ![[c167-092.webp|450]]
>
> If you look closely at the photograph, you can see the bleed valve fittings installed on all the upper ports. Only the transmitter with the 5-valve manifold has two bleed valve fittings because it is the only DP transmitter of the group. The other seven transmitters are all gauge pressure units, and so only have one port to bleed.
>
> A good habit to cultivate when operating valve handles on transmitter manifolds is to “back oﬀ” the open valves approximately one-quarter turn after opening. This discourages seizing in the full-open position, and also makes it possible for someone to more easily tell the states of the valves by feel: a closed valve will not easily turn (because it is tightened onto its seat) while an open valve is free to turn either direction a bit. Since there should be no flow going through the valves of a transmitter manifold, it is irrelevant whether an open manifold valve is 100% open or 90% open or 80% open, so there is no harm in “backing oﬀ” an open valve from the full-open position. It would of course be bad to do this with a closed valve, since any valve plug must be pressed tight into its seat in order to achieve positive shut-oﬀ.
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1369
>
> #### 19.6.2 Bleed (vent) fittings
>
> Before removing a pressure transmitter from live service, the technician must “bleed” or “vent” accumulated fluid pressure to atmosphere in order to achieve a zero energy state prior to disconnecting the transmitter from the impulse lines. Some valve manifolds provide a bleed valve for doing just this, but many do not20. An inexpensive and common accessory for pressure-sensing instruments (especially transmitters) is the bleed valve fitting or vent valve fitting, installed on the instrument as a discrete device. The most common bleed fitting is equipped with 1/4 inch male NPT pipe threads, for installation into one of the 1/4 inch female NPT pipe ports typically provided on pressure transmitter flanges. The bleed fitting is operated with a small wrench, loosening a balltipped plug oﬀits seat to allow process fluid to escape through a small vent hole in the side of the fitting. The following photographs show close-up views of a bleed fitting both assembled (left) and with the plug fully extracted from the fitting (right). The bleed hole may be clearly seen in both photographs:
>
> ![[c167-093.webp|225]]
>
> ![[c167-094.webp|225]]
>
> When installed directly on the flanges of a pressure instrument, these bleed valves may be used to bleed unwanted fluids from the pressure chambers, for example bleeding air bubbles from an instrument intended to sense water pressure, or bleeding condensed water out of an instrument intended to sense compressed air pressure.
>
> The following photographs show bleed fittings installed two diﬀerent ways on the side of a pressure transmitter flange, one way to bleed gas out of a liquid process (located on top) and the other way to bleed liquid out of a gas process (located on bottom):
>
> ![[c167-095.webp|225]]
>
> ![[c167-096.webp|225]]
>
> 1370 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> With the bleed plug completely removed, the open bleed fitting provides a port through which one may apply air pressure for testing the response of the pressure transmitter. A special test fitting called a bleed port adapter or DP transmitter calibration fitting – colloquially known as a stinger – threads into the opened bleed fitting. A photograph of a bleed port adapter is shown here:
>
> ![[c167-097.webp|449]]
>
> This special fitting allows a compression-style tube to be temporarily connected to the opened bleed port, which then allows the connection of an air pump and test pressure gauge to the transmitter. Thus, the bleed port adapter enables a technician to conveniently apply test pressures to the DP transmitter without having to loosen any of the instrument manifold bolts, tapered thread pipe connections, or impulse tube compression fittings.
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1371
>
> When performing field checks of pressure transmitters, bleed port adapters substantially reduce the amount of time necessary to field-test pressure instruments. The following sequence of illustrations show how a bleed port adapter may be used in conjunction with a three-valve instrument manifold to isolate a DP transmitter from a process and then subject it to test pressures from a hand pump:
>
> ![[c167-098.webp|99]]
>
> ![[c167-099.webp|425]]
>
> ![[c167-100.webp|72]]
>
> Note how both bleed vents must be opened, and the equalizing valve shut, in order to apply a test pressure to the DP transmitter. Although it is possible to safely bleed pressure from both sides of a DP instrument through just one bleed fitting (through the open equalizing valve), both bleeds must be open in order to perform a pressure test. If the “L” side bleed fitting is left in the shut position, some pressure may be trapped there as pressure is applied to the “H” side by the hand pump. If the equalizing valve is left open, no diﬀerence of pressure will be allowed to form across the DP instrument.
>
> 1372 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> #### 19.6.3 Pressure pulsation damping
>
> A simple way to mitigate the eﬀects of pulsation on a pressure gauge is to fill the inside of the gauge with a viscous liquid such as glycerin or oil. The inherent friction of this fill liquid has a “shockabsorber” quality which damps the gauge mechanism’s oscillatory motion and helps protect against damage from pulsations or from external vibration. This method is ineﬀectual for high-amplitude pulsations, though.
>
> An oil-filled pressure gauge may be seen in the following photograph. Note the air bubble near the top of the gauge face, which is the only visual indication of an oil filling:
>
> ![[c167-101.webp|270]]
>
> A more sophisticated method for damping pulsations seen by a pressure instrument is called a snubber, and it consists of a fluid restriction placed between with the pressure sensor and the process. The simplest example of a snubber is a simple needle valve (an adjustable valve designed for low flow rates) placed in a mid-open position, restricting fluid flow in and out of a pressure gauge:
>
> ![[c167-102.webp|142]]
>
> ![[c167-103.webp|236]]
>
> At first, the placement of a throttling valve between the process and a pressure-measuring instrument seems rather strange, because there should not be any continuous flow in or out of the gauge for such a valve to throttle! However, a pulsing pressure causes a small amount of alternating flow in and out of the pressure instrument, owing to the expansion and contraction of the mechanical pressure-sensing element (bellows, diaphragm, or bourdon tube). The needle valve provides a restriction for this flow which, when combined with the fluid capacitance of the pressure
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1373 instrument, combine to form a low-pass filter of sorts. By impeding the flow of fluid in and out of the pressure instrument, that instrument is prevented from “seeing” the high and low peaks of the pulsating pressure. Instead, the instrument registers a much steadier pressure over time. An electrical analogy for a pressure snubber is an RC low-pass filter circuit “damping” voltage pulsations from reaching a DC voltmeter:
>
> ![[c167-104.webp|322]]
>
> ![[c167-105.webp|250]]
>
> ![[c167-106.webp|163]]
>
> One potential problem with the needle valve solution is that the small orifice inside the needle valve may plug up over time with debris from dirty process fluid. This, of course, would be bad because plugging will cause the pressure instrument to respond too slowly, or not at all if the plugging is complete.
>
> 1374 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> A solution to this problem is to fill the pressure sensor mechanism with a clean liquid (called a fill fluid) and use that fill fluid to transfer pressure from the process fluid to the pressure-sensing element using a slack diaphragm or some other membrane separating the process fluid from the fill fluid:
>
> ![[c167-107.webp|243]]
>
> ![[c167-108.webp|236]]
>
> It should be noted that most pressure snubbers utilize a fixed-geometry orifice rather than an adjustable needle valve to dampen pressure pulsations seen at the pressure gauge.
>
> In order for the fill fluid and isolating diaphragm to work eﬀectively, there cannot be any gas bubbles in the fill fluid – it must be a “solid” hydraulic system from the diaphragm to the sensing element. Gas bubbles present in the filled system would make that volume compressible, which means the isolating diaphragm would have to move more than necessary to transfer pressure to the instrument’s sensing element. This would mean motion at the isolating diaphragm caused by process pressure changes would be “lost” and not fully transferred to the instrument’s sensing element, thereby introducing a pressure measurement error21. For this reason, isolating diaphragm systems for pressure instruments are usually “packed” with fill fluid at the point and time of manufacture, then sealed in such a way that they cannot be opened for any form of maintenance. Consequently, any fill fluid leak in such a system immediately ruins it.
>
> ![[c167-109.webp|540]]
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1375
>
> #### 19.6.4 Remote and chemical seals
>
> Isolating diaphragms have merit even in scenarios where pressure pulsations are not a problem. Consider the case of a food-processing system where we must remotely measure pressure inside a mixing vessel:
>
> ![[c167-110.webp|466]]
>
> The presence of the tube connecting the vessel to the pressure gauge poses a hygiene problem. Stagnant process fluid (in this case, some liquid food product) inside the tube will encourage microbial growth, which will eventually contaminate the vessel no matter how well or how often the vessel is cleaned. Even automated Clean-In-Place and Steam-In-Place (CIP and SIP, respectively) protocols where the vessel is chemically purged between batches cannot prevent this problem because the cleaning agents never purge the entire length of the tubing (ultimately, to the bourdon tube or other sensing element inside the gauge).
>
> 1376 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> A solution to this problem is to install an isolating diaphragm at the vessel, and a liquid-filled capillary tube to transfer sensed pressure to the instrument. Process pressure presses against this diaphragm, which in turn transfers22 pressure to the “fill fluid” inside the capillary tube. This sealed fill fluid then presses against the instrument’s sensing element (diaphragm, bourdon tube, bellows, etc.). Process (food) liquid cannot enter this sealed tube, and the isolating diaphragm will be cleaned with every CIP cycle. Thus, we completely eliminate the problem of microbial contamination:
>
> ![[c167-111.webp|466]]
>
> Such systems are often referred to as remote seals, and they are available on a number of diﬀerent pressure instruments including gauges, transmitters, and switches. If the purpose of an isolating diaphragm and fill fluid is to protect the sensitive instrument from corrosive or otherwise harsh chemicals, it is often referred to as a chemical seal.
>
> ![[c167-112.webp|540]]
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1377
>
> The following photograph shows a pressure gauge equipped with a chemical seal diaphragm. Note that the chemical seal on this particular gauge is close-coupled to the gauge, since the only goal here is protection of the gauge from harsh process fluids, not the ability to remotely mount the gauge:
>
> ![[c167-113.webp|269]]
>
> 1378 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> A view facing the bottom of the flange reveals the thin metal isolating diaphragm keeping process fluid from entering the gauge mechanism. Only inert fill fluid occupies the space between this diaphragm and the gauge’s bourdon tube:
>
> ![[c167-114.webp|270]]
>
> The following illustration shows how the fill fluid transfers process fluid pressure to the gauge’s bourdon tube element while isolating that bourdon tube from the process fluid (shown here inside a pipe):
>
> ![[c167-115.webp|477]]
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1379
>
> The only diﬀerence between this chemical-seal gauge and a remote-seal gauge is the smalldiameter capillary tubing used to connect the gauge to a remote diaphragm. An illustration showing the internals of a remote seal system appears here:
>
> ![[c167-116.webp|482]]
>
> 1380 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Direct-reading gauges are not the only type of pressure instruments benefiting from remote seals. Pressure switches and pressure transmitters may also employ remote seals for the same reasons: protection of the transmitter sensor from harsh process fluid, elimination of impulse tube clogging problems, and/or the prevention of “dead-end” tube lengths where organic process fluid would stagnate and harbor microbial growths. In this photograph, you see three pressure sensing devices (gauge, transmitter, and switch, from top to bottom), each one with its own remote seal to sense fluid pressure in a large pipe:
>
> ![[c167-117.webp|298]]
>
> The pressure transmitter (a Yokogawa unit) is the only instrument shown here using a capillary tube. The other two instruments use short lengths of rigid pipe. The capillary is visible in this photograph as a coiled tube covered in black plastic. It is actually a very small-diameter metal tube enclosed in a spiral-metal protective sheath which is in turn covered by black plastic.
>
> This particular application happens to be in wastewater treatment, where sludge has a tendency to clog instrument impulse lines connected to the main piping. With remote seals in place, that problem is completely eliminated.
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1381
>
> The following photograph shows a Rosemount model 1151 electronic pressure transmitter equipped with a remote sealing diaphragm. Here we may see the coiled metal (“armor”) sheath protecting the capillary tube from damage:
>
> ![[c167-118.webp|270]]
>
> A close-up view of the sealing diaphragm shows its corrugated design, allowing the metal to easily flex and transfer pressure to the fill fluid within the capillary tubing23:
>
> ![[c167-119.webp|270]]
>
> As with the isolating diaphragms of the pressure-sensing capsule, these remote diaphragms need only transfer process fluid pressure to the fill fluid and (ultimately) to the taut sensing element inside the instrument. Therefore, these diaphragms perform their function best if they are designed to easily flex. This allows the sensing diaphragm to provide the vast majority of the opposing force to the fluid pressure, as though it were the only spring element in the fluid system.
>
> ![[c167-120.webp|540]]
>
> 1382 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The connection point between the capillary tube and the transmitter’s sensor capsule is labeled with a warning never to disassemble, since doing so would allow air to enter the filled system (or fill fluid to escape from the system) and thereby ruin its accuracy:
>
> ![[c167-121.webp|450]]
>
> In order for a remote seal system to work, the hydraulic “connection” between the sealing diaphragm and the pressure-sensing element must be completely gas-free so there will be a “solid” transfer of motion from one end to the other24. The presence of gas bubbles in the filled system will cause some of the isolating diaphragms’ motion to be “lost” rather than be fully transferred to the instrument’s pressure-sensing element. For this reason, the capillary system must remain perfectly sealed at all times! Breaching this seal, even for just a brief moment, will ruin the system.
>
> A protective measure visible in this photograph is the orange compound painted on the screw head and on the capillary tube connector. This is simply a visual indication that the factory seal is still intact, since any motion of the screw or of the tube connector would crack the brittle orange compound and betray the breach.
>
> ![[c167-122.webp|540]]
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1383
>
> A potential problem with using remote diaphragms is the hydrostatic pressure generated by the fill fluid if the pressure instrument is located far away (vertically) from the process connection point. For example, a pressure gauge located far below the vessel it connects to will register a greater pressure than what is actually inside the vessel, because the vessel’s pressure adds to the hydrostatic pressure caused by the liquid in the tubing:
>
> ![[c167-123.webp|516]]
>
> This pressure may be calculated by the formula P = ρgh or P = γh where ρ is the mass density of the fill liquid or γ is the weight density of the fill liquid. For example, a 12 foot capillary tube height filled with a fill liquid having a weight density of 58.3 lb/ft3 will generate an elevation pressure of almost 700 lb/ft2, or 4.86 PSI. If the pressure instrument is located below the process connection point, this 4.86 PSI oﬀset must be incorporated into the instrument’s calibration range. If we desire this pressure instrument to accurately measure a process pressure range of 0 to 50 PSI, we would have to calibrate it for an actual range of 4.86 to 54.86 PSI.
>
> The reverse problem exists where the pressure instrument is located higher than the process connection: here the instrument will register a lower pressure than what is actually inside the vessel, oﬀset by the amount predicted by the hydrostatic pressure formulae ρgh or γh.
>
> In all fairness, this problem is not limited to remote seal systems – even non-isolated systems
>
> 1384 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT where the tubing is filled with process liquid will exhibit this oﬀset error. However, in filled-capillary systems a vertical oﬀset is guaranteed to produce a pressure oﬀset because fill fluids are always liquid, and liquids generate pressure in direct proportion to the vertical height of the liquid column and its density. Many common remote seal fill fluids have specific gravity ratings greater than 1 (i.e. they are denser than water) which means the oﬀset error resulting from hydrostatic pressure will be even greater than that of a water-filled tube.
>
> A similar problem unique to isolated-fill pressure instruments is measurement error caused by temperature extremes. Suppose the liquid-filled capillary tube of a remote seal pressure instrument is placed too near a hot steam pipe, furnace, or some other source of high temperature. The expansion of the fill fluid may cause the isolation diaphragm to extend to the point where it begins to tense and add a pressure to the fill fluid above and beyond that of the process fluid. Cold temperatures may wreak havoc with filled capillary tubes as well, if the fill fluid congeals or even freezes such that it no longer flows as it should. Fill fluid expansion/contraction eﬀects may be mitigated by keeping the volume of the fill fluid to a minimum, which is why capillary (small-diameter) tubes are used to connect remote seals with instruments.
>
> Another problem with remote seal pressure instruments is a time delay caused by the viscosity of the fill fluid as it moves through the small-diameter capillary tubes. This makes the pressure instrument slow to respond to changes in process fluid pressure, as though the pressure instrument were equipped with an (undesired) pressure snubber. While minimal capillary tube diameter reduces the eﬀects of temperature changes, it increases the eﬀect of time delay.
>
> Proper mounting of the instrument and proper selection of the fill fluid25 will help to avoid such problems. All in all, the potential for trouble with remote- and chemical-seal pressure instruments is greatly oﬀset by their benefits in the right applications.
>
> Some diaphragm-sealed pressure transmitters are equipped with close-coupled seals rather than remote seals to minimize hydrostatic, temperature, and time delay eﬀects caused by fill fluid inside a capillary tube. A Rosemount extended-diaphragm pressure transmitter appears in the left-hand photograph, while a Yokogawa transmitter of the same basic design is shown installed in a working process in the right-hand photograph:
>
> ![[c167-124.webp|539]]
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1385
>
> #### 19.6.5 Filled impulse lines
>
> An alternate method for isolating a pressure-sensing instrument from direct contact with process fluid is to fill the impulse lines with a harmless fluid, which in turn directly contacts the process fluid. Filling impulse tubes with a static fluid works when gravity is able to keep the fill fluid in place, such as in this example of a pressure transmitter connected to a water pipe by a glycerin-filled impulse line:
>
> ![[c167-125.webp|393]]
>
> ![[c167-126.webp|334]]
>
> A reason someone might do this is for freeze protection, since glycerin freezes at a lower temperature than water. If the impulse line were filled with process water, it might freeze solid in cold weather conditions (the water in the pipe cannot freeze so long as it is forced to flow). The greater density of glycerin keeps it placed in the impulse line, below the process water line. A fill valve is provided near the transmitter so a technician may re-fill the impulse line with glycerin (using a hand pump) if ever needed.
>
> As with a remote diaphragm, a filled impulse line will generate its own pressure proportional to the height diﬀerence between the point of process connection and the pressure-sensing element. If the height diﬀerence is substantial, the pressure oﬀset resulting from this diﬀerence in elevation will require compensation by means of an intentional “zero shift” of the pressure instrument when it is calibrated.
>
> With no isolating diaphragm to separate process fluid from the fill fluid, it is critical that the fill fluid be compatible26 with the process fluid. Not only does this imply a total lack of chemical reactivity between the two fluids, but it also means the two fluids should not be readily miscible (capable of mixing in any proportion).
>
> ![[c167-127.webp|539]]
>
> 1386 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> An important consideration in filled-line systems is how to refill the impulse line(s) without damaging the pressure instrument. Hand-operated pumps are commonly used to refill impulse lines, but such pumps are often capable of generating greater fluid pressures than the instrument can safely withstand. If we were to connect a glycerin pump to the filled system pictured previously, it would be advisable to shut the transmitter’s block valve to ensure we did not accidently over-pressure the transmitter. This is especially true if the impulse line happens to become plugged with debris, and substantial glycerin pressure from the hand pump is required to dislodge the blockage:
>
> ![[c167-128.webp|393]]
>
> ![[c167-129.webp|403]]
>
> In fact, the issue of impulse tube plugging is another reason to consider filled-line connections between pressure instruments and process lines or vessels. If ever a plug develops in the line, repumping the lines with fresh fill fluid is a practical way to clear the plug without disassembling any part of the system.
>
> For processes where impulse line plugging is a chronic problem, another solution exists called purging impulse lines, discussed in the next section.
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1387
>
> #### 19.6.6 Purged impulse lines
>
> Another method for isolating a pressure instrument from direct contact with process fluid, particularly when the impulse line is prone to plugging, is purging the line with a continuous flow of clean fluid. Consider this example, where pressure is measured at the bottom of a sedimentation vessel:
>
> ![[c167-130.webp|451]]
>
> 1388 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> In this system, a continuous flow of clean water enters through a pressure-dropping “purge valve” and flows through the impulse line, keeping it clear of sediment while still allowing the pressure instrument to sense pressure at the bottom of the vessel. A check valve guards against reverse flow through the purge line, in case process fluid pressure ever exceeds purge supply pressure. The continuous water purge maintains clean impulse tubing, and ensures the pressure transmitter never contacts process fluid directly.
>
> A very important element of any purge system is a restriction between the purge supply and the connection with the process and pressure-sensing device. It is important that the pressure-sensing instrument senses the pressure of the process fluid and not the (higher) pressure of the purge fluid supply. In the example shown, the purge valve fulfills the role of this restriction, which is why it must be left in a partially-open condition, rather than fully-open.
>
> If this purge restriction is not restrictive enough, the purge fluid flow rate will be too great, resulting in a dynamic pressure drop developed across the length of the impulse line. This pressure drop will add to the pressure of the process fluid inside the vessel, creating a positive pressure measurement error at the instrument (i.e. the instrument will register more pressure than there actually is in the vessel). The purge restriction should be set to allow just enough purge fluid flow to guard against plugging, and no more.
>
> Purged systems are very useful, but a few requirements are necessary in order to ensure accurate and reliable operation:
>
> - The purge fluid supply must be reliable: if the flow stops for any reason, the impulse line may plug!
>
> - The purge fluid supply pressure must exceed the process pressure at all times, or else process fluid will flow backward into the impulse line!
>
> - The purge fluid flow must be maintained at a low rate, to avoid pressure measurement errors.
>
> - The purge fluid should be introduced into the impulse line as close to the process connection as possible, to minimize errors due to the purge flow rate through long lengths of tubing.
>
> - The purge fluid must not adversely react with the process.
>
> - The purge fluid must not contaminate the process.
>
> - The purge fluid must be reasonable in cost, since it will be continuously consumed over time.
>
> A useful accessory to include in any purge system is a visual flow indicator such as a rotameter. Such an indicator is useful for manual adjustment of purge flow rate, and also as a troubleshooting aid, to indicate if anything happens to halt the purge flow.
>
> In the previous example, the purge fluid was clean water. Many options exist for purge fluids other than water, though. Gases such as air, nitrogen, or carbon dioxide are often used in purged systems, for both gas and liquid process applications.
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1389
>
> An illustration of a gas-purged pressure measurement system is shown here:
>
> ![[c167-131.webp|519]]
>
> 1390 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> An alternative to the pressure regulator, rotameter, and purge valve is a self-contained unit called a purge flow regulator which automatically adjusts to maintain a constant flow rate of purge gas into the purged impulse line:
>
> ![[c167-132.webp|513]]
>
> It should be noted that liquid-purged impulse lines – just like filled lines and diaphragm-isolated lines – will generate hydrostatic pressure with vertical height. This is not a problem with gas-purged lines.
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1391
>
> #### 19.6.7 Heat-traced impulse lines
>
> If impulse lines are filled with liquid, there may exist a possibility for that liquid to freeze in coldweather conditions. This possibility depends, of course, on the type of liquid filling the impulse lines and how cold the weather gets in that geographic location.
>
> One safeguard against impulse line freezing is to trace the impulse lines with some form of active heating medium, steam and electrical being the most common. “Steam tracing” consists of a copper tube carrying low-pressure steam, bundled alongside one or more impulse tubes, enclosed in a thermally insulating jacket.
>
> ![[c167-133.webp|393]]
>
> ![[c167-134.webp|112]]
>
> ![[c167-135.webp|137]]
>
> Steam flows through the shut-oﬀvalve, through the tube in the insulated bundle, transferring heat to the impulse tube as it flows past. Cooled steam condenses into water and collects in the steam trap device located at the lowest elevation on the steam trace line. When the water level builds up to a certain level inside the trap, a float-operated valve opens to vent the water. This allows more steam to flow into the tracing tube, keeping the impulse line continually heated.
>
> The steam trap naturally acts as a sort of thermostat as well, even though it only senses condensed water level and not temperature. The rate at which steam condenses into water depends on how cold the impulse tube is. The colder the impulse tube (caused by colder ambient conditions), the more heat energy drawn from the steam, and consequently the faster condensation rate of steam into water. This means water will accumulate faster in the steam trap, which means it will “blow down” more often. More frequent blow-down events means a greater flow rate of steam into the tracing tube, which adds more heat to the tubing bundle and raises its temperature. Thus, the system is naturally regulating, with its own negative feedback loop to maintain bundle temperature at a relatively stable point27.
>
> ![[c167-136.webp|539]]
>
> 1392 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The following photograph shows a picture of a steam trap:
>
> ![[c167-137.webp|360]]
>
> Steam traps are not infallible, being susceptible to freezing (in very cold weather) and sticking open (wasting steam by venting it directly to atmosphere). However, they are generally reliable devices, capable of adding tremendous amounts of heat to impulse tubing for protection against freezing.
>
> ![[c167-138.webp|539]]
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1393
>
> Electrically traced impulse lines are an alternative solution for cold-weather problems. The “tracing” used is a twin-wire cable (sometimes called heat tape) that acts as a resistive heater. When power is applied, the cable heats up, thus imparting thermal energy to the impulse tubing it is bundled with. This next photograph shows the end of a section of electrical heat tape, rated at 33 watts per meter (10 watts per foot) at 10 degrees Celsius (50 degrees Fahrenheit):
>
> ![[c167-139.webp|360]]
>
> This particular heat tape also has a maximum current rating of 20 amps (at 120 volts). Since heat tape is really just a continuous parallel circuit, longer lengths of it draw greater current. This maximum total current rating therefore places a limit on the usable length of the tape.
>
> Heat tape may be self-regulating, or controlled with an external thermostat. Self-regulating heat tape exhibits an electrical resistance that varies with temperature, automatically self-regulating its own temperature without the need for external controls.
>
> Both steam and electrical heat tracing are used to protect instruments themselves from cold weather freezing, not just the impulse lines. In these applications it is important to remember that only the liquid-filled portions of the instrument require freeze protection, not the electronic portions!
>
> 1394 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> #### 19.6.8 Self-purged impulse lines
>
> One of the advantages of purging a pressure instrument impulse line with gas rather than with liquid is the elimination of measurement error due to the pressure generated by a vertical column of liquid. We investigated an example of this phenomenon in the “Remote and Chemical Seals” subsection where a liquid-filled vertical run of capillary tube 12 feet high created an additional hydrostatic pressure of 4.86 PSI sensed by the pressure gauge. This hydrostatic pressure caused the gauge to read falsely high, so that instead of registering 0 to 50 PSI as the process vessel pressure ranges from 0 to 50 PSI, the gauge instead reads 4.86 PSI extra at all points: reading 4.86 to 54.86 PSI as the process vessel pressure goes from 0 to 50 PSI:
>
> ![[c167-140.webp|516]]
>
> This measurement error may be compensated by shifting the “zero” calibration of the pressure gauge by 4.86 PSI, forcing it to register 4.86 PSI less than the pressure it senses at its input port. Only by custom-calibrating the pressure gauge in this manner can we solve the problem created by that 4.86 PSI hydrostatic pressure (Pelevation).
>
> We also learned in the “Filled Impulse Lines” subsection that this hydrostatic eﬀect is not limited to remote-seal capillary systems but is endemic to any significant vertical length of tube filled with
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1395 any liquid. A gas-purged impulse line, by contrast, generates negligible pressure due to elevation diﬀerences simply because the density of most gases is negligibly small.
>
> An interesting variation on the theme of gas-purging for instrument impulse lines is the use of an external heat source on those impulse lines to cause the process liquid to boil and vaporize within the lines. This technique, of course, only works for process liquids that are easily vaporized with modest applications of heat, but in many processes this is practical. Examples of process liquids amenable to this treatment are propane, butane, and any cryogenic28 liquid. If we use heat-traced impulse lines, the thermal energy added to the lines maintains their interiors in a gaseous state rather than a liquid state, eliminating any vertical liquid columns inside the lines and therefore eliminating any pressure measurement error resulting from elevation between the pressure instrument and the process connection point.
>
> Self-purging works best in installations where the pressure-sensing instrument is mounted above the process liquid level, and where the presence of liquid inside the vertical run of impulse line extending down from the pressure instrument to the vessel would otherwise create a negative pressure oﬀset. Shown here is an example of an installation where a vertical impulse line creates a negative pressure measurement error:
>
> ![[c167-141.webp|457]]
>
> ![[c167-142.webp|540]]
>
> 1396 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> Heating this impulse line causes any liquid inside of it to vaporize, forcing remaining liquid to flow out the bottom of the line and back into the process vessel, “self-purging” the line with vapor and thereby ensuring the pressure instrument senses actual process vessel pressure:
>
> ![[c167-143.webp|500]]
>
> The ideal impulse line heat-trace temperature is greater than the critical temperature of the process fluid, so that no amount of process pressure can make it liquefy. This will ensure a liquidfree state inside the heated impulse lines even if process pressure happens to increase.
>
> If any other liquids exist inside the vessel that will not vaporize at the same temperature, it becomes necessary to install a liquid trap at the bottom of the impulse line where this other liquid can accumulate without filling up the impulse line. Periodically draining this trap of accumulated liquid then becomes a regular maintenance task.
>
> Self-purging does not work as well in installations where the process vessel is located above of the pressure-sensing instrument because liquid will continuously find its way into impulse line by gravity, where the sudden expansion from liquid into vapor will create pressure surges inside of the line. This will cause the pressure instrument to register intermittent “surges” of pressure, which is a worse problem29 than having an hydrostatic oﬀset.
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1397
>
> #### 19.6.9 Water traps and pigtail siphons
>
> Many industrial processes utilize high-pressure steam for direct heating, performing mechanical work, combustion control, and as a chemical reactant. Measuring the pressure of steam is important both for its end-point use and its generation (in a boiler). One problem with doing this is the relatively high temperature of steam at the pressures common in industry, which can cause damage to the sensing element of a pressure instrument if directly connected.
>
> A simple yet eﬀective solution to this problem is to intentionally create a “low” spot in the impulse line where condensed steam (water) will accumulate and act as a liquid barrier to prevent hot steam from reaching the pressure instrument. The principle is much the same as a plumber’s trap used underneath sinks, creating a liquid seal to prevent noxious gases from entering a home from the sewer system. A loop of tube or pipe called a pigtail siphon achieves the same purpose:
>
> ![[c167-144.webp|99]]
>
> ![[c167-145.webp|400]]
>
> ![[c167-146.webp|539]]
>
> 1398 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> The following photograph shows a pigtail siphon connected to a pressure gauge sensing pressure on a steam line:
>
> ![[c167-147.webp|269]]
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1399
>
> #### 19.6.10 Mounting brackets
>
> An accessory specifically designed for a variety of field-mounted instruments including DP transmitters is the 2 inch pipe mounting bracket. Such a bracket is manufactured from heavygauge sheet metal and equipped with a U-bolt designed to clamp around any 2 inch black iron pipe. Holes stamped in the bracket match mounting bolts on the capsule flanges of most common DP transmitters, providing a mechanically stable means of attaching a DP transmitter to a framework in a process area.
>
> The following photographs show several diﬀerent instruments mounted to pipe sections using these brackets:
>
> ![[c167-148.webp|225]]
>
> ![[c167-149.webp|225]]
>
> ![[c167-150.webp|134]]
>
> ![[c167-151.webp|134]]
>
> ![[c167-152.webp|134]]
>
> 1400 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT
>
> #### 19.6.11 Heated enclosures
>
> In installations where the ambient temperature may become very cold, a protective measure against fluid freezing inside a pressure transmitter is to house the transmitter in an insulated, heated enclosure. The next photograph shows just such an enclosure with the cover removed:
>
> ![[c167-153.webp|360]]
>
> 19.6. PRESSURE SENSOR ACCESSORIES 1401
>
> Not surprisingly, this installation works well to protect all kinds of temperature-sensitive instruments from extreme cold. Here, we see an explosive gas sensor mounted inside a slightly diﬀerent style of insulated enclosure, with the lid opened up for inspection:
>
> ![[c167-154.webp|360]]
>
> 1402 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT

## 19.7 Process/instrument suitability

> [!sec]- Read 19.7
> On a fundamental level, pressure is universal. Regardless of the fluid in question; liquid or gas, hot or cold, corrosive or inert, pressure is nothing more than the amount of force exerted by that fluid over a unit area:
>
> A It should come as no surprise, then, that the common mechanical sensing elements for measuring pressure (bellows, diaphragm, bourdon tube, etc.) are equally applicable to all fluid pressure measurement applications, at least in principle. It is normally a matter of proper material selection and element strength (material thickness) to make a pressure instrument suitable for any range of process fluids.
>
> Fill fluids used in pressure instruments – whether it be the dielectric liquid inside a diﬀerential capacitance sensor, the fill liquid of a remote or chemical seal system, or liquid used to fill a vertical section of impulse tubing – must be chosen so as to not adversely react with or contaminate the process.
>
> Pure oxygen processes require that no system component have traces of hydrocarbon fluids present. While oxygen itself is not explosive, it greatly accelerates the combustion and explosive potential of any flammable substance. Therefore, a pressure gauge calibrated using oil as the working fluid in a deadweight tester would definitely not be suitable for pure oxygen service! The same may be said for a DP transmitter with a hydrocarbon-based fill inside its pressure-sensing capsule30.
>
> Pharmaceutical, medical, and food manufacturing processes require strict purity and the ability to disinfect all elements in the process system at will. Stagnant lines are not allowed in such processes, as microbe cultures may flourish in such “dead end” piping. Remote seals are very helpful in overcoming this problem, but the fill fluids used in remote systems must be chosen such that a leak in the isolating diaphragm will not contaminate the process.
>
> ![[c167-155.webp|539]]
>
> 19.7. PROCESS/INSTRUMENT SUITABILITY 1403
>
> Manometers, of course, are rather limited in their application, as their operation depends on direct contact between process fluid and manometer liquid. In the early days of industrial instrumentation, liquid mercury was a very common medium for process manometers, and it was not unusual to see a mercury manometer used in direct contact with a process fluid such as oil or water to provide pressure indication:
>
> ![[c167-156.webp|393]]
>
> ![[c167-157.webp|288]]
>
> Thankfully, those days are gone. Mercury (chemical symbol “Hg”) is a toxic metal and therefore hazardous to work with. Calibration of these manometers was also challenging due to the column height of the process liquid in the impulse line and the range tube. When the process fluid is a gas, the diﬀerence in mercury column height directly translates to sensed pressure by the hydrostatic pressure formula P = ρgh or P = γh. When the process fluid is a liquid, though, the shifting of mercury columns also creates a change in height of the process liquid column, which means the indicated pressure is a function of the height diﬀerence (h) and the diﬀerence in density between the process liquid and mercury. Consequently, the indications provided by mercury manometers in liquid pressure applications were subject to correction according to process liquid density.
>
> 1404 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT

## 19.8 Review of fundamental principles

> [!sec]- Read 19.8
> Shown here is a partial listing of principles applied in the subject matter of this chapter, given for the purpose of expanding the reader’s view of this chapter’s concepts and of their general interrelationships with concepts elsewhere in the book. Your abilities as a problem-solver and as a life-long learner will be greatly enhanced by mastering the applications of these principles to a wide variety of topics, the more varied the better.
>
> - Definition of pressure: P = F A (pressure is the amount of force applied over a specified area by a fluid.
>
> - Pascal’s principle: changes in fluid pressure are transmitted evenly throughout an enclosed fluid volume. Relevant to pressure measurement, as fluid pressure in all parts of an enclosed system will experience the same changes in pressure.
>
> - Hydrostatic pressure: fluids having substantial weight generate pressure proportional to their density and to their vertical height (P = γh and P = ρgh). Relevant to pressure oﬀsets generated in vertical spans of impulse or capillary tubing, causing a pressure instrument to register more or less pressure than that at the process vessel connection.
>
> - Self-balancing pneumatic mechanisms: all self-balancing pneumatic instruments work on the principle of negative feedback maintaining a nearly constant baﬄe-nozzle gap. Forcebalance mechanisms maintain this constant gap by balancing force against force with negligible motion, like a tug-of-war. Motion-balance mechanisms maintain this constant gap by balancing one motion with another motion, like two dancers moving in unison.
>
> 19.8. REVIEW OF FUNDAMENTAL PRINCIPLES 1405
>
> #### References
>
> Beckerath, Alexander von; Eberlein, Anselm; Julien, Hermann; Kersten, Peter; and Kreutzer, Jochem, WIKA-Handbook, Pressure and Temperature Measurement, WIKA Alexander Wiegand GmbH & Co., Klingenberg, Germany, 1995.
>
> Calkins, A.B., “Steam and Pressure Gauges”, Cassier’s Magazine, Volume 1, London, England, 1891.
>
> “Digital Sensor Technology” (PowerPoint slideshow presentation), Yokogawa Corporation of America.
>
> Fribance, Austin E., Industrial Instrumentation Fundamentals, McGraw-Hill Book Company, New York, NY, 1962.
>
> Kallen, Howard P., Handbook of Instrumentation and Controls, McGraw-Hill Book Company, Inc., New York, NY, 1961.
>
> Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Measurement and Analysis Volume I, Fourth Edition, CRC Press, New York, NY, 2003.
>
> Patrick, Dale R. and Patrick, Steven R., Pneumatic Instrumentation, Delmar Publishers, Inc., Albany, NY, 1993.
>
> “Rosemount 1199 Diaphragm Seal Systems”, product data sheet 00813-0100-4016 revision HA, Rosemount, Emerson Process Management, January 2008.
>
> Technical Note: “Rosemount 1199 Fill Fluid Specifications”, Rosemount, Emerson Process Management, 2005.
>
> 1406 CHAPTER 19. CONTINUOUS PRESSURE MEASUREMENT

> [!pagefoot]
> [[167 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
