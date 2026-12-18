---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 175
page: "source"
field: "inst"
title: "175 Process Safety and Instrumentation"
pdf_pages: [2628, 2737]
tags: ["oc/ch175", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 175"]]})
```

> [!tabs]
> **Source** [[175 Simple Notes|Simple]] [[175 Trainers|Trainers]] [[175 Derivations|Derivs]] [[175 Flashcards|Flashcards]] [[175 Practice Questions|Questions]] [[175 Exam Paper|Paper]] [[175 Definitions|Defs]] [[175 Equations|Eqns]] [[174 Source Notes|◀ 174]] [[176 Source Notes|176 ▶]]

# 175 · Process Safety and Instrumentation

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 175, "strip": true})
```

> [!hero] Chapter 175 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Industrial Instrumentation*. CC BY 4.0. Book pages 2628–2737 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 175, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 175})
```

> [!toc]- Contents · 8 sections
> [[#Introduction|Introduction]] [[#32.1 Classified areas and electrical safety measures|32.1]] [[#32.2 Concepts of probability|32.2]] [[#32.3 Practical measures of reliability|32.3]] [[#32.4 High-reliability systems|32.4]] [[#32.5 Overpressure protection devices|32.5]] [[#32.6 Safety Instrumented Functions and Systems|32.6]] [[#32.7 Review of fundamental principles|32.7]]

## Introduction

> [!sec]- Read Introduction
> This chapter discusses instrumentation issues related to industrial process safety. Instrumentation safety may be broadly divided into two categories: how instruments themselves may pose a safety hazard (electrical signals possibly igniting hazardous atmospheres), and how instruments and control systems may be configured to detect unsafe process conditions and automatically shut an unsafe process down.
>
> In either case, the intent of this chapter is to help define and teach how to mitigate hazards encountered in certain instrumented processes. I purposely use the word “mitigate” rather than “eliminate” because the complete elimination of all risk is an impossibility. Despite our best eﬀorts and intentions, no one can absolutely eliminate all dangers from industrial processes1. What we can do, though, is significantly reduce those risks to the point they begin to approach the low level of “background” risks we all face in daily life, and that is no small achievement.
>
> An important philosophy to follow in the safe design is something called defense-in-depth. This is the principle of using multiple layers2 of protection, in case one or more of those layers fail. Applying defense-in-depth to process design means regarding each and every safety tool and technique as part of a multi-faceted strategy, rather than as a set of mutually-exclusive alternatives.
>
> To give a brief example of defense-in-depth applied to overpressure protection in a fluid processing system, that system might defend against excessive fluid pressure using all of the following techniques:
>
> - A pressure-control system with an operator-adjusted setpoint
>
> - High-pressure alarms to force operator attention
>
> - A safety shutdown system triggered by abnormally high pressure
>
> - Temperature control systems (both regulatory and safety shutdown) to prevent excessive temperature from helping to create excessive fluid pressure
>
> ![[c175-001.webp|540]]
>
> 2601
>
> 2602 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> - Pressure-relief valves which automatically open to vent high pressure
>
> - Pressure vessels built with “frangible3” tops designed to burst in the safest manner possible
>
> - Locating the process far away from anything (or anyone) that might be harmed by an overpressure event
>
> Any one of these techniques will work to reduce the risk posed by excessive fluid pressure in the system, but all of them used together will provide greater risk reduction than any one used alone.

## 32.1 Classified areas and electrical safety measures

> [!sec]- Read 32.1
> Any physical location in an industrial facility harboring the potential of explosion due to the presence of flammable process matter suspended in the air is called a hazardous or classified location. In this context, the label “hazardous” specifically refers to the hazard of explosion, not of other health or safety hazards4.
>
> ![[c175-002.webp|540]]
>
> 32.1. CLASSIFIED AREAS AND ELECTRICAL SAFETY MEASURES 2603
>
> #### 32.1.1 Classified area taxonomy
>
> In the United States, the National Electrical Code (NEC) published by the National Fire Protection Association (NFPA) defines diﬀerent categories of “classified” industrial areas and prescribes safe electrical system design practices for those areas. Article 500 of the NEC categorizes classified areas into a system of Classes and Divisions. Articles 505 and 5065 of the NEC provide alternative categorizations for classified areas based on Zones that is more closely aligned with European safety standards.
>
> The Class and Division taxonomy defines classified areas in terms of hazard type and hazard probability. Each “Class” contains (or may contain) diﬀerent types of potentially explosive substances: Class I is for gases or vapors, Class II is for combustible dusts, and Class III is for flammable fibers. The three-fold class designation is roughly scaled on the size of the flammable particles, with Class I being the smallest (gas or vapor molecules) and Class III being the largest (fibers of solid matter). Each “Division” ranks a classified area according to the likelihood of explosive gases, dusts, or fibers being present. Division 1 areas are those where explosive concentrations can or do exist under normal operating conditions. Division 2 areas are those where explosive concentrations only exist infrequently or under abnormal conditions6.
>
> The “Zone” method of area classifications defined in Article 505 of the National Electrical Code applies to Class I (explosive gas or vapor) applications, but the three-fold Zone ranks (0, 1, and 2) are analogous to Divisions in their rating of explosive concentration probabilities. Zone 0 defines areas where explosive concentrations are continually present or normally present for long periods of time. Zone 1 defines areas where those concentrations may be present under normal operating conditions, but not as frequently as Zone 0. Zone 2 defines areas where explosive concentrations are unlikely under normal operating conditions, and when present do not exist for substantial periods of time. This three-fold Zone taxonomy may be thought of as expansion on the two-fold Division system, where Zones 0 and 1 are sub-categories of Division 1 areas, and Zone 2 is nearly equivalent to a Division 2 area7. A similar three-zone taxonomy for Class II and Class III applications is defined in Article 506 of the National Electrical Code, the zone ranks for these dust and fiber hazards numbered 20, 21, and 22 (and having analogous meanings to zones 0, 1, and 2 for Class I applications). An example of a classified area common to most peoples’ experience is a vehicle refueling station. Being a (potentially) explosive vapor, the hazard in question here is deemed Class I. The Division rating varies with proximity to the fume source. For an upward-discharging vent pipe from an underground gasoline storage tank, the area is rated as Division 1 within 900 millimeters (3 feet) from the vent hole. Between 3 feet and 5 feet away from the vent, the area is rated as Division 2. In relation to an outdoor fuel pump (dispenser), the space internal to the pump enclosure is rated Division 1, and any space up to 18 inches from grade level and up to 20 feet away (horizontally) from the pump is rated Division 2.
>
> ![[c175-003.webp|540]]
>
> 2604 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Within Class I and Class II (but not Class III), the National Electrical Code further sub-divides hazards according to explosive properties called Groups. Each group is defined either according to a substance type, or according to specific ignition criteria. Ignition criteria listed in the National Electrical Code (Article 500) include the maximum experimental safe gap (MESG) and the minimum ignition current ratio (MICR). The MESG is based on a test where two hollow hemispheres separated by a small gap enclose both an explosive air/fuel mixture and an ignition source. Tests are performed with this apparatus to determine the maximum gap width between the hemispheres that will not permit the excursion of flame from an explosion within the hemispheres triggered by the ignition source. The MICR is the ratio of electrical ignition current for an explosive air/fuel mixture compared to an optimum mixture of methane and air. The smaller of either these two values, the more dangerous the explosive substance is.
>
> Class I substances are grouped according to their respective MESG and MICR values, with typical gas types given for each group:
>
> Group Typical substance Safe gap Ignition current A Acetylene B Hydrogen MESG ≤0.45 mm MICR ≤0.40 C Ethylene 0.45 mm < MESG ≤0.75 mm 0.40 < MICR ≤0.80 D Propane 0.75 mm < MESG 0.80 < MICR
>
> Class II substances are grouped according to material type:
>
> Group Substances E Metal dusts F Carbon-based dusts G Other dusts (wood, grain, flour, plastic, etc.)
>
> Just to make things confusing, the Class/Zone system described in NEC Article 505 uses a completely diﬀerent lettering order to describe gas and vapor groups (at the time of this writing there is no grouping of dust or fiber types for the zone system described in Article 506 of the NEC):
>
> Group Typical substance(s) Safe gap Ignition current IIC Acetylene, Hydrogen MESG ≤0.50 mm MICR ≤0.45 IIB Ethylene 0.50 mm < MESG ≤0.90 mm 0.45 < MICR ≤0.80 IIA Acetone, Propane 0.90 mm < MESG 0.80 < MICR
>
> 32.1. CLASSIFIED AREAS AND ELECTRICAL SAFETY MEASURES 2605
>
> #### 32.1.2 Explosive limits
>
> In order to have combustion (an explosion being a particularly aggressive form of combustion), certain basic criteria must be satisfied: a proper oxidizer/fuel ratio, suﬃcient energy for ignition, and the potential for a self-sustaining chemical reaction (i.e. the absence of any chemical inhibitors). We may show these criteria in the form of a fire triangle8, the concept being that removing any of these three critical elements renders a fire (or explosion) impossible:
>
> ![[c175-004.webp|288]]
>
> The fire triangle serves as a qualitative guide for preventing fires and explosions, but it does not give suﬃcient information to tell us if the necessary conditions exist to support a fire or explosion. In order for a fire or explosion to occur, we need to have an adequate mixture of fuel and oxidizer in the correct proportions, and a source of ignition energy exceeding a certain minimum threshold.
>
> Suppose we had a laboratory test chamber filled with a mixture of acetone vapor (70% by volume) and air at room temperature, with an electrical spark gap providing convenient ignition. No matter how energetic the spark, this mixture would not explode, because there is too rich a mixture of acetone (i.e. too much acetone mixed with not enough air). Every time the spark gap discharges, its energy would surely cause some acetone molecules to combust with available oxygen molecules. However, since the air is so dilute in this rich acetone mixture, those scarce oxygen molecules are depleted fast enough that the flame temperature quickly falls oﬀand is no longer hot enough to trigger the remaining oxygen molecules to combust with the plentiful acetone molecules.
>
> The same problem occurs if the acetone/air mixture is too lean (not enough acetone and too much air). This is what would happen if we diluted the acetone vapors to a volumetric concentration of only 0.5% inside the test chamber: any spark at the gap would indeed cause some acetone molecules to combust, but there would be too few available to support expansive combustion across the rest of the chamber.
>
> We could also have an acetone/air mixture in the chamber ideal for combustion (about 9.5% acetone by volume) and still not have an explosion if the spark’s energy were insuﬃcient. Most combustion reactions require a certain minimum level of activation energy to overcome the potential barrier before molecular bonding between fuel atoms and oxidizer atoms occurs. Stated diﬀerently, many combustion reactions are not spontaneous at room temperature and at atmospheric pressure – they need a bit of “help” to initiate.
>
> ![[c175-005.webp|539]]
>
> 2606 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> All the necessary conditions for an explosion (assuming no chemical inhibitors are present) may be quantified and plotted as an ignition curve for any particular fuel and oxidizer combination. This next graph shows an ignition curve for an hypothetical fuel gas mixed with air:
>
> ![[c175-006.webp|306]]
>
> Note how any point in the chart lying above the curve is “dangerous,” while any point below the curve is “safe.” The three critical values on this graph are the Lower Explosive Limit (LEL), the Upper Explosive Limit (UEL), and the Minimum Ignition Energy (MIE). These critical values diﬀer for every type of fuel and oxidizer combination, change with ambient temperature and pressure, and may be rendered irrelevant in the presence of a catalyst (a chemical substance that works to promote a reaction without itself being consumed by the reaction). Most ignition curves are published with the assumed conditions of air as the oxidizer, at room temperature and atmospheric pressure, with no catalyst(s) present.
>
> Some substances are so reactive that their minimum ignition energy (MIE) levels are well below the thermal energy of ambient air temperatures. Such fuels will auto-ignite the moment they come into contact with air, which eﬀectively means one cannot prevent a fire or explosion by eliminating sources of flame or sparks. When dealing with such substances, the only means for preventing fires and explosions lies with maintaining fuel/air ratios outside of the danger zone (i.e. below the LEL or above the UEL), or by using a chemical inhibitor to prevent a self-sustaining reaction.
>
> 32.1. CLASSIFIED AREAS AND ELECTRICAL SAFETY MEASURES 2607
>
> The greater the diﬀerence in LEL and UEL values, the greater “explosive potential” a fuel gas or vapor presents (all other factors being equal), because it means the fuel may explode over a wider range of mixture conditions. It is instructive to research the LEL and UEL values for many common substances, just to see how “explosive” they are relative to each other:
>
> Substance LEL (% volume) UEL (% volume) Acetylene 2.5% 100% Acetone 2.5% 12.8% Butane 1.5% 8.5% Carbon disulfide 1.3% 50% Carbon monoxide 12.5% 74% Ether 1.9% 36% Ethylene oxide 2.6% 100% Gasoline 1.4% 7.6% Kerosene 0.7% 5% Hydrazine 2.9% 98% Hydrogen 4.0% 74.2% Methane 4.4% 17% Propane 2.1% 9.5%
>
> Note how both acetylene and ethylene oxide have UEL values of 100%. This means it is possible for these gases to explode even when there is no oxidizer present. Some other chemical substances exhibit this same property (n-propyl nitrate being another example), where the lack of an oxidizer does not prevent an explosion. With these substances in high concentration, our only practical hope of avoiding explosion is to eliminate the possibility of an ignition source in its presence. Some substances have UEL values so high that the elimination of oxidizers is only an uncertain guard against combustion: hydrazine being one example with a UEL of 98%, and diborane being another example with a UEL of 88%.
>
> 2608 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> #### 32.1.3 Protective measures
>
> Diﬀerent strategies exist to help prevent electrical devices from triggering fires or explosions in classified areas. These strategies may be broadly divided four ways:
>
> - Contain the explosion: enclose the device inside a very strong box that contains any explosion generated by the device so as to not trigger a larger explosion outside the box. This strategy may be viewed as eliminating the “ignition” component of the fire triangle, from the perspective of the atmosphere outside the explosion-proof enclosure (ensuring the explosion inside the enclosure does not ignite a larger explosion outside).
>
> - Shield the device: enclose the electrical device inside a suitable box or shelter, then purge that enclosure with clean air (or a pure gas) that prevents an explosive mixture from forming inside the enclosure. This strategy works by eliminating the “proper fuel/oxidizer ratio” component of the fire triangle: by eliminating fuel (if purged by air), or by eliminating oxidizer (if purged by fuel gas), or by eliminating both (if purged by an inert gas).
>
> - Encapsulated design: manufacture the device so that it is self-enclosing. In other words, build the device in such a way that any spark-producing elements are sealed air-tight within the device from any explosive atmosphere. This strategy works by eliminating the “ignition” component of the fire triangle (from the perspective of outside the device) or by eliminating the “proper fuel/oxidizer ratio” component (from the perspective of inside the device).
>
> - Limit total circuit energy: design the circuit such that there is insuﬃcient energy to trigger an explosion, even in the event of an electrical fault. This strategy works by eliminating the “ignition” component of the fire triangle.
>
> It should be noted that any one of these strategies, correctly and thoroughly applied, is suﬃcient to mitigate the risk of fire and explosion. For this reason you will seldom see more than one of these strategies simultaneously applied (e.g. an explosion-proof enclosure housing a circuit with insuﬃcient energy to trigger an explosion).
>
> 32.1. CLASSIFIED AREAS AND ELECTRICAL SAFETY MEASURES 2609
>
> A common example of the first strategy is to use extremely rugged metal explosion-proof (NEMA 7 or NEMA 8) enclosures instead of the more common sheet-metal or fiberglass enclosures to house electrical equipment. Two photographs of explosion-proof electrical enclosures reveal their unusually rugged construction:
>
> ![[c175-007.webp|179]]
>
> ![[c175-008.webp|255]]
>
> Note the abundance of bolts securing the covers of these enclosures! This is necessary in order to withstand the enormous forces generated by the pressure of an explosion developing inside the enclosure. Note also how most of the bolts have been removed from the door of the right-hand enclosure. This is an unsafe and very unfortunate occurrence at many industrial facilities, where technicians leave just a few bolts securing the cover of an explosion-proof enclosure because it is so time-consuming to remove all of them to gain access inside the enclosure for maintenance work. Such practices negate the safety of the explosion-proof enclosure, rendering it just as dangerous as a sheet metal enclosure in a classified area.
>
> Explosion-proof enclosures are designed in such a way that high-pressure gases resulting from an explosion within the enclosure must pass through small gaps (either holes in vent devices, and/or the gap formed by a bulging door forced away from the enclosure box) en route to exiting the enclosure. As hot gases pass through these tight metal gaps, they are forced to cool to the point where they will not ignite explosive gases outside the enclosure, thus preventing the original explosion inside the enclosure from triggering a far more violent event. This is the same phenomenon measured in determinations of MESG (Maximum Experimental Safe Gap) for an explosive air/fuel mixture. With an explosion-proof enclosure, all gaps are designed to be less than the MESG for the mixtures in question.
>
> A similar strategy involves the use of a non-flammable purge gas pressurizing an ordinary electrical enclosure such that explosive atmospheres are prevented from entering the enclosure. Ordinary compressed air may be used as the purge gas, so long as provisions are made to ensure
>
> 2610 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION the air compressor supplying the compressed air is in a non-classified area where explosive gases will never be drawn into the compressed air system.
>
> Devices may be encapsulated in such a way that explosive atmospheres cannot penetrate the device to reach anything generating suﬃcient spark or heat. Hermetically sealed devices are an example of this protective strategy, where the structure of the device has been made completely fluid-tight by fusion joints of its casing. Mercury tilt-switches are good examples of such electrical devices, where a small quantity of liquid mercury is hermetically sealed inside a glass tube. No outside gases, vapors, dusts, or fibers can ever reach the spark generated when the mercury comes into contact (or breaks contact with) the electrodes:
>
> ![[c175-009.webp|225]]
>
> ![[c175-010.webp|225]]
>
> The ultimate method for ensuring instrument circuit safety in classified areas is to intentionally limit the amount of energy available within a circuit such that it cannot generate enough heat or spark to ignite an explosive atmosphere, even in the event of an electrical fault within the circuit. Article 504 of the National Electrical Code specifies standards for this method. Any system meeting these requirements is called an intrinsically safe or I.S. system. The word “intrinsic” implies that the safety is a natural property of the circuit, since it lacks even the ability to produce an explosiontriggering spark9.
>
> One way to underscore the meaning of intrinsic safety is to contrast it against a diﬀerent concept that has the appearance of similarity. Article 500 of the National Electrical Code defines nonincendive equipment as devices incapable of igniting a hazardous atmosphere under normal operating conditions. However, the standard for nonincendive devices or circuits does not guarantee what will happen under abnormal conditions, such as an open- or short-circuit in the wiring. So, a “nonincendive” circuit may very well pose an explosion hazard, whereas an “intrinsically safe” circuit will not because the intrinsically safe circuit simply does not possess enough energy to trigger an explosion under any electrical fault condition. As a result, nonincendive circuits are not approved in Class I or Class II Division 1 locations whereas intrinsically safe circuits are approved for all hazardous locations.
>
> ![[c175-011.webp|540]]
>
> 32.1. CLASSIFIED AREAS AND ELECTRICAL SAFETY MEASURES 2611
>
> Most modern 4 to 20 mA analog signal instruments may be used as part of intrinsically safe circuits so long as they are connected to control equipment through suitable safety barrier interfaces, the purpose of which is to limit the amount of voltage and current available at the field device to low enough levels that an explosion-triggering spark is impossible even under fault conditions (e.g. a short-circuit in the field instrument or wiring). A simple intrinsic safety barrier circuit made from passive components is shown in the following diagram10:
>
> ![[c175-012.webp|454]]
>
> In normal operation, the 4-20 mA field instrument possesses insuﬃcient terminal voltage and insuﬃcient loop current to pose any threat of hazardous atmosphere ignition. However, the normally modest voltage and current values within a healthy 4-20 mA loop circuit are enough for that circuit to be considered intrinsically safe. In order to be intrinsically safe, the circuit’s voltage and current levels must be limited even in the event of device or wiring faults. This is the purpose of the intrinsic safety barrier circuit: to serve as a safeguard in the event of unforseen wiring and/or component faults so that there is no possible way for enough voltage or current to develop to trigger an explosion.
>
> If a short-circuit develops in the field instrument, the series resistance of the barrier circuit will limit fault current to a value low enough not to pose a threat in the hazardous area. If something fails in the receiving instrument to cause a much greater power supply voltage to develop at its terminals, the zener diode inside the barrier will break down and provide a shunt path for fault current that bypasses the field instrument (and may possibly blow the fuse in the barrier). Thus, the intrinsic safety barrier circuit provides protection against overcurrent and overvoltage faults, so that neither type of fault will result in enough electrical energy available at the field device to ignite an explosive atmosphere.
>
> ![[c175-013.webp|540]]
>
> 2612 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> A photograph of an MTL-brand intrinsic safety barrier is shown here. A schematic diagram on the side of this barrier shows its internal circuitry:
>
> ![[c175-014.webp|449]]
>
> Note that a barrier device such as this must be present in the 4-20 mA analog circuit in order for the circuit to be intrinsically safe. The “intrinsic” safety rating of the circuit depends on this barrier, not on the integrity of the field device or of the receiving device. Without this barrier in place, the instrument circuit is not intrinsically safe, even though the normal operating voltage and current parameters of the field and receiving devices are well within the parameters of safety for classified areas. It is the barrier and the barrier alone which guarantees those voltage and current levels will remain within safe limits in the event of abnormal circuit conditions such as a field wiring short, field device fault, or a faulty loop power supply.
>
> 32.1. CLASSIFIED AREAS AND ELECTRICAL SAFETY MEASURES 2613
>
> More sophisticated active barrier devices are manufactured which provide electrical isolation from ground in the instrument wiring, thus eliminating the need for a safety ground connection at the barrier device.
>
> ![[c175-015.webp|526]]
>
> In the example shown here, transformers11 are used to electrically isolate the analog current signal so that there is no path for DC fault current between the field instrument and the receiving instrument, ground or no ground.
>
> Safety barrier circuits fundamentally limit the amount of power deliverable to a field device from a power supply located in the safe area. Barrier circuits cannot, however, ensure safety for field devices capable of generating their own electrical energy. In order for such devices to be considered intrinsically safe, their natural abilities for generating voltage, current, and power must fall below limits defined in NEC article 504. Sensors such as pH electrodes, thermocouples, and photovoltaic light detectors are examples of such field devices, and are called simple apparatus by the NEC. The qualifications for a generating device to be a “simple apparatus” is that it cannot generate more than 1.5 volts of voltage, and more than 100 milliamps of current, and more than 25 milliwatts of power. If a device’s ability to generate electricity exceeds these limits, the device is not a “simple apparatus” and therefore its circuit is not intrinsically safe.
>
> An example of a generating field device exceeding these limits is a tachogenerator: a small DC generator used to measure the speed of rotating equipment by outputting a DC voltage proportional to speed (typically over a 0-10 volt range). An alternative to a tachogenerator for measuring machine speed is an optical encoder, using a slotted wheel to chop a light beam (from an LED), generating a pulsed electrical signal of suﬃciently low intensity to qualify as a simple apparatus.
>
> ![[c175-016.webp|539]]
>
> 2614 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Passive (non-generating) field devices may also be classified as “simple apparatus” if they do not dissipate more than 1.3 watts of power. Examples of passive, simple apparatus include switches, LED indicator lamps, and RTD (Resistive Temperature Detector) sensors. Even devices with internal inductance and/or capacitance may be deemed “simple apparatus” if their stored energy capacity is insuﬃcient to pose a hazard.
>
> In addition to the use of barrier devices to create an intrinsically safe circuit, the National Electrical Code (NEC) article 504 specifies certain wiring practices diﬀerent from normal control circuits. The conductors of an intrinsically safe circuit (i.e. conductors on the “field” side of a barrier) must be separated from the conductors of the non-intrinsically safe circuit (i.e. conductors on the “supply” side of the barrier) by at least 50 millimeters, which is approximately 2 inches. Conductors must be secured prior to terminals in such a way that they cannot come into contact with non-intrinsically safe conductors if the terminal becomes loose. Also, the color light blue may be used to identify intrinsically safe conductors, raceways, cable trays, and junction boxes so long as that color is not used for any other wiring in the system.
>
> 32.2. CONCEPTS OF PROBABILITY 2615

## 32.2 Concepts of probability

> [!sec]- Read 32.2
> While the term “probability” may evoke images of imprecision, probability is in fact an exact mathematical concept: the ratio a specific outcome to total possible outcomes where 1 (100%) represents certainty and 0 (0%) represents impossibility. A probability value between 1 and 0 describes an outcome that occurs some of the time but not all of the time. Reliability – which is the expression of how likely a device or a system is to function as intended – is based on the mathematics of probability. Therefore, a rudimentary understanding of probability mathematics is necessary to grasp what reliability means.
>
> Before we delve too deeply into discussions of reliability, some definition of terms is in order. We have defined “reliability” to mean the probability of a device or system functioning as designed, which is a good general definition but sometimes not specific enough for our needs. There are usually a variety of diﬀerent ways in which a device or system can fail, and these diﬀerent failure modes usually have diﬀerent probability values. Let’s take for example a fire alarm system triggered by a manual pushbutton switch: the intended function of such a system is to activate an alarm whenever the switch is pressed. If we wish to express the reliability of this system, we must first carefully define what we mean by “failure”. One way in which this simple fire alarm system could fail is if it remained silent when the pushbutton switch was pressed (i.e. not alerting people when it should have). Another, completely diﬀerent, way this simple system could fail is by accidently sounding the alarm when no one pressed the switch (i.e. alerting people when it had no reason to, otherwise known as a “false alarm”). If we discuss the “reliability” of this fire alarm system, we may need to diﬀerentiate between these two diﬀerent kinds of unreliable system behaviors.
>
> The electrical power industry has an interest in ensuring the safe delivery of electrical power to loads, both ensuring maximum service to customers while simultaneously shutting power oﬀas quickly as possible in the event of dangerous system faults. A complex system of fuses, circuit breakers, and protective relays work together to ensure the flow of power remains uninterrupted as long as safely possible. These protective devices must shut oﬀpower when they sense dangerous conditions, but they must also refrain from needlessly shutting oﬀpower when there is no danger. Like our fire alarm system which must alert people when needed yet not sound false alarms, electrical protective systems serve two diﬀerent needs. In order to avoid confusion when quantifying the reliability of electrical protective systems to function as designed, the power industry consistently uses the following terms:
>
> - Dependability: The probability a protective system will shut oﬀpower when needed
>
> - Security: The probability a protective system will allow power to flow when there is no danger
>
> - Reliability: A combination of dependability and security
>
> For the sake of clarity I will use these same terms when discussing the reliability of any instrument or control systems. “Dependability” is how reliably a device or system will take appropriate action when it is actively called to do so – in other words, the degree to which we may depend on this device or system to do its job when activated. “Security” is how reliably a device or system refrains from taking action when no action should be taken – in other words, the degree to which we may feel secure it won’t needlessly trigger a system shutdown or generate a false alarm. If there is no need to diﬀerentiate, the term “reliability” will be used as a general description of how probable a device or system will do what it was designed to do.
>
> 2616 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> The following matrix should help clarify the meanings of these three terms, defined in terms of what the protective component or system does under various conditions:
>
> ![[c175-017.webp|321]]
>
> In summary: a protective function that does not trip when it doesn’t need to is secure; a protective function that trips when it needs to is dependable; a protective system that does both is reliable.
>
> The Boolean variables used to symbolize dependability (D), security (S), undependability (D), and unsecurity (S) tell us something about the relationships between those four quantities. A bar appearing over a Boolean variable represents the complement of that variable. For example, security (S) and unsecurity (S) are complementary to each other: if we happen to know the probability that a device or system will be secure, then we may calculate with assurance the probability that it is unsecure. A fire alarm system that is 99.3% secure (i.e. 99.3% of the time it generates no false alarms) must generate false alarms the other 0.7% of the time in order to account for all possible system responses 100% of the time no fires occur. If that same fire alarm system is 99.8% dependable (i.e. it alerts people to the presence of a real fire 99.8% of the time), then we may conclude it will fail to report 0.02% of real fire incidents in order to account for all possible responses during 100% of fire incidents.
>
> However, it should be clearly understood that there is no such simple relationship between security (S) and dependability (D) because these two measures refer to completely diﬀerent conditions and (potentially) diﬀerent modes of failure. The specific faults causing a fire alarm system to generate a false alarm (an example of an unsecure outcome, S) are quite diﬀerent from the faults disabling that same fire alarm system in the event of a real fire (an example of an undependable outcome, D). Through the application of redundant components and clever system design we may augment dependability and/or security (sometimes improving one at the expense of the other), but it should be understood that these are really two fundamentally diﬀerent probability measures and as such are not necessarily related.
>
> 32.2. CONCEPTS OF PROBABILITY 2617
>
> #### 32.2.1 Mathematical probability
>
> Probability may be defined as a ratio of specific outcomes to total (possible) outcomes. If you were to flip a coin, there are really only two possibilities12 for how that coin may land: face-up (“heads”) or face-down (“tails”). The probability of a coin falling “tails” is thus one-half ( 1
>
> 2), since “tails” is one specific outcome out of two total possibilities. Calculating the probability (P) is a matter of setting up a ratio of outcomes:
>
> P(“tails”) = “tails” “heads” + “tails” = 1
>
> 2 = 0.5
>
> This may be shown graphically by displaying all possible outcomes for the coin’s landing (“heads” or “tails”), with the one specific outcome we’re interested in (“tails”) highlighted for emphasis:
>
> ![[c175-018.webp|179]]
>
> The probability of the coin landing “heads” is of course exactly the same, because “heads” is also one specific outcome out of two total possibilities.
>
> If we were to roll a six-sided die, the probability of that die landing on any particular side (let’s arbitrarily choose the “four” side) is one out of six, because we’re looking at one specific outcome out of six total possibilities:
>
> P(“four”) = “four” “one” + “two” + “three” + “four” + “five” + “six” = 1
>
> 6 = 0.166
>
> ![[c175-019.webp|539]]
>
> 2618 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> If we were to roll the same six-sided die, the probability of that die landing on an even-numbered side (2, 4, or 6) is three out of six, because we’re looking at three specific outcomes out of six total possibilities:
>
> P(even) = “two” + “four” + “six” “one” + “two” + “three” + “four” + “five” + “six” = 3
>
> 6 = 0.5
>
> As a ratio of specific outcomes to total possible outcomes, the probability of any event will always be a number ranging in value from 0 to 1, inclusive. This value may be expressed as a fraction ( 1
>
> 2), as a per unit value (0.5), as a percentage (50%), or as a verbal statement (e.g. “three out of six”). A probability value of zero (0) means a specific event is impossible, while a probability of one (1) means a specific event is guaranteed to occur.
>
> Probability values realistically apply only to large samples. A coin tossed ten times may very well fail to land “heads” exactly five times and land “tails” exactly five times. For that matter, it may fail to land on each side exactly 500000 times out of a million tosses. However, so long as the coin and the coin-tossing method are fair (i.e. not biased in any way), the experimental results will approach13 the ideal probability value as the number of trials approaches infinity. Ideal probability values become less and less certain as the number of trials decreases, and are completely useless for singular (non-repeating) events.
>
> A familiar application of probability values is the forecasting of meteorological events such as rainfall. When a weather forecast service provides a rainfall prediction of 65% for a particular day, it means that out of a large number of days sampled in the past having similar measured conditions (cloud cover, barometric pressure, temperature and dew point, etc.), 65% of those days experienced rainfall. This past history gives us some idea of how likely rainfall will be for any present situation, based on similarity of measured conditions.
>
> Like all probability values, forecasts of rainfall are more meaningful with greater samples. If we wish to know how many days with measured conditions similar to those of the forecast day will experience rainfall over the next ten years, the forecast probability value of 65% will be quite accurate. However, if we wish to know whether or not rain will fall on any particular (single) day having those same conditions, the value of 65% tells us very little. So it is with all measurements of probability: precise for large samples, ambiguous for small samples, and virtually meaningless for singular conditions14.
>
> In the field of instrumentation – and more specifically the field of safety instrumented systems – probability is useful for the mitigation of hazards based on equipment failures where the probability of failure for specific pieces of equipment is known from mass production of that equipment and years of data gathered describing the reliability of the equipment. If we have data showing the probabilities
>
> ![[c175-020.webp|540]]
>
> 32.2. CONCEPTS OF PROBABILITY 2619 of failure for diﬀerent pieces of equipment, we may use this data to calculate the probability of failure for the system as a whole. Furthermore, we may apply certain mathematical laws of probability to calculate system reliability for diﬀerent equipment configurations, and therefore minimize the probability of system failure by optimizing those configurations.
>
> As with weather predictions, predictions of system reliability (or conversely, of system failure) become more accurate as the sample size grows larger. Given an accurate probabilistic model of system reliability, a system (or a set of systems) with enough individual components, and a suﬃciently long time-frame, an organization may accurately predict the number of system failures and the cost of those failures (or alternatively, the cost of minimizing those failures through preventive maintenance). However, no probabilistic model can accurately predict which component in a large system will fail at any specific point in time.
>
> The ultimate purpose, then, in probability calculations for process systems and automation is to optimize the safety and availability of large systems over many years of time. Calculations of reliability, while useful to the technician in understanding the nature of system failures and how to minimize them, are actually more valuable (more meaningful) at the enterprise level.
>
> #### 32.2.2 Laws of probability
>
> Probability mathematics bears an interesting similarity to Boolean algebra in that probability values (like Boolean values) range between zero (0) and one (1). The diﬀerence, of course, is that while Boolean variables may only have values equal to zero or one, probability variables range continuously between those limits. Given this similarity, we may apply standard Boolean operations such as NOT, AND, and OR to probabilities. These Boolean operations lead us to our first “laws” of probability for combination events.
>
> 2620 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> The logical “NOT” function
>
> For instance, if we know the probability of rolling a “four” on a six-sided die is 1
>
> 6, then we may safely say the probability of not rolling a “four” is 5
>
> 6, the complement of 1 6. The common “inverter” logic symbol is shown here representing the complementation function, turning a probability of rolling a “four” into the probability of not rolling a “four”:
>
> ![[c175-021.webp|275]]
>
> Symbolically, we may express this as a sum of probabilities equal to one:
>
> P(total) = P(“one”) + P(“two”) + P(“three”) + P(“four”) + P(“five”) + P(“six”) = 1
>
> 6 + 1 6 + 1 6 + 1 6 + 1 6 + 1 6 = 1
>
> P(total) = 1
>
> P(total) = P(“four”) + P(not “four”) = 1
>
> 6 + 5 6 = 1
>
> 6 = 1 6 We may state this as a general “law” of complementation for any event (A):
>
> P(“four”) = 1 −P(not “four”) = 1 −5
>
> P(A) = 1 −P(A)
>
> Complements of probability values find frequent use in reliability engineering. If we know the probability value for the failure of a component (i.e. how likely it is to fail when called upon to function – termed the Probability of Failure on Demand, or PFD – which is a measure of that component’s undependability), then we know the dependability value (i.e. how likely it is to function on demand) will be the mathematical complement. To illustrate, consider a device with a PFD value of 1 100000. Such a device could be said to have a dependability value of 99999 100000, or 99.999%, since 1 − 1 100000 = 99999 100000.
>
> 32.2. CONCEPTS OF PROBABILITY 2621
>
> The logical “AND” function
>
> The AND function regards probabilities of two or more coincidental events (i.e. where the outcome of interest only happens if two or more events happen together, or in a specific sequence). Another example using a die is the probability of rolling a “four” on the first toss, then rolling a “one” on the second toss. It should be intuitively obvious that the probability of rolling this specific combination of values will be less (i.e. less likely) than rolling either of those values in a single toss. The shaded field of possibilities (36 in all) demonstrate the unlikelihood of this sequential combination of values compared to the unlikelihood of either value on either toss:
>
> ![[c175-022.webp|517]]
>
> As you can see, there is only one outcome matching the specific criteria out of 36 total possible outcomes. This yields a probability value of one-in-thirty six ( 1
>
> 36) for the specified combination, which is the product of the individual probabilities. This, then, is our second law of probability:
>
> P(A and B) = P(A) × P(B)
>
> 2622 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> A practical application of this would be the calculation of failure probability for a double-block valve assembly, designed to positively stop the flow of a dangerous process fluid. Double-block valves are used to provide increased assurance of shut-oﬀ, since the shutting of either block valve is suﬃcient in itself to stop fluid flow. The probability of failure for a double-block valve assembly – “failure” defined as not being able to stop fluid flow when needed – is the product of each valve’s un-dependability (i.e. probability of failing in the open position when commanded to shut oﬀ):
>
> ![[c175-023.webp|270]]
>
> ![[c175-024.webp|315]]
>
> With these two valves in service, the probability of neither valve successfully shutting oﬀflow (i.e. both valve 1 and valve 2 failing on demand; remaining open when they should shut) is the product of their individual failure probabilities.
>
> P(assembly fail) = P(valve 1 fail open) × P(valve 2 fail open)
>
> P(assembly fail) = 0.0002 × 0.0003
>
> P(assembly fail) = 0.00000006 = 6 × 10−8
>
> An extremely important assumption in performing such an AND calculation is that the probabilities of failure for each valve are completely unrelated. For instance, if the failure probabilities of both valve 1 and valve 2 were largely based on the possibility of a certain residue accumulating inside the valve mechanism (causing the mechanism to freeze in the open position), and both valves were equally susceptible to this residue accumulation, there would be virtually no advantage to having double block valves. If said residue were to accumulate in the piping, it would aﬀect both valves practically the same. Thus, the failure of one valve due to this eﬀect would virtually ensure the failure of the other valve as well. The probability of simultaneous or sequential events being the product of the individual events’ probabilities is true if and only if the events in question are completely independent.
>
> We may illustrate the same caveat with the sequential rolling of a die. Our previous calculation showed the probability of rolling a “four” on the first toss and a “one” on the second toss to be
>
> 1 6 × 1 6, or 1 36. However, if the person throwing the die is extremely consistent in their throwing technique and the way they orient the die after each throw, such that rolling a “four” on one toss makes it very likely to roll a “one” on the next toss, the sequential events of a “four” followed by a “one” would be far more likely than if the two events were completely random and independent. The probability calculation of 1
>
> 6 × 1 6 = 1 36 holds true only if all the throws’ results are completely unrelated to each other.
>
> 32.2. CONCEPTS OF PROBABILITY 2623
>
> Another, similar application of the Boolean AND function to probability is the calculation of system reliability (R) based on the individual reliability values of components necessary for the system’s function. If we know the reliability values for several essential15 system components, and we also know those reliability values are based on independent (unrelated) failure modes, the overall system reliability will be the product (Boolean AND) of those component reliabilities. This mathematical expression is known as Lusser’s product law of reliabilities:
>
> ![[c175-025.webp|194]]
>
> As simple as this law is, it is surprisingly unintuitive. Lusser’s Law tells us that any system depending on the performance of several essential components will be less reliable than the leastreliable of those components. This is akin to saying that a chain will be weaker than its weakest link!
>
> To give an illustrative example, suppose a complex system depended on the reliable operation of six key components in order to function, with the individual reliabilities of those six components being 91%, 92%, 96%, 95%, 93%, and 92%, respectively. Given individual component reliabilities all greater than 90%, one might be inclined to think the overall reliability would be quite good. However, following Lusser’s Law we find the reliability of this system (as a whole) is only 65.3% because 0.91 × 0.92 × 0.96 × 0.95 × 0.93 × 0.92 = 0.653.
>
> In his excellent text Reliability Theory and Practice, author Igor Bazovsky recounts the German V1 missile project during World War Two, and how early assumptions of system reliability were grossly inaccurate16. Once these faulty assumptions of reliability were corrected, development of the V1 missile resulted in greatly increased reliability until a system reliability of 75% (three out of four) was achieved.
>
> ![[c175-026.webp|540]]
>
> 2624 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> The logical “OR” function
>
> The OR function regards probabilities of two or more redundant events (i.e. where the outcome of interest happens if any one of the events happen). Another example using a die is the probability of rolling a “four” on the first toss or on the second toss. It should be intuitively obvious that the probability of rolling a “four” on either toss will be more probable (i.e. more likely) than rolling a “four” on a single toss. The shaded field of possibilities (36 in all) demonstrate the likelihood of this either/or result compared to the likelihood of either value on either toss:
>
> ![[c175-027.webp|517]]
>
> As you can see, there are eleven outcomes matching the specific criteria out of 36 total possible outcomes (the outcome with two “four” rolls counts as a single trial matching the stated criteria, just as all the other trials containing only one “four” roll count as single trials). This yields a probability value of eleven-in-thirty six ( 11
>
> 36) for the specified combination. This result may defy your intuition, if you assumed the OR function would be the simple sum of individual probabilities ( 1
>
> 6 + 1 6 = 2 6 or 1 3), as opposed to the AND function’s product of probabilities ( 1 6 × 1 6 = 1 36). In truth, there is an application of the OR function where the probability is the simple sum, but that will come later in this presentation.
>
> As with the logical “AND” function, the logical “OR” function assumes the events in question are independent from each other. That is to say, the events lack a common cause, and are not contingent upon one another in any way.
>
> 32.2. CONCEPTS OF PROBABILITY 2625
>
> For now, a way to understand why we get a probability value of 11
>
> 36 for our OR function with two 1 6 input probabilities is to derive the OR function from other functions whose probability laws we already know with certainty. From Boolean algebra, DeMorgan’s Theorem tells us an OR function is equivalent to an AND function with all inputs and outputs inverted (A + B = A B):
>
> ![[c175-028.webp|236]]
>
> We already know the complement (inversion) of a probability is the value of that probability subtracted from one (P = 1 −P). This gives us a way to symbolically express the DeMorgan’s Theorem definition of an OR function in terms of an AND function with three inversions:
>
> ![[c175-029.webp|419]]
>
> Knowing that P(A) = 1 −P(A) and P(B) = 1 −P(B), we may substitute these inversions into the triple-inverted AND function to arrive at an expression for the OR function in simple terms of P(A) and P(B):
>
> ![[c175-030.webp|148]]
>
> P(A or B) = (1 −P(A))(1 −P(B))
>
> P(A or B) = 1 −[(1 −P(A))(1 −P(B))]
>
> Distributing terms on the right side of the equation:
>
> ![[c175-031.webp|271]]
>
> ![[c175-032.webp|221]]
>
> This, then, is our third law of probability:
>
> P(A or B) = P(B) + P(A) −P(A) × P(B)
>
> 2626 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Inserting our example probabilities of 1 6 for both P(A) and P(B), we obtain the following probability for the OR function:
>
> ![[c175-033.webp|80]]
>
> 6 + 1 6 − 1
>
> P(A or B) = 1
>
> P(A or B) = 2
>
> 36 −1 36
>
> P(A or B) = 12
>
> P(A or B) = 11
>
> This confirms our previous conclusion of there being an 11
>
> 36 probability of rolling a “four” on the first or second rolls of a die.
>
> We may return to our example of a double-block valve assembly for a practical application of OR probability. When illustrating the AND probability function, we focused on the probability of both block valves failing to shut oﬀwhen needed, since both valve 1 and valve 2 would have to fail open in order for the double-block assembly to fail in shutting oﬀflow. Now, we will focus on the probability of either block valve failing to open when needed. While the AND scenario was an exploration of the system’s un-dependability (i.e. the probability it might fail to stop a dangerous condition), this scenario is an exploration of the system’s un-security (i.e. the probability it might fail to resume normal operation).
>
> ![[c175-034.webp|270]]
>
> ![[c175-035.webp|315]]
>
> Each block valve is designed to be able to shut oﬀflow independently, so that the flow of (potentially) dangerous process fluid will be halted if either or both valves shut oﬀ. The probability that process fluid flow may be impeded by the failure of either valve to open is thus a simple (non-exclusive) OR function:
>
> P(assembly fail) = P(valve 1 fail shut)+P(valve 2 fail shut)−P(valve 1 fail shut)×P(valve 2 fail shut)
>
> P(assembly fail) = 0.0003 + 0.0001 −(0.0003 × 0.0001)
>
> P(assembly fail) = 0.0003997 = 3.9997 × 10−4
>
> 32.2. CONCEPTS OF PROBABILITY 2627
>
> A similar application of the OR function is seen when we are dealing with exclusive events. For instance, we could calculate the probability of rolling either a “three” or a “four” in a single toss of a die. Unlike the previous example where we had two opportunities to roll a “four,” and two sequential rolls of “four” counted as a single successful trial, here we know with certainty that the die cannot land on “three” and “four” in the same roll. Therefore, the exclusive OR probability (XOR) is much simpler to determine than a regular OR function:
>
> ![[c175-036.webp|174]]
>
> ![[c175-037.webp|168]]
>
> This is the only type of scenario where the function probability is the simple sum of the input probabilities. In cases where the input probabilities are mutually exclusive (i.e. they cannot occur simultaneously or in a specific sequence), the probability of one or the other happening is the sum of the individual probabilities. This leads us to our fourth probability law:
>
> P(A exclusively or B) = P(A) + P(B)
>
> 2628 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> A practical example of the exclusive-or (XOR) probability function may be found in the failure analysis of a single block valve. If we consider the probability this valve may fail in either condition (stuck open or stuck shut), and we have data on the probabilities of the valve failing open and failing shut, we may use the XOR function to model the system’s general unreliability17. We know that the exclusive-or function is the appropriate one to use here because the two “input” scenarios (failing open versus failing shut) absolutely cannot occur at the same time:
>
> ![[c175-038.webp|71]]
>
> ![[c175-039.webp|135]]
>
> P(valve fail) = P(valve fail open) + P(valve fail shut)
>
> P(valve fail) = 0.0002 + 0.0003
>
> P(valve fail) = 0.0005 = 5 × 10−4
>
> If the intended safety function of this block valve is to shut oﬀthe flow of fluid if a dangerous condition is detected, then the probability of this valve’s failure to shut when needed is a measure of its undependability. Conversely, the probability of this valve’s failure to open under normal (safe) operating conditions is a measure of its unsecurity. The XOR of the valve’s undependability and its unsecurity therefore represents its unreliability. The complement of this value will be the valve’s reliability: 1 −0.0005 = 0.9995. This reliability value tells us we can expect the valve to operate as it’s called to 99.95% of the time, and we should expect 5 failures out of every 10,000 calls for action.
>
> 32.2. CONCEPTS OF PROBABILITY 2629
>
> Summary of probability laws
>
> The complement (inversion) of a probability:
>
> P(A) = 1 −P(A)
>
> The probability of coincidental events (where both must happen either simultaneously or in specific sequence) for the result of interest to occur:
>
> P(A and B) = P(A) × P(B)
>
> The probability of redundant events (where either or both may happen) for the result of interest to occur:
>
> P(A or B) = P(B) + P(A) −P(A) × P(B)
>
> The probability of exclusively redundant events (where either may happen, but not simultaneously or in specific sequence) for the result of interest to occur:
>
> P(A exclusively or B exclusively) = P(A) + P(B)
>
> 2630 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> #### 32.2.3 Applying probability laws to real systems
>
> The relatively simple concepts of AND and OR Boolean functions become surprisingly complicated when applying them to real-life measures of component reliability, mainly because reliability is measured in multiple ways. As we have already seen, dependability (D) and security (S) are related concepts in that they both describe the probability of a system or system component functioning properly, but defy simple correlation because they imply diﬀerent failure modes. “Dependability” for any safety-related system or component is the probability that it will perform its safety function when called upon in an emergency. “Security” by contrast is the probability that the system or component in question will maintain normal operation when there is no emergency.
>
> To illustrate, we will examine the overpressure protection features of a “knock-out drum” used to collect small amounts of liquid entrained in a gas stream. This particular vessel is equipped with two pressure-safety valves (PSV-11 and PSV-12) designed to open and vent gas to atmosphere in the event of an overpressure condition (over 410 PSIG):
>
> ![[c175-040.webp|389]]
>
> Suppose each of these pressure safety valves has a dependability (D) rating of 0.9992, which means each one has a 99.92% chance of opening up to relieve excess pressure when a high-pressure condition exists. Let us also suppose each of these PSVs has a security (S)18 rating of 0.995, which means each one has a 99.5% chance of remaining in the shut condition when no overpressure condition exists. Furthermore, assume each of the two pressure safety valves individually has a high enough flow capacity to adequately vent the vessel during an overpressure condition.
>
> ![[c175-041.webp|540]]
>
> 32.2. CONCEPTS OF PROBABILITY 2631
>
> How might we calculate the overall dependability and security ratings of this dual-PSV overpressure protection system? Clearly, we must use Boolean functions to combine the two valves’ D ratings into a Dsystem rating, and likewise with the two valves’ S ratings, but which logical function should we use to calculate each measure of reliability? The choice between AND and OR functions may not be obvious at first inspection.
>
> One way to analyze logical functions is in terms of what state (0 or 1) at any input will guarantee a certain output state. For an AND function, any 0 state in guarantees a 0 state out. For an OR function, any 1 state in guarantees a 1 state out. These facts are useful when selecting logical functions for a variety of purposes, and they will serve us well in this application of probability values too.
>
> A useful problem-solving technique for this application is called limiting cases, where we take some quantity to its extreme limits in an eﬀort to simply the problem at hand. To begin, we will assume that one of the two pressure safety valves in this system has a D rating of 1, which means it is perfectly reliable when called to open by a high-pressure condition. A D rating of 1 is a “limiting case” of the pressure safety valve’s dependability: a perfectly dependable PSV. If this were true, would it guarantee the whole overpressure protection system is dependable, or not? Since we know each valve is sized large enough to protect the vessel on its own (without need of the second PSV opening), then the answer to this question is “yes”: a single PSV with a D rating of 1 guarantees a Dsystem rating of 1. All we need is for one of these PSVs to vent when it senses a high-pressure condition to protect the vessel from overpressure damage. Therefore, the proper Boolean function to calculate Dsystem from the valves’ individual D ratings is the OR function, because given the choices of AND and OR only the OR function guarantees a certain output state with any “1” input. Calculating system dependability using both valves’ D ratings:
>
> ![[c175-042.webp|90]]
>
> The numerical results shown here should make sense: in an overpressure protection system where we only need one of the two valves to vent gas during an overpressure condition, having two valves increases the probability that the vessel will be adequately protected.
>
> Now we will apply this same problem-solving strategy to the system’s security (S). Taking the high limiting-case value of either PSV’s S rating, we ask ourselves the question “Does any one perfectly secure PSV (S = 1) make the system secure?” In other words, if one of these valves was guaranteed not to vent when no overpressure condition exists, would that mean the entire system was guaranteed not to vent when it didn’t need to? The answer here is “no”, since the presence of two pressure safety valves increases the chance of unnecessary leakage. This tells us we cannot use the OR function for security, because a perfectly secure PSV (S = 1) does not guarantee a perfectly secure system.
>
> At this point we may conclude that the proper Boolean function for system security in this application is the AND, by process of elimination. However, we may also consider a diﬀerent limitingcase scenario to verify this conclusion. Let us suppose one of the pressure safety valves failed in
>
> 2632 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION such a way that it had zero security, meaning there was no chance at all it would remain shut when no overpressure condition existed (i.e. a security rating of S = 0 means it is guaranteed to vent when it shouldn’t). Would one PSV in this state guarantee a certain system security state? We see here that this is true: any one PSV with an S rating of zero means the system as a whole has a zero S rating as well, because all it takes is one PSV to unnecessarily vent to make the system as a whole unnecessarily vent. Since we know the Boolean AND function guarantees a zero output for any zero input, this is the function we should use when calculating system security. Calculating system security using both valves’ S ratings::
>
> ![[c175-043.webp|80]]
>
> These numerical results should make sense as well: in an overpressure protection system where a leak in one valve is enough to constitute a problem, the presence of multiple valves is a liability and therefore reduces the over-all security.
>
> It is worth noting that a simple change in parameters may strongly impact our reliability calculations. In this scenario we were told each pressure safety valve was sized large enough to adequately vent the vessel on its own, without the help of the other PSV, in the event of an overpressure condition. What if the PSVs were undersized, and both of them would be required to vent in order to protect the vessel from overpressure damage? How would this alteration impact our reliability calculations?
>
> It should be obvious that this change will have no eﬀect whatsoever on the system’s security, because it still takes just one PSV to leak in order to make the whole system unsecure. However, dependability will definitely be aﬀected by this change because now a single PSV with a D = 1 rating is not enough to guarantee a protected system. With undersized PSVs, both valves must be dependable in order to guarantee dependable overpressure protection. Conversely, if only one of the PSVs fails in such a way as to be completely undependable (D = 0, meaning the valve is guaranteed to fail in the shut condition when faced with high pressure), it makes the whole system undependable because the other valve on its own is not enough to adequately vent the excess gas. From this analysis we can see that the proper Boolean function for dependability will now be AND, because any zero into an AND function guarantees a 0 output. Re-calculating dependability for undersized PSVs:
>
> ![[c175-044.webp|90]]
>
> 32.3. PRACTICAL MEASURES OF RELIABILITY 2633

## 32.3 Practical measures of reliability

> [!sec]- Read 32.3
> In reliability engineering, it is important to be able to quantity the reliability (or conversely, the probability of failure) for common components, and for systems comprised of those components. As such, special terms and mathematical models have been developed to describe probability as it applies to component and system reliability.
>
> #### 32.3.1 Failure rate and MTBF
>
> Perhaps the first and most fundamental measure of (un)reliability is the failure rate of a component or system of components, symbolized by the Greek letter lambda (λ). The definition of “failure rate” for a group of components undergoing reliability tests is the instantaneous rate of failures per number of surviving components:
>
> 1 Ns Where, λ = Failure rate Nf = Number of components failed during testing period Ns = Number of components surviving during testing period t = Time
>
> ![[c175-045.webp|99]]
>
> The unit of measurement for failure rate (λ) is inverted time units (e.g. “per hour” or “per year”). An alternative expression for failure rate sometimes seen in reliability literature is the acronym FIT (“Failures In Time”), in units of 10−9 failures per hour. Using a unit with a built-in multiplier such as 10−9 makes it easier for human beings to manage the very small λ values normally associated with high-reliability industrial components and systems.
>
> Failure rate may also be applied to discrete-switching (on/oﬀ) components and systems of discrete-switching components on the basis of the number of on/oﬀcycles rather than clock time. In such cases, we define failure rate in terms of cycles (c) instead of in terms of minutes, hours, or any other measure of time (t):
>
> 1 Ns One of the conceptual diﬃculties inherent to the definition of lambda (λ) is that it is fundamentally a rate of failure over time. This is why the calculus notation dNf dt is used to define lambda: a “derivative” in calculus always expresses a rate of change. However, a failure rate is not the same thing as the number of devices failed in a test, nor is it the same thing as the probability of failure for one or more of those devices. Failure rate (λ) has more in common with the time constant of an resistor-capacitor circuit (τ) than anything else.
>
> ![[c175-046.webp|99]]
>
> 2634 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> An illustrative example is helpful here: if we were to test a large batch of identical components for proper operation over some extended period of time with no maintenance or other intervention, the number of failed components in that batch would gradually accumulate while the number of surviving components in the batch would gradually decline. The reason for this is obvious: every component that fails remains failed (with no repair), leaving one fewer surviving component to function. If we limit the duration of this test to a time-span much shorter than the expected lifetime of the components, any failures that occur during the test must be due to random causes (“Acts of God”) rather than component wear-out.
>
> This scenario is analogous to another random process: rolling a large set of dice, counting any “1” roll as a “fail” and any other rolled number as a “survive.” Imagine rolling the whole batch of dice at once, setting aside any dice landing on “1” aside (counting them as “failed” components in the batch), then only rolling the remaining dice the next time. If we maintain this protocol – setting aside “failed” dice after each roll and only continuing to roll “surviving” dice the next time – we will find ourselves rolling fewer and fewer “surviving” dice in each successive roll of the batch. Even though each of the six-sided die has a fixed failure probability of 1
>
> 6, the population of “failed” dice keeps growing over time while the population of “surviving” dice keeps dwindling over time.
>
> Not only does the number of surviving components in such a test dwindle over time, but that number dwindles at an ever-decreasing rate. Likewise with the number of failures: the number of components failing (dice coming up “1”) is greatest at first, but then tapers oﬀafter the population of surviving components gets smaller and smaller. Plotted over time, the graph looks something like this:
>
> ![[c175-047.webp|431]]
>
> Rapid changes in the failed and surviving component populations occurs at the start of the test when there is the greatest number of functioning components “in play.” As components fail due to random events, the smaller and smaller number of surviving components results in a slower approach for both curves, simply because there are fewer surviving components remaining to fail.
>
> 32.3. PRACTICAL MEASURES OF RELIABILITY 2635
>
> These curves are precisely identical to those seen in RC (resistor-capacitor) charging circuits, with voltage and current tracing complementary paths: one climbing to 100% and the other falling to 0%, but both of them doing so at ever-decreasing rates. Despite the asymptotic approach of both curves, however, we can describe their approaches in an RC circuit with a constant value τ, otherwise known as the time constant for the RC circuit. Failure rate (λ) plays a similar role in describing the failed/surviving curves of a batch of tested components:
>
> ![[c175-048.webp|277]]
>
> Where,
>
> Nsurviving = Number of components surviving at time t Nfailed = Number of components failed at time t No = Total number of components in test batch e = Euler’s constant (≈2.71828) λ = Failure rate (assumed to be a constant during the useful life period)
>
> Following these formulae, we see that 63.2% of the components will fail (36.8% will survive) when λt = 1 (i.e. after one “time constant” has elapsed).
>
> Unfortunately, this definition for lambda doesn’t make much intuitive sense. There is a way, however, to model failure rate in a way that not only makes more immediate sense, but is also more realistic to industrial applications. Imagine a diﬀerent testing protocol where we maintain a constant sample quantity of components over the entire testing period by immediately replacing each failed device with a working substitute as soon as it fails. Now, the number of functioning devices under test will remain constant rather than declining as components fail. Imagine counting the number of “fails” (dice falling on a “1”) for each batch roll, and then rolling all the dice in each successive trial rather than setting aside the “failed” dice and only rolling those remaining. If we did this, we would expect a constant fraction of the six-sided dice to “fail” with each and every roll. The number of failures per roll divided by the total number of dice would be the failure rate (lambda, λ) for these dice. We do not see a curve over time because we do not let the failed components remain failed, and thus we see a constant number of failures with each period of time (with each group-roll).
>
> 2636 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> We may mathematically express this using a diﬀerent formula:
>
> 1 No Where, λ = Failure rate Nf = Number of components failed during testing period No = Number of components under test (maintained constant) during testing period by immediate replacement of failed components t = Time
>
> ![[c175-049.webp|92]]
>
> An alternative way of expressing the failure rate for a component or system is the reciprocal of lambda ( 1 λ), otherwise known as Mean Time Between Failures (MTBF). If the component or system in question is repairable, the expression Mean Time To Failure (MTTF) is often used instead19. Whereas failure rate (λ) is measured in reciprocal units of time (e.g. “per hour” or “per year”), MTBF is simply expressed in units of time (e.g. “hours” or “years”).
>
> For non-maintained tests where the number of failed components accumulates over time (and the number of survivors dwindles), MTBF is precisely equivalent to “time constant” in an RC circuit: MTBF is the amount of time it will take for 63.2% of the components to fail due to random causes, leaving 36.8% of the component surviving. For maintained tests where the number of functioning components remains constant due to swift repairs or replacement of failed components, MTBF (or MTTF) is the amount of time it will take for the total number of tested components to fail20.
>
> ![[c175-050.webp|524]]
>
> It should be noted that these definitions for lambda and MTBF are idealized, and do not necessarily represent all the complexity we see in real-life applications. The task of calculating
>
> ![[c175-051.webp|540]]
>
> 32.3. PRACTICAL MEASURES OF RELIABILITY 2637 lambda or MTBF for any real component sample can be quite complex, involving statistical techniques well beyond the scope of instrument technician work.
>
> Simple calculation example: transistor failure rate
>
> Problem: Suppose a semiconductor manufacturer creates a microprocessor “chip” containing 2500000 transistors, each of which is virtually identical to the next in terms of ruggedness and exposure to degrading factors such as heat. The architecture of this microprocessor is such that there is enough redundancy to allow continued operation despite the failure of some of its transistors. This integrated circuit is continuously tested for a period of 1000 days (24000 hours), after which the circuit is examined to count the number of failed transistors. This testing period is well within the useful life of the microprocessor chip, so we know none of the failures will be due to wear-out, but rather to random causes.
>
> Supposing several tests are run on identical chips, with an average of 3.4 transistors failing per 1000-day test. Calculate the failure rate (λ) and the MTBF for these transistors.
>
> Solution: The testing scenario is one where failed components are not replaced, which means both the number of failed transistors and the number of surviving transistors changes over time like voltage and current in an RC charging circuit. Thus, we must calculate lambda by solving for it in the exponential formula.
>
> Using the appropriate formula, relating number of failed components to the total number of components:
>
> ![[c175-052.webp|151]]
>
> −24000λ = ln(1 −1.36 × 10−6)
>
> −24000λ = −1.360000925 × 10−6 λ = 5.66667 × 10−11 per hour = 0.0566667 FIT
>
> Failure rate may be expressed in units of “per hour,” “Failures In Time” (FIT, which means failures per 109 hours), or “per year” (pa).
>
> MTBF = 1 λ = 1.7647 × 1010 hours = 2.0145 × 106 years
>
> Recall that Mean Time Between Failures (MTBF) is essentially the “time constant” for this decaying collection of transistors inside each microprocessor chip.
>
> 2638 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Simple calculation example: control valve failure rate
>
> Problem: Suppose a control valve manufacturer produces a large number of valves, which are then sold to customers and used in comparable process applications. After a period of 5 years, data is collected on the number of failures these valves experienced. Five years is well within the useful life of these control valves, so we know none of the failures will be due to wear-out, but rather to random causes.
>
> Supposing customers report an average of 15 failures for every 200 control valves in service over the 5-year period, calculate the failure rate (λ) and the MTTF for these control valves.
>
> Solution: The testing scenario is one where failures are repaired in a short amount of time, since these are working valves being maintained in a real process environment. Thus, we may calculate lambda as a simple fraction of failed components to total components.
>
> Using the appropriate formula, relating number of failed components to the total number of components:
>
> ![[c175-053.webp|59]]
>
> 5 yr 1 200 λ = 15 λ = 3 200 yr λ = 0.015 per year (pa) = 1.7123 × 10−6 per hour
>
> With this value for lambda being so much larger than the microprocessor’s transistors, it is not necessary to use a unit such as FIT to conveniently represent it.
>
> MTTF = 1 λ = 66.667 years = 584000 hours
>
> Recall that Mean Time To Failure (MTTF) is the amount of time it would take21 to log a number of failures equal to the total number of valves in service, given the observed rate of failure due to random causes. Note that MTTF is largely synonymous with MTBF. The only technical diﬀerence between MTBF and MTTF is that MTTF more specifically relates to situations where components are repairable, which is the scenario we have here with well-maintained control valves.
>
> ![[c175-054.webp|540]]
>
> 32.3. PRACTICAL MEASURES OF RELIABILITY 2639
>
> #### 32.3.2 The “bathtub” curve
>
> Failure rate tends to be constant during a component’s useful lifespan where the major cause of failure is random events (“Acts of God”). However, lambda does not remain constant over the entire life of the component or system. A common graphical expression of failure rate is the so-called bathtub curve showing the typical failure rate profile over time from initial manufacture (brand-new) to wear-out:
>
> ![[c175-055.webp|501]]
>
> This curve profiles the failure rate of a large sample of components (or a large sample of systems) as they age. Failure rate begins at a relatively high value starting at time zero due to defects in manufacture. Failure rate drops oﬀrapidly during a period of time called the burn-in period where defective components experience an early death. After the burn-in period, failure rate remains relatively constant over the useful life of the components, and this is where we typically define and apply the failure rate (λ). Any failures occurring during this “useful life” period are due to random mishaps (“Acts of God”). Toward the end of the components’ working lives when the components enter the wear-out period, failure rate begins to rise until all components eventually fail. The mean (average) life of a component (tm) is the time required for one-half of the components surviving up until the wear-out time (tw) to fail, the other half failing after the mean life time.
>
> Several important features are evident in this “bathtub” curve. First, component reliability is greatest between the times of burn-in and wear-out. For this reason, many manufacturers of high-reliability components and systems perform their own burn-in testing prior to sale, so that the customers are purchasing products that have already passed the burn-in phase of their lives. To express this using colloquial terms, we may think of “burnt-in” components as those having already passed through their “growing pains,” and are now “mature” enough to face demanding applications.
>
> Another important measure of reliability is the mean life. This is an expression of a component’s (or system’s) operating lifespan. At first this may sound synonymous with MTBF, but it is not.
>
> 2640 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> MTBF – and by extension lambda, since MTBF is the reciprocal of failure rate – is an expression of susceptibility to random (“chance”) failures. Both MTBF and λuseful are quite independent of mean life22. In practice, values for MTBF often greatly exceed values for mean life.
>
> To cite a practical example, the Rosemount model 3051C diﬀerential pressure transmitter has a suggested useful lifetime of 50 years (based on the expected service life of tantalum electrolytic capacitors used in its circuitry), while its demonstrated MTBF is 136 years. The larger value of 136 years is a projection based on the failure rate of large samples of these transmitters when they are all “young,” which is why one should never confuse MTBF for service life. In reality, components within the instrument will begin to suﬀer accelerated failure rates as they reach their end of useful lifetime, as the instrument approaches the right-hand end of the “bathtub” curve.
>
> When determining the length of time any component should be allowed to function in a highreliability system, the mean life (or even better, the wear-out time) should be used as a guide, not the MTBF. This is not to suggest the MTBF is a useless figure – far from it. MTBF simply serves a diﬀerent purpose, and that is to predict the rate of random failures during the useful life span of a large number of components or systems, whereas mean life predicts the service life period where the component’s failure rate remains relatively constant.
>
> ![[c175-056.webp|540]]
>
> 32.3. PRACTICAL MEASURES OF RELIABILITY 2641
>
> #### 32.3.3 Reliability
>
> Reliability (R) is the probability a component or system will perform as designed. Like all probability figures, reliability ranges in value from 0 to 1, inclusive. Given the tendency of manufactured devices to fail over time, reliability decreases with time. During the useful life of a component or system, reliability is related to failure rate by a simple exponential function:
>
> Where,
>
> R = Reliability as a function of time (sometimes shown as R(t)) e = Euler’s constant (≈2.71828) λ = Failure rate (assumed to be a constant during the useful life period) t = Time
>
> Knowing that failure rate is the mathematical reciprocal of mean time between failures (MTBF), we may re-write this equation in terms of MTBF as a “time constant” (τ) for random failures during the useful life period:
>
> This inverse-exponential function mathematically explains the scenario described earlier where we tested a large batch of components, counting the number of failed components and the number of surviving components over time. Like the dice experiment where we set aside each “failed” die and then rolled only the remaining “survivors” for the next trial in the test, we end up with a diminishing number of “survivors” as the test proceeds.
>
> The same exponential function for calculating reliability applies to single components as well. Imagine a single component functioning within its useful life period, subject only to random failures. The longer this component is relied upon, the more time it has to succumb to random faults, and therefore the less likely it is to function perfectly over the duration of its test. To illustrate by example, a pressure transmitter installed and used for a period of 1 year has a greater chance of functioning perfectly over that service time than an identical pressure transmitter pressed into service for 5 years, simply because the one operating for 5 years has five times more opportunity to fail. In other words, the reliability of a component over a specified time is a function of time, and not just the failure rate (λ).
>
> 2642 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Using dice once again to illustrate, it is as if we rolled a single six-sided die over and over, waiting for it to “fail” (roll a “1”). The more times we roll this single die, the more likely it will eventually “fail” (eventually roll a “1”). With each roll, the probability of failure is 1
>
> 6, and the probability of survival is 5
>
> 6. Since survival over multiple rolls necessitates surviving the first roll and and next roll and the next roll, all the way to the last surviving roll, the probability function we should apply here is the “AND” (multiplication) of survival probability. Therefore, the survival probability after a single roll is 5
>
> 6, while the survival probability for two successive rolls is   5
>
> 6 2, the survival probability
>
> 6 3, and so on. The following table shows the probabilities of “failure” and “survival” for this die with an increasing number of rolls:
>
> for three successive rolls is
>
> Number of rolls Probability of failure (1) Probability of survival (2, 3, 4, 5, 6) 1 1 / 6 = 0.16667 5 / 6 = 0.83333 2 11 / 36 = 0.30556 25 / 36 = 0.69444 3 91 / 216 = 0.42129 125 / 216 = 0.57870 4 671 / 1296 = 0.51775 625 / 1296 = 0.48225 n 1 −   5
>
> ![[c175-057.webp|216]]
>
> 32.3. PRACTICAL MEASURES OF RELIABILITY 2643
>
> A practical example of this equation in use would be the reliability calculation for a Rosemount model 1151 analog diﬀerential pressure transmitter (with a demonstrated MTBF value of 226 years as published by Rosemount) over a service life of 5 years following burn-in:
>
> R = 0.9781 = 97.81%
>
> Another way to interpret this reliability value is in terms of a large batch of transmitters. If three hundred Rosemount model 1151 transmitters were continuously used for five years following burn-in (assuming no replacement of failed units), we would expect approximately 293 of them to still be working (i.e. 6.564 random-cause failures) during that five-year period:
>
> ![[c175-058.webp|121]]
>
> ![[c175-059.webp|179]]
>
> = 293.436
>
> Number of surviving transmitters = (300)
>
> Number of failed transmitters = 300
>
> = 6.564
>
> It should be noted that the calculation will be linear rather than inverse-exponential if we assume immediate replacement of failed transmitters (maintaining the total number of functioning units at 300). If this is the case, the number of random-cause failures is simply 1 226 per year, or 0.02212 per transmitter over a 5-year period. For a collection of 300 (maintained) Rosemount model 1151 transmitters, this would equate to 6.637 failed units over the 5-year testing span:
>
> = 6.637
>
> Number of failed transmitters = (300)
>
> 2644 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> #### 32.3.4 Probability of failure on demand (PFD)
>
> Reliability, as previously defined, is the probability a component or system will perform as designed. Like all probability values, reliability is expressed a number ranging between 0 and 1, inclusive. A reliability value of zero (0) means the component or system is totally unreliable (i.e. it is guaranteed to fail). Conversely, a reliability value of one (1) means the component or system is completely reliable (i.e. guaranteed to properly function). In the context of dependability (i.e. the probability that a safety component or system will function when called upon to act), the unreliability of that component or system is referred to as PFD, an acronym standing for Probability of Failure on Demand. Like dependability, this is also a probability value ranging from 0 to 1, inclusive. A PFD value of zero (0) means there is no probability of failure (i.e. it is 100% dependable – guaranteed to properly perform when needed), while a PFD value of one (1) means it is completely undependable (i.e. guaranteed to fail when activated). Thus:
>
> Dependability + PFD = 1
>
> PFD = 1 −Dependability
>
> Dependability = 1 −PFD
>
> Obviously, a system designed for high dependability should exhibit a small PFD value (very nearly 0). Just how low the PFD needs to be is a function of how critical the component or system is to the fulfillment of our human needs.
>
> The degree to which a system must be dependable in order to fulfill our modern expectations is often surprisingly high. Suppose someone were to tell you the reliability of seatbelts in a particular automobile was 99.9 percent (0.999). This sounds rather good, doesn’t it? However, when you actually consider the fact that this degree of probability would mean an average of one failed seatbelt for every 1000 collisions, the results are seen to be rather poor (at least to modern American standards of expectation). If the dependability of seatbelts is 0.999, then the PFD is 0.001:
>
> PFD = 1 −Dependability
>
> PFD = 1 −0.999
>
> PFD = 0.001
>
> 32.4. HIGH-RELIABILITY SYSTEMS 2645
>
> Let’s suppose an automobile manufacturer sets a goal of only 1 failed seatbelt in any of its cars during a 1 million unit production run, assuming each and every one of these cars were to crash. Assuming four seatbelts per car, this equates to a 1 4000000 PFD. The necessary dependability of this manufacturer’s seatbelts must therefore be:
>
> Dependability = 1 −PFD = 1 − 1 4000000 = 0.99999975
>
> Thus, the dependability of these seatbelts must be 99.999975% in order to fulfill the goal of only 1 (potential) seatbelt failure out of 4 million seatbelts produced.
>
> A common order-of-magnitude expression of desired reliability is the number of “9” digits in the reliability value. A reliability value of 99.9% would be expressed as “three nine’s” and a reliability value of 99.99% as “four nine’s.” Expressed thusly, the seatbelt dependability must be “six nine’s” in order to achieve the automobile manufacturer’s goal.

## 32.4 High-reliability systems

> [!sec]- Read 32.4
> As discussed at the beginning of this chapter, instrumentation safety may be broadly divided into two categories: the safety hazards posed by malfunctioning instruments, and special instrument systems designed to reduce safety hazards of industrial processes. This section regards the first category.
>
> All methods of reliability improvement incur some extra cost on the operation, whether it be capital expense (initial purchase/installation cost) or continuing expense (labor or consumables). The choice to improve system reliability is therefore very much an economic one. One of the human challenges associated with reliability improvement is continually justifying this cost over time. Ironically, the more successful a reliability improvement program has been, the less important that program seems. The manager of an operation suﬀering from reliability problems does not need to be convinced of the economic benefit of reliability improvement as much as the manager of a trouble-free facility. Furthermore, the people most aware of the benefits of reliability improvement are usually those tasked with reliability-improving duties (such as preventive maintenance), while the people least aware of the same benefits are usually those managing budgets. If ever a disagreement erupts between the two camps, pleas for continued financial support of reliability improvement programs may be seen as nothing more than self-interest, further escalating tensions23.
>
> A variety of methods exist to improve the reliability of systems. The following subsections investigate several of them.
>
> ![[c175-060.webp|540]]
>
> 2646 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> #### 32.4.1 Design and selection for reliability
>
> Many workable designs may exist for electronic and mechanical systems alike, but not all are equal in terms of reliability. A major factor in machine reliability, for example, is balance. A well-balanced machine will operate with little vibration, whereas an ill-balanced machine will tend to shake itself (and other devices mechanically coupled to it) apart over time24.
>
> Electronic circuit reliability is strongly influenced by design as well as by component choice. An historical example of reliability-driven design is found in the Foxboro SPEC 200 analog control system. The reliability of the SPEC 200 control system is legendary, with a proven record of minimal failures over many years of industrial use. According to Foxboro technical literature, several design guidelines were developed following application experience with Foxboro electronic field instruments (most notably the “E” and “H” model lines), among them the following:
>
> - All critical switches should spend most of their time in the closed state
>
> - Avoid the use of carbon composition resistors – use wirewound or film-type resistors instead
>
> - Avoid the use of plastic-cased semiconductors – use glass-cased or hermetically sealed instead
>
> - Avoid the use of electrolytic capacitors wherever possible – use polycarbonate or tantalum instead
>
> Each of these design guidelines is based on minimization of component failure. Having switches spend most of their lives in the closed state means their contact surfaces will be less exposed to air and therefore less susceptible to corrosion over time (leading to an “open” fault). Wirewound resistors are better able to tolerate vibration and physical abuse than brittle carbon-composition designs. Glass-cased and hermetically-sealed semiconductors are better at sealing out moisture than plastic-cased semiconductors. Electrolytic capacitors are famously unreliable compared to other capacitor types such as polycarbonate, and so their avoidance is wise.
>
> In addition to high-quality component characteristics and excellent design practices, components used in these lines of Foxboro instruments were “burned in” prior to circuit board assembly, thus avoiding many “early failures” due to components “burning in” during actual service.
>
> ![[c175-061.webp|540]]
>
> 32.4. HIGH-RELIABILITY SYSTEMS 2647
>
> #### 32.4.2 Preventive maintenance
>
> The term preventive maintenance refers to the maintenance (repair or replacement) of components prior to their inevitable failure in a system. In order to intelligently schedule the replacement of critical system components, some knowledge of those components’ useful lifetimes is necessary. On the standard “bathtub curve,” this corresponds with the wear-out time or twear−out.
>
> In many industrial operations, preventive maintenance schedules (if they exist at all) are based on past history of component lifetimes, and the operational expenses incurred due to failure of those components. Preventive maintenance represents an up-front cost, paid in exchange for the avoidance of larger costs later in time.
>
> A common example of preventive maintenance and its cost savings is the periodic replacement of lubricating oil and oil filters for automobile engines. Automobile manufacturers provide specifications for the replacement of oil and filters based on testing of their engines, and assumptions made regarding the driving habits of their customers. Some manufacturers even provide dual maintenance schedules, one for “normal” driving and another for “heavy” or “performance” driving to account for accelerated wear. As trivial as an oil change might seem to the average driver, regular maintenance to an automobile’s lubrication system is absolutely critical not only to long service life, but also to optimum performance. Certainly, the consequences of not performing this preventive maintenance task on an automobile’s engine will be costly25.
>
> Another example of preventive maintenance for increased system reliability is the regular replacement of light bulbs in traﬃc signal arrays. For rather obvious reasons, the proper function of traﬃc signal lights is critical for smooth traﬃc flow and public safety. It would not be a satisfactory state of aﬀairs to replace traﬃc signal light bulbs only when they failed, as is common with the replacement of most light bulbs. In order to achieve high reliability, these bulbs must be replaced in advance of their expected wear-out times26. The cost of performing this maintenance is undeniable, but then so is the (greater) cost of congested traﬃc and accidents caused by burned-out traﬃc light bulbs.
>
> An example of preventive maintenance in industrial instrumentation is the installation and service of dryer mechanisms for compressed air, used to power pneumatic instruments and valve actuators. Compressed air is a very useful medium for transferring (and storing) mechanical energy, but problems will develop within pneumatic instruments if water is allowed to collect within air distribution systems. Corrosion, blockages, and hydraulic “locking” are all potential consequences of “wet” instrument air. Consequently, instrument compressed air systems are usually installed separate from utility compressed air systems (used for operating general-purpose pneumatic tools and equipment actuators), using diﬀerent types of pipe (plastic, copper, or stainless steel rather than black iron or galvanized iron) to avoid corrosion and using air dryer mechanisms near the compressor to absorb and expel moisture. These air dryers typically use a beaded desiccant material to absorb
>
> ![[c175-062.webp|540]]
>
> 2648 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION water vapor from the compressed air, and then this desiccant material is periodically purged of its retained water. After some time of operation, though, the desiccant must be physically removed and replaced with fresh desiccant.
>
> 32.4. HIGH-RELIABILITY SYSTEMS 2649
>
> #### 32.4.3 Component de-rating
>
> Some27 control system components exhibit an inverse relationship between service load (how “hard” the component is used) and service life (how long it will last). In such cases, a way to increase service life is to de-rate that component: operate it at a load reduced from its design rating.
>
> For example, a variable-frequency motor drive (VFD) takes AC power at a fixed frequency and voltage and converts it into AC power of varying frequency and voltage to drive an induction motor at diﬀerent speeds and torques. These electronic devices dissipate some heat owing mostly to the imperfect (slightly resistive) “on” states of power transistors. Temperature is a wear factor for semiconductor devices, with greater temperatures leading to reduced service lives. A VFD operating at high temperature, therefore, will fail sooner than a VFD operating at low temperature, all other factors being equal. One way to reduce the operating temperature of a VFD is to over-size it for the application. If the motor to be driven requires 2 horsepower of electrical power at full load, and increased reliability is demanded of the drive, then perhaps a 5 horsepower VFD (programmed with reduced trip settings appropriate to the smaller motor) could be chosen to drive the motor.
>
> In addition to extending service life, de-rating also has the ability to amplify the mean time between failure (MTBF) of load-sensitive components. Recall that MTBF is the reciprocal of failure rate during the low area of the “bathtub curve,” representing failures due to random causes. This is distinct from wear-out, which is an increase in failure rate due to irreversible wear and aging. The main reason a component will exhibit a greater MTBF value as a consequence of de-rating is that the component will be better able to absorb transient overloads, which is a typical cause of failure during the operational life of system components.
>
> Consider the example of a pressure sensor in a process known to exhibit transient pressure surges. A sensor chosen such that the typical process operating pressure spans most of its range will have little overpressure capacity. Perhaps just a few over-pressure events will cause this sensor to fail well before its rated service life. A de-rated pressure sensor (with a pressure-sensing range covering much greater pressures than what are normally encountered in this process), by comparison, will have more pressure capacity to withstand random surges, and therefore exhibit less probability of random failure.
>
> The costs associated with component de-rating include initial investment (usually greater, owing to the greater capacity and more robust construction compared to a “normally” rated component) and reduced sensitivity. The latter factor is an important one to consider if the component is expected to provide high accuracy as well as high reliability. In the example of the de-rated pressure sensor, accuracy will likely suﬀer because the full pressure range of the sensor is not being used for normal process pressure measurements. If the instrument is digital, resolution will certainly suﬀer as a result of de-rating the instrument’s measurement range. Alternative methods of reliability improvement (including more frequent preventive maintenance) may be a better solution than de-rating in such cases.
>
> ![[c175-063.webp|540]]
>
> 2650 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> #### 32.4.4 Redundant components
>
> The MTBF of any system dependent upon certain critical components may be extended by duplicating those components in parallel fashion, such that the failure of only one does not compromise the system as a whole. This is called redundancy. A common example of component redundancy in instrumentation and control systems is the redundancy oﬀered by distributed control systems (DCSs), where processors, network cables, and even I/O (input/output) channels may be equipped with “hot standby” duplicates ready to assume functionality in the event the primary component fails.
>
> Redundancy tends to extend the MTBF of a system without necessarily extending its service life. A DCS, for example, equipped with redundant microprocessor control modules in its rack, will exhibit a greater MTBF because a random microprocessor fault will be covered by the presence of the spare (“hot standby”) microprocessor module. However, given the fact that both microprocessors are continually powered, and therefore tend to “wear” at the same rate, their operating lives will not be additive. In other words, two microprocessors will not function twice as long before wear-out than one microprocessor.
>
> The extension of MTBF resulting from redundancy holds true only if the random failures are truly independent events – that is, not associated by a common cause. To use the example of a DCS rack with redundant microprocessor control modules again, the susceptibility of that rack to a random microprocessor fault will be reduced by the presence of redundant microprocessors only if the faults in question are unrelated to each other, aﬀecting the two microprocessors separately. There may exist common-cause fault mechanisms capable of disabling both microprocessor modules as easily as it could disable one, in which case the redundancy adds no value at all. Examples of such common-cause faults include power surges (because a surge strong enough to kill one module will likely kill the other at the same time) and a computer virus infection (because a virus able to attack one will be able to attack the other just as easily, and at the same time).
>
> 32.4. HIGH-RELIABILITY SYSTEMS 2651
>
> A simple example of component redundancy in an industrial instrumentation system is dual DC power supplies feeding through a diode module. The following photograph shows a typical example, in this case a pair of Allen-Bradley AC-to-DC power supplies for a DeviceNet digital network:
>
> ![[c175-064.webp|450]]
>
> If either of the two AC-to-DC power supplies happens to fail with a low output voltage, the other power supply is able to carry the load by passing its power through the diode redundancy module28:
>
> ![[c175-065.webp|389]]
>
> ![[c175-066.webp|540]]
>
> 2652 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> In order for redundant components to actually increase system MTBF, the potential for commoncause failures must be addressed. For example, consider the eﬀects of powering redundant AC-to- DC power supplies from the exact same AC line. Redundant power supplies would increase system reliability in the face of a random power supply failure, but this redundancy would do nothing at all to improve system reliability in the event of the common AC power line failing! In order to enjoy the fullest benefit of redundancy in this example, we must source each AC-to-DC power supply from a diﬀerent (unrelated) AC line.
>
> Another example of redundancy in industrial instrumentation is the use of multiple transmitters to sense the same process variable, the notion being that the critical process variable will still be monitored even in the event of a transmitter failure. Thus, installing redundant transmitters should increase the MTBF of the system’s sensing ability.
>
> Here again, we must address common-cause failures in order to reap the full benefits of redundancy. If three liquid level transmitters are installed to measure the exact same liquid level, their combined signals represent an increase in measurement system MTBF only for independent faults. A failure mechanism common to all three transmitters will leave the system just as vulnerable to random failure as a single transmitter. In order to achieve optimum MTBF in redundant sensor arrays, the sensors must be immune to common faults.
>
> In this example, three diﬀerent types of level transmitter monitor the level of liquid inside a vessel, their signals processed by a selector function programmed inside a DCS:
>
> ![[c175-067.webp|264]]
>
> Here, level transmitter 23a is a guided-wave radar (GWR), level transmitter 23b is a tape-and-
>
> 32.4. HIGH-RELIABILITY SYSTEMS 2653 float, and level transmitter 23c is a diﬀerential pressure sensor. All three level transmitters sense liquid level using diﬀerent technologies, each one with its own strengths and weaknesses. Better redundancy of measurement is obtained this way, since no single process condition or other random event is likely to fault more than one of the transmitters at any given time.
>
> For instance, if the process liquid density happened to suddenly change, it would aﬀect the measurement accuracy of the diﬀerential pressure transmitter (LT-23c), but not the radar transmitter nor the tape-and-float transmitter. If the process vapor density were to suddenly change, it might aﬀect the radar transmitter (since vapor density generally aﬀects dielectric constant, and dielectric constant aﬀects the propagation velocity of electromagnetic waves, which in turn will aﬀect the time taken for the radar pulse to strike the liquid surface and return), but this will not aﬀect the float transmitter’s accuracy nor will it aﬀect the diﬀerential pressure transmitter’s accuracy. Surface turbulence of the liquid inside the vessel may severely aﬀect the float transmitter’s ability to accurately sense liquid level, but it will have little eﬀect on the diﬀerential pressure transmitter’s reading nor the radar transmitter’s measurement (assuming the radar transmitter is shrouded in a stilling well.
>
> If the selector function takes either the median (middle) measurement or an average of the best 2-out-of-3 (“2oo3”), none of these random process occurrences will greatly aﬀect the selected measurement of liquid level inside the vessel. True redundancy is achieved here, since the three level transmitters are not only less likely to (all) fail simultaneously than for any single transmitter to fail, but also because the level is being sensed in three completely diﬀerent ways.
>
> A crucial requirement for redundancy to be eﬀective is that all redundant components must have precisely the same process function. In the case of redundant DCS components such as processors, I/O cards, and network cables, each of these redundant components must do nothing more than serve as “backup” spares for their primary counterparts. If a particular DCS node were equipped with two processors – one as the primary and another as a secondary (backup) – but yet the backup processor were tasked with some detail specific to it and not to the primary processor (or vice-versa), the two processors would not be truly redundant to each other. If one processor were to fail, the other would not perform exactly the same function, and so the system’s operation would be aﬀected (even if only in a small way) by the processor failure.
>
> Likewise, redundant sensors must perform the exact same process measurement function in order to be truly redundant. A process equipped with triplicate measurement transmitters such as the previous example were a vessel’s liquid level was being measured by a guided-wave radar, tape-and-float, and diﬀerential pressure based level transmitters, would enjoy the protection of redundancy if and only if all three transmitters sensed the exact same liquid level over the exact same calibrated range. This often represents a challenge, in finding suitable locations on the process vessel for three diﬀerent instruments to sense the exact same process variable. Quite often, the pipe fittings penetrating the vessel (often called nozzles) are not conveniently located to accept multiple instruments at the points necessary to ensure consistency of measurement between them. This is often the case when an existing process vessel is retrofitted with redundant process transmitters. New construction is usually less of a problem, since the necessary nozzles and other accessories may be placed in their proper positions during the design stage29.
>
> If fluid flow conditions inside a process vessel are excessively turbulent, multiple sensors installed
>
> ![[c175-068.webp|539]]
>
> 2654 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION to measure the same variable will sometimes report significant diﬀerences. Multiple temperature transmitters located in close proximity to each other on a distillation column, for example, may report significant diﬀerences of temperature if their respective sensing elements (thermocouples, RTDs) contact the process liquid or vapor at points where the flow patterns vary. Multiple liquid level sensors, even of the same technology, may report diﬀerences in liquid level if the liquid inside the vessel swirls or “funnels” as it enters and exits the vessel.
>
> Not only will substantial measurement diﬀerences between redundant transmitters compromise their ability to function as “backup” devices in the event of a failure, such diﬀerences may actually “fool” a redundant system into thinking one or more of the transmitters has already failed, thereby causing the deviating measurement to be ignored. To use the triplicate level-sensing array as an example again, suppose the radar-based level transmitter happened to register two inches greater level than the other two transmitters due to the eﬀects30 of liquid swirl inside the vessel. If the selector function is programmed to ignore such deviating measurements, the system degrades to a duplicate-redundant instead of triplicate-redundant array. In the event of a dangerously low liquid level, for example, only the radar-based and float-based level transmitters will be ready to signal this dangerous process condition to the control system, because the pressure-based level transmitter is registering too high.
>
> ![[c175-069.webp|540]]
>
> 32.4. HIGH-RELIABILITY SYSTEMS 2655
>
> #### 32.4.5 Proof tests and self-diagnostics
>
> A reliability enhancing technique related to preventive maintenance of critical instruments and functions, but generally not as expensive as component replacement, is periodic testing of component and system function. Regular “proof testing” of critical components enhances the MTBF of a system for two diﬀerent reasons:
>
> - Early detection of developing problems
>
> - Regular “exercise” of components
>
> First, proof testing may reveal weaknesses developing in components, indicating the need for replacement in the near future. An analogy to this is visiting a doctor to get a comprehensive exam – if this is done regularly, potentially fatal conditions may be detected early and crises averted.
>
> The second way proof testing increases system reliability is by realizing the beneficial eﬀects of regular function. The performance of many component and system types tends to degrade after prolonged periods of inactivity31. This tendency is most prevalent in mechanical systems, but holds true for some electrical components and systems as well. Solenoid valves, for instance, may become “stuck” in place if not cycled for long periods of time. Bearings may corrode and seize in place if left immobile. Both primary- and secondary-cell batteries are well known for their tendency to fail after prolonged periods of non-use. Regular cycling of such components actually enhances their reliability, decreasing the probability of a “stagnation” related failure well before the rated useful life has elapsed.
>
> An important part of any proof-testing program is to ensure a ready stock of spare components is kept on hand in the event proof-testing reveals a failed component. Proof testing is of little value if the failed component cannot be immediately repaired or replaced, and so these warehoused components should be configured (or be easily configurable) with the exact parameters necessary for immediate installation. A common tendency in business is to focus attention on the engineering and installation of process and control systems, but neglect to invest in the support materials and infrastructure to keep those systems in excellent condition. High-reliability systems have special needs, and this is one of them.
>
> ![[c175-070.webp|540]]
>
> 2656 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Methods of proof testing
>
> The most direct method of testing a critical system is to stimulate it to its range limits and observe its reaction. For a process transmitter, this sort of test usually takes the form of a full-range calibration check. For a controller, proof testing would consist of driving all input signals through their respective ranges in all combinations to check for the appropriate output response(s). For a final control element (such as a control valve), this requires full stroking of the element, coupled with physical leakage tests (or other assessments) to ensure the element is having the intended eﬀect on the process.
>
> An obvious challenge to proof testing is how to perform such comprehensive tests without disrupting the process in which it functions. Proof-testing an out-of-service instrument is a simple matter, but proof-testing an instrument installed in a working system is something else entirely. How can transmitters, controllers, and final control elements be manipulated through their entire operating ranges without actually disturbing (best case) or halting (worst case) the process? Even if all tests may be performed at the required intervals during shut-down periods, the tests are not as realistic as they could be with the process operating at typical pressures and temperatures. Proof-testing components during actual “run” conditions is the most realistic way to assess their readiness.
>
> One way to proof-test critical instruments with minimal impact to the continued operation of a process is to perform the tests on only some components, not all. For instance, it is a relatively simple matter to take a transmitter out of service in an operating process to check its response to stimuli: simply place the controller in manual mode and let a human operator control the process manually while an instrument technician tests the transmitter. While this strategy admittedly is not comprehensive, at least proof-testing some of the instruments is better than proof-testing none of them.
>
> Another method of proof-testing is to “test to shutdown:” choose a time when operations personnel plan on shutting the process down anyway, then use that time as an opportunity to proof-test one or more critical component(s) necessary for the system to run. This method enjoys the greatest degree of realism, while avoiding the inconvenience and expense of an unnecessary process interruption.
>
> Yet another method to perform proof tests on critical instrumentation is to accelerate the speed of the testing stimuli so that the final control elements will not react fully enough to actually disrupt the process, but yet will adequately assess the responsiveness of all (or most) of the components in question. The nuclear power industry sometimes uses this proof-test technique, by applying highspeed pulse signals to safety shutdown sensors in order to test the proper operation of shutdown logic, without actually shutting the reactor down. The test consists of injecting short-duration pulse signals at the sensor level, then monitoring the output of the shutdown logic to ensure consequent pulse signals are sent to the shutdown device(s). Various chemical and petroleum industries apply a similar proof-testing technique to safety valves called partial stroke testing, whereby the valve is stroked only part of its travel: enough to ensure the valve is capable of adequate motion without closing (or opening, depending on the valve function) enough to actually disrupt the process.
>
> Redundant systems oﬀer unique benefits and challenges to component proof-testing. The benefit of a redundant system in this regard is that any one redundant component may be removed from service for testing without any special action by operations personnel. Unlike a “simplex” system where removal of an instrument requires a human operator to manually take over control during the
>
> 32.4. HIGH-RELIABILITY SYSTEMS 2657 duration of the test, the “backup” components of a redundant system should do this automatically, theoretically making the test much easier to conduct. However, the challenge of doing this is the fact that the portion of the system responsible for ensuring seamless transition in the event of a failure is in fact a component liable to failure itself. The only way to test this component is to actually disable one (or more, in highly redundant configurations) of the redundant components to see whether or not the remaining component(s) perform their redundant roles. So, proof-testing a redundant system harbors no danger if all components of the system are good, but risks process disruption if there happens to be an undetected fault.
>
> Let us return to our triplicate level transmitter system once again to explore these concepts. Suppose we wished to perform a proof-test of the pressure-based level transmitter. Being one of three transmitters measuring liquid level in this vessel, we should be able to remove it from service with no preparation (other than notifying operations personnel of the test, and of the potential consequences) since the selector function should automatically de-select the disabled transmitter and continue measuring the process via the remaining two transmitters. If the proof-testing is successful, it proves not only that the transmitter works, but also that the selector function adequately performed its task in “backing up” the tested transmitter while it was removed. However, if the selector function happened to be failed when we disable the one level transmitter for proof-testing, the selected process level signal could register a faulty value instead of switching to the two remaining transmitters’ signals. This might disrupt the process, especially if the selected level signal went to a control loop or to an automatic shutdown system. We could, of course, proceed with the utmost caution by having operations personnel place the control system in “manual” mode while we remove that one transmitter from service, just in case the redundancy does not function as designed. Doing so, however, fails to fully test the system’s redundancy, since by placing the system in manual mode before the test we do not allow the redundant logic to fully function as it would be expected to in the event of an actual instrument failure.
>
> Regular proof-testing is an essential activity to realize optimum reliability for any critical system. However, in all proof-testing we are faced with a choice: either test the components to their fullest degree, in their normal operating modes, and risk (or perhaps guarantee) a process disruption; or perform a test that is less than comprehensive, but with less (or no) risk of process disruption. In the vast majority of cases, the latter option is chosen simply due to the costs associated with process disruption. Our challenge as instrumentation professionals is to formulate proof tests that are as comprehensive as possible while being the least disruptive to the process we are trying to regulate.
>
> 2658 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Instrument self-diagnostics
>
> One of the great advantages of digital electronic technology in industrial instrumentation is the inclusion of self-diagnostic ability in field instruments. A “smart” instrument containing its own microprocessor may be programmed to detect certain conditions known to indicate sensor failure or other problems, then signal the control system that something is wrong. Though self-diagnostics can never be perfectly eﬀective in that there will inevitably be cases of undetected faults and even false positives (declarations of a fault where none exists), the current state of aﬀairs is considerably better than the days of purely analog technology where instruments possessed little or no self-diagnostic capability.
>
> Digital field instruments have the ability to communicate self-diagnostic error messages to their host systems over the same “fieldbus” networks they use to communicate regular process data. FOUNDATION Fieldbus instruments in particular have extensive error-reporting capability, including a “status” variable associated with every process signal that propagates down through all function blocks responsible for control of the process. Detected faults are eﬃciently communicated throughout the information chain in the system when instruments have full digital communication ability.
>
> “Smart” instruments with self-diagnostic ability but limited to analog (e.g. 4-20 mA DC) signaling may also convey error information, just not as readily or as comprehensively as a fully digital instrument. The NAMUR recommendations for 4-20 mA signaling (NE-43) provide a means to do this:
>
> Signal level Fault condition Output ≤3.6 mA Sensing transducer failed low 3.6 mA < Output < 3.8 mA Sensing transducer failed (detected) low 3.8 mA ≤Output < 4.0 mA Measurement under-range 21.0 > Output ≥20.5 mA Measurement over-range Output ≥21.0 mA Sensing transducer failed high
>
> Proper interpretation of these special current ranges, of course, demands a receiver capable of accurate current measurement outside the standard 4-20 mA range. Many control systems with analog input capability are programmed to recognize the NAMUR error-indicating current levels.
>
> A challenge for any self-diagnostic system is how to check for faults in the “brain” of the unit itself: the microprocessor. If a failure occurs within the microprocessor of a “smart” instrument – the very component responsible for performing logic functions related to self-diagnostic testing – how would it be able to detect a fault in logic? The question is somewhat philosophical, equivalent to determining whether or not a neurologist is able to diagnose his or her own neurological problems.
>
> One simple method of detecting gross faults in a microprocessor system is known as a watchdog timer. The principle works like this: the microprocessor is programmed to output continuous a lowfrequency pulse signal, with an external circuit “watching” that pulse signal for any interruptions or freezing. If the microprocessor fails in any significant way, the pulse signal will either skip pulses or “freeze” in either the high or low state, thus indicating a microprocessor failure to the “watchdog” circuit.
>
> 32.4. HIGH-RELIABILITY SYSTEMS 2659
>
> One may construct a watchdog timer circuit using a pair of solid-state timing relays connected to the pulse output channel of the microprocessor device:
>
> ![[c175-071.webp|510]]
>
> Both the on-delay and oﬀ-delay timers receive the same pulse signal from the microprocessor, their inputs connected directly in parallel with the microprocessor’s pulse output. The oﬀ-delay timer immediately actuates upon receiving a “high” signal, and begins to time when the pulse signal goes “low.” The on-delay timer begins to time during a “high” signal, but immediately de-actuates whenever the pulse signal goes “low.” So long as the time settings for the on-delay and oﬀ-delay timer relays are greater than the “high” and “low” durations of the watchdog pulse signal, respectively, neither relay contact will open as long as the pulse signal continues in its regular pattern.
>
> When the microprocessor is behaving normally, outputting a regular watchdog pulse signal, the oﬀ-delay timer’s contact will hold in a closed state because it keeps getting energized with each “high” signal and never has enough time to drop out during each “low” signal. Likewise, the ondelay timer’s contact will remain in its normally closed state because it never has enough time to pick up during each “high” signal before being de-actuated with each “low” signal. Both timing relay contacts will be in a closed state when all is well.
>
> However, if the microprocessor’s pulse output signal happens to freeze in the “low” state (or skip a “high” pulse), the oﬀ-delay timer will de-actuate, opening its contact and signaling a fault. Conversely, if the microprocessor’s pulse signal happens to freeze in the “high” state (or skip a “low” pulse), the on-delay timer will actuate, opening its contact and signaling a fault. Either timing relay opening its contact signals an interruption or cessation of the watchdog pulse signal, indicating a serious microprocessor fault.
>
> 2660 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION

## 32.5 Overpressure protection devices

> [!sec]- Read 32.5
> Fluid pressure exerts force on any surface area it contacts, as described by the formula F = PA. One practical consequence of this fact is that process vessels and pipelines may catastrophically burst if subjected to excessive fluid pressure. If subjected to excessive vacuum, some vessels and piping may implode (collapse in on themselves). Not only do these potential failures pose operational problems, but they may also pose severe safety and environmental hazards, especially if the process fluid in question is toxic, flammable, or both.
>
> Special safety devices exist to help prevent such unfortunately events from occurring, among them being rupture disks, relief valves, and safety valves. The following subsections describe each of these protective devices and their intended operation. In a P&ID, rupture disks and relief valves are represented by the following symbols:
>
> ![[c175-072.webp|262]]
>
> A rupture disk acts like an electrical fuse for overpressure protection: when the burst pressure is exceeded, the disk ruptures to let fluids escape through it. Safety and relief valves work like self-resetting circuit breakers: they open to relieve pressure, then re-close to seal the process system once more.
>
> Two common causes of process overpressure are piping blockages and overheating caused by fires. Although it may sound ridiculous, a number of fatal industrial accidents have been caused by something as simple as shut block valves that should have been left open. When fluid cannot escape a process vessel, the pumping forces may exceed the burst rating of the vessel, causing catastrophic failure. Fires may also cause overpressure conditions, owing to the expansion of process fluids inside sealed vessels. Overpressure protection devices play a crucial role in such scenarios, venting process fluid so as to avoid bursting the vessel. It should be mentioned that these two causes of overpressure
>
> 32.5. OVERPRESSURE PROTECTION DEVICES 2661 may have vastly diﬀering protection requirements: the required flow rate of exiting fluid to safely limit pressure may be far greater in a “fire case” than it is for a “blockage case,” which means overpressure protection devices sized for the latter may be insuﬃcient to protect against the former.
>
> Overpressure protection device selection is a task restricted to the domain of process safety engineers. Instrument technicians may be involved in the installation and maintenance of overpressure protection devices, but only a qualified and licensed engineer should decide which specific device(s) to use for a particular process system.
>
> 2662 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> #### 32.5.1 Rupture disks
>
> One of the simplest forms of overpressure protection for process lines and vessels is a device known as a rupture disk. This is nothing more than a thin sheet of material (usually alloy steel) designed to rupture in the event of an overpressure condition. The amount of force applied to this thin metal sheet is given by the formula F = PA (force equals pressure times area). The thin metal sheet is designed to rupture at a certain threshold of force equivalent to the burst pressure (P = F A). Once the disk ruptures, the fluid vents through new-formed path, thus relieving pressure. Like an electrical fuse, a rupture disk is a one-time device which must be replaced after it has “blown.”
>
> A photograph of a small rupture disk (prior to being placed in service) appears here:
>
> ![[c175-073.webp|239]]
>
> The particular rupture disk shown here has a burst pressure of 30 PSI at a temperature of 130 oC. Temperature is an important factor in the rating of a rupture disk, as the physical strength of the thin metal rupture element changes with temperature. This metal disk is usually quite thin, usually in the order of 0.002 to 0.060 inches in thickness.
>
> Some modern rupture disks use a graphite rupture element instead of metal. Not only does graphite exhibit better corrosion resistance to process fluids than metal, but it also does not fatigue in the same way that metal will over time. Burst pressure for a graphite rupture disk, therefore, may be more consistent than with a metal disk. A significant disadvantage of graphite rupture disks, however, is their tendency to shatter upon bursting. Metal rupture disks merely tear, but a graphite rupture disk tends to break into small pieces which are then carried away by the exiting
>
> 32.5. OVERPRESSURE PROTECTION DEVICES 2663 fluid. These graphite shards may exit as shrapnel, or even lodge inside the mechanism of a valve if one is installed downstream of the rupture disk.
>
> #### 32.5.2 Direct-actuated safety and relief valves
>
> Pressure Relief Valves (PRVs) and Pressure Safety Valves (PSVs) are special types of valves designed to open up in order to relieve excess pressure from inside a process vessel or piping system. These valves are normally shut, opening only when suﬃcient fluid pressure develops across them to relieve that process fluid pressure and thereby protect the pipes and vessels upstream. Unlike regular control valves, PRVs and PSVs are actuated by the process fluid pressure itself rather than by some external pressure or force (e.g. pneumatic signal pressure, electrical motor or solenoid coil).
>
> While the terms “Relief Valve” and “Safety Valve” are sometimes interchanged, there is a distinct diﬀerence in operation between them. A relief valve opens in direct proportion to the amount of overpressure it experiences in the process piping. That is, a PRV will open slightly for slight overpressures, and open more for greater overpressures. Pressure Relief Valves are commonly used in liquid services. By contrast, a safety valve opens fully with a “snap action” whenever it experiences a suﬃcient overpressure condition, not closing until the process fluid pressure falls significantly below that “lift” pressure value. In other words, a PSV’s action is hysteretic32. Pressure Safety Valves are commonly used in gas and vapor services, such as compressed air systems and steam systems.
>
> Safety valves typically have two pressure ratings: the pressure value required to initially open (“lift”) the valve, and the pressure value required to reseat (close) the valve. The diﬀerence between these two pressure is called the blowdown pressure. A safety valve’s lift pressure will always exceed its reseat pressure, giving the valve a hysteretic behavior.
>
> ![[c175-074.webp|540]]
>
> 2664 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> This photograph shows a Varec pressure relief valve on an industrial hot water system, designed to release pressure to atmosphere if necessary to prevent damage to process pipes and vessels in the system:
>
> ![[c175-075.webp|282]]
>
> The vertical pipe is the atmospheric vent line, while the bottom flange of this PRV connects to the pressurized hot water line. A large spring inside the relief valve establishes the lift pressure.
>
> 32.5. OVERPRESSURE PROTECTION DEVICES 2665
>
> A miniature pressure relief valve manufactured by Nupro, cut away to show its internal components, appears in this next photograph. The pipe fittings on this valve are 1/4 inch NPT, to give a sense of scale:
>
> ![[c175-076.webp|450]]
>
> A close-up photograph shows the plug and seat inside this PRV, pointed to by the tip of a ball-point pen:
>
> ![[c175-077.webp|360]]
>
> 2666 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> A simple tension-adjusting mechanism on a spring establishes this valve’s lift pressure. The spring exerts a force on the stem to the right, pressing the plug against the face of the seat. A knob allows manual adjustment of spring tension, relating directly to lift pressure:
>
> ![[c175-078.webp|450]]
>
> The operation of this relief valve mechanism is quite simple: process fluid pressure entering the right-hand side fitting exerts force against the plug, which normally blocks passage of the fluid through to the side fitting. The area of the plug serves as a piston for the fluid pressure to push against, the amount of force predicted by the familiar force-pressure-area formula F = PA. If the fluid pressure exerts enough force on the plug’s end to lift it oﬀthe seat against the restraining force of the spring (on the left-hand side of the valve mechanism), the plug lifts and vents fluid pressure through the side port.
>
> It is worthy to note that most relief valve mechanisms work on the exact same principle of actuation: the valve’s plug serves as its own actuator. The pressure diﬀerence across this plug provides all the motive force necessary to actuate the valve. This simplicity translates to a high degree of reliability, a desirable quality in any safety-related system component.
>
> 32.5. OVERPRESSURE PROTECTION DEVICES 2667
>
> Another style of overpressure valve appears in this next photograph. Manufactured by the Groth corporation, this is a combination pressure/vacuum safety valve assembly for an underground tank, designed to vent excess pressure to atmosphere or introduce air to the tank in the event of excess vacuum forming inside:
>
> ![[c175-079.webp|450]]
>
> Even when buried, the threat of damage to the tank from overpressure is quite real. The extremely large surface area of the tank’s interior walls represents an incredible amount of force potential even with low gas pressures33. By limiting the amount of diﬀerential gas pressure which may exist between the inside and outside of the tank, the amount of stress applied to the tank walls by gas pressure or vacuum is correspondingly limited.
>
> Large storage tanks – whether above-ground or subterranean – are typically thin-wall for reasons of economics, and cannot withstand significant pressures or vacuums. An improperly vented storage tank may burst with only slight pressure inside, or collapse inwardly with only a slight vacuum inside. Combination pressure/vacuum safety valves such as this Groth model 1208 unit reduce the chances of either failure from happening.
>
> Of course, an alternative solution to this problem is to continuously vent the tank with an open vent pipe at the top. If the tank is always vented to atmosphere, it cannot build up either a pressure or a vacuum inside. However, continuous venting means vapors could escape from the tank if the liquid stored inside is volatile. Escaping vapors may constitute product loss and/or negative environmental impact, being a form of fugitive emission. In such cases it is prudent to vent the tank
>
> ![[c175-080.webp|540]]
>
> 2668 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION with an automatic valve such as this only when needed to prevent pressure-induced stress on the tank walls.
>
> An illustration shows the interior construction of this safety valve:
>
> ![[c175-081.webp|483]]
>
> Like the miniature Nupro relief valve previously shown, the trim of this Groth safety valve acts as its own actuator: process gas pressure directly forces the vent plug oﬀits seat, while process gas vacuum forces the vacuum plug oﬀits seat. The lift pressure and vacuum ratings of the Groth valve are quite low, and so no spring is used to provide restraining force to the plugs. Rather, the weight of the plugs themselves holds them down on their seats against the force of the process gas.
>
> 32.5. OVERPRESSURE PROTECTION DEVICES 2669
>
> This set of illustrations shows a pressure/vacuum safety valve in both modes of operation:
>
> ![[c175-082.webp|227]]
>
> ![[c175-083.webp|227]]
>
> In each mode, the respective disk lifts up against the force of its own weight to allow gases to flow through the valve. If a greater lift pressure (or lift vacuum) rating is desired, precise weights may be fixed to the top of either disk. Greater weights equate to greater pressures, following the familiar equation P = F
>
> A, where F is the force of gravity acting on the disk and weight(s) and A is the area of the disk.
>
> For example, suppose the disk in one of these safety valves weighs 8 pounds and has a diameter of 9 inches. The surface area for a circular disk nine inches in diameter is 63.62 square inches (A = πr2), making the lift pressure equal to 0.126 PSI (P = F
>
> A). Such low pressures are often expressed in units other than PSI in order to make the numbers more manageable. The lift pressure of 0.126 PSI for this safety valve might alternatively be described as 3.48 inches water column or 0.867 kPa.
>
> A close inspection of this valve design also provides clues as to why it is technically a safety valve rather than a relief valve. Recall that the distinction between these two types of overpressureprotection valves was that a relief valve opens proportionally to the experienced overpressure, while a safety valve behaves in a “snap” action manner34, opening at the lift pressure and not closing again until a (lower) re-seating pressure is achieved.
>
> The “secret” to achieving this snap-action behavior characteristic of safety valves is to design the valve’s plug in such a way that it presents a larger surface area for the escaping process fluid to act upon once open than it does when closed. This way, less pressure is needed to hold the valve open than to initially lift it from a closed condition.
>
> 2670 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Examining the pressure-relief mechanism of the Groth valve design closer, we see how the plug’s diameter exceeds that of the seating area, with a “lip” extending down. This wide plug, combined with the lip forms an eﬀective surface area when the plug is lifted that is larger than that exposed to the process pressure when the plug is seated. Thus, the process fluid finds it “easier” to hold the plug open than to initially lift it oﬀthe seat. This translates into a reseating pressure that is less than the lift pressure, and a corresponding “snap action” when the valve initially lifts oﬀthe seat.
>
> ![[c175-084.webp|232]]
>
> ![[c175-085.webp|232]]
>
> The extra area on the plug’s lower surface enclosed by the lip (i.e. the holding area minus the lifting area) is sometimes referred to as a huddling chamber. The size of this “huddling chamber” and the length of the lip establishes the degree of hysteresis (blowdown) in the safety valve’s behavior.
>
> A certain class of overpressure valve called a safety relief valve is designed with an adjustable “blowdown ring” to allow variations in the huddling chamber’s geometry. Essentially, the blowdown ring acts as an inner lip on the valve seat to complement the outer lip on the plug. Adjusting this inner lip farther away from the plug allows more process fluid to escape laterally without touching the plug, thereby minimizing the eﬀect of the huddling chamber and making the valve behave as a simple relief valve with no snap-action. Adjusting the blowdown ring closer to the plug forces the escaping fluid to travel toward the plug’s face before reversing direction past the outer lip, making the huddling chamber more eﬀective and therefore providing snap-action behavior. This adjustability allows the safety relief valve to act as a simple relief valve (i.e. opening proportional to overpressure) or as a safety valve (snap action) with varying amounts of blowdown (Pblowdown = Plift −Preseat) as determined by the user. This blowdown ring’s position is typically locked into place with a seal to discourage tampering once the valve is installed in the process.
>
> 32.5. OVERPRESSURE PROTECTION DEVICES 2671
>
> This next photograph shows a cutaway of a safety relief valve manufactured by Crosby, mounted on a cart for instructional use at Bellingham Technical College:
>
> ![[c175-086.webp|310]]
>
> The adjusting bolt marked by the letter “A” at the top of the valve determines the lift pressure setting, by adjusting the amount of pre-load on the spring. Like the Nupro and Groth valves shown previously, the Crosby valve’s plug serves as its own actuator, the actuating force being a function of diﬀerential pressure across the valve and plug/seat area (F = PA).
>
> The toothed gear-like component directly left of the letter “J” is called a guide ring, and it functions as a blowdown adjustment. This ring forms a “lip” around the valve seat’s edge much like the lip shown in the Groth valve diagrams. If the guide ring is turned to set it at a lower position (extending further past the seat), the volume of the huddling chamber increases, thereby increasing the blowdown value (i.e. keeping the valve open longer than it would be otherwise as the pressure falls).
>
> 2672 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> An interesting combination of overpressure-protection technologies sometimes seen in industry are rupture disks combined with safety valves. Placing a rupture disk before a safety valve provides the benefits of ensuring zero leakage during normal operation as well as isolating the safety valve from potentially corrosive eﬀects of the process fluid:
>
> ![[c175-087.webp|159]]
>
> Potential problems with this strategy include the possibility of accumulating vapor pressure between the rupture disk and the safety valve (thereby increasing the eﬀective burst pressure of the disk), and also the possibility of rupture disk shards becoming lodged in the safety valve mechanism, restricting flow and/or preventing re-closure.
>
> 32.5. OVERPRESSURE PROTECTION DEVICES 2673
>
> #### 32.5.3 Pilot-operated safety and relief valves
>
> While many safety and relief valves actuate by the direct action of the process fluid forcing against the valve plug mechanism, others are more sophisticated in design, relying on a secondary pressuresensing mechanism to trigger and direct fluid pressure to the main valve assembly to actuate it. This pressure-sensing mechanism is called a pilot, and usually features a widely-adjustable range to give the overall valve assembly a larger variety of applications.
>
> In a pilot-operated overpressure-protection valve, the “lift” pressure value is established by a spring adjustment in the pilot mechanism rather than by an adjustment made to the main valve mechanism. A photograph35 of a pilot-operated pressure relief valve used on a liquid petroleum pipeline appears here:
>
> ![[c175-088.webp|359]]
>
> The relief valve mechanism itself is the white-painted flanged valve found in the center-right region of the photograph (RV-1919). This particular relief valve happens to be a Fisher model 760 with 8-inch, ANSI 300# flanges. The actuating pilot mechanism is the small unit connected to the relief valve body via stainless-steel tubing. When this pilot senses fluid pressure in the pipeline exceeding the lift pressure, it switches fluid pressure to the piston actuating mechanism of the main relief valve, opening it to relieve fluid pressure from the pipeline. Thus, the lift pressure value for the relief valve is set within the pilot rather than within the main valve mechanism. Altering this lift pressure setting is a matter of adjusting spring tension within the pilot mechanism, and/or replacing components within the pilot mechanism.
>
> ![[c175-089.webp|540]]
>
> 2674 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION

## 32.6 Safety Instrumented Functions and Systems

> [!sec]- Read 32.6
> A Safety Instrumented Function, or SIF, is one or more components designed to execute a specific safety-related task in the event of a specific dangerous condition. The over-temperature shutdown switch inside a clothes dryer or an electric water heater is a simple, domestic example of an SIF, shutting oﬀthe source of energy to the appliance in the event of a detected over-temperature condition. Safety Instrumented Functions are alternatively referred to as Instrument Protective Functions, or IPFs.
>
> A Safety Instrumented System, or SIS, is a collection of SIFs designed to bring an industrial process to a safe condition in the event of any dangerous detected conditions. Also known as Emergency Shutdown (ESD) or Protective Instrument Systems (PIS), these systems serve as an additional “layer” of protection against process equipment damage, adverse environmental impact, and/or human injury beyond the protection normally oﬀered by a properly operating regulatory control system. Like all automatic control systems, an SIS consists of three basic sections: (1) Sensor(s) to detect a dangerous condition, (2) Controller to decide when to shut down the process, and (3) Final control element(s) to actually perform the shutdown action necessary to bring the process to a safe condition. Sensors may consist of process switches and/or transmitters separate from the regulatory control system. The controller for an SIS is usually called a logic solver, and is also separate from the regular control system. The final control elements for an SIS may be special on/oﬀvalves (often called “chopper” valves) or override solenoids used to force the normal control valve into a shutdown state.
>
> Some industries, such as chemical processing and nuclear power, have extensively employed safety instrumented systems for many decades. Likewise, automatic shutdown controls have been standard on steam boilers and combustion furnaces for years. The increasing capability of modern instrumentation, coupled with the realization of enormous costs (both social and fiscal) resulting from industrial disasters has pushed safety instrumentation to new levels of sophistication and new breadths of application. It is the purpose of this section to explore some common safety instrumented system concepts as well as some specific industrial applications.
>
> One of the challenges inherent to safety instrumented system design is to balance the goal of maximum safety against the goal of maximum economy. If an industrial manufacturing facility is equipped with enough sensors and layered safety shutdown systems to virtually ensure no unsafe condition will ever prevail, that same facility will be plagued by “false alarm” and “spurious trip” events36 where the safety systems malfunction in a manner detrimental to the profitable operation of the facility. In other words, a process system designed with an emphasis on automatic shut-down will probably shut down more frequently than it actually needs to. While the avoidance of unsafe process conditions is obviously a noble goal, it cannot come at the expense of economically practical operation or else there will be no reason for the facility to exist at all37. A safety system must fulfill
>
> ![[c175-090.webp|540]]
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2675 its intended protective function, but not at the expense of compromising the intended purpose of the facility.
>
> This tension is understood well within the electric power generation and distribution industries. Faults in high-voltage electrical lines can be very dangerous, as well as destructive to electrical equipment. For this reason, special protective devices are placed within power systems to monitor conditions and halt the flow of electricity if those conditions become threatening. However, the very presence of these devices means it is possible for power to accidently shut oﬀ, causing unnecessary power outages for customers. In the electrical industry, the word “dependability” refers to the probability that the protective systems will cut power when required. By contrast, the word “security” is used in the electrical industry to refer to the avoidance of unnecessary outages. We will apply these terms to general process systems.
>
> To illustrate the tension between dependability and security in a fluid process system, we may analyze a double-block shutoﬀvalve38 system for a petroleum pipeline:
>
> ![[c175-091.webp|494]]
>
> The safety function of these block valves is, of course, to shut oﬀflow from the petroleum source to the distribution pipeline in the event that the pipeline suﬀers a leak or rupture. Having two block valves in “series” adds an additional layer of safety, in that only one of the block valves need shut to fulfill the safety (dependability) function. Note the use of two diﬀerent valve actuator technologies: one electric (motor) and the other a piston (either pneumatic or hydraulically actuated). This diversity of actuator technologies helps avoid common-cause failures, helping to ensure both valves will not simultaneously fail due to a single cause.
>
> However, the typical operation of the pipeline demands both block valves be open in order for petroleum to flow through it. The presence of redundant (dual) block valves, while increasing safety, decreases security for the pipeline. If either of the two block valves happened to fail shut when there was no need to shut oﬀthe pipeline, flow through the pipeline would needlessly halt. Having two series-plumbed block valves instead of one block valve increases the probability of unnecessary pipeline shutdowns.
>
> ![[c175-092.webp|540]]
>
> 2676 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> A precise notation useful for specifying dependability and security in redundant systems compares the number of redundant elements necessary to achieve the desired result compared to the total number of redundant elements. If the desired result for our double-block valve array is to shut down the pipeline in the event of a detected leak or rupture, we would say the system is one out of two (1oo2) redundant for dependability. In other words, only one out of the two redundant valves needs to function properly (shut oﬀ) in order to bring the pipeline to a safe condition. If the desired result is to allow flow through the pipeline when the pipeline is leak-free, we would say the system is two out of two (2oo2) redundant for security. This means both of the two block valves need to function properly (open up) in order to allow petroleum to flow through the pipeline.
>
> This numerical notation showing the number of essential elements versus number of total elements is often referred to as MooN (“M out of N”) notation, or sometimes as NooM (“N out of M”) notation39. When discussing safety instrumented systems, the ISA standard 84 defines redundancy in terms of the number of agreeing channels necessary to perform the safety (shutdown) function – in other words, the ISA’s usage of “MooN” notation implies dependability, rather than security.
>
> A complementary method of quantifying dependability and security for redundant systems is to label in terms of how many element failures the system may sustain while still achieving the desired result. For this series set of double block valves, the safety (shutdown) function has a fault tolerance of one (1), since one of the valves may fail to shut when called upon but the other valve remains suﬃcient in itself to shut oﬀthe flow of petroleum to the pipeline. The normal operation of the system, however, has a fault tolerance of zero (0). Both block valves must open up when called upon in order to establish flow through the pipeline.
>
> ![[c175-093.webp|539]]
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2677
>
> It should be clearly evident that a series set of block valves emphasizes dependability (the ability to shut oﬀflow through the pipeline when needed) at the expense of security (the ability to allow normal flow through the pipeline when there is no leak). We may now analyze a parallel block valve scheme to compare its redundant characteristics:
>
> ![[c175-094.webp|82]]
>
> ![[c175-095.webp|483]]
>
> In this system, the safety (dependability) redundancy function is 2oo2, since both block valves would have to shut oﬀin order to bring the pipeline to a safe condition in the event of a detected pipeline leak. However, security would be 1oo2, since only one of the two valves would have to open up in order to establish flow through the pipeline. Thus, a parallel block valve array emphasizes production (the ability to allow flow through the pipeline) over safety (the ability to shut oﬀflow through the pipeline).
>
> Another way to express the redundant behavior of the parallel block valve array is to say that the safety function has a fault tolerance of zero (0), while the production function has a fault tolerance of one (1).
>
> 2678 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> One way to avoid compromises between dependability and security is to increase the number of redundant components, forming arrays of greater complexity. Consider this quadruple block valve array, designed to serve the same function on a petroleum pipeline:
>
> ![[c175-096.webp|184]]
>
> ![[c175-097.webp|528]]
>
> In order to fulfill its safety function of shutting oﬀthe flow of petroleum to the pipeline, both parallel pipe “branches” must be shut oﬀ. At first, this might seem to indicate a two-out-of-four (2oo4) dependability, because all we would need is for one valve in each branch (two valves total) out of the four valves to shut oﬀin order to shut oﬀflow to the pipeline. We must remember, however, that we do not have the luxury of assuming idealized faults. If only two of the four valves function properly in shutting oﬀ, they just might happen to be two valves in the same branch, in which case two valves properly functioning is not enough to guarantee a safe pipeline condition. Thus, this redundant system actually exhibits three-out-of-four (3oo4) dependability (i.e. it has a safety fault tolerance of one), because we need three out of the four block valves to properly shut oﬀin order to guarantee a safe pipeline condition.
>
> Analyzing this quadruple block valve array for security, we see that three out of the four valves need to function properly (open up) in order to guarantee flow to the pipeline. Once again, it may appear at first as though all we need are two of the four valves to open up in order to establish flow to the pipeline, but this will not be enough if those two valves happen to be in diﬀerent parallel branches. So, this system exhibits three-out-of-four (3oo4) security (i.e. it has an production fault tolerance of one).
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2679
>
> #### 32.6.1 SIS sensors
>
> Perhaps the simplest form of sensor providing process information for a safety instrumented function is a process switch. Examples of process switches include temperature switches, pressure switches, level switches, and flow switches40. SIS sensors must be properly calibrated and configured to indicate the presence of a dangerous condition. They must be separate and distinct from the sensors used for regulatory control, in order to ensure a level of safety protection beyond that of the basic process control system.
>
> Referring to the clothes dryer and domestic water heater over-temperature shutdown switches, these high-temperature shutdown sensors are distinctly separate from the regulatory (temperaturecontrolling) sensors used to maintain the appliance’s temperature at setpoint. As such, they should only ever spring into action in the event of a high-temperature failure of the basic control system. That is, the over-temperature safety switch on a clothes dryer or a water heater should only ever reach its high-temperature limit if the normal temperature control system of the appliance fails to do its job of regulating temperature to normal levels.
>
> Industrial Safety Instrumented Systems (SIS) always use dedicated transmitters and/or process switches to detect abnormal process conditions. As a rule, one should always use independent sensors for safety shutdown, and never rely on the regulatory control sensor(s) for safety functions. In the electric power industry we see this same segregation of functions: separate instrument transformers (PTs and CTs) are used to sense line voltage and line current for metering and control (regulatory) versus for protective relay (safety shutdown) equipment. It would be foolish to depend on one sensor for both functions. We see this general rule applied even in home appliances such as electric water heaters: the safety shutdown temperature switch is a separate component from the thermostat switch used to regulate water temperature. This way, a failure in the regulatory sensor does not compromise the integrity of the safety function.
>
> A modern trend in safety instrumented systems is to use continuous process transmitters rather than discrete process switches to detect dangerous process conditions. Any process transmitter – analog or digital – may be used as a safety shutdown sensor if its signal is compared against a “trip” limit value by a comparator relay or function block. This comparator function provides an on-or-oﬀ (discrete) output based on the transmitter’s signal value relative to the trip point.
>
> 2680 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> A simplified example of a continuous transmitter used as a discrete alarm and trip device is shown here, where analog comparators generate discrete “trip” and “alarm” signals based on the measured value of liquid in a vessel. Note the necessity of two level switches on the other side of the vessel to perform the same dual alarm and trip functions:
>
> ![[c175-098.webp|239]]
>
> ![[c175-099.webp|260]]
>
> Benefits to using a continuous transmitter instead of discrete switches include the ability to easily change the alarm or trip value, and better diagnostic capability. The latter point is not as obvious as the former, and deserves more explanation. A transmitter continuously measuring liquid level will produce an output signal that varies over time with the measured process variable. A “healthy” transmitter should therefore exhibit a continuously changing output signal, proportional to the degree of change in the process. Discrete process switches, in contrast to transmitters, provide no indication of “healthy” operation. The only time a process switch should ever change states is when its trip limit is reached, which in the case of a safety shutdown sensor indicates a dangerous (rare) condition. A process switch showing a “normal” process variable may indeed be functional and indicating properly, but it might also be failed and incapable of registering a dangerous condition should one arise – there is no way to tell by monitoring its un-changing status. The continuously varying output of a process transmitter therefore serves as an indicator41 of proper function.
>
> ![[c175-100.webp|540]]
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2681
>
> In applications where Safety Instrumented Function (SIF) reliability is paramount, redundant transmitters may be installed to yield additional reliability. The following photograph shows tripleredundant transmitters measuring liquid flow by sensing diﬀerential pressure dropped across an orifice plate:
>
> ![[c175-101.webp|299]]
>
> A single orifice plate develops the pressure drop, with the three diﬀerential pressure transmitters “tubed” in parallel with each other, all the “high” side ports connected together through common42 impulse tubing and all the “low” side ports connected together through common impulse tubing. These particular transmitters happen to be FOUNDATION Fieldbus rather than 4-20 mA analog electronic. The yellow instrument tray cable (ITC) used to connect each transmitter to a segment coupling device may be clearly seen in this photograph.
>
> ![[c175-102.webp|540]]
>
> 2682 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> The “trick” to using redundant transmitters is to have the system self-determine what the actual process value is in the event one or more of the redundant transmitters disagree with each other. Voting is the name given to this important function, and it often takes the form of signal selector functions:
>
> ![[c175-103.webp|435]]
>
> Multiple selection criteria are typically oﬀered by “voting” modules, including high, low, average, and median. A “high” select voter would be suitable for applications where the dangerous condition is a large measured value, the voting module selecting the highest-valued transmitter signal in an eﬀort to err on the side of safety. This would represent a 1oo3 safety redundancy (since only one transmitter out of the three would have to register beyond the high trip level in order to initiate the shutdown). A “low” select voter would, of course, be suitable for any application where the dangerous condition is a small measured value (once again providing a 1oo3 safety redundancy).
>
> The “average” selection function merely calculates and outputs the mathematical average of all transmitter signals – a strategy prone to problems if one of the redundant transmitters happens to fail in the “safe” direction (thus skewing the average value away from the “dangerous” direction and thereby possibly causing the system to respond to an actual dangerous condition later than it should).
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2683
>
> The median select criterion is very useful in safety systems because it eﬀectively ignores any measurements deviating substantially from the others. Median selector functions may be constructed of high- and low-select function blocks in either of the following43 manners:
>
> ![[c175-104.webp|213]]
>
> ![[c175-105.webp|79]]
>
> ![[c175-106.webp|79]]
>
> Three transmitters filtered through a median select function eﬀectively provide a 2oo3 safety redundancy, since just a single transmitter registering a value beyond the safety trip point would be ignored by the voting function. Two or more transmitters would have to register values past the trip point in order to initiate a shutdown.
>
> It should be stressed that redundant transmitter strategies are only eﬀective if the transmitters all sense the exact same process variable, and if their failure modes are independent (i.e. no commoncause failure modes exist). If, for example, a set of redundant transmitters are attached to the
>
> ![[c175-107.webp|540]]
>
> 2684 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION process at diﬀerent points such that they may legitimately sense diﬀerent measurement values, the eﬀectiveness of their redundancy will be compromised. Similarly, if a set of redundant transmitters are susceptible to failure from a shared condition (e.g. multiple liquid level transmitters that may be fooled by changes in process fluid density), then reliability will suﬀer.
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2685
>
> #### 32.6.2 SIS controllers (logic solvers)
>
> Control hardware for safety instrumented functions should be separate from the control hardware used to regulate the process, if only for the simple reason that the SIF exists to bring the process to a safe state in the event of any unsafe condition arising, including dangerous failure of the basic regulatory controls. If a single piece of control hardware served the dual purposes of regulation and shutdown, a failure within that hardware resulting in loss of regulation (normal control) would not be protected because the safety function would be disabled by the same fault.
>
> Safety controls are usually discrete with regard to their output signals. When a process needs to be shut down for safety reasons, the steps to implement the shutdown often take the form of opening and closing certain valves fully rather than partially. This sort of all-or-nothing control action is most easily implemented in the form of discrete signals triggering solenoid valves or electric motor actuators. A digital controller specially designed for and tasked with the execution of safety instrumented functions is usually called a logic solver, or sometimes a safety PLC, in recognition of this discrete-output nature.
>
> A photograph of a “safety PLC” used as an SIS in an oil refinery processing unit is shown here, the controller being a Siemens “Quadlog” model:
>
> ![[c175-108.webp|269]]
>
> 2686 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Some logic solvers such as the Siemens Quadlog are adaptations of standard control systems (in the case of the Quadlog, its standard counterpart is called APACS). In the United States, where Rockwell’s Allen-Bradley line of programmable logic controllers holds the dominant share of the PLC market, a version of the ControlLogix 5000 series called GuardLogix is manufactured specifically for safety system applications. Not only are there diﬀerences in hardware between standard and safety controllers (e.g. redundant processors), but some of the programming instructions are unique to these safety-oriented controllers as well.
>
> An example of a safety-specific programming instruction is the GuardLogix DCSRT instruction, which compares two redundant input channels for agreement before activating a “start” bit which may be used to start some equipment function such as an electric motor:
>
> ![[c175-109.webp|387]]
>
> In this case, the DCSRT instruction looks for two discrete inputs to be in the correct complementary states (Channel A = 1 and Channel B = 0) before allowing a motor to start. These states must not conflict for a time-span longer than 50 milliseconds, or else the DCSRT instruction will set a “Fault Present” (FP) bit. As you can see, the form-C pushbutton contacts are wired to two discrete inputs on the GuardLogix PLC, giving the PLC dual (complementary) indication of the switch status.
>
> For specialized and highly critical applications, dedicated safety controllers exist which share no
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2687 legacy with standard control platforms. Triconex and ICS-Triplex are two such manufacturers, producing triple-modular redundant (TMR) control systems implementing 2oo3 voting at the hardware level, with redundant signal conditioning I/O circuits, redundant processors, and redundant communication channels between all components. The nuclear power industry boasts a wide array of application-specific digital control systems, with triple (or greater!) component redundancy for extreme reliability. An example of this is Toshiba’s TOSMAP system for boilingwater nuclear power reactors, the digital controller and electro-hydraulic steam turbine valve actuator subsystem having a stated MTBF44 of over 1000 years!
>
> #### 32.6.3 SIS final control elements
>
> When a dangerous condition in a volatile process is sensed by process transmitters (or process switches), triggering a shutdown response from the logic solver, the final control elements must move with decisive and swift action. Such positive response may be obtained from a standard regulatory control valve (such as a globe-type throttling valve), but for more critical applications a rotary ball or plug valve may be more suitable. If the valve in question is used for safety shutdown purposes only and not regulation, it is often referred to as a chopper valve for its ability to “chop” (shut oﬀquickly and securely) the process fluid flow. A more formal term for this is an Emergency Isolation Valve, or EIV.
>
> Some process applications may tolerate the over-loading of both control and safety functions in a single valve, using the valve to regulate fluid flow during normal operation and fully stroke (either open or closed depending on the application) during a shutdown condition. A common method of achieving this dual functionality is to install a solenoid valve in-line with the actuating air pressure line, such that the valve’s normal pneumatic signal may be interrupted at any moment, immediately driving the valve to a fail-safe position at the command of a discrete “trip” signal.
>
> ![[c175-110.webp|540]]
>
> 2688 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Such a “trip” solenoid (sometimes referred to as a dump solenoid, because it “dumps” all air pressure stored in the actuating mechanism) is shown here, connected to a fail-closed (air-to-open) control valve:
>
> ![[c175-111.webp|250]]
>
> Compressed air passes through the solenoid valve from the I/P transducer to the valve’s pneumatic diaphragm actuator when energized, the letter “E” and arrow showing this path in the diagram. When de-energized, the solenoid valve blocks air pressure coming from the I/P and vents all air pressure from the valve’s actuating diaphragm as shown by the letter “D” and arrow. Venting all actuating air pressure from a fail-closed valve will cause the valve to fail closed, obviously.
>
> If we wished to have the valve fail open on demand, we could use the exact same solenoid and instrument air plumbing, but swap the fail-closed control valve for a fail-open control valve. When energized (regular operation), the solenoid would pass variable air pressure from the I/P transducer to the valve actuator so it could serve its regulating purpose. When de-energized, the solenoid would force the valve to the fully-open position by “dumping” all air pressure from the actuator.
>
> For applications where it is safer to lock the control valve in its last position than to have it fail either fully closed or fully open, we might elect to use a solenoid valve in a diﬀerent manner:
>
> ![[c175-112.webp|250]]
>
> Here, de-energization of the solenoid valve causes the I/P transducer’s air pressure output to vent, while trapping and holding all air pressure inside the actuator at the trip time. Regardless of the valve’s “natural” fail-safe state, this system forces the valve to lock position45 until the solenoid is re-energized.
>
> ![[c175-113.webp|539]]
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2689
>
> An example of a trip solenoid installed on a control valve appears in the following photograph. This valve also happens to have a hand jack wheel installed in the actuating mechanism, allowing a human operator to manually override the valve position by forcing it closed (or open) when the hand wheel is turned suﬃciently:
>
> ![[c175-114.webp|238]]
>
> Of all the components of a Safety Instrumented System (SIS), the final control elements (valves) are generally the least reliable, contributing most towards the system’s probability of failure on demand (PFD). Sensors generally come in at second place in their contribution toward unreliability, and logic solvers a distant third place. Redundancy may be applied to control elements by creating valve networks where the failure of a single valve does not cause the system as a whole to fail. Unfortunately, this approach is extremely expensive, as valves have both high capital and high maintenance costs compared to SIS sensors and logic solvers.
>
> A less expensive approach than redundancy to increasing safety valve reliability is to perform regular proof tests of their operation. This is commonly referred to in the industry as partial stroke testing. Rather than proof-test each safety valve to its full travel, which would interrupt normal process operations, the valve is commanded to move only part of its full travel. If the valve responds well to this “partial stroke” test, there is a high probability that it is able to move all the way, thus fulfilling the basic requirements of a proof test without actually shutting the process down46.
>
> ![[c175-115.webp|540]]
>
> 2690 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> #### 32.6.4 Safety Integrity Levels
>
> A common way of ranking the dependability of a Safety Instrumented Function (SIF) is to use a simple numerical scale from one to four, with four being extremely dependable and one being only moderately dependable:
>
> SIL number Required Safety Probability of Failure Availability (RSA) on Demand (PFD) 1 90% to 99% 0.1 to 0.01 2 99% to 99.9% 0.01 to 0.001 3 99.9% to 99.99% 0.001 to 0.0001 4 99.99% to 99.999% 0.0001 to 0.00001
>
> The Required Safety Availability (RSA) value is synonymous with dependability: the probability47 that a Safety Instrumented Function will perform its duty when faced with a dangerous process condition. Conversely, the Probability of Failure on Demand (PFD) is synonymous with undependability: the mathematical complement of RSA (PFD = 1 −RSA), expressing the probability that the SIF will fail to perform as needed, when needed.
>
> Conveniently, the SIL number matches the minimum number of “nines” in the Required Safety Availability (RSA) value. For instance, a safety instrumented function with a Probability of Failure on Demand (PFD) of 0.00073, will have an RSA value of 99.927%, which equates to a SIL 3 rating.
>
> It is important to understand what SIL is, and what SIL is not. The SIL rating refers to the reliability of a safety function, not to individual components of a system nor to the entire process itself. An overpressure protection system on a chemical reactor process with a SIL rating of 2, for example, has a Probability of Failure on Demand between 0.01 and 0.001 for the specific shutdown function as a whole. This PFD value incorporates failure probabilities of the sensor(s), logic solver, final control element(s), and the process piping including the reactor vessel itself plus any relief valves and other auxiliary equipment. If there arises a need to improve the PFD of this reactor’s overpressure protection, safety engineers have a variety of options at their disposal for doing so. The safety instruments themselves might be upgraded, a diﬀerent redundancy strategy implemented, preventive maintenance schedules increased in frequency, or even process equipment changed to make an overpressure event less likely.
>
> SIL ratings do not apply to an entire process. It is quite possible that the chemical reactor mentioned in the previous paragraph with an overpressure protection system SIL rating of 3 might have an overtemperature protection system SIL rating of only 2, due to diﬀerences in how the two diﬀerent safety systems function.
>
> Adding to this confusion is the fact that many instrument manufacturers rate their products as approved for use in certain SIL-rated applications. It is easy to misunderstand these claims, thinking that a safety instrumented function will be rated at some SIL value simply because instruments rated for that SIL value are used to implement it. In reality, the SIL value of any safety function is a much more complex determination. It is possible, for instance, to purchase and install a pressure transmitter rated for use in SIL 2 applications, and have the safety function as a whole be less than
>
> ![[c175-116.webp|539]]
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2691
>
> 99% reliable (PFD greater than 0.01, or a SIL level no greater than 1) due to the eﬀect of Lusser’s Law 48.
>
> As with so many other complex calculations in instrumentation engineering, there exist software packages with all the necessary formulae pre-programmed for engineers and technicians alike to use for calculating SIL ratings of safety instrumented functions. These software tools not only factor in the inherent reliability ratings of diﬀerent system components, but also correct for preventive maintenance schedules and proof testing intervals so the user may determine the proper maintenance attention required to achieve a given SIL rating.
>
> ![[c175-117.webp|540]]
>
> 2692 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> #### 32.6.5 SIS example: burner management systems
>
> One “classic” example of an industrial automatic shutdown system is a Burner Management System (or BMS) designed to monitor the operation of a combustion burner and shut oﬀthe fuel supply in the event of a dangerous condition. Sometimes referred to as flame safety systems, these systems watch for such potentially dangerous conditions as low fuel pressure, high fuel pressure, and loss of flame. Other dangerous conditions related to the process being heated (such as low water level for a steam boiler) may be included as additional trip conditions.
>
> The safety shutdown action of a burner management system is to halt the flow of fuel to the burner in the event of any hazardous detected condition. The final control element is therefore one or more shutoﬀvalves (and sometimes a vent valve in addition) to positively stop fuel flow to the burner.
>
> A typical ultraviolet flame sensor appears in this photograph:
>
> ![[c175-118.webp|360]]
>
> This flame sensor is sensitive to ultraviolet light only, not to visible or infrared light. The reason for this specific sensitivity is to ensure the sensor will not be “fooled” by the visible or infrared glow of hot surfaces inside the firebox if ever the flame goes out unexpectedly. Since ultraviolet light is emitted only by an active gas-fueled flame, the sensor acts as a true flame detector, and not a heat detector.
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2693
>
> One of the more popular models of fuel gas safety shutoﬀvalve used in the United States for burner management systems is shown here, manufactured by Maxon:
>
> ![[c175-119.webp|450]]
>
> This particular model of shutoﬀvalve has a viewing window on it where a metal tag linked to the valve mechanism marked “Open” (in red) or “Shut” (in black) positively indicates the valve’s mechanical status. Like most safety shutoﬀvalves on burner systems, this valve is electrically actuated, and will automatically close by spring tension in the event of a power loss.
>
> 2694 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> Another safety shutoﬀvalve, this one manufactured by ITT, is shown here:
>
> ![[c175-120.webp|419]]
>
> Close inspection of the nameplate on this ITT safety valve reveals several important details. Like the Maxon safety valve, it is electrically actuated, with a “holding” current indicated as 0.14 amps at 120 volts AC. Inside the valve is an “auxiliary” switch designed to actuate when the valve has mechanically reached the full “open” position. An additional switch, labeled valve seal overtravel interlock, indicates when the valve has securely reached the full “shut” position. This “valve seal” switch generates a proof of closure signal used in burner management systems to verify a safe shutdown condition of the fuel line. Both switches are rated to carry 15 amps of current at 120
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2695
>
> VAC, which is important when designing the electrical details of the system to ensure the switch will not be tasked with too much current.
>
> A simple P&ID for a gas-fired combustion burner system is shown here. The piping and valving shown is typical for a single burner. Multiple-burner systems are often equipped with individual shutoﬀvalve manifolds and individual fuel pressure limit switches. Each burner, if multiple exist in the same furnace, must be equipped with its own flame sensor:
>
> ![[c175-121.webp|513]]
>
> Note the use of double-block and bleed shutdown valves to positively isolate the fuel gas supply from the burner in the event of an emergency shutdown. The two block valves are specially designed for the purpose (such as the Maxon and ITT safety valves previously shown), while the bleed valve is often nothing more than an ordinary electric solenoid valve.
>
> Most burner management systems are charged with a dual role: both to manage the safe shutdown of a burner in the event of a hazardous condition, and the safe start-up of a burner in normal conditions. Start-up of a large industrial burner system usually includes a lengthy purge time prior to ignition where the combustion air damper is left wide-open and the blower running for several minutes to positively purge the firebox of any residual fuel vapors. After the purge time, the burner management system will ignite the burner (or sometimes ignite a smaller burner called the pilot, which in turn will light the main burner). A burner management system executes all these pre-ignition and timing functions to ensure the burners will ignite safely and without incident.
>
> 2696 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> While many industrial burners are managed by electromechanical relay or analog electronic control systems, the modern trend is toward microprocessor-based digital electronic controls. One popular system is the Honeywell 7800 series burner control system, an example of which is shown in this photograph:
>
> ![[c175-122.webp|450]]
>
> Microprocessor controls provide numerous advantages over relay-based and analog electronic burner management systems. Timing of purge cycles is far more accurate with microprocessor control, and the requisite purge time is more diﬃcult to override49. Microprocessor-based burner controls usually have digital networking capability as well, allowing the connection of multiple controls to a single computer for remote monitoring.
>
> ![[c175-123.webp|540]]
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2697
>
> The Honeywell 7800 series additionally oﬀers local “annunciator” modules to visually indicate the status of permissive (interlock) contacts, showing maintenance personnel which switches are closed and what state the burner control system is in:
>
> ![[c175-124.webp|360]]
>
> 2698 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> The entire “gas train” piping system for a dual-fuel boiler at a wastewater treatment facility appears in the following photograph. Note the use of double-block and bleed valves on both “trains” (one for utility-supplied natural gas and the other for “sludge gas” produced by the facility’s anaerobic digesters), the block valves for each train happening to be of diﬀerent manufacture. A Honeywell 7800 flame safety control system is located in the blue enclosure:
>
> ![[c175-125.webp|540]]
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2699
>
> #### 32.6.6 SIS example: water treatment oxygen purge system
>
> One of the processes of municipal wastewater treatment is the aerobic digestion of organic matter by bacteria. This process emulates one of many waste-decomposition processes in nature, performed on an accelerated time frame for the needs of large wastewater volumes in cities. The process consists of supplying naturally occurring bacteria within the wastewater with enough oxygen to metabolize the organic waste matter, which to the bacteria is food. In some treatment facilities, this aeration is performed with ambient air. In other facilities, it is performed with nearly pure oxygen.
>
> Aerobic decomposition is usually part of a larger process called activated sludge, whereby the eﬄuent from the decomposition process is separated into solids (sludge) and liquid (supernatant), with a large fraction of the sludge recycled back to the aerobic chamber to sustain a healthy culture of bacteria and also ensure adequate retention time for decomposition to occur. Separating liquids from solids and recycling the solids ensures a short retention time for the liquid (allowing high processing rates) and a long retention time for the solids (ensuring thorough digestion of organic matter by the bacteria).
>
> 2700 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> A simplified P&ID of an activated sludge water treatment system is shown here, showing how both the oxygen flow into the aeration chamber and the sludge recycle flow back to the aeration chamber are controlled as a function of influent wastewater flow:
>
> ![[c175-126.webp|80]]
>
> ![[c175-127.webp|534]]
>
> Aerobic decomposition performed with ambient air as the oxidizer is a very simple and safe process. Pure oxygen may be chosen instead of ambient air because it accelerates the metabolism of the bacteria, allowing more processing flow capacity in less physical space. For the same reason that pure oxygen accelerates bacterial metabolism, it also accelerates combustion of any flammable substances. This means if ever a flammable vapor or liquid were to enter the aeration chamber, there would be a risk of explosion.
>
> Although flammable liquids are not a normal component of municipal wastewater, it is possible for flammable liquids to find their way to the wastewater treatment plant. One possibility is the event of a fuel carrier vehicle spilling its cargo, with gasoline or some other volatile fuel draining into a sewer system tunnel through holes in a grate. Such an occurrence is not normal, but certainly possible. Furthermore, it may occur without warning for the operations personnel to take preemptive action at the wastewater treatment plant.
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2701
>
> To decrease this safety hazard, Low Explosive Limit (LEL) sensors installed on the aeration chamber detect and signal the presence of flammable gases or vapors inside the chamber. If any of the sensors register the presence of flammable substances, a safety shutdown system purges the chamber of pure oxygen by taking the following steps:
>
> - Stop the flow of pure oxygen into the aeration chamber
>
> - Open large vent valves to atmosphere
>
> - Start air blowers to purge the chamber of residual pure oxygen
>
> ![[c175-128.webp|398]]
>
> As with the P&ID, this diagram is a simplified representation of the real safety shutdown system. In a real system, multiple analytical high-alarm (LEL) sensors work to detect the presence of flammable gases or vapors, and the oxygen block valve arrangement would most likely be a double block and bleed rather than a single block valve.
>
> 2702 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> The following photograph shows an LEL sensor mounted inside an insulated enclosure for protection from cold weather conditions at a wastewater treatment facility:
>
> ![[c175-129.webp|360]]
>
> In this photograph, we see a purge air blower used to sweep the aeration chamber of pure oxygen (replacing it with ambient air) during an emergency shutdown condition:
>
> ![[c175-130.webp|360]]
>
> Since this is a centrifugal blower, providing no seal against air flow through it when stopped, an automatic purge valve located downstream (not to be confused with the manually-actuated vent valve seen in this photograph) is installed to block oﬀthe blower from the oxygen-filled chamber. This purge valve remains shut during normal operation, and opens only after the blower has started to initiate a purge.
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2703
>
> #### 32.6.7 SIS example: nuclear reactor scram controls
>
> Nuclear fission is a process by which the nuclei of specific types of atoms (most notably uranium-235 and plutonium-239) undergo spontaneous disintegration upon the absorption of an extra neutron, with the release of significant thermal energy and additional neutrons. A quantity of fissile material subjected to a source of neutron particle radiation will begin to fission, releasing massive quantities of heat which may then be used to boil water into steam and drive steam turbine engines to generate electricity. The “chain reaction” of neutrons splitting fissile atoms, which then eject more neutrons to split more fissile atoms, is inherently exponential in nature, but may be regulated by natural and artificial feedback loops.
>
> A simplified diagram of a pressurized50 water reactor (PWR) appears here:
>
> ![[c175-131.webp|207]]
>
> ![[c175-132.webp|81]]
>
> ![[c175-133.webp|73]]
>
> ![[c175-134.webp|540]]
>
> 2704 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> In the United States of America, nuclear reactors are designed to exhibit what is called a negative temperature coeﬃcient, which means the chain reaction naturally slows as the temperature of the coolant increases. This physical tendency, engineered by the configuration of the reactor core and the design of the coolant system, adds a measure of self-stabilization to what would otherwise be an inherently unstable (“runaway”) process. This is an example of a “natural” negative-feedback loop in action: a process by which the very laws of physics conspire to regulate the activity of the fission reaction.
>
> Additional regulation ability comes from the insertion of special control rods into the reactor core, designed to absorb neutrons and prevent them from “splitting” more atoms. With enough control rods inserted into a reactor core, a chain reaction cannot self-sustain. With enough control rods withdrawn from a freshly-fueled reactor core, the chain reaction will grow to an intensity strong enough to damage the reactor. Control rod position thus constitutes the primary method of power control for a fission reactor, and also the first51 means of emergency shutdown. These control rods are inserted and withdrawn in order to exert demand-control over the fission reaction. If the reaction rate is too low to meet demand, either a human operator or an automatic control system may withdraw the rods until the desired reactivity is reached. If the reaction rate becomes excessive, the rods may be inserted until the rate falls down to the desired level. Control rods are therefore the final control element (FCE) of an “artificial” negative-feedback loop designed to regulate reaction rate at a level matching power demand.
>
> Due to the intense radiation flux near an operating power reactor, these control rods must be manipulated remotely rather than by direct human actuation. Nuclear reactor control rod actuators are typically special electric motors developed for this critical application.
>
> ![[c175-135.webp|540]]
>
> 32.6. SAFETY INSTRUMENTED FUNCTIONS AND SYSTEMS 2705
>
> A photograph52 showing the control rod array at the top of the ill-fated reactor at Three-Mile Island nuclear power plant appears here, with a mass of control cables connecting the rod actuators to the reactor control system:
>
> ![[c175-136.webp|449]]
>
> Rapid insertion of control rods into a reactor core for emergency shutdown purposes is called a scram. Accounts vary as to the origin of this term, whether it has meaning as a technical acronym or as a colloquial expression to evacuate an area. Regardless of its etymology, a “scram” is an event to be avoided if possible. Like all industrial processes, a nuclear reactor fulfills its intended purpose only when operating. Shutdowns represent not only loss of revenue for the operating company, but also loss of power to local utilities and possible disruption of critical public services (heating, cooling, water pumping, fire protection, traﬃc control, etc.). An emergency shutdown system at a nuclear power plant must fulfill the opposing roles of dependability and security, with an extremely high degree of instrument reliability.
>
> The electric motor actuators intended for normal operation of control rods are generally too slow to use for scram purposes. Hydraulic actuators capable of overriding the electric motor actuation may be used for scram insertion. Some early pressurized-water reactor scram system designs used a simple mechanical latch, disengaging the control rods from their motor actuators and letting gravity draw the rods fully into the reactor core.
>
> ![[c175-137.webp|539]]
>
> 2706 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> A partial list of criteria suﬃcient to initiate a reactor scram is shown here:
>
> - Detected earthquake
>
> - Reactor pressure high
>
> - Reactor pressure low
>
> - Reactor water level low (BWR only)
>
> - Reactor diﬀerential temperature high
>
> - Main steam isolation valve shut
>
> - Detected high radioactivity in coolant loop
>
> - Detected high radioactivity in containment building
>
> - Manual shutdown switch(es)
>
> - Control system power loss
>
> - Core neutron flux high
>
> - Core neutron flux rate-of-change (period) high
>
> The last two criteria bear further explanation. Since each fission event (the “splitting” of one fuel atom’s nucleus by an absorbed neutron) results in a definite amount of thermal energy release and also a definite number of additional neutrons released, the number of neutrons detected in the reactor core at any given moment is an approximate indication of the core’s thermal power as well as its reactivity. Neutron radiation flux measurement is therefore a fundamental process variable for fission reactor control, and also for safety shutdown. If sensors detect an excessive neutron flux, the reactor should be “scrammed” to avoid damage due to overheating. Likewise, if sensors detect a neutron flux level that is rising at an excessive rate, it indicates the possibility of a runaway chain-reaction which should also initiate a reactor “scram.”
>
> In keeping with the high level of reliability and emphasis on safety for nuclear reactor shutdown controls, a common redundant strategy for sensors and logic is two-out-of-four, or 2oo4. A contact logic diagram showing a 2oo4 configuration appears here:
>
> ![[c175-138.webp|139]]
>
> ![[c175-139.webp|94]]
>
> ![[c175-140.webp|296]]
>
> 32.7. REVIEW OF FUNDAMENTAL PRINCIPLES 2707

## 32.7 Review of fundamental principles

> [!sec]- Read 32.7
> Shown here is a partial listing of principles applied in the subject matter of this chapter, given for the purpose of expanding the reader’s view of this chapter’s concepts and of their general interrelationships with concepts elsewhere in the book. Your abilities as a problem-solver and as a life-long learner will be greatly enhanced by mastering the applications of these principles to a wide variety of topics, the more varied the better.
>
> - Activation energy: the amount of energy necessary to initiate a chemical reaction. Relevant to minimum ignition energy (MIE) for explosive mixtures of fuel and oxidizer, and also to intrinsic safety (preventing enough energy from reaching the process energy to possibly ignited a hazardous atmosphere).
>
> - Common-cause failures: when multiple functions in a system depend on a single element, failure of that element will cause all dependent functions to fail. Relevant to design of safety shutdown systems and reliability calculations.
>
> - Defense-in-Depth: a design philosophy relying on multiple layers of protection, the goal being to maintain some degree of protection in the event of one or more other layers failing.
>
> 2708 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION
>
> #### References
>
> Adamski, Robert S., Design Critical Control or Emergency Shut Down Systems for Safety AND Reliability, Revision 2, Premier Consulting Services, Irvine, CA.
>
> Andrew, William G., Applied Instrumentation in the Process Industries, Volume I, Second Edition, Gulf Publishing Company, Houston, TX, 1979.
>
> ANSI/ISA-84.00.01-2004 Part 1 (IEC 61151-1 Mod), “Functional Safety: Safety Instrumented Systems for the Process Industry Sector – Part 1: Framework, Definitions, System, Hardware and Software Requirements”, ISA, Research Triangle Park, NC, 2004.
>
> ANSI/ISA-84.00.01-2004 Part 2 (IEC 61151-2 Mod), “Functional Safety: Safety Instrumented Systems for the Process Industry Sector – Part 2: Guidelines for the Application of ANSI/ISA- 84.00.01-2004 Part 1 (IEC 61151-1 Mod)”, ISA, Research Triangle Park, NC, 2004.
>
> Bazovsky, Igor, Reliability Theory and Practice, Prentice-Hall, Inc., Englewood Cliﬀs, NJ, 1961.
>
> da Silva Cardoso, Gabriel; de Lima, Marcelo Lopes; dos Santos da Rocha, Maria Celia; Ferreira Lemos, Solange Soares, “Safety Instrumented Systems standardization for Fluid Catalytic Cracking Units at PETROBRAS”, ISA, presented at ISA EXPO 2005, Chicago, IL, 2005.
>
> “Engineer’s Guide”, Pepperl+Fuchs.
>
> “Failure Mode / Mechanism Distributions” (FMD-97), Reliability Analysis Center, Rome, NY, 1997.
>
> Grebe, John and Goble, William, Failure Modes, Eﬀects and Diagnostic Analysis; Project: 3051C Pressure Transmitter, Report number Ros 03/10-11 R100, exida.com L.L.C., 2003.
>
> “GuardLogix Safety Application Instruction Set”, Publication 1756-RM095D-EN-P, Rockwell Automation, Inc., Milwaukee, WI, 2009.
>
> Hattwig, Martin, and Steen, Henrikus, Handbook of Explosion Prevention and Protection, Wiley- VCH Verlag GmbH & Co. KGaA, Weinheim, Germany, 2004.
>
> Hellemans, Marc The Safety Relief Valve Handbook, Design and Use of Process Safety Valves to ASME and International Codes and Standards, Elsevier Ltd, Oxford, UK, 2009.
>
> Hicks, Tyler G., Standard Handbook of Engineering Calculations, McGraw-Hill Book Company, New York, NY, 1972.
>
> “Identification and Description of Instrumentation, Control, Safety, and Information Systems and Components Implemented in Nuclear Power Plants”, EPRI, Palo Alto, CA: 2001. 1001503.
>
> “IEC 61508 Frequently Asked Questions”, Rosemount website http://mw4rosemount.usinternet.com/solution/faq61508.html, updated December 1, 2003.
>
> 32.7. REVIEW OF FUNDAMENTAL PRINCIPLES 2709
>
> IEEE PSRC, WG I 19, “Redundancy Considerations for Protective Relaying Schemes”, version 1.0, IEEE, 2007. Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Measurement and Analysis Volume I, Fourth Edition, CRC Press, New York, NY, 2003.
>
> Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Control Volume II, Third Edition, CRC Press, Boca Raton, FL, 1999.
>
> Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Software and Digital Networks, Third Edition, CRC Press, New York, NY, 2002.
>
> “Modern Instrumentation and Control for Nuclear Power Plants: A Guidebook”, Technical Reports Series No. 387, International Atomic Energy Agency (IAEA), Vienna, 2009.
>
> Newnham, Roger and Chau, Paul, Safety Controls and Burner Management Systems (BMS) on Direct-Fired Multiple Burner Heaters, Born Heaters Canada Ltd.
>
> “NFPA 70”, National Electrical Code, 2008 Edition, National Fire Protection Association.
>
> “NIOSH Pocket Guide to Chemical Hazards”, DHHS (NIOSH) publication # 2005-149, Department of Health and Human Services (DHHS), Centers for Disease Control and Prevention (CDC), National Institute for Occupational Safety and Health (NIOSH), Cincinnati, OH, September 2005.
>
> Perrow, Charles, Normal Accidents: living with high-risk technologies, Princeton University Press, Princeton, NJ, 1999.
>
> Rogovin, Mitchell and Frampton, George T. Jr., Three Mile Island Volume I, A Report to the Commissioners and to the Public, Nuclear Regulatory Commission Special Inquiry Group, Washington DC, 1980.
>
> Schultz, M. A., Control of Nuclear Reactors and Power Plants, McGraw-Hill Book Company, New York, NY, 1955.
>
> Showers, Glenn M., “Preventive Maintenance for Burner-Management Systems”, HPAC – Heating/Piping/Air Conditioning Engineering, February 2000.
>
> Svacina, Bob, and Larson, Brad, Understanding Hazardous Area Sensing, TURCK, Inc., Minneapolis, MN, 2001.
>
> “The SPEC 200 Concept”, Technical Information document TI 200-100, The Foxboro Company, Foxboro, MA, 1972.
>
> Ward, S.; Dahlin, T.; Higinbotham, W.; “Improving Reliability for Power System Protection”, paper presented before the 58th annual Protective Relay Conference in Atlanta, GA, April 28-30, 2004.
>
> Wehrs, Dave, “Detection of Plugged Impulse Lines Using Statistical Process Monitoring Technology”, Emerson Process Management, Rosemount Inc., Chanhassen, MN, December 2006.
>
> 2710 CHAPTER 32. PROCESS SAFETY AND INSTRUMENTATION

> [!pagefoot]
> [[175 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
