---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 169
page: "source"
field: "inst"
title: "169 Continuous Temperature Measurement"
pdf_pages: [1540, 1611]
tags: ["oc/ch169", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 169"]]})
```

> [!tabs]
> **Source** [[169 Simple Notes|Simple]] [[169 Trainers|Trainers]] [[169 Derivations|Derivs]] [[169 Flashcards|Flashcards]] [[169 Practice Questions|Questions]] [[169 Exam Paper|Paper]] [[169 Definitions|Defs]] [[169 Equations|Eqns]] [[168 Source Notes|◀ 168]] [[170 Source Notes|170 ▶]]

# 169 · Continuous Temperature Measurement

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 169, "strip": true})
```

> [!hero] Chapter 169 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Industrial Instrumentation*. CC BY 4.0. Book pages 1540–1611 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 169, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 169})
```

> [!toc]- Contents · 9 sections
> [[#Introduction|Introduction]] [[#21.1 Bi-metal temperature sensors|21.1]] [[#21.2 Filled-bulb temperature sensors|21.2]] [[#21.3 Thermistors and Resistance Temperature Detectors (RTDs)|21.3]] [[#21.4 Thermocouples|21.4]] [[#21.5 Non-contact temperature sensors|21.5]] [[#21.6 Temperature sensor accessories|21.6]] [[#21.7 Process/instrument suitability|21.7]] [[#21.8 Review of fundamental principles|21.8]]

## Introduction

> [!sec]- Read Introduction
> Temperature is the measure of average molecular kinetic energy within a substance. The concept is easiest to understand for gases under low pressure, where gas molecules randomly shuﬄe about. The average kinetic (motional) energy of these gas molecules defines temperature for that quantity of gas. There is even a formula expressing the relationship between average kinetic energy (Ek) and temperature (T) for a monatomic (single-atom molecule) gas:
>
> ![[c169-001.webp|53]]
>
> 2 Where,
>
> Ek = Average kinetic energy of the gas molecules (joules) k = Boltzmann’s constant (1.38 × 10−23 joules/Kelvin) T = Absolute temperature of gas (Kelvin)
>
> Thermal energy is a diﬀerent concept: the quantity of total kinetic energy for this random molecular motion. If the average kinetic energy is defined as 3kT
>
> 2 , then the total kinetic energy for all the molecules in a monatomic gas must be this quantity times the total number of molecules (N) in the gas sample:
>
> Ethermal = 3NkT
>
> 1513
>
> 1514 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> This may be equivalently expressed in terms of the number of moles of gas rather than the number of molecules (a staggeringly large number for any realistic sample):
>
> Ethermal = 3nRT
>
> 2 Where,
>
> Ethermal = Total thermal energy for a gas sample (joules) n = Quantity of gas in the sample (moles) R = Ideal gas constant (8.315 joules per mole-Kelvin) T = Absolute temperature of gas (Kelvin)
>
> Heat is defined as the exchange of thermal energy from one sample to another, by way of conduction (direct contact), convection (transfer via a moving fluid), or radiation (emitted energy); although you will often find the terms thermal energy and heat used interchangeably.
>
> Illustrating by way of example, a single molecule of gas moving at a constant velocity will have a definite temperature. Two or three molecules moving at the same speed will have the same temperature, but together represent a greater thermal energy than any one of them considered alone. Heat is either the reduction or increase of thermal energy by transfer of energy. If these gas molecules happen to collide with slower-moving gas molecules, the faster molecules will lose velocity while the slower molecules will gain velocity. Thus, the higher-temperature molecules cool down while the lower-temperature molecules warm up: a transfer of heat.
>
> Temperature is a more easily detected quantity than either thermal energy or heat. In fact, when we need to measure either thermal energy or heat, we do so by measuring temperature and then inferring the desired variable based on the laws of thermodynamics.
>
> There are many diﬀerent ways to measure temperature, from a simple glass-bulb mercury thermometer to sophisticated infrared optical sensor systems. Like all other areas of measurement, there is no single technology that is best for all applications. Each temperature-measurement technique has its own strengths and weaknesses. One responsibility of the instrument technician is to know these pros and cons so as to choose the best technology for the application, and this knowledge is best obtained through understanding the operational principles of each technology.
>
> 21.1. BI-METAL TEMPERATURE SENSORS 1515

## 21.1 Bi-metal temperature sensors

> [!sec]- Read 21.1
> Solids tend to expand when heated. The amount that a solid sample will expand with increased temperature depends on the size of the sample, the material it is made of, and the amount of temperature rise. The following formula relates linear expansion to temperature change:
>
> Where, l = Length of material after heating l0 = Original length of material α = Coeﬃcient of linear expansion ∆T = Change in temperature
>
> Here are some typical values of α for common metals:
>
> - Aluminum = 25 × 10−6 per degree C
>
> - Copper = 16.6 × 10−6 per degree C
>
> - Iron = 12 × 10−6 per degree C
>
> - Tin = 20 × 10−6 per degree C
>
> - Titanium = 8.5 × 10−6 per degree C
>
> As you can see, the values for α are quite small. This means the amount of expansion (or contraction) for modest temperature changes are almost too small to see unless the sample size (l0) is huge. We can readily see the eﬀects of thermal expansion in structures such as bridges, where expansion joints must be incorporated into the design to prevent serious problems due to changes in ambient temperature. However, for a sample the size of your hand the change in length from a cold day to a warm day will be microscopic.
>
> One way to amplify the motion resulting from thermal expansion is to bond two strips of dissimilar metals together, such as copper and iron. If we were to take two equally-sized strips of copper and iron, lay them side-by-side, and then heat both of them to a higher temperature, we would see the copper strip lengthen slightly more than the iron strip:
>
> ![[c169-002.webp|398]]
>
> If we bond these two strips of metal together, this diﬀerential growth will result in a bending motion greatly exceeding the linear expansion. This device is called a bi-metal strip:
>
> ![[c169-003.webp|336]]
>
> 1516 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> This bending motion is significant enough to drive a pointer mechanism, activate an electromechanical switch, or perform any number of other mechanical tasks, making this a very simple and useful primary sensing element for temperature. Older home thermostats often used this principle to both indicate room temperature and to actuate electrical switches for controlling room temperature. Electric hot water heater units still use this type of device (usually in the form of a convex bi-metal disk) to sense over-temperature conditions and automatically shut oﬀpower to the heater if the water temperature exceeds a pre-set limit.
>
> If a bi-metallic strip is twisted over a long length, it will tend to un-twist as it heats up. This twisting motion may be used to directly drive the needle of a temperature gauge. This is the operating principle of the temperature gauge shown in the following photograph:
>
> ![[c169-004.webp|269]]
>
> 21.2. FILLED-BULB TEMPERATURE SENSORS 1517

## 21.2 Filled-bulb temperature sensors

> [!sec]- Read 21.2
> Filled-bulb systems exploit the principle of fluid expansion to measure temperature. If a fluid is enclosed in a sealed system and then heated, the molecules in that fluid will exert a greater pressure on the walls of the enclosing vessel. By measuring this pressure, and/or by allowing the fluid to expand under constant pressure, we may infer the temperature of the fluid.
>
> Class I and Class V systems use a liquid fill fluid (class V is mercury). Here, the volumetric expansion of the liquid drives an indicating mechanism to show temperature:
>
> ![[c169-005.webp|131]]
>
> 1518 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> Class III systems use a gas fill fluid instead of liquid. Here, the change in pressure with temperature (as described by the Ideal Gas Law) allows us to sense the bulb’s temperature:
>
> ![[c169-006.webp|125]]
>
> In these systems, it is quite critical that the tube connecting the sensing bulb to the indicating element be of minimal volume, so the fluid expansion is primarily due to changes in temperature at the bulb rather than changes in temperature along the length of the tube. It is also important to realize that the fluid volume contained by the bellows (or bourdon tube or diaphragm . . .) is also subject to expansion and contraction due to temperature changes at the indicator. This means the temperature indication varies somewhat as the indicator temperature changes, which is not desirable, since we intend the device to measure temperature (exclusively) at the bulb. Various methods of compensation exist for this eﬀect (for example, a bi-metal spring inside the indicator mechanism to automatically oﬀset the indication as ambient temperature changes), but it may be permanently oﬀset through a simple “zero” adjustment provided that the ambient temperature at the indicator does not change much.
>
> 21.2. FILLED-BULB TEMPERATURE SENSORS 1519
>
> A fundamentally diﬀerent class of filled-bulb system is the Class II, which uses a volatile liquid/vapor combination to generate a temperature-dependent fluid expansion:
>
> ![[c169-007.webp|327]]
>
> ![[c169-008.webp|165]]
>
> Given that the liquid and vapor are in direct contact with each other, the pressure in the system will be precisely equal to the saturated vapor pressure at the vapor/liquid interface. This makes the Class II system sensitive to temperature only at the bulb and nowhere else along the system’s volume. Because of this phenomenon, a Class II filled-bulb system requires no compensation for temperature changes at the indicator.
>
> Class II systems do have one notable idiosyncrasy, though: they have a tendency to switch from Class IIA to Class IIB when the temperature of the sensing bulb crosses the ambient temperature at the indicator. Simply put, the liquid tends to seek the colder portion of a Class II system while the vapor tends to seek the warmer portion. This causes problems when the indicator and sensing bulb exchange identities as warmer/colder. The rush of liquid up (or down) the capillary tubing as the system tries to reach a new equilibrium causes intermittent measurement errors. Class II filled-bulb systems designed to operate in either IIA or IIB mode are classified as IIC.
>
> One calibration problem common to all systems with liquid-filled capillary tubes is an oﬀset in temperature measurement due to hydrostatic pressure (or suction) resulting from a diﬀerent in height between the measurement bulb and the indicator. This represents a “zero” shift in calibration, which may be permanently oﬀset by a “zero” adjustment at the time of installation. Class III (gas-filled) and Class IIB (vapor-filled) systems, of course, suﬀer no such problem because there is no liquid in the capillary tube to generate a pressure due to height.
>
> 1520 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> A photograph of a pneumatic temperature transmitter using a filled-bulb as the sensing element appears here:
>
> ![[c169-009.webp|360]]
>
> This transmitter happens to be a Moore Products “Nullmatic” model. The capillary tube connecting the fluid-filled bulb to the transmitter mechanism is protected by a spiral-metal jacket. The bulb itself is located at the very end of the stainless steel “wand” which inserts into the process fluid to be measured:
>
> ![[c169-010.webp|360]]
>
> Instead of directly actuating a pointer mechanism, the fluid pressure in this instrument actuates a self-balancing pneumatic mechanism to produce a 3 to 15 PSI air pressure signal representing process temperature.
>
> Filled-bulb temperature sensors are seldom used in industrial applications anymore, chiefly due to the superiority of electrical sensors. The only significant advantage filled-bulb sensors hold over electrical sensors is not needing electricity1 to function, but this is usually not a serious consideration within a modern industrial facility.
>
> ![[c169-011.webp|540]]
>
> 21.3. THERMISTORS AND RESISTANCE TEMPERATURE DETECTORS (RTDS) 1521

## 21.3 Thermistors and Resistance Temperature Detectors (RTDs)

> [!sec]- Read 21.3
> One of the simplest classes of temperature sensor is one where temperature eﬀects a change in electrical resistance. With this type of primary sensing element, a simple ohmmeter is able to function as a thermometer, interpreting the resistance as a temperature measurement:
>
> ![[c169-012.webp|305]]
>
> Thermistors are devices made of metal oxide which either increase in resistance with increasing temperature (a positive temperature coeﬃcient) or decrease in resistance with increasing temperature (a negative temperature coeﬃcient). RTDs are devices made of pure metal wire (usually platinum or copper) which always increase in resistance with increasing temperature. The major diﬀerence between thermistors and RTDs is linearity: thermistors are highly sensitive and nonlinear, whereas RTDs are relatively insensitive but very linear. For this reason, thermistors are typically used where high accuracy is unimportant. Many consumer-grade devices use thermistors for temperature sensors.
>
> 1522 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### 21.3.1 Temperature coeﬃcient of resistance (α)
>
> A Resistive Temperature Detector (RTD) is a special temperature-sensing element made of fine metal wire, the electrical resistance of which changes with temperature as approximated by the following formula:
>
> ![[c169-013.webp|153]]
>
> Where,
>
> RT = Resistance of RTD at given temperature T (ohms) Rref = Resistance of RTD at the reference temperature Tref (ohms) α = Temperature coeﬃcient of resistance (ohms per ohm/degree)
>
> The following example shows how to use this formula to calculate the resistance of a “100 ohm” platinum RTD with a temperature coeﬃcient value of 0.00392 at a temperature of 35 degrees Celsius:
>
> RT = 100 Ω[1 + (0.00392)(35o C −0o C)]
>
> RT = 100 Ω[1 + 0.1372]
>
> RT = 100 Ω[1.1372]
>
> RT = 113.72 Ω
>
> Due to nonlinearities in the RTD’s behavior, this linear RTD formula is only an approximation. A better approximation is the Callendar-van Dusen formula, which introduces second, third, and fourth-degree terms for a better fit: RT = Rref(1 + AT + BT 2 −100CT 3 + CT 4) for temperatures ranging −200 oC < T < 0 oC and RT = Rref(1 + AT + BT 2) for temperatures ranging 0 oC < T < 661 oC, both assuming Tref = 0 oC. The A, B, and C coeﬃcients vary with the specific type of RTD, equivalent in role to α in the linear RTD formula.
>
> Water’s melting/freezing point is the standard reference temperature for most RTDs. Here are some typical values of α for common metals:
>
> - Nickel = 0.00672 Ω/ΩoC
>
> - Tungsten = 0.0045 Ω/ΩoC
>
> - Silver = 0.0041 Ω/ΩoC
>
> - Gold = 0.0040 Ω/ΩoC
>
> - Platinum = 0.00392 Ω/ΩoC
>
> - Copper = 0.0038 Ω/ΩoC
>
> 21.3. THERMISTORS AND RESISTANCE TEMPERATURE DETECTORS (RTDS) 1523
>
> As mentioned previously, platinum is a common wire material for industrial RTD construction. The alpha (α) value for platinum varies according to the alloying of the metal. For “reference grade” platinum wire, the most common alpha value is 0.003902. Industrial-grade platinum alloy RTD wire is commonly available in two diﬀerent coeﬃcient values: 0.00385 (the “European” alpha value) and 0.00392 (the “American” alpha value), of which the “European” value of 0.00385 is most commonly used (even in the United States!).
>
> An alternative to mathematically predicting the resistance of an RTD is to simply look up its predicted resistance versus temperature in a table of values published for that RTD type. Tables capture the nuances of an RTD’s non-linearity without adding any mathematical complexity: simply look up the resistance corresponding to a given temperature, or vice-versa. If a value falls between two nearest entries in the table, you may interpolate the find the desired value, regarding the two nearest table entries as end-points defining a line segment, calculating the point you desire along that line.
>
> 100 Ωis a very common reference resistance (Rref at 0 degrees Celsius) for industrial RTDs. 1000 Ωis another common reference resistance, and some industrial RTDs have reference resistances as low as 10 Ω. Compared to thermistors with their tens or even hundreds of thousands of ohms’ resistance, an RTD’s resistance is comparatively small. This can cause problems with measurement, since the wires connecting an RTD to its ohmmeter possess their own resistance, which will be a more substantial percentage of the total circuit resistance than for a thermistor.
>
> 1524 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### 21.3.2 Two-wire RTD circuits
>
> The following schematic diagrams show the relative eﬀects of 2 ohms total wire resistance on a thermistor circuit and on an RTD circuit:
>
> ![[c169-014.webp|515]]
>
> ![[c169-015.webp|515]]
>
> As you can see, wire resistance adds to the sensing element’s resistance to create a larger total circuit resistance which will be interpreted by the receiving instrument (ohmmeter) as a falsely high temperature reading, assuming a positive temperature coeﬃcient of resistance for the sensing element.
>
> Clearly, wire resistance is more problematic for low-resistance RTDs than for high-resistance thermistors. In the RTD circuit, wire resistance constitutes 1.96% of the total circuit resistance. In the thermistor circuit, the same 2 ohms of wire resistance constitutes only 0.004% of the total circuit resistance. The thermistor’s huge reference resistance value “swamps”2 the wire resistance to the point that the latter becomes insignificant by comparison.
>
> In HVAC (Heating, Ventilation, and Air Conditioning) systems, where the temperature measurement range is relatively narrow, the nonlinearity of thermistors is not a serious concern and their relative immunity to wire resistance error is a definite advantage over RTDs. In industrial temperature measurement applications where the temperature ranges are usually much wider, the nonlinearity of thermistors becomes a significant problem, so we must find a way to use low-resistance RTDs and deal with the (lesser) problem of wire resistance.
>
> ![[c169-016.webp|539]]
>
> 21.3. THERMISTORS AND RESISTANCE TEMPERATURE DETECTORS (RTDS) 1525
>
> #### 21.3.3 Four-wire RTD circuits
>
> A very old electrical measurement technique known as the Kelvin or four-wire method is a practical solution to the problem of wire resistance. Commonly employed to make precise resistance measurements for scientific experiments in laboratory conditions, the four-wire technique uses four wires to connect the resistance under test (in this case, the RTD) to the measuring instrument, which consists of a voltmeter and a precision current source. Two wires carry “excitation” current to the RTD from the current source while the other two wires merely “sense” voltage drop across the RTD resistor element and carry that voltage signal to the voltmeter. RTD resistance is calculated using Ohm’s Law: taking the measured voltage displayed by the voltmeter and dividing that figure by the regulated current value of the current source. A simple 4-wire RTD circuit is shown here for illustration:
>
> ![[c169-017.webp|515]]
>
> Wire resistances are completely inconsequential in this circuit. The two “excitation” wires carrying current to the RTD will drop some voltage along their length, but this voltage drop is only “seen” by the current source and not the voltmeter. The two “sense” wires connecting the voltmeter to the RTD also possess resistance, but they drop negligible voltage because the voltmeter draws so little current through them3. Thus, the resistances of the current-carrying wires are of no eﬀect because the voltmeter never senses their voltage drops, and the resistances of the voltmeter’s sensing wires are of no eﬀect because they carry practically zero current.
>
> Note how wire colors (white and red) indicate which wires are common pairs at the RTD. The RTD is polarity-insensitive because it is nothing more than a resistor, which is why it doesn’t matter which color is positive and which color is negative.
>
> The only disadvantage of the four-wire method is the sheer number of wires necessary. Four wires per RTD can add up to a sizeable wire count when many diﬀerent RTDs are installed in a process area.
>
> ![[c169-018.webp|539]]
>
> 1526 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### 21.3.4 Three-wire RTD circuits
>
> A compromise between two-wire and four-wire RTD connections is the three-wire connection, which looks like this:
>
> ![[c169-019.webp|506]]
>
> In a three-wire RTD circuit, voltmeter “A” measures the voltage dropped across the RTD plus the voltage dropped across the bottom current-carrying wire. Voltmeter “B” measures just the voltage dropped across the top current-carrying wire. Assuming both current-carrying wires will have (very nearly) the same resistance, subtracting the indication of voltmeter “B” from the indication given by voltmeter “A” yields the voltage dropped across the RTD:
>
> VRT D = Vmeter(A) −Vmeter(B)
>
> Once again, RTD resistance is calculated from the RTD voltage and the known current source value using Ohm’s Law, just as it is in a 4-wire circuit.
>
> If the resistances of the two current-carrying wires are precisely identical (and this includes the electrical resistance of any connections within those current-carrying paths, such as terminal blocks), the calculated RTD voltage will be the same as the true RTD voltage, and no wire-resistance error will appear. If, however, one of those current-carrying wires happens to exhibit more resistance than the other, the calculated RTD voltage will not be the same as the actual RTD voltage, and a measurement error will result.
>
> Thus, we see that the three-wire RTD circuit saves us wire cost over a four-wire circuit, but at the “expense” of a potential measurement error. The beauty of the four-wire design was that wire resistances were completely irrelevant: a true determination of RTD voltage (and therefore RTD resistance) could be made regardless of how much resistance each wire had, or even if the wire resistances were diﬀerent from each other. The error-canceling property of the three-wire circuit, by contrast, hinges on the assumption that the two current-carrying wires have exactly the same resistance, which may or may not actually be true.
>
> It should be understood that real three-wire RTD instruments do not employ direct-indicating voltmeters as shown in these simplified examples. Actual RTD instruments use either analog or digital “conditioning” circuits to measure the voltage drops and perform the necessary calculations
>
> 21.3. THERMISTORS AND RESISTANCE TEMPERATURE DETECTORS (RTDS) 1527 to compensate for wire resistance. The voltmeters shown in the four-wire and three-wire diagrams serve only to illustrate the basic concepts, not to showcase practical instrument designs.
>
> A practical electronic circuit for a 3-wire RTD sensor is shown here (diﬀerential voltages shown in blue, ground-referenced voltages shown in red):
>
> ![[c169-020.webp|534]]
>
> Note that the voltage appearing at point B with reference to ground is the RTD’s voltage plus the voltage dropped by the lower current-carrying wire: VRT D + Verror. It is this “error” voltage we must eliminate in order to achieve an accurate measurement of RTD voltage drop, essential for accurately inferring RTD temperature. The voltage appearing at point A is greater by the upper wire’s voltage drop (Verror + VRT D + Verror) because that point spans one more wire resistance in the circuit than point B4.
>
> Like all negative-feedback operational amplifier circuits, the amplifier does its best to maintain the two input terminals at (nearly) the same voltage. Thus, the voltage at point B is duplicated at the inverting input terminal by the amplifier’s feedback action. From this we may see that the voltage drop across the left-hand 100 kΩresistor is simply Verror: the potential diﬀerence between point A and point B. The feedback current driving through this resistor goes through the other 100 kΩfeedback resistor equally, causing the same voltage drop to appear there (Verror). We may see that the polarity of this second resistor’s voltage drop ends up subtracting that quantity from the voltage appearing at the inverting input terminal. The inverting terminal voltage (VRT D + Verror) minus the right-hand 100 kΩresistor’s voltage drop (Verror) is simply VRT D, and so the voltmeter registers the true RTD voltage drop without any wire resistance error.
>
> Like the dual-voltmeter circuit shown previously, this amplified 3-wire RTD sensing circuit “assumes” the two current-carrying wires will have the exact same resistance and therefore drop
>
> ![[c169-021.webp|539]]
>
> 1528 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT the same amount of voltage. If this is not the case, and one of these wires drops more voltage than the other, the circuit will fail to yield the exact RTD voltage (VRT D) at the amplifier output. This is the fundamental limitation of any 3-wire RTD circuit: the cancellation of wire resistance is only as good as the wires’ resistances are precisely equal to each other.
>
> A photograph of a modern temperature transmitter capable of receiving input from 2-wire, 3wire, or 4-wire RTDs (as well as thermocouples, another type of temperature sensor entirely) shows the connection points and the labeling describing how the sensor is to be connected to the appropriate terminals:
>
> ![[c169-022.webp|270]]
>
> The rectangle symbol shown on the label represents the resistive element of the RTD. The symbol with the “+” and “−” marks represents a thermocouple junction, and may be ignored for the purposes of this discussion. As shown by the diagram, a two-wire RTD would connect between terminals 2 and 3. Likewise, a three-wire RTD would connect to terminals 1, 2, and 3 (with terminals 1 and 2 being the points of connection for the two common wires of the RTD). Finally, a four-wire RTD would connect to terminals 1, 2, 3, and 4 (terminals 1 and 2 being common, and terminals 3 and 4 being common, at the RTD).
>
> Once the RTD has been connected to the appropriate terminals of the temperature transmitter, the transmitter needs to be electronically configured for that type of RTD. In the case of this particular temperature transmitter, the configuration is performed using a “smart” communicator device using the HART digital protocol to access the transmitter’s microprocessor-based settings. Here, the technician would configure the transmitter for 2-wire, 3-wire, or 4-wire RTD connection.
>
> 21.3. THERMISTORS AND RESISTANCE TEMPERATURE DETECTORS (RTDS) 1529
>
> #### 21.3.5 Proper RTD sensor connections
>
> Proper connections for all three types of RTD sensor (2-wire, 3-wire, and 4-wire) to a userconfigurable transmitter are shown in the following illustrations:
>
> ![[c169-023.webp|157]]
>
> ![[c169-024.webp|336]]
>
> It is critically important to note that the common connections shown by the symbols for 3and 4-wire RTD sensors represent junction points at the sensor; not terminals jumpered by the technician at the time of installation, and not internal jumpers inside the transmitter. The whole purpose of having 3-wire and 4-wire RTD circuits is to eliminate errors due to voltage drop along the current-carrying wires, and this can only be realized if the “sensing” wire(s) extend out to the RTD itself and connect there. If the transmitter’s sensing terminal(s) are only jumpered to a currentcarrying terminal, the transmitter will sense voltage dropped by the RTD plus voltage dropped by the current-carrying wire(s), leading to falsely high temperature indications.
>
> Misconceptions surrounding proper RTD connections unfortunately abound both in students and in working industry professionals. With any luck, the following presentation will help you avoid such mistakes, and more importantly help you understand why the correct connections are best.
>
> 1530 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> Always bear in mind the purpose of a 3-wire or a 4-wire RTD connection: to avoid inaccuracies caused by voltage drops along the current-carrying wires. The only way to do this is to ensure the sensing (non-current-carrying) wire(s) extend from the transmitter terminal(s) all the way to the sensor itself. This way, the transmitter is able to “look past” the voltage drops of the current-carrying wires to “see” the voltage dropped only by the RTD itself.
>
> The following illustrations show both correct and incorrect ways to connect a 2-wire RTD to a 3- or 4-wire transmitter:
>
> ![[c169-025.webp|400]]
>
> ![[c169-026.webp|400]]
>
> Jumpers placed at the transmitter terminals defeat the purpose of the transmitter’s 3-wire or 4-wire capabilities, downgrading its performance to that of a 2-wire system.
>
> 21.3. THERMISTORS AND RESISTANCE TEMPERATURE DETECTORS (RTDS) 1531
>
> A similar problem occurs when someone tries to connect a 3-wire RTD to a 3-wire transmitter using a conveniently available 4-wire cable:
>
> ![[c169-027.webp|166]]
>
> 3-wire RTD measurement is based on the assumption that both current-carrying wires have exactly the same electrical resistance. By paralleling two of the four wires in the 4-wire cable, you will create unequal resistances in the current path, thus leading to measurement errors at the transmitter5.
>
> ![[c169-028.webp|539]]
>
> 1532 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> Better solutions for the 3-wire RTD and 4-wire cable scenario include configuring the transmitter for 4-wire RTD input and actually using all four terminals (shown on left), or keeping the transmitter configured for 3-wire RTD input and not using the fourth wire in the cable at all (shown on right):
>
> ![[c169-029.webp|166]]
>
> ![[c169-030.webp|166]]
>
> #### 21.3.6 Self-heating error
>
> One problem inherent to both thermistors and RTDs is self-heating. In order to measure the resistance of either device, we must pass an electric current through it. Unfortunately, this results in the generation of heat at the resistance according to Joule’s Law:
>
> This dissipated power causes the thermistor or RTD to increase in temperature beyond its surrounding environment, introducing a positive measurement error. The eﬀect may be minimized by limiting excitation current to a bare minimum, but this results in less voltage dropped across the device. The smaller the developed voltage, the more sensitive the voltage-measuring instrument must be to accurately sense the condition of the resistive element. Furthermore, a decreased signal voltage means we will have a decreased signal-to-noise ratio, for any given amount of noise induced in the circuit from external sources.
>
> One clever way to circumvent the self-heating problem without diminishing excitation current to the point of uselessness is to pulse current through the resistive sensor and digitally sample the voltage only during those brief time periods while the thermistor or RTD is powered. This technique works well when we are able to tolerate slow sample rates from our temperature instrument, which is often the case because most temperature measurement applications are slow-changing by nature. The pulsed-current technique enjoys the further advantage of reducing power consumption for the instrument, an important factor in battery-powered temperature measurement applications.
>
> 21.4. THERMOCOUPLES 1533

## 21.4 Thermocouples

> [!sec]- Read 21.4
> RTDs are completely passive sensing elements, requiring the application of an externally-sourced electric current in order to function as temperature sensors. Thermocouples, however, generate their own electric potential. In some ways, this makes thermocouple systems simpler because the device receiving the thermocouple’s signal does not have to supply electric power to the thermocouple. It also makes thermocouple systems potentially safer than RTDs in applications where explosive compounds may exist in the atmosphere, because the power levels generated by a thermocouple tend to be less than the power levels dissipated by an RTD. The self-powering nature of thermocouples also means they do not suﬀer from the same “self-heating” eﬀect as RTDs.
>
> In other ways, however, thermocouple circuits are more complex and troublesome than RTD circuits because the generation of voltage actually occurs in two diﬀerent locations within the circuit, not simply at the sensing point. This means the receiving circuit must “compensate” for temperature in another location in order to accurately measure temperature in the desired location.
>
> Though typically not as accurate as RTDs, thermocouples are more rugged, have greater temperature measurement spans, and are easier to manufacture in diﬀerent physical forms.
>
> 1534 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### 21.4.1 Dissimilar metal junctions
>
> When two dissimilar metal wires are joined together at one end, a voltage is produced at the other end that is approximately proportional to temperature. That is to say, the junction of two diﬀerent metals behaves like a temperature-sensitive battery. This form of electrical temperature sensor is called a thermocouple:
>
> ![[c169-031.webp|323]]
>
> This phenomenon provides us with a simple way to electrically infer temperature: simply measure the voltage produced by the junction, and you can tell the temperature of that junction. And it would be that simple, if it were not for an unavoidable consequence of electric circuits: when we connect any kind of electrical instrument to the thermocouple wires, we inevitably produce another junction of dissimilar metals. The following schematic shows this fact, where the iron-copper junction J1 is necessarily complemented by a second iron-copper junction J2 of opposing polarity:
>
> ![[c169-032.webp|380]]
>
> Junction J1 is a junction of iron and copper – two dissimilar metals – which will generate a voltage related to temperature. Note that junction J2, which is necessary for the simple fact that we must somehow connect our copper-wired voltmeter to the iron wire, is also a dissimilar-metal junction which will also generate a voltage related to temperature. Further note how the polarity of junction J2 stands opposed to the polarity of junction J1 (iron = positive ; copper = negative). A third junction (J3) also exists between wires, but it is of no consequence because it is a junction of two identical metals which does not generate a temperature-dependent voltage at all.
>
> The presence of this second voltage-generating junction (J2) helps explain why the voltmeter registers 0 volts when the entire system is at room temperature: any voltage generated by the ironcopper junctions will be equal in magnitude and opposite in polarity, resulting in a net (series-total) voltage of zero. Only when the two junctions J1 and J2 are at diﬀerent temperatures will the voltmeter register any voltage at all.
>
> 21.4. THERMOCOUPLES 1535
>
> We may express this relationship mathematically as follows:
>
> ![[c169-033.webp|104]]
>
> With the measurement (J1) and reference (J2) junction voltages opposed to each other, the voltmeter only “sees” the diﬀerence between these two voltages.
>
> Thus, thermocouple systems are fundamentally diﬀerential temperature sensors. That is, they provide an electrical output proportional to the diﬀerence in temperature between two diﬀerent points. For this reason, the wire junction we use to measure the temperature of interest is called the measurement junction while the other junction (which we cannot eliminate from the circuit) is called the reference junction (or the cold junction, because it is typically at a cooler temperature than the process measurement junction).
>
> Much of the complexity of thermocouples is related to the reference junction voltage and how we must deal with that (unwanted) potential when using a thermocouple as a measuring device. For most practical applications, we just want to measure the temperature at one location, not the diﬀerence in temperature between two locations which is what a thermocouple naturally does. A number of diﬀerent techniques exist to deal with this problem – forcing a diﬀerential temperature sensor to act like a single-point temperature sensor – and we will explore the most common techniques in this section.
>
> Students and working professionals alike often find this concept of a reference junction and its eﬀects endlessly confusing. My advice to the confused is to return to the simple iron-copper wire circuit shown previously as a “starting point,” and then deduce its behavior from first principles6. We know that a dissimilar-metal junction creates a voltage with temperature. We also know that in order to make a complete circuit with iron and copper wire there must be a second iron-copper junction somewhere else in that same circuit, the polarity of which is necessarily opposed to the first. If we call the first iron-copper junction J1 and the second junction J2, we absolutely must conclude that the net voltage registered by the voltmeter in this circuit will be VJ1 −VJ2.
>
> All thermocouple circuits – no matter how simple or complex – exhibit this fundamental property. Mentally constructing a simple circuit of two dissimilar-metal wires and then performing “thought experiments” to see how that circuit will behave with those junctions at the same temperature and also at diﬀerent temperatures is the best way I can suggest for any person to comprehend thermocouples. Students especially tend to cope with complexity through memorization: committing to memory catch-phrases and formulae such as Vmeter = VJ1−VJ2. This is a poor coping mechanism, as it grants the illusion of understanding with none of the substance. The real secret is to know why a thermocouple circuit acts as it does, and that only comes through practiced reasoning. Throughout the rest of this section, as we explore reference junction compensation, how to interpret voltage measurements in thermocouple circuits, and how to simulate thermocouples at temperature, we will keep returning to this simple iron-copper wire circuit to refresh our understanding of how and why thermocouple circuits behave. If you understand this one fundamental concept, the rest will make sense to you. If you continually find yourself confused by thermocouple circuits, it means you do not yet fully understand this basic circuit, and you need to return to it and think it through until you do.
>
> ![[c169-034.webp|539]]
>
> 1536 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### 21.4.2 Thermocouple types
>
> Thermocouples exist in many diﬀerent types, each with its own color codes for the dissimilar-metal wires. Here is a table showing the more common thermocouple types and their standardized colors7, along with some distinguishing characteristics of the metal types to aid in polarity identification when the wire colors are not clearly visible:
>
> Type Positive wire Negative wire Plug Temp. range characteristic characteristic T Copper (blue) Constantan (red) Blue −300 to 700 oF yellow colored silver colored J Iron (white) Constantan (red) Black 32 to 1400 oF magnetic, rusty? non-magnetic E Chromel (violet) Constantan (red) Violet 32 to 1600 oF shiny finish dull finish K Chromel (yellow) Alumel (red) Yellow 32 to 2300 oF non-magnetic magnetic N Nicrosil (orange) Nisil (red) Orange 32 to 2300 oF S Pt90% - Rh10% (black) Platinum (red) Green 32 to 2700 oF B Pt70% - Rh30% (grey) Pt94% - Rh6% (red) Grey 32 to 3380 oF
>
> Types S and B use platinum or platinum-rhodium alloy wire, with diﬀerent alloying distinguishing the positive from the negative wires. Sometimes type B is colored green and red rather than grey and red.
>
> Note how the negative (−) wire of every thermocouple type is color-coded red. While this may seem backward to those familiar with modern electronics (where red and black usually represent the positive and negative poles of a DC power supply, respectively), bear in mind that thermocouple color codes actually pre-date electronic power supply wire coloring!
>
> Aside from having diﬀerent usable temperature ranges, these thermocouple types also diﬀer in terms of the atmospheres they may withstand at elevated temperatures. Type J thermocouples, for instance, by virtue of the fact that one of the wire types is iron, will rapidly corrode in any oxidizing8 atmosphere. Type K thermocouples are attacked by reducing9 atmospheres as well as sulfur and cyanide. Type T thermocouples are limited in upper temperature by the oxidation of copper (a very reactive metal when hot), but stand up to both oxidizing and reducing atmospheres quite well at lower temperatures, even when wet.
>
> One final note on the thermocouple types shown in this table is that the temperature ranges given are approximate, and vary with the intended measurement accuracy. One may have to stay
>
> ![[c169-035.webp|540]]
>
> 21.4. THERMOCOUPLES 1537 within a more limited range of temperature than what is shown in this table if a certain minimum level of accuracy is desired from the thermocouple. Consult manufacturers’ data for details!
>
> #### 21.4.3 Connector and tip styles
>
> In its simplest form, a thermocouple is nothing more than a pair of dissimilar-metal wires joined together. However, in industrial practice, we often must package thermocouples in a more rugged form than a bare metal junction. For instance, most industrial thermocouples are manufactured in such a way that the dissimilar-metal wires are protected from physical damage by a stainless steel or ceramic sheath, and they are often equipped with molded-plastic plugs for quick connection to and disconnection from a thermocouple-based instrument.
>
> A photograph of a type K industrial thermocouple (approximately 20 inches in length) reveals this “sheathed” and “connectorized” construction:
>
> ![[c169-036.webp|450]]
>
> The stainless steel sheath of this particular thermocouple shows signs of discoloration from previous service in a hot process. Note the diﬀerent diameters of the plug terminals. This “polarized” design makes it diﬃcult10 to insert backward into a matching socket.
>
> ![[c169-037.webp|539]]
>
> 1538 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> A miniature version of this same plug (designed to attach to thermocouple wire by screw terminals, rather than be molded onto the end of a sheathed assembly) is shown here, situated next to a ballpoint pen for size comparison:
>
> ![[c169-038.webp|360]]
>
> Industrial-grade thermocouples are available with this miniature style of molded plug end as an alternative to the larger (standard) plug. Miniature plug-ends are often the preferred choice for laboratory applications, while standard-sized plugs are often the preferred choice for field applications.
>
> Some industrial thermocouples have no molded plug at all, but terminate simply in a pair of open wire ends. The following photograph shows a type J thermocouple of this construction:
>
> ![[c169-039.webp|360]]
>
> If the electronic measuring instrument (e.g. temperature transmitter) is located near enough for the thermocouple’s wires to reach the connection terminals, no plug or socket is needed at all in the circuit. If, however, the distance between the thermocouple and measuring instrument is too far to span with the thermocouple’s own wires, a common termination technique is to attach a special terminal block and connection “head” to the top of the thermocouple allowing a pair of thermocouple extension wires to join and carry the millivoltage signal to the measuring instrument.
>
> 21.4. THERMOCOUPLES 1539
>
> This next photograph shows a close-up view of such a thermocouple “head”:
>
> ![[c169-040.webp|270]]
>
> As you can see from this photograph, the screws directly press against the solid metal thermocouple wires to make a firm connection between each wire and the brass terminal block. Since the “head” attaches directly to one end of the thermocouple, the thermocouple’s wires will be trimmed just long enough to engage with the terminal screws inside the head. Both brass terminal blocks are mounted on a ceramic base, the purpose of the ceramic being to help equalize the temperatures between the two brass blocks while still maintaining electrical isolation. This assembly is sometimes referred to as an isothermal terminal block because it acts to keep all connection points at a common temperature (“iso-thermal” = “same-temperature”). A threaded cover on the head provides easy access to these connection points for installation and maintenance, while ensuring the connections are covered and protected from ambient weather conditions the rest of the time.
>
> Thermocouple wires are most often manufactured in solid form rather than stranded form. A common mistake made with thermocouple wires is for technicians to crimp compression-style terminals (“lugs”) onto the solid wires. While this may form a usable connection at first, compression-style terminals are simply unable to maintain adequate compression when applied to solid wire of any type, thermocouple wire included. Over time, solid wires will loosen inside compression terminals leading to circuit problems. In the case of a thermocouple circuit, bad wire connections lead to a situation where the receiving instrument “thinks” the thermocouple has failed open. This situation is commonly called burnout, referring to the phenomenon where a thermocouple junction fails open from being “burned out” by excessive temperature.
>
> ![[c169-041.webp|388]]
>
> 1540 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> You will most often find compression terminals (improperly) applied to solid thermocouple wire tips where those wires must terminate under the head of a screw. Compression terminals are correct to use in applications where stranded wire terminates at a screw head, but not solid wire. The proper termination technique for solid wire under a screw head is to wrap the solid wire in a semi-circle and directly clamp it under the screw head.
>
> At the other end of the thermocouple, we have a choice of tip styles. For maximum sensitivity and fastest response, the dissimilar-metal junction may be unsheathed (bare). This design, however, makes the thermocouple more fragile. Sheathed tips are typical for industrial applications, available in either grounded or ungrounded forms:
>
> ![[c169-042.webp|429]]
>
> Grounded-tip thermocouples exhibit faster response times11 and greater sensitivity than ungrounded-tip thermocouples, but they are vulnerable to ground loops: circuitous paths for electric current between the conductive sheath of the thermocouple and some other point in the thermocouple circuit. In order to avoid this potentially troublesome eﬀect, most industrial thermocouples are of the ungrounded design.
>
> ![[c169-043.webp|540]]
>
> 21.4. THERMOCOUPLES 1541
>
> #### 21.4.4 Manually interpreting thermocouple voltages
>
> Recall that the amount of voltage indicated by a voltmeter connected to a thermocouple is the diﬀerence between the voltage produced by the measurement junction (the point where the two dissimilar metals join at the location we desire to sense temperature at) and the voltage produced by the reference junction (the point where the thermocouple wires join to the voltmeter wires):
>
> ![[c169-044.webp|476]]
>
> ![[c169-045.webp|104]]
>
> This makes thermocouples inherently diﬀerential sensing devices: they generate a measurable voltage in proportion to the diﬀerence in temperature between two locations. This inescapable fact of thermocouple circuits complicates the task of interpreting any voltage measurement obtained from a thermocouple.
>
> In order to translate a voltage measurement produced by a voltmeter connected to a thermocouple, we must add the voltage produced by the measurement junction (VJ2) to the voltage indicated by the voltmeter to find the voltage being produced by the measurement junction (VJ1). In other words, we manipulate the previous equation into the following form:
>
> We may ascertain the reference junction voltage by placing a thermometer near that junction (where the thermocouple wire attaches to the voltmeter test leads) and referencing a thermocouple table showing temperatures and corresponding voltages for that thermocouple type. Then, we may take the voltage sum for VJ1 and re-reference that same table, finding the temperature value corresponding to the calculated measurement junction voltage. The National Institute of Standards and Technology (NIST) in the United States publishes tables showing junction voltages
>
> 1542 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT and temperatures for standardized thermocouple types. While it is possible to mathematically model a thermocouple junction’s voltage in the same way we may model an RTD’s resistance, the functions for thermocouples are less linear than for RTDs, and so tables are greatly preferred for practical use.
>
> To illustrate, suppose we connected a voltmeter to a type K thermocouple and measured 14.30 millivolts. A thermometer situated near the thermocouple wire / voltmeter junction point shows an ambient temperature of 73 degrees Fahrenheit. Referencing a table of voltages for type K thermocouples (in this case, the NIST “ITS-90” reference standard), we see that a type K junction at 73 degrees Fahrenheit corresponds to 0.910 millivolts. Adding this figure to our meter measurement of 14.30 millivolts, we arrive at a sum of 15.21 millivolts for the measurement (“hot”) junction. Going back to the same table of values, we see 15.21 millivolts falls between 701 and 702 degrees Fahrenheit. Linearly interpolating between the table values (15.203 mV at 701 oF and 15.226 mV at 702 oF), we may more precisely determine the measurement junction to be 701.3 degrees Fahrenheit.
>
> The process of manually taking voltage measurements, referencing a table of millivoltage values, performing addition, then re-referencing the same table is rather tedious. Compensation for the reference junction’s inevitable presence in the thermocouple circuit is something we must do, but it is not something that must always be done by a human being. The next subsection discusses ways to automatically compensate for the eﬀect of the reference junction, which is the only practical alternative for continuous thermocouple-based temperature instruments.
>
> 21.4. THERMOCOUPLES 1543
>
> #### 21.4.5 Reference junction compensation
>
> Multiple techniques exist to deal with the influence of the reference junction’s temperature12. One technique is to physically fix the temperature of that junction at some constant value so it is always stable. This way, any changes in measured voltage must be due to changes in temperature at the measurement junction, since the reference junction has been rendered incapable of changing temperature. This may be accomplished by immersing the reference junction in a bath of ice and water, the ice/water mixture ensuring a stable temperature by means of water’s latent heat of fusion13:
>
> ![[c169-046.webp|380]]
>
> In fact, this is how thermocouple temperature/voltage tables are referenced: describing the amount of voltage produced for given temperatures at the measurement junction with the reference junction held at the freezing point of water (0 oC = 32 oF). With the reference junction maintained at the freezing point of water, and thermocouple tables referenced to that specific cold junction temperature, the voltmeter’s indication will simply and directly correspond to the temperature of measurement junction J1 at all times.
>
> However, fixing the reference junction at the temperature of freezing water is impractical for any real thermocouple application outside of a laboratory. Instead, we need to find some other way to compensate for changes in reference junction temperature, so that we may accurately interpret the temperature of the measurement junction despite random changes in reference junction temperature.
>
> ![[c169-047.webp|540]]
>
> 1544 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> A practical way to compensate for the reference junction voltage is to include an additional voltage source within the thermocouple circuit equal in magnitude and opposite in polarity to the reference junction voltage. If this additional voltage is made continually equal to the reference junction’s potential, it will precisely counter the reference junction voltage, resulting in the full (measurement junction) voltage appearing at the measuring instrument terminals. This is called a reference junction compensation or cold junction14 compensation circuit:
>
> ![[c169-048.webp|380]]
>
> In order for such a compensation strategy to work, the compensating voltage must continuously track the voltage produced by the reference junction. To do this, the compensating voltage source (Vrjc in the above schematic) uses some other temperature-sensing device such as a thermistor or RTD to sense the local temperature at the terminal block where junction J2 is formed and produce a counter-voltage that is precisely equal and opposite to J2’s voltage (Vrjc = VJ2) at all times. Having canceled the eﬀect of the reference junction, the voltmeter now only registers the voltage produced by the measurement junction J1:
>
> ![[c169-049.webp|141]]
>
> ![[c169-050.webp|540]]
>
> 21.4. THERMOCOUPLES 1545
>
> Some instrument manufacturers sell electronic ice point modules designed to provide reference junction compensation for un-compensated instruments such as standard voltmeters. The “ice point” circuit performs the function shown by Vrjc in the previous diagram: it inserts a counter-acting voltage to cancel the voltage generated by the reference junction, so that the voltmeter only “sees” the measurement junction’s voltage. This compensating voltage is maintained at the proper value according to the terminal temperature where the thermocouple wires connect to the ice point module, sensed by a thermistor or RTD:
>
> ![[c169-051.webp|461]]
>
> ![[c169-052.webp|382]]
>
> In this example, we see the measurement junction (J1) at a temperature of 570 degrees Fahrenheit, generating a voltage of 16.266 millivolts. If this thermocouple were directly connected to the meter, the meter would only register 15.218 millivolts, because the reference junction (J2, at 69 degrees Fahrenheit) opposes with its own voltage of 1.048 millivolts. With the ice point compensation circuit installed, however, the 1.048 millivolts of the reference junction is canceled by the ice point circuit’s equal-and-opposite 1.048 millivolt source. This allows the full 16.266 millivolt signal from the measurement junction reach the voltmeter where it may be read and correlated to temperature by a type J thermocouple table.
>
> At first it may seem pointless to go through the trouble of building a reference junction compensation (ice point) circuit, when doing so requires the use of some other temperature-sensing element such as a thermistor or RTD. After all, why bother to do this just to be able to use a thermocouple to accurately measure temperature, when we could simply use this “other” device to directly measure the process temperature? In other words, isn’t the usefulness of a thermocouple invalidated if we must rely on some other type of electrical temperature sensor just to compensate
>
> 1546 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT for an idiosyncrasy of the thermocouple?
>
> The answer to this very good question is that thermocouples enjoy certain advantages over these other sensor types. Thermocouples are extremely rugged and have far greater temperaturemeasurement ranges than thermistors, RTDs, and other primary sensing elements. However, if the application does not demand extreme ruggedness or large measurement ranges, a thermistor or RTD is most likely the better choice!
>
> 21.4. THERMOCOUPLES 1547
>
> #### 21.4.6 Law of Intermediate Metals
>
> It is crucial to realize that the phenomenon of a “reference junction” is an inevitable eﬀect of having to close the electric circuit loop in a circuit made of dissimilar metals. This is true regardless of the number of metals involved. In the last example, only two metals were involved: iron and copper. This formed one iron-copper junction (J1) at the measurement end and one iron-copper junction (J2) at the indicator end. Recall that the copper-copper junction J3 was of no consequence because its identical metallic composition generates no thermal voltage:
>
> ![[c169-053.webp|380]]
>
> But what about more complex thermocouple circuits, involving more than two wire types? How do we define what a “reference junction” is, or how it behaves, when we have more than two dissimilar-metal junctions in the same circuit? Take for instance this example of a type J thermocouple:
>
> ![[c169-054.webp|380]]
>
> Here we have three voltage-generating junctions: J1 of iron and constantan, J2 of iron and copper, and J3 of copper and constantan15. Upon first inspection it would seem we have a much more complex situation than we did with just two metals (iron and copper), but fortunately the situation is just as simple as it was before provided the temperatures of J2 and J3 are equal, which will be true if those two junctions are located very near each other (at the voltmeter).
>
> 1548 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> A principle of thermo-electric circuits called the Law of Intermediate Metals helps us see this clearly. According to this law, intermediate metals in a series of junctions are of no consequence to the overall (net) voltage so long as those intermediate junctions are all at the same temperature. Representing this pictorially, the net eﬀect of having four diﬀerent metals (A, B, C, and D) joined together in series is the same as just having the first and last metal in that series (A and D) joined with one junction, if all intermediate junctions are at the same temperature:
>
> ![[c169-055.webp|213]]
>
> A simple proof of the Law of Intermediate Metals may be built upon the Law of Energy Conservation, one of the most fundamental principles in all of physics. Consider what would happen if we were to join the series of dissimilar metal wires shown above into a continuous loop:
>
> ![[c169-056.webp|339]]
>
> In this diagram we see that the wire made of metal “A” connects to a string of metal junctions formed by metals “B”, “C”, and “D”. If all these dissimilar metal junctions are at the same temperature, there will be no diﬀerence of temperature anywhere in the circuit to drive a current, and we would therefore expect the current in this circuit to be zero. This is in accordance with the Law of Energy Conservation, which forbids the passage of electric current through resistive wire without some motive power source driving it. Thus, based on the premise that energy must be conserved (i.e. that an electric current cannot flow through any resistance without a power source), we must conclude that the net eﬀect of all those series-connected metal junctions at the same temperature must be zero. In other words, junctions A-B, B-C, C-D, and D-A all at the same temperature and connected in series must generate zero voltage, as if those junctions were all reduced to a single A-A junction which of course cannot produce any electromotive force (voltage) because it is not comprised of dissimilar metals. If the Law of Intermediate Metals were untrue, it would mean that the junctions A-B-C-D were not equivalent to the single junction A-D, which would mean they would produce a diﬀerent voltage than the D-A junction at the right-hand end of this circuit (while at the same temperature), and therefore this circuit would produce some net voltage to drive a current continuously through resistive wire in violation of the Law of Energy Conservation. Since we know the Law of Energy Conservation to be well-founded (and we can also build such dissimilar metal
>
> 21.4. THERMOCOUPLES 1549 loop circuits and empirically determine their currents to be zero), we may rest assured that the Law of Intermediate Metals is true.
>
> In our type J thermocouple circuit where iron and constantan both join to copper, we see copper as an intermediate metal between junctions J2 and J3. Being located next to each other on the indicating instrument, identical temperature is a reasonable assumption for J2 and J3, so we may invoke the Law of Intermediate Metals and simply treat junctions J2 and J3 as a single ironconstantan reference junction. In other words, the Law of Intermediate Metals tells us we can treat the following two circuits identically:
>
> ![[c169-057.webp|380]]
>
> ![[c169-058.webp|392]]
>
> The practical importance of this Law is that we can always treat the reference junction(s) as a single junction made from the same two metal types as the measurement junction, so long as all dissimilar metal junctions at the reference location are at the same temperature.
>
> 1550 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> This fact is extremely important in the age of semiconductor circuitry, where the connection of a thermocouple to an electronic amplifier involves a long series of dissimilar-material junctions. Here we see a multitude of reference junctions, formed by the necessary connections from thermocouple wire to the silicon substrate inside the amplifier chip:
>
> ![[c169-059.webp|523]]
>
> Here we see the metals of the thermocouple wire (type J – iron and constantan) joining to a pair of brass terminal screws, which in turn join to copper traces on a printed circuit board, which join to lead/tin solder, which join to thin wires made of Kovar, which terminate at gold traces on the silicon chip, which are bonded to the silicon itself.
>
> It should be obvious that each complementary junction pair in this series loop cancel each other if each pair is at the same temperature (e.g. gold-silicon junction J12 cancels with silicon-gold junction J13 because they generate the exact same amount of voltage with opposing polarities; Kovar-gold junction J10 cancels with gold-Kovar junction J11 for the same reason; etc.). The Law of Intermediate Metals goes one step further by telling us junctions J2 through J13 taken together in series are of the same eﬀect as a single reference junction of iron and constantan. Automatic reference junction compensation is as simple as counter-acting the voltage produced by this equivalent iron-constantan junction at whatever temperature junctions J2 through J13 happen to be at.
>
> 21.4. THERMOCOUPLES 1551
>
> #### 21.4.7 Software compensation
>
> Previously, it was suggested that automatic compensation could be accomplished by intentionally inserting a temperature-dependent voltage source in series with the circuit, oriented in such a way as to oppose the reference junction’s voltage:
>
> ![[c169-060.webp|380]]
>
> ![[c169-061.webp|141]]
>
> If the series voltage source Vrjc is exactly equal in magnitude to the reference junction’s voltage (VJ2), those two terms cancel out of the equation and lead to the voltmeter measuring only the voltage of the measurement junction J1:
>
> This technique is known as hardware compensation, and is employed in analog thermocouple temperature transmitter designs. Previously we saw an example of this called an ice point, the purpose of which was to electrically counter the reference junction voltage to render that junction’s voltage inconsequential as though that junction were immersed in a bath of ice-water.
>
> 1552 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> A modern technique for reference junction compensation more suitable to digital transmitter designs is called software compensation:
>
> ![[c169-062.webp|520]]
>
> Instead of canceling the eﬀect of the reference junction electrically, we cancel the eﬀect arithmetically inside the microprocessor-based transmitter. In other words, we let the receiving analog-digital converter circuit see the diﬀerence in voltage between the measurement and reference junctions (Vinput = VJ1 −VJ2), but then after digitizing this voltage measurement we have the microprocessor add the equivalent voltage value corresponding to the ambient temperature sensed by the RTD or thermistor (Vrjc):
>
> Compensated total = Vinput + Vrjc
>
> Compensated total = (VJ1 −VJ2) + Vrjc
>
> Since we know the calculated value of Vrjc should be equal to the real reference junction voltage (VJ2), the result of this digital addition should be a compensated total equal only to the measurement junction voltage VJ1:
>
> Compensated total = VJ1 −VJ2 + Vrjc
>
> Compensated total = VJ1 + 0
>
> Compensated total = VJ1
>
> 21.4. THERMOCOUPLES 1553
>
> A block diagram of a thermocouple temperature transmitter with software compensation appears here:
>
> ![[c169-063.webp|525]]
>
> Perhaps the greatest advantage of software compensation is the flexibility to easily switch between diﬀerent thermocouple types with no hardware modification. So long as the microprocessor memory is programmed with look-up tables relating voltage values to temperature values, it may accurately measure (and compensate for the reference junction of) any thermocouple type. Hardware-based compensation schemes (e.g. an analog “ice point” circuit) require re-wiring or replacement to accommodate diﬀerent thermocouple types, since each ice-point circuit is built to generate a compensating voltage for a specific type of thermocouple.
>
> #### 21.4.8 Extension wire
>
> In every thermocouple circuit there must be both a measurement junction and a reference junction: this is an inevitable consequence of forming a complete circuit (loop) using dissimilar-metal wires. As we already know, the voltage received by the measuring instrument from a thermocouple will be the diﬀerence between the voltages produced by the measurement and reference junctions. Since the purpose of most temperature instruments is to accurately measure temperature at a specific location, the eﬀects of the reference junction’s voltage must be “compensated” for by some means, either a special circuit designed to add an additional canceling voltage or by a software algorithm to digitally cancel the reference junction’s eﬀect.
>
> In order for reference junction compensation to be eﬀective, the compensation mechanism must “know” the temperature of the reference junction. This fact is so obvious, it hardly requires mentioning. However, what is not so obvious is how easily this compensation may be unintentionally defeated simply by installing a diﬀerent type of wire in a thermocouple circuit.
>
> 1554 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> To illustrate, let us examine a simple type K thermocouple installation, where the thermocouple connects directly to a panel-mounted temperature indicator by long wires:
>
> ![[c169-064.webp|478]]
>
> ![[c169-065.webp|171]]
>
> ![[c169-066.webp|149]]
>
> Like all modern thermocouple instruments, the panel-mounted indicator contains its own internal reference junction compensation, so that it is able to compensate for the temperature of the reference junction formed at its connection terminals, where the internal (copper) wires of the indicator join to the chromel and alumel wires of the thermocouple. The indicator senses this junction temperature using a small thermistor thermally bonded to the connection terminals.
>
> 21.4. THERMOCOUPLES 1555
>
> Now let us consider the same thermocouple installation with a length of copper cable (two wires) joining the field-mounted thermocouple to the panel-mounted indicator:
>
> ![[c169-067.webp|536]]
>
> ![[c169-068.webp|149]]
>
> Even though nothing has changed in the thermocouple circuit except for the type of wires joining the thermocouple to the indicator, the reference junction has completely shifted position. What used to be a reference junction (at the indicator’s terminals) is no longer, because now we have copper wires joining to copper wires. Where there is no dissimilarity of metals, there can be no thermoelectric potential. At the thermocouple’s connection “head,” however we now have a joining of chromel and alumel wires to copper wires, thus forming a reference junction in a new location at the thermocouple head. What is worse, this new location is likely to be at a diﬀerent temperature than the panel-mounted indicator, which means the indicator’s reference junction compensation will be compensating for the wrong temperature.
>
> The only practical way to avoid this problem is to keep the reference junction where it belongs: at the terminals of the panel-mounted instrument where the ambient temperature is measured and the reference junction’s eﬀects accurately compensated. If we must install “extension” wire to join a thermocouple to a remotely-located instrument, that wire must be of a type that does not form another dissimilar-metal junction at the thermocouple head, but will form one at the receiving instrument.
>
> 1556 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> An obvious approach is to simply use thermocouple wire of the same type as the installed thermocouple to join the thermocouple to the indicator. For our hypothetical type K thermocouple, this means a type K cable installed between the thermocouple head and the panel-mounted indicator:
>
> ![[c169-069.webp|518]]
>
> ![[c169-070.webp|149]]
>
> With chromel joining to chromel and alumel joining to alumel at the head, no dissimilar-metal junctions are created at the thermocouple. However, with chromel and alumel joining to copper at the indicator (again), the reference junction has been re-located to its rightful place. This means the thermocouple head’s temperature will have no eﬀect on the performance of this measurement system, and the indicator will be able to properly compensate for any ambient temperature changes at the panel as it was designed to do. The only problem with this approach is the potential expense of thermocouple-grade cable. This is especially true with some types of thermocouples, where the metals used are somewhat exotic (e.g. types R, S, and B).
>
> A more economical alternative, however, is to use something called extension-grade wire to make the connection between the thermocouple and the receiving instrument. “Extension-grade” thermocouple wire is made less expensive than full “thermocouple-grade” wire by choosing metal alloys similar in thermo-electrical characteristics to the real thermocouple wires within modest temperature ranges. So long as the temperatures at the thermocouple head and receiving instrument terminals don’t get too hot or too cold, the extension wire metals joining to the thermocouple wires and joining to the instrument’s copper wires need not be precisely identical to the true thermocouple wire alloys. This allows for a wider selection of metal types, some of which are substantially less expensive than the measurement-grade thermocouple alloys. Also, extension-grade wire may use insulation with a narrower temperature rating than thermocouple-grade wire, reducing cost even
>
> 21.4. THERMOCOUPLES 1557 further.
>
> An interesting historical reference to the use of extension-grade wire appears in Charles Robert Darling’s 1911 text Pyrometry – A Practical Treatise on the Measurement of High Temperatures. On page 61, Darling describes “compensating leads” marketed under the brand-name of Peake designed to be used with platinum-alloy thermocouples. These “compensating” wires were made of two diﬀerent copper-nickel alloys, each copper-nickel alloy matched with the respective thermocouple metal (in this case, pure platinum and a 90%-10% platinum-iridium alloy) to generate an equal and opposite millivoltage at any reasonable temperature found at the thermocouple head. Thus, the only reference junction in the thermocouple circuit is where these copper-nickel extension wires joined with the indicating instrument, rather than being located at the thermocouple head as it would be if simple copper extension wires were employed. With platinum being such an expensive metal (both then and now!), the cost savings realized by being able to use cheaper extension wire to connect the platinum thermocouple to a distant receiving instrument is significant.
>
> Extension-grade cable is denoted by a letter “X” following the thermocouple letter. For our hypothetical type K thermocouple system, this would mean type “KX” extension cable:
>
> ![[c169-071.webp|518]]
>
> ![[c169-072.webp|149]]
>
> Thermocouple extension cable also diﬀers from thermocouple-grade (measurement) cable in the coloring of its outer jacket. Whereas thermocouple-grade cable is typically16 brown in exterior color, extension-grade cable is usually colored17 to match the thermocouple plug (yellow for type K, black for type J, blue for type T, etc.).
>
> ![[c169-073.webp|519]]
>
> 1558 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### 21.4.9 Side-eﬀects of reference junction compensation
>
> Reference junction compensation is a necessary part of any precision thermocouple circuit, due to the inescapable fact of the reference junction’s existence. When you form a complete circuit of dissimilar metals, you will form both a measurement junction and a reference junction, with those two junctions’ polarities opposed to one another. This is why reference junction compensation – whether it takes the form of a hardware circuit or an algorithm in software – must exist within every precision thermocouple instrument.
>
> The presence of reference junction compensation in every precision thermocouple instrument results in an interesting phenomenon: if you directly short-circuit the thermocouple input terminals of such an instrument, it will always register ambient temperature, regardless of the thermocouple type the instrument is built or configured for. This behavior may be illustrated by example, first showing a normal operating temperature measurement system and then with that same system short-circuited. Here we see a temperature indicator receiving a 4-20 mA current signal from a temperature transmitter, which is receiving a millivoltage signal from a type “K” thermocouple sensing a process temperature of 780 degrees Fahrenheit:
>
> ![[c169-074.webp|347]]
>
> ![[c169-075.webp|164]]
>
> 780 oF
>
> The transmitter’s internal reference junction compensation feature compensates for the ambient temperature of 68 degrees Fahrenheit. If the ambient temperature rises or falls, the compensation will automatically adjust for the change in reference junction potential, such that the output will still register the process (measurement junction) temperature of 780 degrees F. This is what the reference junction compensation is designed to do.
>
> 21.4. THERMOCOUPLES 1559
>
> Now, we disconnect the thermocouple from the temperature transmitter and short-circuit the transmitter’s input:
>
> ![[c169-076.webp|531]]
>
> 780 oF
>
> With the input short-circuited, the transmitter “sees” no voltage at all from the thermocouple circuit. There is no measurement junction nor a reference junction to compensate for, just a piece of wire making both input terminals electrically common. This means the reference junction compensation inside the transmitter no longer performs a useful function. However, the transmitter does not “know” it is no longer connected to the thermocouple, so the compensation keeps on working even though it has nothing to compensate for. Recall the voltage equation relating measurement, reference, and compensation voltages in a hardware-compensated thermocouple instrument:
>
> Vmeter = VJ1 −VJ2 + Vrjc Disconnecting the thermocouple wire and connecting a shorting jumper to the instrument eliminates the VJ1 and VJ2 terms, leaving only the compensation voltage to be read by the meter18:
>
> ![[c169-077.webp|540]]
>
> 1560 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> This is why the instrument registers the equivalent temperature created by the reference junction compensation feature: this is the only signal it “sees” with its input short-circuited. This phenomenon is true regardless of which thermocouple type the instrument is configured for, which makes it a convenient “quick test” of instrument function in the field. If a technician short-circuits the input terminals of any thermocouple instrument, it should respond as though it is sensing ambient temperature.
>
> While this interesting trait is a somewhat useful side-eﬀect of reference junction compensation in thermocouple instruments, there are other eﬀects that are not quite so useful. The presence of reference junction compensation becomes quite troublesome, for example, if one tries to simulate a thermocouple using a precision millivoltage source. Simply setting the millivoltage source to the value corresponding to the desired (simulation) temperature given in a thermocouple table will yield an incorrect result for any ambient temperature other than the freezing point of water!
>
> Suppose, for example, a technician wished to simulate a type K thermocouple at 300 degrees Fahrenheit by setting a millivolt source to 6.094 millivolts (the voltage corresponding to 300 oF for type K thermocouples according to the ITS-90 standard). Connecting the millivolt source to the instrument will not result in an instrument response appropriate for 300 degrees F:
>
> ![[c169-078.webp|304]]
>
> Instead, the instrument registers 339 degrees because its internal reference junction compensation feature is still active, compensating for a reference junction voltage that no longer exists. The millivolt source’s output of 6.094 mV gets added to the compensation voltage (inside the transmitter) of 0.865 mV – the necessary millivolt value to compensate for a type K reference junction at 71 oF – with the result being a larger millivoltage (6.959 mV) interpreted by the transmitter as a temperature of 339 oF.
>
> 21.4. THERMOCOUPLES 1561
>
> One way to use a millivoltage source to simulate a desired temperature is for the instrument technician to “out-think” the transmitter’s compensation feature by specifying a millivolt signal that is oﬀset by the amount of equivalent voltage generated by the transmitter’s compensation. In other words, instead of setting the millivolt source to a value of 6.094 mV, the technician should set the source to only 5.229 mV so the transmitter’s compensation will add 0.865 mV to this value to arrive at 6.094 mV and properly register as 300 degrees Fahrenheit:
>
> ![[c169-079.webp|304]]
>
> Years ago, the only suitable piece of test equipment available for generating the precise millivoltage signals necessary to calibrate thermocouple instruments was a device called a precision potentiometer. These “potentiometers” used a stable mercury cell battery (sometimes called a standard cell) as a voltage reference and a potentiometer with a calibrated knob to output lowvoltage signals. Photographs of two vintage precision potentiometers are shown here:
>
> ![[c169-080.webp|225]]
>
> ![[c169-081.webp|225]]
>
> 1562 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> Of course, modern thermocouple calibrators also provide direct entry of temperature and automatic compensation to “un-compensate” the transmitter such that any desired temperature may be easily simulated:
>
> ![[c169-082.webp|332]]
>
> In this example, when the technician sets the calibrator for 300 oF (type K), it measures the ambient temperature and automatically subtracts 0.865 mV from the output signal, so only 5.229 mV is sent to the transmitter terminals instead of the full 6.094 mV. The transmitter’s internal reference junction compensation adds the 0.865 mV oﬀset value (thinking it must compensate for a reference junction that in reality is not there) and “sees” a total signal voltage of 6.094 mV, interpreting this properly as 300 degrees Fahrenheit.
>
> 21.4. THERMOCOUPLES 1563
>
> The following photograph shows the display of a modern thermocouple calibration device (a Fluke model 744 documenting process calibrator) being used to generate a thermocouple signal. In this particular example, the thermocouple type is set to type “S” (Platinum-Rhodium/Platinum) at a temperature of 2650 degrees Fahrenheit:
>
> ![[c169-083.webp|450]]
>
> The ITS-90 thermocouple standard declares a millivoltage signal value of 15.032 mV for a type S thermocouple junction at 2650 degrees F (with a reference junction temperature of 32 degrees F). Note how the calibrator does not output 15.032 mV even though the simulated temperature has been set to 2650 degrees F. Instead, it outputs 14.910 mV, which is 0.122 mV less than 15.032 mV. This oﬀset of 0.122 mV corresponds to the calibrator’s local temperature of 70.8 degrees F (according to the ITS-90 standard for type S thermocouples).
>
> When the calibrator’s 14.910 mV signal reaches the thermocouple instrument being calibrated (be it an indicator, transmitter, or even a controller equipped with a type S thermocouple input), the instrument’s own internal reference junction compensation will add 0.122 mV to the received signal of 14.910 mV, “thinking” it needs to compensate for a real reference junction. The result will be a perceived measurement junction signal of 15.032 mV, which is exactly what we want the instrument to “think” it sees if our goal is to simulate connection to a real type S thermocouple at a temperature of 2650 degrees F.
>
> 1564 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### 21.4.10 Burnout detection
>
> Another consideration for thermocouples is burnout detection. The most common failure mode for thermocouples is to fail open, otherwise known as “burning out.” An open thermocouple is problematic for any voltage-measuring instrument with high input impedance because the lack of a complete circuit on the input makes it possible for electrical noise from surrounding sources (power lines, electric motors, variable-frequency motor drives) to be detected by the instrument and falsely interpreted as a wildly varying temperature.
>
> For this reason it is prudent to design into the thermocouple instrument some provision for generating a consistent state in the absence of a complete circuit. This is called the burnout mode of a thermocouple instrument. A simple thermocouple circuit equipped with burnout detection is shown in this diagram:
>
> ![[c169-084.webp|378]]
>
> The resistor in this circuit provides a connection to a stable voltage19 in the event of an open thermocouple. It is sized in the mega-ohm range to minimize its eﬀect during normal operation when the thermocouple circuit is complete. Only when the thermocouple fails open will the miniscule current through the resistor have any substantial eﬀect on the voltmeter’s indication. The SPDT switch provides a selectable burnout mode: in the event of a burnt-out thermocouple, we can configure the meter to either read high temperature (sourced by the instrument’s internal millivoltage source) or low temperature (grounded), depending on what failure mode we deem safest20 for the application.
>
> ![[c169-085.webp|540]]
>
> 21.5. NON-CONTACT TEMPERATURE SENSORS 1565

## 21.5 Non-contact temperature sensors

> [!sec]- Read 21.5
> Virtually any mass above absolute zero temperature emits electromagnetic radiation (photons, or light) as a function of that temperature. This basic fact makes possible the measurement of temperature by analyzing the light emitted by an object. The Stefan-Boltzmann Law of radiated energy quantifies this fact, declaring that the rate of heat lost by radiant emission from a hot object is proportional to the fourth power of the absolute temperature:
>
> ![[c169-086.webp|71]]
>
> Where, dt = Radiant heat loss rate (watts) e = Emissivity factor (unitless) σ = Stefan-Boltzmann constant (5.67 × 10−8 W / m2 · K4) A = Surface area (square meters) T = Absolute temperature (Kelvin)
>
> The primary advantage of non-contact thermometry (or pyrometry as high-temperature measurement is often referred) is rather obvious: with no need to place a sensor in direct contact with the process, a wide variety of temperature measurements may be made that are either impractical or impossible to make using any other technology.
>
> A major disadvantage of non-contact thermometry is that it only reveals the surface temperature of an object. Sensing the thermal radiation emanated from a pipe, for instance, only tells you the surface temperature of that pipe and not the true temperature of the fluid within the pipe. Another example is when doctors use non-contact thermometry to assess irregularities in body temperature: what they detect is just skin temperature. While it may be true that “hot spots” beneath the surface of an object may be detectable this way, it is only because the surface temperature of that object diﬀers as a consequence of the hot spot(s) beneath. If a hotter-than-normal region inside of an object fails to transfer enough thermal energy to the surface to manifest as a hotter surface temperature, that region will be invisible to non-contact thermometry.
>
> It may surprise some readers to discover that non-contact pyrometry is nearly as old as thermocouple technology21, the first non-contact pyrometer being constructed in 1892.
>
> ![[c169-087.webp|540]]
>
> 1566 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### 21.5.1 Concentrating pyrometers
>
> A time-honored design for non-contact pyrometers is to concentrate22 incident light from the surface of a heated object onto a small temperature-sensing element. A rise in temperature at the sensor reveals the intensity of the infrared optical energy falling upon it, which as discussed previously is a function of the target object’s surface temperature (absolute temperature to the fourth power):
>
> ![[c169-088.webp|351]]
>
> ![[c169-089.webp|92]]
>
> ![[c169-090.webp|63]]
>
> The fourth-power characteristic of Stefan-Boltzmann’s law means that a doubling of absolute temperature at the hot object results in sixteen times as much radiant energy falling on the sensor, and therefore a sixteen-fold increase in the sensor’s temperature rise over ambient. A tripling of target temperature (absolute) yields eighty one times as much radiant energy, and therefore an 81fold increase in sensor temperature rise. This extreme nonlinearity limits the practical application of non-contact pyrometry to relatively narrow ranges of target temperature wherever good accuracy is required.
>
> Thermocouples were the first type of sensor used in non-contact pyrometers, and they still find application in modern versions of the same technology. Since the sensor does not become nearly as hot as the target object, the output of any single thermocouple junction at the sensor area will be quite small. For this reason, instrument manufacturers often employ a series-connected array of thermocouples called a thermopile to generate a stronger electrical signal.
>
> ![[c169-091.webp|540]]
>
> 21.5. NON-CONTACT TEMPERATURE SENSORS 1567
>
> The basic concept of a thermopile is to connect multiple thermocouple junctions in series so their voltages will add:
>
> ![[c169-092.webp|363]]
>
> Examining the polarity marks of each junction (type E thermocouple wires are assumed in this example: chromel and constantan), we see that all the “hot” junctions’ voltages aid each other, as do all the “cold” junctions’ voltages. Like all thermocouple circuits, though, the each “cold” junction voltage opposes each the “hot” junction voltage. The example thermopile shown in this diagram, with four hot junctions and four cold junctions, will generate four times the potential diﬀerence that a single type E thermocouple hot/cold junction pair would generate, assuming all the hot junctions are at the same temperature and all the cold junctions are at the same temperature.
>
> When used as the detector for a non-contact pyrometer, the thermopile is oriented so all the concentrated light falls on the hot junctions (the “focal point” where the light focuses to a small spot), while the cold junctions face away from the focal point to a region of ambient temperature. Thus, the thermopile acts like a multiplied thermocouple, generating more voltage than a single thermocouple junction could under the same temperature conditions.
>
> 1568 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> A popular design of non-contact pyrometer manufactured for years by Honeywell was the Radiamatic23, using ten thermocouple junction pairs arrayed in a circle. All the “hot” junctions were placed at the center of this circle where the focal point of the concentrated light fell, while all the “cold” junctions were situated around the circumference of the circle away from the heat of the focal point. A table of values showing the approximate relationship between target temperature and millivolt output for one model of Radiamatic sensing unit reveals the fourth-power function:
>
> Target temperature (K) Millivolt output 4144 K 34.8 mV 3866 K 26.6 mV 3589 K 19.7 mV 3311 K 14.0 mV 3033 K 9.9 mV 2755 K 6.6 mV 2478 K 4.2 mV 2200 K 2.5 mV 1922 K 1.4 mV 1644 K 0.7 mV
>
> We may test the basic24 validity of the Stefan-Boltzmann law by finding the ratio of temperatures for any two temperature values in this table, raising that ratio to the fourth power, and seeing if the millivolt output signals for those same two temperatures match the new ratio. The operating theory here is that increases in target temperature will produce fourth-power increases in sensor temperature rise, since the sensor’s temperature rise should be a direct function of radiation power impinging on it.
>
> For example, if we were to take 4144 K and 3033 K as our two test temperatures, we find that the ratio of these two temperature values is 1.3663. Raising this ratio to the fourth power gives us 3.485 for a predicted ratio of millivolt values. Multiplying the 3033 K millivoltage value of 9.9 mV by 3.485 gives us 34.5 mV, which is quite close to the value of 34.8 mV advertised by Honeywell:
>
> 4144 K 3033 K = 1.3663
>
> 4144 K
>
> = 1.36634 = 3.485
>
> 3033 K
>
> (3.485)(9.9 mV) ≈34.8 mV
>
> If accuracy is not terribly important, and if the range of measured temperatures for the process is modest, we may take the millivoltage output of such a sensor and interpret it linearly. When
>
> ![[c169-093.webp|540]]
>
> 21.5. NON-CONTACT TEMPERATURE SENSORS 1569 used in this fashion, a non-contact pyrometer is often referred to as an infrared thermocouple, with the output voltage intended to connect directly to a thermocouple-input instrument such as an indicator, transmitter, recorder, or controller. An example of this usage is the OS-36 line of infrared thermocouples manufactured by Omega.
>
> Infrared thermocouples are manufactured for a narrow range of temperature (most OS-36 models limited to a calibration span of 100 oF or less), their thermopiles designed to produce millivolt signals corresponding to a standard thermocouple type (T, J, K, etc.) over that narrow range.
>
> #### 21.5.2 Distance considerations
>
> An interesting and useful characteristic of non-contact pyrometers is that their calibration does not depend on the distance separating the sensor from the target object’s surface25. This is counterintuitive to anyone who has ever stood near an intense radiative heat source: standing in close proximity to a bonfire, for example, results in much hotter skin temperature than standing far away from it. Why wouldn’t a non-contact pyrometer register cooler target temperatures when it was far away, given the fact that infrared radiation from the object spreads out with increased separation distance? The fact that an infrared pyrometer does not suﬀer from this limitation is good for our purposes in measuring temperature, but it doesn’t seem to make sense at first.
>
> One key to understanding this paradox is to quantify the bonfire experience, where perceived temperature falls oﬀwith increased distance. In physics, this is known as the inverse square law: the intensity of radiation falling on an object from a point-source decreases with the square of the distance separating the radiation source from the object. Backing away to twice the distance from a bonfire results in a four-fold decrease in received infrared radiation; backing way to three times the distance results in a nine-fold decrease in received radiation.
>
> ![[c169-094.webp|540]]
>
> 1570 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> Placing a sensor at three integer distances (x, 2x, and 3x) from a radiation point-source results in relative power levels of 100%, 25% (one-quarter), and 11.1% (one-ninth) falling upon the sensor at those locations, respectively:
>
> ![[c169-095.webp|334]]
>
> This is a basic physical principle for all kinds of radiation, grounded in simple geometry. If we examine the radiation flux emanating from a point-source, we find that it must spread out as it travels in straight lines, and that the spreading-out happens at a rate defined by the square of the distance. An analogy for this phenomenon is to imagine a spherical latex balloon expanding as air is blown into it. The surface area of the balloon is proportional to the square of its radius. Likewise, the radiation flux emanating from a point-source spreads out in straight lines, in all directions, reaching a total area proportional to the square of the distance from the point (center). The total flux measured as a sphere will be the same no matter what the distance from the point-source, but the area it is divided over increases with the square of the distance, and so any object of fixed area backing away from a point-source of radiation encounters a smaller and smaller fraction of that flux.
>
> 21.5. NON-CONTACT TEMPERATURE SENSORS 1571
>
> If non-contact pyrometers really were “looking” at a point-source of infrared radiation, their signals would indeed decrease with distance. The saving grace here is that non-contact pyrometers are focused-optic devices, with a definite field of view, and that field of view should always be completely filled by the target object (assumed to be at a uniform temperature). As distance between the pyrometer and the target object changes, the cone-shaped field of view covers a surface area on that object proportional to the square of the distance26 Backing the pyrometer away to twice the distance increases the viewing area on the target object by a factor of four; backing away to three times the distance increases the viewing area nine times:
>
> ![[c169-096.webp|363]]
>
> So, even though the inverse square law correctly declares that radiation emanating from the hot wall (which may be thought of as a collection of point-sources) decreases in intensity with the square of the distance, this attenuation is perfectly balanced by an increased viewing area of the pyrometer. Doubling the separation distance does result in the flux from any given point on the wall spreading out by a factor of four, but the pyrometer now sees four times as many similar points on the wall as it did previously. So long as all the points within the field of view are uniform in temperature, the result is a perfect cancellation with the pyrometer providing the exact same temperature measurement at any distance from the target.
>
> If the sensor’s field of view expands far enough to capture objects other than the one whose temperature we intend to measure, measurement errors will result. The sensor will now yield a weighted average of all objects within its field of view, and so it is important to ensure that field is limited to cover just the object we intend to measure.
>
> ![[c169-097.webp|539]]
>
> 1572 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> Non-contact sensor fields-of-view are typically specified either as an angle, as a distance ratio, or both. For example, the following illustration shows a non-contact temperature sensor with a 5:1 (approximately 11o) field of view:
>
> ![[c169-098.webp|492]]
>
> The mathematical relationship between viewing angle (θ) and distance ratio (D/d) follows the tangent function:
>
> ![[c169-099.webp|153]]
>
> d = 1 2 tan   θ
>
> A sampling of common field-of-view distance ratios and approximate viewing angles appears in this table:
>
> Distance Angle ratio (approximate) 1:1 53o
>
> 2:1 30o
>
> 3:1 19o
>
> 5:1 11o
>
> 7:1 8o
>
> 10:1 6o
>
> 21.5. NON-CONTACT TEMPERATURE SENSORS 1573
>
> A trigonometric explanation for these equations is shown in the following diagram, where the isosceles field-of-vision triangle is split into two “right” triangles, each one having an adjacent side length of D and an opposite side length of d/2 for angle θ/2:
>
> ![[c169-100.webp|520]]
>
> Since we know the tangent function is the ratio of opposite to adjacent side lengths for a right triangle, this means the tangent of the half-angle (θ/2) will be equal to the ratio of the opposite side length (d/2) to the adjacent side length (D):
>
> ![[c169-101.webp|120]]
>
> Solving for the length ratio D/d is now just a matter of algebraically manipulating this equation:
>
> ![[c169-102.webp|82]]
>
> 2D d = 1 tan d = 1 2 tan   θ
>
> Solving for the viewing angle (θ) requires another form of manipulation on the basic tangent equation, where we “un-do” the tangent function by using the inverse tangent (or “arctangent”) function:
>
> ![[c169-103.webp|182]]
>
> 1574 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### 21.5.3 Emissivity
>
> Aside from their inherent nonlinearity, perhaps the main disadvantage of non-contact temperature sensors is their inaccuracy. The emissivity factor (e) in the Stefan-Boltzmann equation varies with the composition of a substance, but beyond that there are several other factors (surface finish, shape, etc.) that aﬀect the amount of radiation a sensor will receive from an object. For this reason, emissivity is not a very practical way to gauge the eﬀectiveness of a non-contact pyrometer. Instead, a more comprehensive measure of an object’s “thermal-optical measureability” is emittance.
>
> A perfect emitter of thermal radiation is known as a blackbody. Emittance for a blackbody is unity (1), while emittance figures for any real object is a value between 1 and 0. The only certain way to know the emittance of an object is to test that object’s thermal radiation at a known temperature. This assumes we have the ability to measure that object’s temperature by direct contact, which of course renders void one of the major purposes of non-contact thermometry: to be able to measure an object’s temperature without having to touch it. Not all hope is lost, though: all we have to do is obtain an emittance value for that object one time, and then we may calibrate any non-contact pyrometer for that object’s particular emittance so as to measure its temperature in the future without contact.
>
> Beyond the issue of emittance, other idiosyncrasies plague non-contact pyrometers. Objects also have the ability to reflect and transmit radiation from other bodies, which taints the accuracy of any non-contact device sensing the radiation from that body. An example of the former is trying to measure the temperature of a silver mirror using an optical pyrometer: the radiation received by the pyrometer is mostly from other objects, merely reflected by the mirror. An example of the latter is trying to measure the temperature of a gas or a clear liquid, and instead primarily measuring the temperature of a solid object in the background (through the gas or liquid).
>
> Nevertheless, non-contact pyrometers have been and will continue to be useful in specific applications where other, contact-based temperature measurement techniques are impractical.
>
> #### 21.5.4 Thermal imaging
>
> A very useful application of non-contact sensor technology is thermal imaging, where a dense array of infrared radiation sensors provides a graphic display of objects in its view according to their temperatures. Each object shown on the digital display of a thermal imager is artificially colored in the display on a chromatic scale that varies with temperature, hot objects typically registering as red tones and cold objects typically registering as blue tones. Thermal imaging is very useful in the electric power distribution industry, where technicians may inspect power line insulators and other objects at elevated potential for “hot spots” without having to make physical contact with those objects. Thermal imaging is also useful in performing “energy audits” of buildings and other heated structures, providing a means of revealing points of heat escape through walls, windows, and roofs. In such applications, relative diﬀerences in temperature are often more important to detect than specific temperature values. “Hot spots” readily appear on a thermal imager display, and may give useful data on the test subject even in the absence of accurate temperature measurement at any one spot.
>
> Again, it is important to stress that thermal imaging only provides an assessment of the object’s surface temperature, and not the temperature within that object. Variations in surface temperature detectable by thermal imaging are a secondary eﬀect of temperature variations within the object, and as such may not accurately depict the true thermal gradient(s) within the object.
>
> 21.5. NON-CONTACT TEMPERATURE SENSORS 1575
>
> A digital image taken with a thermal imaging instrument by maintenance personnel at a municipal water treatment facility shows “hot spots” on an electric motor. A color scale on the right-hand side of the image serves as a “legend” for interpreting color as temperature. In this particular shot, dark blue is 68.1 oF and white is 152 oF:
>
> ![[c169-104.webp|540]]
>
> This particular electric motor is in a vertical orientation, with the electrical connection box in the upper-left corner and two prominent hot spots on both the near and the left-facing sides of the case. A manual valve handle appears in the foreground, silhouetted in dark blue against a lighter blue (warmer) background. A lifting “eye” on the motor case appears as a green (cooler) shape in the middle of a white (warmer) area. The two “hot spots” correspond directly to stator windings and magnetic pole faces inside the motor, which are close enough to the motor’s casing to cause variations in surface temperature.
>
> 1576 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> Thermal imaging is particularly useful for detecting hot spots on equipment unsafe to directly touch, as is the case with many “live” electrical components. This next thermal image shows an operating three-phase motor starter (contactor and overload block):
>
> ![[c169-105.webp|540]]
>
> The bright spot in the center of the contactor is the higher temperature of the electromagnetic coil, providing magnetic force to actuate the contactor mechanism. Perhaps the most telling detail of this thermal image, however, is the diﬀerence in temperature between the overload heater connections (the six screws located near the bottom of the starter assembly). Note how the middle heater’s screws register slightly higher temperatures than the screws on either of the other two heater elements. Large temperature diﬀerences may indicate poor electrical connections (i.e. greater resistance) at the hot spots, or imbalances in phase current. It is also possible that the elevated temperature of this particular overload heater is simply due to it having less open surface area for it to radiate heat, since the two overload heaters flanking it enjoy the advantage of having more air cooling. If three people pack themselves into a narrow bench seat, the middle person is going to be warmer than either of the outer two!
>
> Another noteworthy detail in this image is the “Spot Diﬀerence” measurement provided by the
>
> 21.5. NON-CONTACT TEMPERATURE SENSORS 1577 thermal imager. A cross-hair cursor on the display serves to locate a particular spot in the image, which in this case is contrasted against a reference spot chosen in an earlier step. The instrument automatically subtracts the current and reference spot temperatures to give a ∆T indication, in this particular case 84.7 oF.
>
> A thermal image of a three-phase circuit breaker shows a much more even distribution of temperature:
>
> ![[c169-106.webp|540]]
>
> The hottest objects in this image are the three load screw terminals, appearing as white/red against a blue/green background. Note the range of the temperature scale on the right of the image: this particular image only spans a temperature range of 61.3 oF to 68.6 oF. This narrow temperature range tells us the diﬀerences in temperature shown by colors in this image are nothing to worry about.
>
> Here, the instrument provides a single-point temperature measurement of 68.4 oF at the cursor (“Spot”) location rather than a diﬀerential temperature measurement between two points.
>
> 1578 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT

## 21.6 Temperature sensor accessories

> [!sec]- Read 21.6
> One of the most important accessories for any temperature-sensing element is a pressure-tight sheath known as a thermowell. This may be thought of as a thermally conductive protrusion into a process vessel or pipe27 allowing a temperature-sensitive instrument to detect process temperature without opening a hole in the vessel or pipe. Thermowells are critically important for installations where the temperature element (RTD, thermocouple, thermometer, etc.) must be replaceable without de-pressurizing the process.
>
> Thermowells may be made out of any material that is thermally conductive, pressure-tight, and not chemically reactive with the process. Most thermowells are formed out of either metal (stainless steel or other alloy) or ceramic materials. A simple diagram showing a thermowell in use with a temperature gauge is shown here:
>
> ![[c169-107.webp|268]]
>
> ![[c169-108.webp|539]]
>
> 21.6. TEMPERATURE SENSOR ACCESSORIES 1579
>
> If the temperature gauge is removed for maintenance or replacement, the thermowell maintains pressure integrity of the pipe (no process fluid leaking out, and no air leaking in):
>
> ![[c169-109.webp|306]]
>
> ![[c169-110.webp|267]]
>
> 1580 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> Photographs of a real (stainless steel) thermowell are shown here, the left-hand photo showing the entire length of the thermowell, and the right-hand photo showing the end where the temperaturesensing device is inserted:
>
> ![[c169-111.webp|225]]
>
> ![[c169-112.webp|225]]
>
> A photo of a complete RTD assembly (connection head, RTD, and thermowell) appears in the next photograph:
>
> ![[c169-113.webp|450]]
>
> 21.6. TEMPERATURE SENSOR ACCESSORIES 1581
>
> Another photo shows an RTD installed in a thermowell on the side of a commercial freezer, using a Rosemount model 3044C temperature transmitter to output a 4-20 mA signal to an operator display:
>
> ![[c169-114.webp|450]]
>
> As useful as thermowells are, they are not without their caveats. All thermowells, no matter how well they may be installed, increase the first-order time lag of the temperature sensor by virtue of their mass and specific heat value. It should be intuitively obvious that a few pounds of metal will not heat up and cool down as fast as a few ounces’ worth of RTD or thermocouple, and therefore the addition of a thermowell to the sensing element will decrease the responsiveness of any temperaturesensing element. What is not so obvious is that such time lags, if severe enough, may compromise the stability of feedback control. A control system receiving a “delayed” temperature measurement will not see the live temperature of the process in real time due to this lag.
>
> A potential problem with thermowells is incorrect installation of the temperature-sensing element. The element must be inserted with full contact at the bottom of the thermowell’s blind hole. If any air gap is allowed to exist between the end of the temperature element and the bottom of the thermowell’s hole, this will add a second time lag to the measurement system28. Some thermowells include a spring clip in the bottom of the blind hole to help maintain constant metal-to-metal contact between the sensing element and the thermowell wall.
>
> ![[c169-115.webp|540]]
>
> 1582 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT

## 21.7 Process/instrument suitability

> [!sec]- Read 21.7
> The primary consideration for selecting a proper temperature sensing element for any application is the expected temperature range. Mechanical (bi-metal) and filled-system temperature sensors are limited to relatively low process temperatures, and cannot relay signals very far from the point of measurement.
>
> Thermocouples are by far the most rugged and wide-ranging of the contact-type temperature sensors. Accuracies vary with thermocouple type and installation quality.
>
> RTDs are more fragile than thermocouples, but they require no reference compensation and are inherently more linear.
>
> Optical sensors lack the ability to measure temperature of fluids inside vessels unless a transparent window is provided in the vessel for light emissions to reach the sensor. Otherwise, the best an optical sensor can do is report the skin temperature of a vessel. For monitoring surface temperatures of solid objects, especially objects that would be impractical or even dangerous to contact (e.g. electrical insulators on high-voltage power lines), optical sensors are the only appropriate solution.
>
> Chemical reactivity is a concern for contact-type sensors. If the sensing element is held inside a thermowell, that thermowell must be selected for minimum reaction with the process fluid(s). Bare thermocouples are particularly vulnerable to chemical reactions given the nature of most thermocouple metals (iron, nickel, copper, etc.), and must be carefully chosen for the particular process chemistry to avoid reliability problems later.
>
> 21.8. REVIEW OF FUNDAMENTAL PRINCIPLES 1583

## 21.8 Review of fundamental principles

> [!sec]- Read 21.8
> Shown here is a partial listing of principles applied in the subject matter of this chapter, given for the purpose of expanding the reader’s view of this chapter’s concepts and of their general interrelationships with concepts elsewhere in the book. Your abilities as a problem-solver and as a life-long learner will be greatly enhanced by mastering the applications of these principles to a wide variety of topics, the more varied the better.
>
> - Kirchhoﬀ’s Voltage Law: the algebraic sum of all voltages in a loop is equal to zero. Relevant to thermocouple circuit calculations, where the reference junction voltage always opposes the measurement junction voltage. Also relevant to RTD circuits when determining the amount of voltage sensed by the instrument compared to the amount of voltage dropped by the RTD resistance element.
>
> - Ideal Gas Law: PV = nRT, describing the relationship between gas pressure, chamber volume, gas quantity (in moles), and gas temperature. Relevant to Class III filled-bulb temperature sensors, where the increased pressure of an enclosed gas corresponds to the temperature of that gas.
>
> - Self-balancing opamp circuits: all self-balancing operational amplifier circuits work on the principle of negative feedback maintaining a nearly zero diﬀerential input voltage to the opamp. Making the “simplifying assumption” that the opamp’s diﬀerential input voltage is exactly zero assists in circuit analysis, as does the assumption that the input terminals draw negligible current.
>
> - Stefan-Boltzmann Law: dQ dt = eσAT 4, that all objects warmer than absolute zero radiate thermal energy (photons). Relevant to non-contact pyrometry, where the intensity of the received radiation is proportional to the fourth power of the object’s absolute temperature.
>
> - Time constant: (τ), defined as the amount of time it takes a system to change 63.2% of the way from where it began to where it will eventually stabilize. The system will be within 1% of its final value after 5 time constants’ worth of time has passed (5τ). Relevant to temperature lags caused by sensor mass and thermowells.
>
> - Inverse square law: the strength of a field radiating away from a point-source diminishes proportionately to the square of the distance from the source. Relevant to determining the amount of radiant energy intercepted by a sensor when monitoring a point-source of heat.
>
> 1584 CHAPTER 21. CONTINUOUS TEMPERATURE MEASUREMENT
>
> #### References
>
> Baker, Bonnie C., “Precision Temperature-Sensing With RTD Circuits”, application note AN687, Microchip Technology Incorporated, 2003.
>
> Beckerath, Alexander von; Eberlein, Anselm; Julien, Hermann; Kersten, Peter; and Kreutzer, Jochem, WIKA-Handbook, Pressure and Temperature Measurement, WIKA Alexander Wiegand GmbH & Co., Klingenberg, Germany, 1995.
>
> Darling, Charles Robert, Pyrometry – A Practical Treatise on the Measurement of High Temperatures, E. & F.N. Spon, Ltd, London, 1911.
>
> Fribance, Austin E., Industrial Instrumentation Fundamentals, McGraw-Hill Book Company, New York, NY, 1962.
>
> Irwin, J. David, The Industrial Electronics Handbook, CRC Press, Boca Raton, FL, 1997.
>
> Kallen, Howard P., Handbook of Instrumentation and Controls, McGraw-Hill Book Company, Inc., New York, NY, 1961.
>
> Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Measurement and Analysis Volume I, Fourth Edition, CRC Press, New York, NY, 2003.
>
> “Model 444 Alphaline Temperature Transmitters”, Document 00809-0100-4263, Revision AA, Rosemount, Inc., 1998
>
> “Radiamatic Detectors and Accessories”, Specification document 23-75-03-03, Honeywell, Inc., Fort Washington, PA, 1992.
>
> “Temperature - Electromotive Force (EMF) Tables for Standardized Thermocouples”, Pyromation, Inc.
>
> “Temperature Measurement – Thermocouples”, ISA-MC96.1-1982, Instrument Society of America, Research Triangle Park, NC, 1982.

> [!pagefoot]
> [[169 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
