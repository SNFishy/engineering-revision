---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 136
page: "source"
field: "semi"
title: "136 Diodes and Rectifiers"
pdf_pages: [106, 181]
tags: ["oc/ch136", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 136"]]})
```

> [!tabs]
> **Source** [[136 Simple Notes|Simple]] [[136 Trainers|Trainers]] [[136 Derivations|Derivs]] [[136 Flashcards|Flashcards]] [[136 Practice Questions|Questions]] [[136 Exam Paper|Paper]] [[136 Definitions|Defs]] [[136 Equations|Eqns]] [[135 Source Notes|◀ 135]] [[137 Source Notes|137 ▶]]

# 136 · Diodes and Rectifiers

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 136, "strip": true})
```

> [!hero] Chapter 136 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Electric Circuits*, Volume III (Semiconductors). CC BY 1.0. Book pages 106–181 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 136, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 136})
```

## Contents
[[#Introduction|Introduction]] · [[#3.1 Introduction|3.1]] · [[#3.2 Meter check of a diode|3.2]] · [[#3.3 Diode ratings|3.3]] · [[#3.4 Rectifier circuits|3.4]] · [[#3.5 Peak detector|3.5]] · [[#3.6 Clipper circuits|3.6]] · [[#3.7 Clamper circuits|3.7]] · [[#3.8 Voltage multipliers|3.8]] · [[#3.9 Inductor commutating circuits|3.9]] · [[#3.10 Diode switching circuits|3.10]] · [[#3.11 Zener diodes|3.11]] · [[#3.12 Special-purpose diodes|3.12]] · [[#3.13 Other diode technologies|3.13]] · [[#3.14 SPICE models|3.14]] · [[#Bibliography|Bibliography]]

## Introduction

> [!sec]- Read Introduction
> ![[c136-001.webp|465]]

## 3.1 Introduction

> [!sec]- Read 3.1
> A diode is an electrical device allowing current to move through it in one direction with far greater ease than in the other. The most common kind of diode in modern circuit design is the semiconductor diode, although other diode technologies exist. Semiconductor diodes are symbolized in schematic diagrams such as Figure 3.1. The term “diode” is customarily reserved for small signal devices, I ≤1 A. The term rectifier is used for power devices, I > 1 A.
>
> *Figure 3.1: Semiconductor diode schematic symbol: Arrows indicate the direction of electron current flow.*
>
> When placed in a simple battery-lamp circuit, the diode will either allow or prevent current through the lamp, depending on the polarity of the applied voltage. (Figure 3.2)
>
> ![[c136-002.webp|542]]
>
> When the polarity of the battery is such that electrons are allowed to flow through the diode, the diode is said to be forward-biased. Conversely, when the battery is “backward” and the diode blocks current, the diode is said to be reverse-biased. A diode may be thought of as like a switch: “closed” when forward-biased and “open” when reverse-biased.
>
> Oddly enough, the direction of the diode symbol’s “arrowhead” points against the direction of electron flow. This is because the diode symbol was invented by engineers, who predominantly use conventional flow notation in their schematics, showing current as a flow of charge from the positive (+) side of the voltage source to the negative (-). This convention holds true for all semiconductor symbols possessing “arrowheads:” the arrow points in the permitted direction of conventional flow, and against the permitted direction of electron flow.
>
> Diode behavior is analogous to the behavior of a hydraulic device called a check valve. A check valve allows fluid flow through it in only one direction as in Figure 3.3.
>
> ![[c136-003.webp|275]]
>
> ![[c136-004.webp|542]]
>
> ![[c136-005.webp|55]]
>
> Check valves are essentially pressure-operated devices: they open and allow flow if the pressure across them is of the correct “polarity” to open the gate (in the analogy shown, greater fluid pressure on the right than on the left). If the pressure is of the opposite “polarity,” the pressure difference across the check valve will close and hold the gate so that no flow occurs.
>
> Like check valves, diodes are essentially “pressure-” operated (voltage-operated) devices. The essential difference between forward-bias and reverse-bias is the polarity of the voltage dropped across the diode. Let’s take a closer look at the simple battery-diode-lamp circuit shown earlier, this time investigating voltage drops across the various components in Figure 3.4.
>
> ![[c136-006.webp|506]]
>
> A forward-biased diode conducts current and drops a small voltage across it, leaving most of the battery voltage dropped across the lamp. If the battery’s polarity is reversed, the diode becomes reverse-biased, and drops all of the battery’s voltage leaving none for the lamp. If we consider the diode to be a self-actuating switch (closed in the forward-bias mode and open in the reverse-bias mode), this behavior makes sense. The most substantial difference is that the diode drops a lot more voltage when conducting than the average mechanical switch (0.7 volts versus tens of millivolts).
>
> This forward-bias voltage drop exhibited by the diode is due to the action of the depletion region formed by the P-N junction under the influence of an applied voltage. If no voltage applied is across a semiconductor diode, a thin depletion region exists around the region of the P-N junction, preventing current flow. (Figure 3.5 (a)) The depletion region is almost devoid of available charge carriers, and acts as an insulator:
>
> ![[c136-007.webp|504]]
>
> The schematic symbol of the diode is shown in Figure 3.5 (b) such that the anode (pointing end) corresponds to the P-type semiconductor at (a). The cathode bar, non-pointing end, at (b) corresponds to the N-type material at (a). Also note that the cathode stripe on the physical part (c) corresponds to the cathode on the symbol.
>
> If a reverse-biasing voltage is applied across the P-N junction, this depletion region expands, further resisting any current through it. (Figure 3.6)
>
> ![[c136-008.webp|320]]
>
> Conversely, if a forward-biasing voltage is applied across the P-N junction, the depletion region collapses becoming thinner. The diode becomes less resistive to current through it. In order for a sustained current to go through the diode; though, the depletion region must be fully collapsed by the applied voltage. This takes a certain minimum voltage to accomplish, called the forward voltage as illustrated in Figure 3.7.
>
> ![[c136-009.webp|497]]
>
> For silicon diodes, the typical forward voltage is 0.7 volts, nominal. For germanium diodes, the forward voltage is only 0.3 volts. The chemical constituency of the P-N junction comprising the diode accounts for its nominal forward voltage figure, which is why silicon and germanium diodes have such different forward voltages. Forward voltage drop remains approximately constant for a wide range of diode currents, meaning that diode voltage drop is not like that of a resistor or even a normal (closed) switch. For most simplified circuit analysis, the voltage drop across a conducting diode may be considered constant at the nominal figure and not related to the amount of current.
>
> Actually, forward voltage drop is more complex. An equation describes the exact current through a diode, given the voltage dropped across the junction, the temperature of the junction, and several physical constants. It is commonly known as the diode equation:
>
> ![[c136-010.webp|303]]
>
> The term kT/q describes the voltage produced within the P-N junction due to the action of temperature, and is called the thermal voltage, or Vt of the junction. At room temperature, this is about 26 millivolts. Knowing this, and assuming a “nonideality” coefficient of 1, we may simplify the diode equation and re-write it as such:
>
> ![[c136-011.webp|277]]
>
> You need not be familiar with the “diode equation” to analyze simple diode circuits. Just understand that the voltage dropped across a current-conducting diode does change with the amount of current going through it, but that this change is fairly small over a wide range of currents. This is why many textbooks simply say the voltage drop across a conducting, semiconductor diode remains constant at 0.7 volts for silicon and 0.3 volts for germanium. However, some circuits intentionally make use of the P-N junction’s inherent exponential current/voltage relationship and thus can only be understood in the context of this equation. Also, since temperature is a factor in the diode equation, a forward-biased P-N junction may also be used as a temperature-sensing device, and thus can only be understood if one has a conceptual grasp on this mathematical relationship.
>
> A reverse-biased diode prevents current from going through it, due to the expanded depletion region. In actuality, a very small amount of current can and does go through a reversebiased diode, called the leakage current, but it can be ignored for most purposes. The ability of a diode to withstand reverse-bias voltages is limited, as it is for any insulator. If the applied reverse-bias voltage becomes too great, the diode will experience a condition known as breakdown (Figure 3.8), which is usually destructive. A diode’s maximum reverse-bias voltage rating is known as the Peak Inverse Voltage, or PIV, and may be obtained from the manufacturer. Like forward voltage, the PIV rating of a diode varies with temperature, except that PIV increases with increased temperature and decreases as the diode becomes cooler – exactly opposite that of forward voltage.
>
> Typically, the PIV rating of a generic “rectifier” diode is at least 50 volts at room temperature. Diodes with PIV ratings in the many thousands of volts are available for modest prices.
>
> - REVIEW:
>
> - A diode is an electrical component acting as a one-way valve for current.
>
> - When voltage is applied across a diode in such a way that the diode allows current, the diode is said to be forward-biased.
>
> - When voltage is applied across a diode in such a way that the diode prohibits current, the diode is said to be reverse-biased.
>
> - The voltage dropped across a conducting, forward-biased diode is called the forward voltage. Forward voltage for a diode varies only slightly for changes in forward current and temperature, and is fixed by the chemical composition of the P-N junction.
>
> ![[c136-012.webp|526]]
>
> - Silicon diodes have a forward voltage of approximately 0.7 volts.
>
> - Germanium diodes have a forward voltage of approximately 0.3 volts.
>
> - The maximum reverse-bias voltage that a diode can withstand without “breaking down” is called the Peak Inverse Voltage, or PIV rating.

## 3.2 Meter check of a diode

> [!sec]- Read 3.2
> Being able to determine the polarity (cathode versus anode) and basic functionality of a diode is a very important skill for the electronics hobbyist or technician to have. Since we know that a diode is essentially nothing more than a one-way valve for electricity, it makes sense we should be able to verify its one-way nature using a DC (battery-powered) ohmmeter as in Figure 3.9. Connected one way across the diode, the meter should show a very low resistance at (a). Connected the other way across the diode, it should show a very high resistance at (b) (“OL” on some digital meter models).
>
> Of course, to determine which end of the diode is the cathode and which is the anode, you must know with certainty which test lead of the meter is positive (+) and which is negative (-) when set to the “resistance” or “Ω” function. With most digital multimeters I’ve seen, the red lead becomes positive and the black lead negative when set to measure resistance, in accordance with standard electronics color-code convention. However, this is not guaranteed for all meters. Many analog multimeters, for example, actually make their black leads positive (+) and their red leads negative (-) when switched to the “resistance” function, because it is easier to manufacture it that way!
>
> ![[c136-013.webp|542]]
>
> One problem with using an ohmmeter to check a diode is that the readings obtained only have qualitative value, not quantitative. In other words, an ohmmeter only tells you which way the diode conducts; the low-value resistance indication obtained while conducting is useless. If an ohmmeter shows a value of “1.73 ohms” while forward-biasing a diode, that figure of 1.73 Ωdoesn’t represent any real-world quantity useful to us as technicians or circuit designers. It neither represents the forward voltage drop nor any “bulk” resistance in the semiconductor material of the diode itself, but rather is a figure dependent upon both quantities and will vary substantially with the particular ohmmeter used to take the reading.
>
> For this reason, some digital multimeter manufacturers equip their meters with a special “diode check” function which displays the actual forward voltage drop of the diode in volts, rather than a “resistance” figure in ohms. These meters work by forcing a small current through the diode and measuring the voltage dropped between the two test leads. (Figure 3.10)
>
> The forward voltage reading obtained with such a meter will typically be less than the “normal” drop of 0.7 volts for silicon and 0.3 volts for germanium, because the current provided by the meter is of trivial proportions. If a multimeter with diode-check function isn’t available, or you would like to measure a diode’s forward voltage drop at some non-trivial current, the circuit of Figure 3.11 may be constructed using a battery, resistor, and voltmeter
>
> Connecting the diode backwards to this testing circuit will simply result in the voltmeter indicating the full voltage of the battery.
>
> If this circuit were designed to provide a constant or nearly constant current through the diode despite changes in forward voltage drop, it could be used as the basis of a temperaturemeasurement instrument, the voltage measured across the diode being inversely proportional to diode junction temperature. Of course, diode current should be kept to a minimum to avoid self-heating (the diode dissipating substantial amounts of heat energy), which would interfere with temperature measurement.
>
> Beware that some digital multimeters equipped with a “diode check” function may output a very low test voltage (less than 0.3 volts) when set to the regular “resistance” (Ω) function: too low to fully collapse the depletion region of a PN junction. The philosophy here is that the “diode check” function is to be used for testing semiconductor devices, and the “resistance”
>
> ![[c136-014.webp|542]]
>
> ![[c136-015.webp|542]]
>
> function for anything else. By using a very low test voltage to measure resistance, it is easier for a technician to measure the resistance of non-semiconductor components connected to semiconductor components, since the semiconductor component junctions will not become forward-biased with such low voltages.
>
> Consider the example of a resistor and diode connected in parallel, soldered in place on a printed circuit board (PCB). Normally, one would have to unsolder the resistor from the circuit (disconnect it from all other components) before measuring its resistance, otherwise any parallel-connected components would affect the reading obtained. When using a multimeter which outputs a very low test voltage to the probes in the “resistance” function mode, the diode’s PN junction will not have enough voltage impressed across it to become forward-biased, and will only pass negligible current. Consequently, the meter “sees” the diode as an open (no continuity), and only registers the resistor’s resistance. (Figure 3.12)
>
> ![[c136-016.webp|542]]
>
> If such an ohmmeter were used to test a diode, it would indicate a very high resistance (many mega-ohms) even if connected to the diode in the “correct” (forward-biased) direction. (Figure 3.13)
>
> Reverse voltage strength of a diode is not as easily tested, because exceeding a normal diode’s PIV usually results in destruction of the diode. Special types of diodes, though, which are designed to “break down” in reverse-bias mode without damage (called zener diodes), which are tested with the same voltage source / resistor / voltmeter circuit, provided that the voltage source is of high enough value to force the diode into its breakdown region. More on this subject in a later section of this chapter.
>
> - REVIEW:
>
> - An ohmmeter may be used to qualitatively check diode function. There should be low resistance measured one way and very high resistance measured the other way. When using an ohmmeter for this purpose, be sure you know which test lead is positive and which is negative! The actual polarity may not follow the colors of the leads as you might expect, depending on the particular design of meter.
>
> ![[c136-017.webp|542]]
>
> - Some multimeters provide a “diode check” function that displays the actual forward voltage of the diode when its conducting current. Such meters typically indicate a slightly lower forward voltage than what is “nominal” for a diode, due to the very small amount of current used during the check.

## 3.3 Diode ratings

> [!sec]- Read 3.3
> In addition to forward voltage drop (Vf) and peak inverse voltage (PIV), there are many other ratings of diodes important to circuit design and component selection. Semiconductor manufacturers provide detailed specifications on their products – diodes included – in publications known as datasheets. Datasheets for a wide variety of semiconductor components may be found in reference books and on the internet. I prefer the internet as a source of component specifications because all the data obtained from manufacturer websites are up-to-date.
>
> A typical diode datasheet will contain figures for the following parameters: Maximum repetitive reverse voltage = VRRM, the maximum amount of voltage the diode can withstand in reverse-bias mode, in repeated pulses. Ideally, this figure would be infinite.
>
> Maximum DC reverse voltage = VR or VDC, the maximum amount of voltage the diode can withstand in reverse-bias mode on a continual basis. Ideally, this figure would be infinite.
>
> Maximum forward voltage = VF , usually specified at the diode’s rated forward current. Ideally, this figure would be zero: the diode providing no opposition whatsoever to forward current. In reality, the forward voltage is described by the “diode equation.”
>
> Maximum (average) forward current = IF (AV ), the maximum average amount of current the diode is able to conduct in forward bias mode. This is fundamentally a thermal limitation: how much heat can the PN junction handle, given that dissipation power is equal to current (I) multiplied by voltage (V or E) and forward voltage is dependent upon both current and junction temperature. Ideally, this figure would be infinite.
>
> Maximum (peak or surge) forward current = IF SM or if(surge), the maximum peak amount of current the diode is able to conduct in forward bias mode. Again, this rating is limited by the diode junction’s thermal capacity, and is usually much higher than the average current rating due to thermal inertia (the fact that it takes a finite amount of time for the diode to reach maximum temperature for a given current). Ideally, this figure would be infinite.
>
> Maximum total dissipation = PD, the amount of power (in watts) allowable for the diode to dissipate, given the dissipation (P=IE) of diode current multiplied by diode voltage drop, and also the dissipation (P=I2R) of diode current squared multiplied by bulk resistance. Fundamentally limited by the diode’s thermal capacity (ability to tolerate high temperatures).
>
> Operating junction temperature = TJ, the maximum allowable temperature for the diode’s PN junction, usually given in degrees Celsius (oC). Heat is the “Achilles’ heel” of semiconductor devices: they must be kept cool to function properly and give long service life.
>
> Storage temperature range = TST G, the range of allowable temperatures for storing a diode (unpowered). Sometimes given in conjunction with operating junction temperature (TJ), because the maximum storage temperature and the maximum operating temperature ratings are often identical. If anything, though, maximum storage temperature rating will be greater than the maximum operating temperature rating.
>
> Thermal resistance = R(Θ), the temperature difference between junction and outside air (R(Θ)JA) or between junction and leads (R(Θ)JL) for a given power dissipation. Expressed in units of degrees Celsius per watt (oC/W). Ideally, this figure would be zero, meaning that the diode package was a perfect thermal conductor and radiator, able to transfer all heat energy from the junction to the outside air (or to the leads) with no difference in temperature across the thickness of the diode package. A high thermal resistance means that the diode will build up excessive temperature at the junction (where its critical) despite best efforts at cooling the outside of the diode, and thus will limit its maximum power dissipation.
>
> Maximum reverse current = IR, the amount of current through the diode in reverse-bias operation, with the maximum rated inverse voltage applied (VDC). Sometimes referred to as leakage current. Ideally, this figure would be zero, as a perfect diode would block all current when reverse-biased. In reality, it is very small compared to the maximum forward current.
>
> Typical junction capacitance = CJ, the typical amount of capacitance intrinsic to the junction, due to the depletion region acting as a dielectric separating the anode and cathode connections. This is usually a very small figure, measured in the range of picofarads (pF).
>
> Reverse recovery time = trr, the amount of time it takes for a diode to “turn off” when the voltage across it alternates from forward-bias to reverse-bias polarity. Ideally, this figure would be zero: the diode halting conduction immediately upon polarity reversal. For a typical rectifier diode, reverse recovery time is in the range of tens of microseconds; for a “fast switching” diode, it may only be a few nanoseconds.
>
> Most of these parameters vary with temperature or other operating conditions, and so a single figure fails to fully describe any given rating. Therefore, manufacturers provide graphs of component ratings plotted against other variables (such as temperature), so that the circuit designer has a better idea of what the device is capable of.

## 3.4 Rectifier circuits

> [!sec]- Read 3.4
> Now we come to the most popular application of the diode: rectification. Simply defined, rectification is the conversion of alternating current (AC) to direct current (DC). This involves a device that only allows one-way flow of electrons. As we have seen, this is exactly what a semiconductor diode does. The simplest kind of rectifier circuit is the half-wave rectifier. It only allows one half of an AC waveform to pass through to the load. (Figure 3.14)
>
> ![[c136-018.webp|404]]
>
> *Figure 3.14: Half-wave rectifier circuit.*
>
> For most power applications, half-wave rectification is insufficient for the task. The harmonic content of the rectifier’s output waveform is very large and consequently difficult to filter. Furthermore, the AC power source only supplies power to the load one half every full cycle, meaning that half of its capacity is unused. Half-wave rectification is, however, a very simple way to reduce power to a resistive load. Some two-position lamp dimmer switches apply full AC power to the lamp filament for “full” brightness and then half-wave rectify it for a lesser light output. (Figure 3.15)
>
> ![[c136-019.webp|395]]
>
> In the “Dim” switch position, the incandescent lamp receives approximately one-half the power it would normally receive operating on full-wave AC. Because the half-wave rectified power pulses far more rapidly than the filament has time to heat up and cool down, the lamp does not blink. Instead, its filament merely operates at a lesser temperature than normal, providing less light output. This principle of “pulsing” power rapidly to a slow-responding load device to control the electrical power sent to it is common in the world of industrial electronics. Since the controlling device (the diode, in this case) is either fully conducting or fully nonconducting at any given time, it dissipates little heat energy while controlling load power, making this method of power control very energy-efficient. This circuit is perhaps the crudest possible method of pulsing power to a load, but it suffices as a proof-of-concept application.
>
> If we need to rectify AC power to obtain the full use of both half-cycles of the sine wave, a different rectifier circuit configuration must be used. Such a circuit is called a full-wave rectifier. One kind of full-wave rectifier, called the center-tap design, uses a transformer with a center-tapped secondary winding and two diodes, as in Figure 3.16.
>
> This circuit’s operation is easily understood one half-cycle at a time. Consider the first halfcycle, when the source voltage polarity is positive (+) on top and negative (-) on bottom. At this
>
> ![[c136-020.webp|404]]
>
> *Figure 3.16: Full-wave rectifier, center-tapped design.*
>
> time, only the top diode is conducting; the bottom diode is blocking current, and the load “sees” the first half of the sine wave, positive on top and negative on bottom. Only the top half of the transformer’s secondary winding carries current during this half-cycle as in Figure 3.17.
>
> ![[c136-021.webp|542]]
>
> During the next half-cycle, the AC polarity reverses. Now, the other diode and the other half of the transformer’s secondary winding carry current while the portions of the circuit formerly carrying current during the last half-cycle sit idle. The load still “sees” half of a sine wave, of the same polarity as before: positive on top and negative on bottom. (Figure 3.18)
>
> ![[c136-022.webp|371]]
>
> *Figure 3.18: Full-wave center-tap rectifier: During negative input half-cycle, bottom half of secondary winding conducts, delivering a positive half-cycle to the load.*
>
> One disadvantage of this full-wave rectifier design is the necessity of a transformer with a center-tapped secondary winding. If the circuit in question is one of high power, the size and expense of a suitable transformer is significant. Consequently, the center-tap rectifier design is only seen in low-power applications.
>
> The full-wave center-tapped rectifier polarity at the load may be reversed by changing the direction of the diodes. Furthermore, the reversed diodes can be paralleled with an existing positive-output rectifier. The result is dual-polarity full-wave center-tapped rectifier in Figure 3.19. Note that the connectivity of the diodes themselves is the same configuration as a bridge.
>
> ![[c136-023.webp|427]]
>
> Another, more popular full-wave rectifier design exists, and it is built around a four-diode bridge configuration. For obvious reasons, this design is called a full-wave bridge. (Figure 3.20)
>
> ![[c136-024.webp|388]]
>
> *Figure 3.20: Full-wave bridge rectifier.*
>
> Current directions for the full-wave bridge rectifier circuit are as shown in Figure 3.21 for positive half-cycle and Figure 3.22 for negative half-cycles of the AC source waveform. Note that regardless of the polarity of the input, the current flows in the same direction through the load. That is, the negative half-cycle of source is a positive half-cycle at the load. The current flow is through two diodes in series for both polarities. Thus, two diode drops of the source voltage are lost (0.7·2=1.4 V for Si) in the diodes. This is a disadvantage compared with a full-wave center-tap design. This disadvantage is only a problem in very low voltage power supplies.
>
> Remembering the proper layout of diodes in a full-wave bridge rectifier circuit can often be frustrating to the new student of electronics. I’ve found that an alternative representation of this circuit is easier both to remember and to comprehend. It’s the exact same circuit, except all diodes are drawn in a horizontal attitude, all “pointing” the same direction. (Figure 3.23)
>
> ![[c136-025.webp|439]]
>
> ![[c136-026.webp|447]]
>
> ![[c136-027.webp|393]]
>
> One advantage of remembering this layout for a bridge rectifier circuit is that it expands easily into a polyphase version in Figure 3.24.
>
> ![[c136-028.webp|337]]
>
> Each three-phase line connects between a pair of diodes: one to route power to the positive (+) side of the load, and the other to route power to the negative (-) side of the load. Polyphase systems with more than three phases are easily accommodated into a bridge rectifier scheme. Take for instance the six-phase bridge rectifier circuit in Figure 3.25.
>
> ![[c136-029.webp|360]]
>
> When polyphase AC is rectified, the phase-shifted pulses overlap each other to produce a DC output that is much “smoother” (has less AC content) than that produced by the rectification of single-phase AC. This is a decided advantage in high-power rectifier circuits, where the sheer physical size of filtering components would be prohibitive but low-noise DC power must be obtained. The diagram in Figure 3.26 shows the full-wave rectification of three-phase AC.
>
> In any case of rectification – single-phase or polyphase – the amount of AC voltage mixed with the rectifier’s DC output is called ripple voltage. In most cases, since “pure” DC is the desired goal, ripple voltage is undesirable. If the power levels are not too great, filtering networks may be employed to reduce the amount of ripple in the output voltage.
>
> ![[c136-030.webp|392]]
>
> Sometimes, the method of rectification is referred to by counting the number of DC “pulses” output for every 360o of electrical “rotation.” A single-phase, half-wave rectifier circuit, then, would be called a 1-pulse rectifier, because it produces a single pulse during the time of one complete cycle (360o) of the AC waveform. A single-phase, full-wave rectifier (regardless of design, center-tap or bridge) would be called a 2-pulse rectifier, because it outputs two pulses of DC during one AC cycle’s worth of time. A three-phase full-wave rectifier would be called a 6-pulse unit. Modern electrical engineering convention further describes the function of a rectifier circuit by using a three-field notation of phases, ways, and number of pulses. A single-phase, halfwave rectifier circuit is given the somewhat cryptic designation of 1Ph1W1P (1 phase, 1 way, 1 pulse), meaning that the AC supply voltage is single-phase, that current on each phase of the AC supply lines moves in only one direction (way), and that there is a single pulse of DC produced for every 360o of electrical rotation. A single-phase, full-wave, center-tap rectifier circuit would be designated as 1Ph1W2P in this notational system: 1 phase, 1 way or direction of current in each winding half, and 2 pulses or output voltage per cycle. A single-phase, fullwave, bridge rectifier would be designated as 1Ph2W2P: the same as for the center-tap design, except current can go both ways through the AC lines instead of just one way. The three-phase bridge rectifier circuit shown earlier would be called a 3Ph2W6P rectifier.
>
> Is it possible to obtain more pulses than twice the number of phases in a rectifier circuit? The answer to this question is yes: especially in polyphase circuits. Through the creative use of transformers, sets of full-wave rectifiers may be paralleled in such a way that more than six pulses of DC are produced for three phases of AC. A 30o phase shift is introduced from primary to secondary of a three-phase transformer when the winding configurations are not of the same type. In other words, a transformer connected either Y-∆or ∆-Y will exhibit this 30o phase shift, while a transformer connected Y-Y or ∆-∆will not. This phenomenon may be exploited by having one transformer connected Y-Y feed a bridge rectifier, and have another transformer connected Y-∆feed a second bridge rectifier, then parallel the DC outputs of both rectifiers. (Figure 3.27) Since the ripple voltage waveforms of the two rectifiers’ outputs are phase-shifted 30o from one another, their superposition results in less ripple than either rectifier output considered separately: 12 pulses per 360o instead of just six:
>
> ![[c136-031.webp|440]]
>
> ![[c136-032.webp|169]]
>
> - REVIEW:
>
> - Rectification is the conversion of alternating current (AC) to direct current (DC).
>
> - A half-wave rectifier is a circuit that allows only one half-cycle of the AC voltage waveform to be applied to the load, resulting in one non-alternating polarity across it. The resulting DC delivered to the load “pulsates” significantly.
>
> - A full-wave rectifier is a circuit that converts both half-cycles of the AC voltage waveform to an unbroken series of voltage pulses of the same polarity. The resulting DC delivered to the load doesn’t “pulsate” as much.
>
> - Polyphase alternating current, when rectified, gives a much “smoother” DC waveform (less ripple voltage) than rectified single-phase AC.

## 3.5 Peak detector

> [!sec]- Read 3.5
> A peak detector is a series connection of a diode and a capacitor outputting a DC voltage equal to the peak value of the applied AC signal. The circuit is shown in Figure 3.28 with the corresponding SPICE net list. An AC voltage source applied to the peak detector, charges the capacitor to the peak of the input. The diode conducts positive “half cycles,” charging the capacitor to the waveform peak. When the input waveform falls below the DC “peak” stored on the capacitor, the diode is reverse biased, blocking current flow from capacitor back to the source. Thus, the capacitor retains the peak value even as the waveform drops to zero. Another view of the peak detector is that it is the same as a half-wave rectifier with a filter capacitor added to the output.
>
> It takes a few cycles for the capacitor to charge to the peak as in Figure 3.29 due to the series resistance (RC “time constant”). Why does the capacitor not charge all the way to 5 V?
>
> ![[c136-033.webp|134]]
>
> ![[c136-034.webp|542]]
>
> It would charge to 5 V if an “ideal diode” were obtainable. However, the silicon diode has a forward voltage drop of 0.7 V which subtracts from the 5 V peak of the input.
>
> ![[c136-035.webp|425]]
>
> The circuit in Figure 3.28 could represent a DC power supply based on a half-wave rectifier. The resistance would be a few Ohms instead of 1 kΩdue to a transformer secondary winding replacing the voltage source and resistor. A larger “filter” capacitor would be used. A power supply based on a 60 Hz source with a filter of a few hundred µF could supply up to 100 mA. Half-wave supplies seldom supply more due to the difficulty of filtering a half-wave.
>
> The peak detector may be combined with other components to build a crystal radio ( page 435).

## 3.6 Clipper circuits

> [!sec]- Read 3.6
> A circuit which removes the peak of a waveform is known as a clipper. A negative clipper is shown in Figure 3.30. This schematic diagram was produced with Xcircuit schematic capture program. Xcircuit produced the SPICE net list Figure 3.30, except for the second, and next to last pair of lines which were inserted with a text editor.
>
> ![[c136-036.webp|134]]
>
> ![[c136-037.webp|333]]
>
> During the positive half cycle of the 5 V peak input, the diode is reversed biased. The diode does not conduct. It is as if the diode were not there. The positive half cycle is unchanged at the output V(2) in Figure 3.31. Since the output positive peaks actually overlays the input sinewave V(1), the input has been shifted upward in the plot for clarity. In Nutmeg, the SPICE display module, the command “plot v(1)+1)” accomplishes this.
>
> ![[c136-038.webp|542]]
>
> During the negative half cycle of sinewave input of Figure 3.31, the diode is forward biased, that is, conducting. The negative half cycle of the sinewave is shorted out. The negative half cycle of V(2) would be clipped at 0 V for an ideal diode. The waveform is clipped at -0.7 V due to the forward voltage drop of the silicon diode. The spice model defaults to 0.7 V unless parameters in the model statement specify otherwise. Germanium or Schottky diodes clip at lower voltages.
>
> Closer examination of the negative clipped peak (Figure 3.31) reveals that it follows the input for a slight period of time while the sinewave is moving toward -0.7 V. The clipping action is only effective after the input sinewave exceeds -0.7 V. The diode is not conducting for the complete half cycle, though, during most of it.
>
> The addition of an anti-parallel diode to the existing diode in Figure 3.30 yields the symmetrical clipper in Figure 3.32.
>
> ![[c136-039.webp|134]]
>
> ![[c136-040.webp|542]]
>
> Diode D1 clips the negative peak at -0.7 V as before. The additional diode D2 conducts for positive half cycles of the sine wave as it exceeds 0.7 V, the forward diode drop. The remainder of the voltage drops across the series resistor. Thus, both peaks of the input sinewave are clipped in Figure 3.33. The net list is in Figure 3.32
>
> The most general form of the diode clipper is shown in Figure 3.34. For an ideal diode, the clipping occurs at the level of the clipping voltage, V1 and V2. However, the voltage sources have been adjusted to account for the 0.7 V forward drop of the real silicon diodes. D1 clips at 1.3V +0.7V=2.0V when the diode begins to conduct. D2 clips at -2.3V -0.7V=-3.0V when D2 conducts.
>
> The clipper in Figure 3.34 does not have to clip both levels. To clip at one level with one diode and one voltage source, remove the other diode and source.
>
> The net list is in Figure 3.34. The waveforms in Figure 3.35 show the clipping of v(1) at output v(2).
>
> There is also a zener diode clipper circuit in the “Zener diode” section. A zener diode replaces both the diode and the DC voltage source.
>
> A practical application of a clipper is to prevent an amplified speech signal from overdriving a radio transmitter in Figure 3.36. Over driving the transmitter generates spurious radio signals which causes interference with other stations. The clipper is a protective measure.
>
> A sinewave may be squared up by overdriving a clipper. Another clipper application is the protection of exposed inputs of integrated circuits. The input of the IC is connected to a pair of diodes as at node “2” of Figure 3.34. The voltage sources are replaced by the power supply rails of the IC. For example, CMOS IC’s use 0V and +5 V. Analog amplifiers might use ±12V for the V1 and V2 sources.
>
> ![[c136-041.webp|542]]
>
> ![[c136-042.webp|379]]
>
> ![[c136-043.webp|219]]
>
> ![[c136-044.webp|326]]
>
> ![[c136-045.webp|437]]
>
> ![[c136-046.webp|135]]
>
> - REVIEW
>
> - A resistor and diode driven by an AC voltage source clips the signal observed across the diode.
>
> - A pair of anti-parallel Si diodes clip symmetrically at ±0.7V
>
> - The grounded end of a clipper diode(s) can be disconnected and wired to a DC voltage to clip at an arbitrary level.
>
> - A clipper can serve as a protective measure, preventing a signal from exceeding the clip limits.

## 3.7 Clamper circuits

> [!sec]- Read 3.7
> The circuits in Figure 3.37 are known as clampers or DC restorers. The corresponding netlist is in Figure 3.38. These circuits clamp a peak of a waveform to a specific DC level compared with a capacitively coupled signal which swings about its average DC level (usually 0V). If the diode is removed from the clamper, it defaults to a simple coupling capacitor– no clamping.
>
> What is the clamp voltage? And, which peak gets clamped? In Figure 3.37 (a) the clamp voltage is 0 V ignoring diode drop, (more exactly 0.7 V with Si diode drop). In Figure 3.38, the positive peak of V(1) is clamped to the 0 V (0.7 V) clamp level. Why is this? On the first positive half cycle, the diode conducts charging the capacitor left end to +5 V (4.3 V). This is -5 V (-4.3 V) on the right end at V(1,4). Note the polarity marked on the capacitor in Figure 3.37 (a). The right end of the capacitor is -5 V DC (-4.3 V) with respect to ground. It also has an AC 5 V peak sinewave coupled across it from source V(4) to node 1. The sum of the two is a 5 V peak sine riding on a - 5 V DC (-4.3 V) level. The diode only conducts on successive positive excursions of source V(4) if the peak V(4) exceeds the charge on the capacitor. This only happens if the charge on the capacitor drained off due to a load, not shown. The charge on the capacitor is equal to the positive peak of V(4) (less 0.7 diode drop). The AC riding on the negative end, right end, is shifted down. The positive peak of the waveform is clamped to 0 V (0.7 V) because the diode conducts on the positive peak.
>
> ![[c136-047.webp|542]]
>
> ![[c136-048.webp|246]]
>
> ![[c136-049.webp|542]]
>
> Suppose the polarity of the diode is reversed as in Figure 3.37 (b)? The diode conducts on the negative peak of source V(4). The negative peak is clamped to 0 V (-0.7 V). See V(2) in Figure 3.38.
>
> The most general realization of the clamper is shown in Figure 3.37 (c) with the diode connected to a DC reference. The capacitor still charges during the negative peak of the source. Note that the polarities of the AC source and the DC reference are series aiding. Thus, the capacitor charges to the sum to the two, 10 V DC (9.3 V). Coupling the 5 V peak sinewave across the capacitor yields Figure 3.38 V(3), the sum of the charge on the capacitor and the sinewave. The negative peak appears to be clamped to 5 V DC (4.3V), the value of the DC clamp reference (less diode drop).
>
> Describe the waveform if the DC clamp reference is changed from 5 V to 10 V. The clamped waveform will shift up. The negative peak will be clamped to 10 V (9.3). Suppose that the amplitude of the sine wave source is increased from 5 V to 7 V? The negative peak clamp level will remain unchanged. Though, the amplitude of the sinewave output will increase.
>
> An application of the clamper circuit is as a “DC restorer” in “composite video” circuitry in both television transmitters and receivers. An NTSC (US video standard) video signal “white level” corresponds to minimum (12.5%) transmitted power. The video “black level” corresponds to a high level (75% of transmitter power. There is a “blacker than black level” corresponding to 100% transmitted power assigned to synchronization signals. The NTSC signal contains both video and synchronization pulses. The problem with the composite video is that its average DC level varies with the scene, dark vs light. The video itself is supposed to vary. However, the sync must always peak at 100%. To prevent the sync signals from drifting with changing scenes, a “DC restorer” clamps the top of the sync pulses to a voltage corresponding to 100% transmitter modulation. [2]
>
> - REVIEW:
>
> - A capacitively coupled signal alternates about its average DC level (0 V).
>
> - The signal out of a clamper appears the have one peak clamped to a DC voltage. Example: The negative peak is clamped to 0 VDC, the waveform appears to be shifted upward. The polarity of the diode determines which peak is clamped.
>
> - An application of a clamper, or DC restorer, is in clamping the sync pulses of composite video to a voltage corresponding to 100% of transmitter power.

## 3.8 Voltage multipliers

> [!sec]- Read 3.8
> A voltage multiplier is a specialized rectifier circuit producing an output which is theoretically an integer times the AC peak input, for example, 2, 3, or 4 times the AC peak input. Thus, it is possible to get 200 VDC from a 100 Vpeak AC source using a doubler, 400 VDC from a quadrupler. Any load in a practical circuit will lower these voltages.
>
> A voltage doubler application is a DC power supply capable of using either a 240 VAC or 120 VAC source. The supply uses a switch selected full-wave bridge to produce about 300 VDC from a 240 VAC source. The 120 V position of the switch rewires the bridge as a doubler producing about 300 VDC from the 120 VAC. In both cases, 300 VDC is produced. This is the input to a switching regulator producing lower voltages for powering, say, a personal computer.
>
> The half-wave voltage doubler in Figure 3.39 (a) is composed of two circuits: a clamper at (b) and peak detector (half-wave rectifier) in Figure 3.28, which is shown in modified form in Figure 3.39 (c). C2 has been added to a peak detector (half-wave rectifier).
>
> ![[c136-050.webp|542]]
>
> Referring to Figure 3.39 (b), C2 charges to 5 V (4.3 V considering the diode drop) on the negative half cycle of AC input. The right end is grounded by the conducting D2. The left end is charged at the negative peak of the AC input. This is the operation of the clamper.
>
> During the positive half cycle, the half-wave rectifier comes into play at Figure 3.39 (c). Diode D2 is out of the circuit since it is reverse biased. C2 is now in series with the voltage source. Note the polarities of the generator and C2, series aiding. Thus, rectifier D1 sees a total of 10 V at the peak of the sinewave, 5 V from generator and 5 V from C2. D1 conducts waveform v(1) (Figure 3.40), charging C1 to the peak of the sine wave riding on 5 V DC (Figure 3.40 v(2)). Waveform v(2) is the output of the doubler, which stabilizes at 10 V (8.6 V with diode drops) after a few cycles of sinewave input.
>
> ![[c136-051.webp|542]]
>
> ![[c136-052.webp|134]]
>
> The full-wave voltage doubler is composed of a pair of series stacked half-wave rectifiers. (Figure 3.41) The corresponding netlist is in Figure 3.41. The bottom rectifier charges C1 on the negative half cycle of input. The top rectifier charges C2 on the positive halfcycle. Each capacitor takes on a charge of 5 V (4.3 V considering diode drop). The output at node 5 is the series total of C1 + C2 or 10 V (8.6 V with diode drops).
>
> ![[c136-053.webp|542]]
>
> ![[c136-054.webp|189]]
>
> Note that the output v(5) Figure 3.42 reaches full value within one cycle of the input v(2) excursion.
>
> ![[c136-055.webp|542]]
>
> ![[c136-056.webp|540]]
>
> *Figure 3.43: Full-wave doubler: (a) Pair of doublers, (b) redrawn, (c) sharing the ground, (d) share the same voltage source. (e) move the ground point.*
>
> A voltage tripler (Figure 3.44) is built from a combination of a doubler and a half wave rectifier (C3, D3). The half-wave rectifier produces 5 V (4.3 V) at node 3. The doubler provides another 10 V (8.4 V) between nodes 2 and 3. for a total of 15 V (12.9 V) at the output node 2 with respect to ground. The netlist is in Figure 3.45.
>
> ![[c136-057.webp|487]]
>
> Note that V(3) in Figure 3.45 rises to 5 V (4.3 V) on the first negative half cycle. Input v(4) is shifted upward by 5 V (4.3 V) due to 5 V from the half-wave rectifier. And 5 V more at v(1) due to the clamper (C2, D2). D1 charges C1 (waveform v(2)) to the peak value of v(1).
>
> ![[c136-058.webp|246]]
>
> ![[c136-059.webp|542]]
>
> A voltage quadrupler is a stacked combination of two doublers shown in Figure 3.46. Each doubler provides 10 V (8.6 V) for a series total at node 2 with respect to ground of 20 V (17.2
>
> V). The netlist is in Figure 3.47.
>
> ![[c136-060.webp|542]]
>
> The waveforms of the quadrupler are shown in Figure 3.47. Two DC outputs are available: v(3), the doubler output, and v(2) the quadrupler output. Some of the intermediate voltages at clampers illustrate that the input sinewave (not shown), which swings by ¡plusminus)¿5 V, is successively clamped at higher levels: at v(5), v(4) and v(1). Strictly v(4) is not a clamper output. It is simply the AC voltage source in series with the v(3) the doubler output. None the less, v(1) is a clamped version of v(4)
>
> ![[c136-061.webp|542]]
>
> ![[c136-062.webp|134]]
>
> Some notes on voltage multipliers are in order at this point. The circuit parameters used in the examples (V= 5 V 1 kHz, C=1000 pf) do not provide much current, microamps. Further- more, load resistors have been omitted. Loading reduces the voltages from those shown. If the circuits are to be driven by a kHz source at low voltage, as in the examples, the capacitors are usually 0.1 to 1.0 µF so that milliamps of current are available at the output. If the multipliers are driven from 50/60 Hz, the capacitor are a few hundred to a few thousand microfarads to provide hundreds of milliamps of output current. If driven from line voltage, pay attention to the polarity and voltage ratings of the capacitors.
>
> Finally, any direct line driven power supply (no transformer) is dangerous to the experimenter and line operated test equipment. Commercial direct driven supplies are safe because the hazardous circuitry is in an enclosure to protect the user. When breadboarding these circuits with electrolytic capacitors of any voltage, the capacitors will explode if the polarity is reversed. Such circuits should be powered up behind a safety shield.
>
> A voltage multiplier of cascaded half-wave doublers of arbitrary length is known as a Cockcroft-Walton multiplier as shown in Figure 3.48. This multiplier is used when a high voltage at low current is required. The advantage over a conventional supply is that an expensive high voltage transformer is not required– at least not as high as the output.
>
> ![[c136-063.webp|429]]
>
> The pair of diodes and capacitors to the left of nodes 1 and 2 in Figure 3.48 constitute a half-wave doubler. Rotating the diodes by 45o counterclockwise, and the bottom capacitor by 90o makes it look like Figure 3.39 (a). Four of the doubler sections are cascaded to the right for a theoretical x8 multiplication factor. Node 1 has a clamper waveform (not shown), a sinewave shifted up by 1x (5 V). The other odd numbered nodes are sinewaves clamped to successively higher voltages. Node 2, the output of the first doubler, is a 2x DC voltage v(2) in Figure 3.49. Successive even numbered nodes charge to successively higher voltages: v(4), v(6), v(8)
>
> Without diode drops, each doubler yields 2Vin or 10 V, considering two diode drops (10- 1.4)=8.6 V is realistic. For a total of 4 doublers one expects 4·8.6=34.4 V out of 40 V. Consulting Figure 3.49, v(2) is about right;however, v(8) is <30 V instead of the anticipated 34.4 V. The bane of the Cockcroft-Walton multiplier is that each additional stage adds less than the previous stage. Thus, a practical limit to the number of stages exist. It is possible to overcome this limitation with a modification to the basic circuit. [3] Also note the time scale of 40 msec compared with 5 ms for previous circuits. It required 40 msec for the voltages to rise to a terminal value for this circuit. The netlist in Figure 3.49 has a “.tran 0.010m 50m” command to extend the simulation time to 50 msec; though, only 40 msec is plotted.
>
> The Cockcroft-Walton multiplier serves as a more efficient high voltage source for photomultiplier tubes requiring up to 2000 V. [3] Moreover, the tube has numerous dynodes, terminals requiring connection to the lower voltage “even numbered” nodes. The series string of multiplier taps replaces a heat generating resistive voltage divider of previous designs.
>
> ![[c136-064.webp|360]]
>
> ![[c136-065.webp|246]]
>
> An AC line operated Cockcroft-Walton multiplier provides high voltage to “ion generators” for neutralizing electrostatic charge and for air purifiers.
>
> - REVIEW:
>
> - A voltage multiplier produces a DC multiple (2,3,4, etc) of the AC peak input voltage.
>
> - The most basic multiplier is a half-wave doubler.
>
> - The full-wave double is a superior circuit as a doubler.
>
> - A tripler is a half-wave doubler and a conventional rectifier stage (peak detector).
>
> - A quadrupler is a pair of half-wave doublers
>
> - A long string of half-wave doublers is known as a Cockcroft-Walton multiplier.

## 3.9 Inductor commutating circuits

> [!sec]- Read 3.9
> A popular use of diodes is for the mitigation of inductive “kickback:” the pulses of high voltage produced when direct current through an inductor is interrupted. Take, for example, this simple circuit in Figure 3.50 with no protection against inductive kickback.
>
> ![[c136-066.webp|542]]
>
> When the pushbutton switch is actuated, current goes through the inductor, producing a magnetic field around it. When the switch is de-actuated, its contacts open, interrupting current through the inductor, and causing the magnetic field to rapidly collapse. Because the voltage induced in a coil of wire is directly proportional to the rate of change over time of magnetic flux (Faraday’s Law: e = NdΦ/dt), this rapid collapse of magnetism around the coil produces a high voltage “spike”.
>
> If the inductor in question is an electromagnet coil, such as in a solenoid or relay (constructed for the purpose of creating a physical force via its magnetic field when energized), the effect of inductive “kickback” serves no useful purpose at all. In fact, it is quite detrimental to the switch, as it causes excessive arcing at the contacts, greatly reducing their service life. Of the practical methods for mitigating the high voltage transient created when the switch is opened, none so simple as the so-called commutating diode in Figure 3.51.
>
> ![[c136-067.webp|542]]
>
> In this circuit, the diode is placed in parallel with the coil, such that it will be reverse-biased when DC voltage is applied to the coil through the switch. Thus, when the coil is energized, the diode conducts no current in Figure 3.51 (b).
>
> However, when the switch is opened, the coil’s inductance responds to the decrease in current by inducing a voltage of reverse polarity, in an effort to maintain current at the same magnitude and in the same direction. This sudden reversal of voltage polarity across the coil forward-biases the diode, and the diode provides a current path for the inductor’s current, so that its stored energy is dissipated slowly rather than suddenly in Figure 3.51 (c).
>
> As a result, the voltage induced in the coil by its collapsing magnetic field is quite low: merely the forward voltage drop of the diode, rather than hundreds of volts as before. Thus, the switch contacts experience a voltage drop equal to the battery voltage plus about 0.7 volts (if the diode is silicon) during this discharge time.
>
> In electronics parlance, commutation refers to the reversal of voltage polarity or current direction. Thus, the purpose of a commutating diode is to act whenever voltage reverses polarity, for example, on an inductor coil when current through it is interrupted. A less formal term for a commutating diode is snubber, because it “snubs” or “squelches” the inductive kickback.
>
> A noteworthy disadvantage of this method is the extra time it imparts to the coil’s discharge. Because the induced voltage is clamped to a very low value, its rate of magnetic flux change over time is comparatively slow. Remember that Faraday’s Law describes the magnetic flux rate-of-change (dΦ/dt) as being proportional to the induced, instantaneous voltage (e or v). If the instantaneous voltage is limited to some low figure, then the rate of change of magnetic flux over time will likewise be limited to a low (slow) figure.
>
> If an electromagnet coil is “snubbed” with a commutating diode, the magnetic field will dissipate at a relatively slow rate compared to the original scenario (no diode) where the field disappeared almost instantly upon switch release. The amount of time in question will most likely be less than one second, but it will be measurably slower than without a commutating diode in place. This may be an intolerable consequence if the coil is used to actuate an electromechanical relay, because the relay will possess a natural “time delay” upon coil deenergization, and an unwanted delay of even a fraction of a second may wreak havoc in some circuits.
>
> Unfortunately, one cannot eliminate the high-voltage transient of inductive kickback and maintain fast de-magnetization of the coil: Faraday’s Law will not be violated. However, if slow de-magnetization is unacceptable, a compromise may be struck between transient voltage and time by allowing the coil’s voltage to rise to some higher level (but not so high as without a commutating diode in place). The schematic in Figure 3.52 shows how this can be done.
>
> ![[c136-068.webp|542]]
>
> A resistor placed in series with the commutating diode allows the coil’s induced voltage to rise to a level greater than the diode’s forward voltage drop, thus hastening the process of demagnetization. This, of course, will place the switch contacts under greater stress, and so the resistor must be sized to limit that transient voltage at an acceptable maximum level.

## 3.10 Diode switching circuits

> [!sec]- Read 3.10
> Diodes can perform switching and digital logic operations. Forward and reverse bias switch a diode between the low and high impedance states, respectively. Thus, it serves as a switch.
>
> #### 3.10.1 Logic
>
> Diodes can perform digital logic functions: AND, and OR. Diode logic was used in early digital computers. It only finds limited application today. Sometimes it is convenient to fashion a single logic gate from a few diodes.
>
> ![[c136-069.webp|301]]
>
> An AND gate is shown in Figure 3.53. Logic gates have inputs and an output (Y) which is a function of the inputs. The inputs to the gate are high (logic 1), say 10 V, or low, 0 V (logic 0). In the figure, the logic levels are generated by switches. If a switch is up, the input is effectively high (1). If the switch is down, it connects a diode cathode to ground, which is low (0). The output depends on the combination of inputs at A and B. The inputs and output are customarily recorded in a “truth table” at (c) to describe the logic of a gate. At (a) all inputs are high (1). This is recorded in the last line of the truth table at (c). The output, Y, is high (1) due to the V+ on the top of the resistor. It is unaffected by open switches. At (b) switch A pulls the cathode of the connected diode low, pulling output Y low (0.7 V). This is recorded in the third line of the truth table. The second line of the truth table describes the output with the switches reversed from (b). Switch B pulls the diode and output low. The first line of the truth table recordes the Output=0 for both input low (0). The truth table describes a logical AND function. Summary: both inputs A and B high yields a high (1) out.
>
> A two input OR gate composed of a pair of diodes is shown in Figure 3.54. If both inputs are logic low at (a) as simulated by both switches “downward,” the output Y is pulled low by the resistor. This logic zero is recorded in the first line of the truth table at (c). If one of the inputs is high as at (b), or the other input is high, or both inputs high, the diode(s) conduct(s), pulling the output Y high. These results are reordered in the second through fourth lines of the truth table. Summary: any input “high” is a high out at Y.
>
> ![[c136-070.webp|542]]
>
> ![[c136-071.webp|45]]
>
> A backup battery may be OR-wired with a line operated DC power supply in Figure 3.54 (d) to power a load, even during a power failure. With AC power present, the line supply powers the load, assuming that it is a higher voltage than the battery. In the event of a power failure, the line supply voltage drops to 0 V; the battery powers the load. The diodes must be in series with the power sources to prevent a failed line supply from draining the battery, and to prevent it from over charging the battery when line power is available. Does your PC computer retain its BIOS setting when powered off? Does your VCR (video cassette recorder) retain the clock setting after a power failure? (PC Yes, old VCR no, new VCR yes.)
>
> #### 3.10.2 Analog switch
>
> Diodes can switch analog signals. A reverse biased diode appears to be an open circuit. A forward biased diode is a low resistance conductor. The only problem is isolating the AC signal being switched from the DC control signal. The circuit in Figure 3.55 is a parallel resonant network: resonant tuning inductor paralleled by one (or more) of the switched resonator capacitors. This parallel LC resonant circuit could be a preselector filter for a radio receiver. It could be the frequency determining network of an oscillator (not shown). The digital control lines may be driven by a microprocessor interface.
>
> ![[c136-072.webp|242]]
>
> ![[c136-073.webp|542]]
>
> The large value DC blocking capacitor grounds the resonant tuning inductor for AC while blocking DC. It would have a low reactance compared to the parallel LC reactances. This prevents the anode DC voltage from being shorted to ground by the resonant tuning inductor. A switched resonator capacitor is selected by pulling the corresponding digital control low. This forward biases the switching diode. The DC current path is from +5 V through an RF choke (RFC), a switching diode, and an RFC to ground via the digital control. The purpose of the RFC at the +5 V is to keep AC out of the +5 V supply. The RFC in series with the digital control is to keep AC out of the external control line. The decoupling capacitor shorts the little AC leaking through the RFC to ground, bypassing the external digital control line.
>
> With all three digital control lines high (≥+5 V), no switched resonator capacitors are selected due to diode reverse bias. Pulling one or more lines low, selects one or more switched resonator capacitors, respectively. As more capacitors are switched in parallel with the resonant tuning inductor, the resonant frequency decreases.
>
> The reverse biased diode capacitance may be substantial compared with very high frequency or ultra high frequency circuits. PIN diodes may be used as switches for lower capacitance.

## 3.11 Zener diodes

> [!sec]- Read 3.11
> If we connect a diode and resistor in series with a DC voltage source so that the diode is forward-biased, the voltage drop across the diode will remain fairly constant over a wide range of power supply voltages as in Figure 3.56 (a).
>
> According to the “diode equation” (page 101), the current through a forward-biased PN junction is proportional to e raised to the power of the forward voltage drop. Because this is an exponential function, current rises quite rapidly for modest increases in voltage drop. Another way of considering this is to say that voltage dropped across a forward-biased diode changes little for large variations in diode current. In the circuit shown in Figure 3.56 (a), diode current is limited by the voltage of the power supply, the series resistor, and the diode’s voltage drop, which as we know doesn’t vary much from 0.7 volts. If the power supply voltage were to be increased, the resistor’s voltage drop would increase almost the same amount, and the diode’s voltage drop just a little. Conversely, a decrease in power supply voltage would result in an almost equal decrease in resistor voltage drop, with just a little decrease in diode voltage drop. In a word, we could summarize this behavior by saying that the diode is regulating the voltage drop at approximately 0.7 volts.
>
> Voltage regulation is a useful diode property to exploit. Suppose we were building some kind of circuit which could not tolerate variations in power supply voltage, but needed to be powered by a chemical battery, whose voltage changes over its lifetime. We could form a circuit as shown and connect the circuit requiring steady voltage across the diode, where it would receive an unchanging 0.7 volts.
>
> This would certainly work, but most practical circuits of any kind require a power supply voltage in excess of 0.7 volts to properly function. One way we could increase our voltage regulation point would be to connect multiple diodes in series, so that their individual forward voltage drops of 0.7 volts each would add to create a larger total. For instance, if we had ten diodes in series, the regulated voltage would be ten times 0.7, or 7 volts in Figure 3.56 (b).
>
> ![[c136-074.webp|525]]
>
> So long as the battery voltage never sagged below 7 volts, there would always be about 7 volts dropped across the ten-diode “stack.”
>
> If larger regulated voltages are required, we could either use more diodes in series (an inelegant option, in my opinion), or try a fundamentally different approach. We know that diode forward voltage is a fairly constant figure under a wide range of conditions, but so is reverse breakdown voltage, and breakdown voltage is typically much, much greater than forward voltage. If we reversed the polarity of the diode in our single-diode regulator circuit and increased the power supply voltage to the point where the diode “broke down” (could no longer withstand the reverse-bias voltage impressed across it), the diode would similarly regulate the voltage at that breakdown point, not allowing it to increase further as in Figure 3.57 (a).
>
> Unfortunately, when normal rectifying diodes “break down,” they usually do so destructively. However, it is possible to build a special type of diode that can handle breakdown without failing completely. This type of diode is called a zener diode, and its symbol looks like Figure 3.57 (b).
>
> When forward-biased, zener diodes behave much the same as standard rectifying diodes: they have a forward voltage drop which follows the “diode equation” and is about 0.7 volts.
>
> ![[c136-075.webp|542]]
>
> In reverse-bias mode, they do not conduct until the applied voltage reaches or exceeds the socalled zener voltage, at which point the diode is able to conduct substantial current, and in doing so will try to limit the voltage dropped across it to that zener voltage point. So long as the power dissipated by this reverse current does not exceed the diode’s thermal limits, the diode will not be harmed.
>
> Zener diodes are manufactured with zener voltages ranging anywhere from a few volts to hundreds of volts. This zener voltage changes slightly with temperature, and like common carbon-composition resistor values, may be anywhere from 5 percent to 10 percent in error from the manufacturer’s specifications. However, this stability and accuracy is generally good enough for the zener diode to be used as a voltage regulator device in common power supply circuit in Figure 3.58.
>
> ![[c136-076.webp|380]]
>
> Please take note of the zener diode’s orientation in the above circuit: the diode is reversebiased, and intentionally so. If we had oriented the diode in the “normal” way, so as to be forward-biased, it would only drop 0.7 volts, just like a regular rectifying diode. If we want to exploit this diode’s reverse breakdown properties, we must operate it in its reverse-bias mode. So long as the power supply voltage remains above the zener voltage (12.6 volts, in this example), the voltage dropped across the zener diode will remain at approximately 12.6 volts.
>
> Like any semiconductor device, the zener diode is sensitive to temperature. Excessive temperature will destroy a zener diode, and because it both drops voltage and conducts current, it produces its own heat in accordance with Joule’s Law (P=IE). Therefore, one must be careful to design the regulator circuit in such a way that the diode’s power dissipation rating is not exceeded. Interestingly enough, when zener diodes fail due to excessive power dissipation, they usually fail shorted rather than open. A diode failed in this manner is readily detected: it drops almost zero voltage when biased either way, like a piece of wire.
>
> Let’s examine a zener diode regulating circuit mathematically, determining all voltages, currents, and power dissipations. Taking the same form of circuit shown earlier, we’ll perform calculations assuming a zener voltage of 12.6 volts, a power supply voltage of 45 volts, and a series resistor value of 1000 Ω(we’ll regard the zener voltage to be exactly 12.6 volts so as to avoid having to qualify all figures as “approximate” in Figure 3.59 (a)
>
> If the zener diode’s voltage is 12.6 volts and the power supply’s voltage is 45 volts, there will be 32.4 volts dropped across the resistor (45 volts - 12.6 volts = 32.4 volts). 32.4 volts dropped across 1000 Ωgives 32.4 mA of current in the circuit. (Figure 3.59 (b))
>
> ![[c136-077.webp|542]]
>
> Power is calculated by multiplying current by voltage (P=IE), so we can calculate power dissipations for both the resistor and the zener diode quite easily:
>
> ![[c136-078.webp|156]]
>
> ![[c136-079.webp|149]]
>
> A zener diode with a power rating of 0.5 watt would be adequate, as would a resistor rated for 1.5 or 2 watts of dissipation.
>
> If excessive power dissipation is detrimental, then why not design the circuit for the least amount of dissipation possible? Why not just size the resistor for a very high value of resistance, thus severely limiting current and keeping power dissipation figures very low? Take this circuit, for example, with a 100 kΩresistor instead of a 1 kΩresistor. Note that both the power supply voltage and the diode’s zener voltage in Figure 3.60 are identical to the last example:
>
> With only 1/100 of the current we had before (324 µA instead of 32.4 mA), both power dissipation figures should be 100 times smaller:
>
> ![[c136-080.webp|288]]
>
> ![[c136-081.webp|150]]
>
> ![[c136-082.webp|143]]
>
> Seems ideal, doesn’t it? Less power dissipation means lower operating temperatures for both the diode and the resistor, and also less wasted energy in the system, right? A higher resistance value does reduce power dissipation levels in the circuit, but it unfortunately introduces another problem. Remember that the purpose of a regulator circuit is to provide a stable voltage for another circuit. In other words, we’re eventually going to power something with 12.6 volts, and this something will have a current draw of its own. Consider our first regulator circuit, this time with a 500 Ωload connected in parallel with the zener diode in Figure 3.61.
>
> ![[c136-083.webp|415]]
>
> If 12.6 volts is maintained across a 500 Ωload, the load will draw 25.2 mA of current. In order for the 1 kΩseries “dropping” resistor to drop 32.4 volts (reducing the power supply’s voltage of 45 volts down to 12.6 across the zener), it still must conduct 32.4 mA of current. This leaves 7.2 mA of current through the zener diode.
>
> Now consider our “power-saving” regulator circuit with the 100 kΩdropping resistor, delivering power to the same 500 Ωload. What it is supposed to do is maintain 12.6 volts across the load, just like the last circuit. However, as we will see, it cannot accomplish this task.
>
> (Figure 3.62)
>
> ![[c136-084.webp|453]]
>
> With the larger value of dropping resistor in place, there will only be about 224 mV of voltage across the 500 Ωload, far less than the expected value of 12.6 volts! Why is this? If we actually had 12.6 volts across the load, it would draw 25.2 mA of current, as before. This load current would have to go through the series dropping resistor as it did before, but with a new (much larger!) dropping resistor in place, the voltage dropped across that resistor with 25.2 mA of current going through it would be 2,520 volts! Since we obviously don’t have that much voltage supplied by the battery, this cannot happen.
>
> The situation is easier to comprehend if we temporarily remove the zener diode from the circuit and analyze the behavior of the two resistors alone in Figure 3.63.
>
> ![[c136-085.webp|361]]
>
> Both the 100 kΩdropping resistor and the 500 Ωload resistance are in series with each other, giving a total circuit resistance of 100.5 kΩ. With a total voltage of 45 volts and a total resistance of 100.5 kΩ, Ohm’s Law (I=E/R) tells us that the current will be 447.76 µA. Figuring voltage drops across both resistors (E=IR), we arrive at 44.776 volts and 224 mV, respectively. If we were to re-install the zener diode at this point, it would “see” 224 mV across it as well, being in parallel with the load resistance. This is far below the zener breakdown voltage of the diode and so it will not “break down” and conduct current. For that matter, at this low voltage the diode wouldn’t conduct even if it were forward-biased! Thus, the diode ceases to regulate voltage. At least 12.6 volts must be dropped across to “activate” it.
>
> The analytical technique of removing a zener diode from a circuit and seeing whether or not enough voltage is present to make it conduct is a sound one. Just because a zener diode happens to be connected in a circuit doesn’t guarantee that the full zener voltage will always be dropped across it! Remember that zener diodes work by limiting voltage to some maximum level; they cannot make up for a lack of voltage.
>
> In summary, any zener diode regulating circuit will function so long as the load’s resistance is equal to or greater than some minimum value. If the load resistance is too low, it will draw too much current, dropping too much voltage across the series dropping resistor, leaving insufficient voltage across the zener diode to make it conduct. When the zener diode stops conducting current, it can no longer regulate voltage, and the load voltage will fall below the regulation point.
>
> Our regulator circuit with the 100 kΩdropping resistor must be good for some value of load resistance, though. To find this acceptable load resistance value, we can use a table to calculate resistance in the two-resistor series circuit (no diode), inserting the known values of total voltage and dropping resistor resistance, and calculating for an expected load voltage of 12.6 volts:
>
> ![[c136-086.webp|268]]
>
> With 45 volts of total voltage and 12.6 volts across the load, we should have 32.4 volts across Rdropping:
>
> ![[c136-087.webp|268]]
>
> With 32.4 volts across the dropping resistor, and 100 kΩworth of resistance in it, the current through it will be 324 µA:
>
> ![[c136-088.webp|268]]
>
> ![[c136-089.webp|70]]
>
> Being a series circuit, the current is equal through all components at any given time:
>
> ![[c136-090.webp|310]]
>
> ITotal = I1 = I2 = . . . In Calculating load resistance is now a simple matter of Ohm’s Law (R = E/I), giving us 38.889 kΩ:
>
> ![[c136-091.webp|268]]
>
> ![[c136-092.webp|70]]
>
> Thus, if the load resistance is exactly 38.889 kΩ, there will be 12.6 volts across it, diode or no diode. Any load resistance smaller than 38.889 kΩwill result in a load voltage less than 12.6 volts, diode or no diode. With the diode in place, the load voltage will be regulated to a maximum of 12.6 volts for any load resistance greater than 38.889 kΩ.
>
> With the original value of 1 kΩfor the dropping resistor, our regulator circuit was able to adequately regulate voltage even for a load resistance as low as 500 Ω. What we see is a tradeoff between power dissipation and acceptable load resistance. The higher-value dropping resistor gave us less power dissipation, at the expense of raising the acceptable minimum load resistance value. If we wish to regulate voltage for low-value load resistances, the circuit must be prepared to handle higher power dissipation.
>
> Zener diodes regulate voltage by acting as complementary loads, drawing more or less current as necessary to ensure a constant voltage drop across the load. This is analogous to regulating the speed of an automobile by braking rather than by varying the throttle position: not only is it wasteful, but the brakes must be built to handle all the engine’s power when the driving conditions don’t demand it. Despite this fundamental inefficiency of design, zener diode regulator circuits are widely employed due to their sheer simplicity. In high-power applications where the inefficiencies would be unacceptable, other voltage-regulating techniques are applied. But even then, small zener-based circuits are often used to provide a “reference” voltage to drive a more efficient amplifier circuit controlling the main power.
>
> Zener diodes are manufactured in standard voltage ratings listed in Table 3.1. The table “Common zener diode voltages” lists common voltages for 0.3W and 1.3W parts. The wattage corresponds to die and package size, and is the power that the diode may dissipate without damage.
>
> Table 3.1: Common zener diode voltages 0.5W 2.7V 3.0V 3.3V 3.6V 3.9V 4.3V 4.7V 5.1V 5.6V 6.2V 6.8V 7.5V 8.2V 9.1V 10V 11V 12V 13V 15V 16V 18V 20V 24V 27V 30V 1.3W 4.7V 5.1V 5.6V 6.2V 6.8V 7.5V 8.2V 9.1V 10V 11V 12V 13V 15V 16V 18V 20V 22V 24V 27V 30V 33V 36V 39V 43V 47V 51V 56V 62V 68V 75V 100V 200V
>
> **Zener diode clipper:** A clipping circuit which clips the peaks of waveform at approximately the zener voltage of the diodes. The circuit of Figure 3.64 has two zeners connected series opposing to symmetrically clip a waveform at nearly the Zener voltage. The resistor limits current drawn by the zeners to a safe value.
>
> ![[c136-093.webp|119]]
>
> ![[c136-094.webp|299]]
>
> The zener breakdown voltage for the diodes is set at 10 V by the diode model parameter “bv=10” in the spice net list in Figure 3.64. This causes the zeners to clip at about 10 V. The back-to-back diodes clip both peaks. For a positive half-cycle, the top zener is reverse biased, breaking down at the zener voltage of 10 V. The lower zener drops approximately 0.7 V since it is forward biased. Thus, a more accurate clipping level is 10+0.7=10.7V. Similar negative half-cycle clipping occurs a -10.7 V. (Figure 3.65) shows the clipping level at a little over ±10 V.
>
> - REVIEW:
>
> - Zener diodes are designed to be operated in reverse-bias mode, providing a relatively low, stable breakdown, or zener voltage at which they begin to conduct substantial reverse current.
>
> ![[c136-095.webp|410]]
>
> - A zener diode may function as a voltage regulator by acting as an accessory load, drawing more current from the source if the voltage is too high, and less if it is too low.

## 3.12 Special-purpose diodes

> [!sec]- Read 3.12
> #### 3.12.1 Schottky diodes
>
> Schottky diodes are constructed of a metal-to-N junction rather than a P-N semiconductor junction. Also known as hot-carrier diodes, Schottky diodes are characterized by fast switching times (low reverse-recovery time), low forward voltage drop (typically 0.25 to 0.4 volts for a metal-silicon junction), and low junction capacitance.
>
> The schematic symbol for a schottky diode is shown in Figure 3.66.
>
> ![[c136-096.webp|268]]
>
> The forward voltage drop (VF ), reverse-recovery time (trr), and junction capacitance (CJ) of Schottky diodes are closer to ideal than the average “rectifying” diode. This makes them well suited for high-frequency applications. Unfortunately, though, Schottky diodes typically have lower forward current (IF ) and reverse voltage (VRRM and VDC) ratings than rectifying diodes and are thus unsuitable for applications involving substantial amounts of power. Though they are used in low voltage switching regulator power supplies.
>
> Schottky diode technology finds broad application in high-speed computer circuits, where the fast switching time equates to high speed capability, and the low forward voltage drop equates to less power dissipation when conducting.
>
> Switching regulator power supplies operating at 100’s of kHz cannot use conventional silicon diodes as rectifiers because of their slow switching speed . When the signal applied to a diode changes from forward to reverse bias, conduction continues for a short time, while carriers are being swept out of the depletion region. Conduction only ceases after this tr reverse recovery time has expired. Schottky diodes have a shorter reverse recovery time.
>
> Regardless of switching speed, the 0.7 V forward voltage drop of silicon diodes causes poor efficiency in low voltage supplies. This is not a problem in, say, a 10 V supply. In a 1 V supply the 0.7 V drop is a substantial portion of the output. One solution is to use a schottky power diode which has a lower forward drop.
>
> #### 3.12.2 Tunnel diodes
>
> Tunnel diodes exploit a strange quantum phenomenon called resonant tunneling to provide a negative resistance forward-bias characteristics. When a small forward-bias voltage is applied across a tunnel diode, it begins to conduct current. (Figure 3.67(b)) As the voltage is increased, the current increases and reaches a peak value called the peak current (IP ). If the voltage is increased a little more, the current actually begins to decrease until it reaches a low point called the valley current (IV ). If the voltage is increased further yet, the current begins to increase again, this time without decreasing into another “valley.” The schematic symbol for the tunnel diode shown in Figure 3.67(a).
>
> ![[c136-097.webp|514]]
>
> The forward voltages necessary to drive a tunnel diode to its peak and valley currents are known as peak voltage (VP ) and valley voltage (VV ), respectively. The region on the graph where current is decreasing while applied voltage is increasing (between VP and VV on the horizontal scale) is known as the region of negative resistance.
>
> Tunnel diodes, also known as Esaki diodes in honor of their Japanese inventor Leo Esaki, are able to transition between peak and valley current levels very quickly, “switching” between high and low states of conduction much faster than even Schottky diodes. Tunnel diode characteristics are also relatively unaffected by changes in temperature.
>
> Tunnel diodes are heavily doped in both the P and N regions, 1000 times the level in a rectifier. This can be seen in Figure 3.68. Standard diodes are to the far left, zener diodes near to the left, and tunnel diodes to the right of the dashed line. The heavy doping produces an unusually thin depletion region. This produces an unusually low reverse breakdown voltage with high leakage. The thin depletion region causes high capacitance. To overcome this, the tunnel diode junction area must be tiny. The forward diode characteristic consists of two regions: a normal forward diode characteristic with current rising exponentially beyond VF , 0.3 V for Ge, 0.7 V for Si. Between 0 V and VF is an additional “negative resistance” characteristic peak. This is due to quantum mechanical tunneling involving the dual particle-wave nature of electrons. The depletion region is thin enough compared with the equivalent wavelength of the electron that they can tunnel through. They do not have to overcome the normal forward diode voltage VF . The energy level of the conduction band of the N-type material overlaps the level of the valence band in the P-type region. With increasing voltage, tunneling begins; the levels overlap; current increases, up to a point. As current increases further, the energy levels overlap less; current decreases with increasing voltage. This is the “negative resistance” portion of the curve.
>
> ![[c136-098.webp|433]]
>
> Tunnel diodes are not good rectifiers, as they have relatively high “leakage” current when reverse-biased. Consequently, they find application only in special circuits where their unique tunnel effect has value. To exploit the tunnel effect, these diodes are maintained at a bias voltage somewhere between the peak and valley voltage levels, always in a forward-biased polarity (anode positive, and cathode negative).
>
> Perhaps the most common application of a tunnel diode is in simple high-frequency oscillator circuits as in Figure 3.67(c), where it allows a DC voltage source to contribute power to an LC “tank” circuit, the diode conducting when the voltage across it reaches the peak (tunnel) level and effectively insulating at all other voltages. The resistors bias the tunnel diode at a few tenths of a volt centered on the negative resistance portion of the characteristic curve. The L-C resonant circuit may be a section of waveguide for microwave operation. Oscillation to 5 GHz is possible.
>
> At one time the tunnel diode was the only solid-state microwave amplifier available. Tunnel diodes were popular starting in the 1960’s. They were longer lived than traveling wave tube amplifiers, an important consideration in satellite transmitters. Tunnel diodes are also resistant to radiation because of the heavy doping. Today various transistors operate at microwave frequencies. Even small signal tunnel diodes are expensive and difficult to find today. There is one remaining manufacturer of germanium tunnel diodes, and none for silicon devices. They are sometimes used in military equipment because they are insensitive to radiation and large temperature changes.
>
> There has been some research involving possible integration of silicon tunnel diodes into CMOS integrated circuits. They are thought to be capable of switching at 100 GHz in digital circuits. The sole manufacturer of germanium devices produces them one at a time. A batch process for silicon tunnel diodes must be developed, then integrated with conventional CMOS processes. [21]
>
> The Esaki tunnel diode should not be confused with the resonant tunneling diode (page 84), of more complex construction from compound semiconductors. The RTD is a more recent development capable of higher speed.
>
> #### 3.12.3 Light-emitting diodes
>
> Diodes, like all semiconductor devices, are governed by the principles described in quantum physics. One of these principles is the emission of specific-frequency radiant energy whenever electrons fall from a higher energy level to a lower energy level. This is the same principle at work in a neon lamp, the characteristic pink-orange glow of ionized neon due to the specific energy transitions of its electrons in the midst of an electric current. The unique color of a neon lamp’s glow is due to the fact that its neon gas inside the tube, and not due to the particular amount of current through the tube or voltage between the two electrodes. Neon gas glows pinkish-orange over a wide range of ionizing voltages and currents. Each chemical element has its own “signature” emission of radiant energy when its electrons “jump” between different, quantized energy levels. Hydrogen gas, for example, glows red when ionized; mercury vapor glows blue. This is what makes spectrographic identification of elements possible.
>
> Electrons flowing through a PN junction experience similar transitions in energy level, and emit radiant energy as they do so. The frequency of this radiant energy is determined by the crystal structure of the semiconductor material, and the elements comprising it. Some semiconductor junctions, composed of special chemical combinations, emit radiant energy within the spectrum of visible light as the electrons change energy levels. Simply put, these junctions glow when forward biased. A diode intentionally designed to glow like a lamp is called a light-emitting diode, or LED.
>
> Forward biased silicon diodes give off heat as electron and holes from the N-type and P-type regions, respectively, recombine at the junction. In a forward biased LED, the recombination of electrons and holes in the active region in Figure 3.69 (c) yields photons. This process is known as electroluminescence. To give off photons, the potential barrier through which the electrons fall must be higher than for a silicon diode. The forward diode drop can range to a few volts for some color LEDs.
>
> Diodes made from a combination of the elements gallium, arsenic, and phosphorus (called gallium-arsenide-phosphide) glow bright red, and are some of the most common LEDs manufactured. By altering the chemical constituency of the PN junction, different colors may be obtained. Early generations of LEDs were red, green, yellow, orange, and infra-red, later generations included blue and ultraviolet, with violet being the latest color added to the selection. Other colors may be obtained by combining two or more primary-color (red, green, and blue) LEDs together in the same package, sharing the same optical lens. This allowed for multicolor LEDs, such as tricolor LEDs (commercially available in the 1980’s) using red and green (which can create yellow) and later RGB LEDs (red, green, and blue), which cover the entire color spectrum.
>
> The schematic symbol for an LED is a regular diode shape inside of a circle, with two small arrows pointing away (indicating emitted light), shown in Figure 3.69.
>
> ![[c136-099.webp|542]]
>
> ![[c136-100.webp|218]]
>
> This notation of having two small arrows pointing away from the device is common to the schematic symbols of all light-emitting semiconductor devices. Conversely, if a device is lightactivated (meaning that incoming light stimulates it), then the symbol will have two small arrows pointing toward it. LEDs can sense light. They generate a small voltage when exposed to light, much like a solar cell on a small scale. This property can be gainfully applied in a variety of light-sensing circuits.
>
> Because LEDs are made of different chemical substances than silicon diodes, their forward voltage drops will be different. Typically, LEDs have much larger forward voltage drops than rectifying diodes, anywhere from about 1.6 volts to over 3 volts, depending on the color. Typical operating current for a standard-sized LED is around 20 mA. When operating an LED from a DC voltage source greater than the LED’s forward voltage, a series-connected “dropping” resistor must be included to prevent full source voltage from damaging the LED. Consider the example circuit in Figure 3.70 (a) using a 6 V source.
>
> With the LED dropping 1.6 volts, there will be 4.4 volts dropped across the resistor. Sizing the resistor for an LED current of 20 mA is as simple as taking its voltage drop (4.4 volts) and dividing by circuit current (20 mA), in accordance with Ohm’s Law (R=E/I). This gives us a figure of 220 Ω. Calculating power dissipation for this resistor, we take its voltage drop and multiply by its current (P=IE), and end up with 88 mW, well within the rating of a 1/8 watt resistor. Higher battery voltages will require larger-value dropping resistors, and possibly higher-power rating resistors as well. Consider the example in Figure 3.70 (b) for a supply voltage of 24 volts:
>
> Here, the dropping resistor must be increased to a size of 1.12 kΩto drop 22.4 volts at 20 mA so that the LED still receives only 1.6 volts. This also makes for a higher resistor power dissipation: 448 mW, nearly one-half a watt of power! Obviously, a resistor rated for 1/8 watt power dissipation or even 1/4 watt dissipation will overheat if used here.
>
> ![[c136-101.webp|488]]
>
> Dropping resistor values need not be precise for LED circuits. Suppose we were to use a 1 kΩresistor instead of a 1.12 kΩresistor in the circuit shown above. The result would be a slightly greater circuit current and LED voltage drop, resulting in a brighter light from the LED and slightly reduced service life. A dropping resistor with too much resistance (say, 1.5 kΩinstead of 1.12 kΩ) will result in less circuit current, less LED voltage, and a dimmer light. LEDs are quite tolerant of variation in applied power, so you need not strive for perfection in sizing the dropping resistor.
>
> Multiple LEDs are sometimes required, say in lighting. If LEDs are operated in parallel, each must have its own current limiting resistor as in Figure 3.71 (a) to ensure currents dividing more equally. However, it is more efficient to operate LEDs in series (Figure 3.71 (b)) with a single dropping resistor. As the number of series LEDs increases the series resistor value must decrease to maintain current, to a point. The number of LEDs in series (Vf) cannot exceed the capability of the power supply. Multiple series strings may be employed as in Figure 3.71 (c).
>
> In spite of equalizing the currents in multiple LEDs, the brightness of the devices may not match due to variations in the individual parts. Parts can be selected for brightness matching for critical applications.
>
> ![[c136-102.webp|427]]
>
> Also because of their unique chemical makeup, LEDs have much, much lower peak-inverse voltage (PIV) ratings than ordinary rectifying diodes. A typical LED might only be rated at 5 volts in reverse-bias mode. Therefore, when using alternating current to power an LED, connect a protective rectifying diode anti-parallel with the LED to prevent reverse breakdown every other half-cycle as in Figure 3.72 (a).
>
> ![[c136-103.webp|263]]
>
> The anti-parallel diode in Figure 3.72 can be replaced with an anti-parallel LED. The resulting pair of anti-parallel LED’s illuminate on alternating half-cycles of the AC sinewave. This configuration draws 20 ma, splitting it equally between the LED’s on alternating AC half cycles. Each LED only receives 10 mA due to this sharing. The same is true of the LED antiparallel combination with a rectifier. The LED only receives 10 ma. If 20 mA was required for the LED(s), The resistor value could be halved.
>
> The forward voltage drop of LED’s is inversely proportional to the wavelength (λ). As wavelength decreases going from infrared to visible colors to ultraviolet, Vf increases. While this trend is most obvious in the various devices from a single manufacturer, The voltage range for a particular color LED from various manufacturers varies. This range of voltages is shown in Table 3.2.
>
> Table 3.2: Optical and electrical properties of LED’s LED λ nm (= 10 −9m) Vf(from) Vf (to) infrared 940 1.2 1.7 red 660 1.5 2.4 orange 602-620 2.1 2.2 yellow, green 560-595 1.7 2.8 white, blue, violet - 3 4 ultraviolet 370 4.2 4.8
>
> As lamps, LEDs are superior to incandescent bulbs in many ways. First and foremost is efficiency: LEDs output far more light power per watt of electrical input than an incandescent lamp. This is a significant advantage if the circuit in question is battery-powered, efficiency translating to longer battery life. Second is the fact that LEDs are far more reliable, having a much greater service life than incandescent lamps. This is because LEDs are “cold” devices: they operate at much cooler temperatures than an incandescent lamp with a white-hot metal filament, susceptible to breakage from mechanical and thermal shock. Third is the high speed at which LEDs may be turned on and off. This advantage is also due to the “cold” operation of LEDs: they don’t have to overcome thermal inertia in transitioning from off to on or vice versa. For this reason, LEDs are used to transmit digital (on/off) information as pulses of light, conducted in empty space or through fiber-optic cable, at very high rates of speed (millions of pulses per second).
>
> LEDs excel in monochromatic lighting applications like traffic signals and automotive tail lights. Incandescents are abysmal in this application since they require filtering, decreasing efficiency. LEDs do not require filtering.
>
> One major disadvantage of using LEDs as sources of illumination is their monochromatic (single-color) emission. No one wants to read a book under the light of a red, green, or blue LED. However, if used in combination, LED colors may be mixed for a more broad-spectrum glow. A new broad spectrum light source is the white LED. While small white panel indicators have been available for many years, illumination grade devices are still in development.
>
> Table 3.3: Efficiency of lighting Lamp type Efficiency lumen/watt Life hrs notes White LED 35 100,000 costly White LED, future 100 100,000 R&D target Incandescent 12 1000 inexpensive Halogen 15-17 2000 high quality light Compact fluorescent 50-100 10,000 cost effective Sodium vapor, lp 70-200 20,000 outdoor Mercury vapor 13-48 18,000 outdoor
>
> A white LED is a blue LED exciting a phosphor which emits yellow light. The blue plus yellow approximates white light. The nature of the phosphor determines the characteristics of the light. A red phosphor may be added to improve the quality of the yellow plus blue mixture at the expense of efficiency. Table 3.3 compares white illumination LEDs to expected future devices and other conventional lamps. Efficiency is measured in lumens of light output per watt of input power. If the 50 lumens/watt device can be improved to 100 lumens/watt, white LEDs will be comparable to compact fluorescent lamps in efficiency.
>
> LEDs in general have been a major subject of R&D since the 1960’s. Because of this it is impractical to cover all geometries, chemistries, and characteristics that have been created over the decades. The early devices were relatively dim and took moderate currents. The efficiencies have been improved in later generations to the point it is hazardous to look closely and directly into an illuminated LED. This can result in eye damage, and the LEDs only required a minor increase in dropping voltage (Vf) and current. Modern high intensity devices have reached 180 lumens using 0.7 Amps (82 lumens/watt, Luxeon Rebel series cool white), and even higher intensity models can use even higher currents with a corresponding increase in brightness. Other developments, such as quantum dots, are the subject of current research, so expect to see new things for these devices in the future
>
> #### 3.12.4 Laser diodes
>
> The laser diode is a further development upon the regular light-emitting diode, or LED. The term “laser” itself is actually an acronym, despite the fact its often written in lower-case letters. “Laser” stands for Light Amplification by Stimulated Emission of Radiation, and refers to another strange quantum process whereby characteristic light emitted by electrons falling from high-level to low-level energy states in a material stimulate other electrons in a substance to make similar “jumps,” the result being a synchronized output of light from the material. This synchronization extends to the actual phase of the emitted light, so that all light waves emitted from a “lasing” material are not just the same frequency (color), but also the same phase as each other, so that they reinforce one another and are able to travel in a very tightly-confined, nondispersing beam. This is why laser light stays so remarkably focused over long distances: each and every light wave coming from the laser is in step with each other.
>
> ![[c136-104.webp|542]]
>
> Incandescent lamps produce “white” (mixed-frequency, or mixed-color) light as in Figure 3.73 (a). Regular LEDs produce monochromatic light: same frequency (color), but different phases, resulting in similar beam dispersion in Figure 3.73 (b). Laser LEDs produce coherent light: light that is both monochromatic (single-color) and monophasic (single-phase), resulting in precise beam confinement as in Figure 3.73 (c).
>
> Laser light finds wide application in the modern world: everything from surveying, where a straight and nondispersing light beam is very useful for precise sighting of measurement markers, to the reading and writing of optical disks, where only the narrowness of a focused laser beam is able to resolve the microscopic “pits” in the disk’s surface comprising the binary 1’s and 0’s of digital information. Some laser diodes require special high-power “pulsing” circuits to deliver large quantities of voltage and current in short bursts. Other laser diodes may be operated continuously at lower power. In the continuous laser, laser action occurs only within a certain range of diode current, necessitating some form of current-regulator circuit. As laser diodes age, their power requirements may change (more current required for less output power), but it should be remembered that low-power laser diodes, like LEDs, are fairly long-lived devices, with typical service lives in the tens of thousands of hours.
>
> #### 3.12.5 Photodiodes
>
> A photodiode is a diode optimized to produce an electron current flow in response to irradiation by ultraviolet, visible, or infrared light. Silicon is most often used to fabricate photodiodes; though, germanium and gallium arsenide can be used. The junction through which light enters the semiconductor must be thin enough to pass most of the light on to the active region (depletion region) where light is converted to electron hole pairs.
>
> In Figure 3.74 a shallow P-type diffusion into an N-type wafer produces a PN junction near the surface of the wafer. The P-type layer needs to be thin to pass as much light as possible. A heavy N+ diffusion on the back of the wafer makes contact with metalization. The top metalization may be a fine grid of metallic fingers on the top of the wafer for large cells. In small photodiodes, the top contact might be a sole bond wire contacting the bare P-type silicon top.
>
> ![[c136-105.webp|365]]
>
> ![[c136-106.webp|43]]
>
> Light entering the top of the photodiode stack fall off exponentially in with depth of the silicon. A thin top P-type layer allows most photons to pass into the depletion region where electron-hole pairs are formed. The electric field across the depletion region due to the built in diode potential causes electrons to be swept into the N-layer, holes into the P-layer. Actually electron-hole pairs may be formed in any of the semiconductor regions. However, those formed in the depletion region are most likely to be separated into the respective N and P-regions. Many of the electron-hole pairs formed in the P and N-regions recombine. Only a few do so in the depletion region. Thus, a few electron-hole pairs in the N and P-regions, and most in the depletion region contribute to photocurrent, that current resulting from light falling on the photodiode.
>
> The voltage out of a photodiode may be observed. Operation in this photovoltaic (PV) mode is not linear over a large dynamic range, though it is sensitive and has low noise at frequencies less than 100 kHz. The preferred mode of operation is often photocurrent (PC) mode because the current is linearly proportional to light flux over several decades of intensity, and higher frequency response can be achieved. PC mode is achieved with reverse bias or zero bias on the photodiode. A current amplifier (transimpedance amplifier) should be used with a photodiode in PC mode. Linearity and PC mode are achieved as long as the diode does not become forward biased.
>
> High speed operation is often required of photodiodes, as opposed to solar cells. Speed is a function of diode capacitance, which can be minimized by decreasing cell area. Thus, a sensor for a high speed fiber optic link will use an area no larger than necessary, say 1 mm2. Capacitance may also be decreased by increasing the thickness of the depletion region, in the manufacturing process or by increasing the reverse bias on the diode.
>
> **PIN diode** The p-i-n diode or PIN diode is a photodiode with an intrinsic layer between the P and N-regions as in Figure 3.75. The P-Intrinsic-N structure increases the distance between the P and N conductive layers, decreasing capacitance, increasing speed. The volume of the photo sensitive region also increases, enhancing conversion efficiency. The bandwidth can extend to 10’s of gHz. PIN photodiodes are the preferred for high sensitivity, and high speed at moderate cost.
>
> ![[c136-107.webp|542]]
>
> **Avalanche photo diode:** An avalanche photodiode (APD)designed to operate at high reverse bias exhibits an electron multiplier effect analogous to a photomultiplier tube. The reverse bias can run from 10’s of volts to nearly 2000 V. The high level of reverse bias accelerates photon created electron-hole pairs in the intrinsic region to a high enough velocity to free additional carriers from collisions with the crystal lattice. Thus, many electrons per photon result. The motivation for the APD is to achieve amplification within the photodiode to overcome noise in external amplifiers. This works to some extent. However, the APD creates noise of its own. At high speed the APD is superior to a PIN diode amplifier combination, though not for low speed applications. APD’s are expensive, roughly the price of a photomultiplier tube. So, they are only competitive with PIN photodiodes for niche applications. One such application is single photon counting as applied to nuclear physics.
>
> #### 3.12.6 Solar cells
>
> A photodiode optimized for efficiently delivering power to a load is the solar cell. It operates in photovoltaic mode (PV) because it is forward biased by the voltage developed across the load resistance.
>
> Monocrystalline solar cells are manufactured in a process similar to semiconductor processing. This involves growing a single crystal boule from molten high purity silicon (P-type), though, not as high purity as for semiconductors. The boule is diamond sawed or wire sawed into wafers. The ends of the boule must be discarded or recycled, and silicon is lost in the saw kerf. Since modern cells are nearly square, silicon is lost in squaring the boule. Cells may be etched to texture (roughen) the surface to help trap light within the cell. Considerable silicon is lost in producing the 10 or 15 cm square wafers. These days (2007) it is common for solar cell manufacturer to purchase the wafers at this stage from a supplier to the semiconductor industry.
>
> P-type Wafers are loaded back-to-back into fused silica boats exposing only the outer surface to the N-type dopant in the diffusion furnace. The diffusion process forms a thin n-type layer on the top of the cell. The diffusion also shorts the edges of the cell front to back. The periphery must be removed by plasma etching to unshort the cell. Silver and or aluminum paste is screened on the back of the cell, and a silver grid on the front. These are sintered in a furnace for good electrical contact. (Figure 3.76)
>
> The cells are wired in series with metal ribbons. For charging 12 V batteries, 36 cells at approximately 0.5 V are vacuum laminated between glass, and a polymer metal back. The glass may have a textured surface to help trap light.
>
> ![[c136-108.webp|236]]
>
> ![[c136-109.webp|81]]
>
> The ultimate commercial high efficiency (21.5%) single crystal silicon solar cells have all contacts on the back of the cell. The active area of the cell is increased by moving the top (-) contact conductors to the back of the cell. The top (-) contacts are normally made to the N-type silicon on top of the cell. In Figure 3.77 the (-) contacts are made to N+ diffusions on the bottom interleaved with (+) contacts. The top surface is textured to aid in trapping light within the cell.. [18]
>
> **Multicyrstalline silicon cells** start out as molten silicon cast into a rectangular mold. As the silicon cools, it crystallizes into a few large (mm to cm sized) randomly oriented crystals instead of a single one. The remainder of the process is the same as for single crystal cells. The finished cells show lines dividing the individual crystals, as if the cells were cracked. The high efficiency is not quite as high as single crystal cells due to losses at crystal grain boundaries.
>
> ![[c136-110.webp|541]]
>
> The cell surface cannot be roughened by etching due to the random orientation of the crystals. However, an antireflectrive coating improves efficiency. These cells are competitive for all but space applications.
>
> **Three layer cell** : The highest efficiency solar cell is a stack of three cells tuned to absorb different portions of the solar spectrum. Though three cells can be stacked atop one another, a monolithic single crystal structure of 20 semiconductor layers is more compact. At 32 % efficiency, it is now (2007) favored over silicon for space application. The high cost prevents it from finding many earth bound applications other than concentrators based on lenses or mirrors.
>
> Intensive research has recently produced a version enhanced for terrestrial concentrators at 400 - 1000 suns and 40.7% efficiency. This requires either a big inexpensive Fresnel lens or reflector and a small area of the expensive semiconductor. This combination is thought to be competitive with inexpensive silicon cells for solar power plants. [9] [23]
>
> Metal organic chemical vapor deposition (MOCVD) deposits the layers atop a P-type germanium substrate. The top layers of N and P-type gallium indium phosphide (GaInP) having a band gap of 1.85 eV, absorbs ultraviolet and visible light. These wavelengths have enough energy to exceed the band gap. Longer wavelengths (lower energy) do not have enough energy to create electron-hole pairs, and pass on through to the next layer. A gallium arsenide layers having a band gap of 1.42 eV, absorbs near infrared light. Finally the germanium layer and substrate absorb far infrared. The series of three cells produce a voltage which is the sum of the voltages of the three cells. The voltage developed by each material is 0.4 V less than the band gap energy listed in Table 3.4. For example, for GaInP: 1.8 eV/e - 0.4 V = 1.4 V. For all three the voltage is 1.4 V + 1.0 V + 0.3 V = 2.7 V. [4]
>
> Crystalline solar cell arrays have a long usable life. Many arrays are guaranteed for 25 years, and believed to be good for 40 years. They do not suffer initial degradation compared with amorphous silicon.
>
> Both single and multicrystalline solar cells are based on silicon wafers. The silicon is both the substrate and the active device layers. Much silicon is consumed. This kind of cell has
>
> Table 3.4: High efficiency triple layer solar cell. Layer Band gap Light absorbed Gallium indium phosphide 1.8 eV UV, visible Gallium arsenide 1.4 eV near infrared Germanium 0.7 eV far infrared been around for decades, and takes approximately 86% of the solar electric market. For further information about crystalline solar cells see Honsberg. [8]
>
> **Amorphous silicon** thin film solar cells use tiny amounts of the active raw material, silicon. Approximately half the cost of conventional crystalline solar cells is the solar cell grade silicon. The thin film deposition process reduces this cost. The downside is that efficiency is about half that of conventional crystalline cells. Moreover, efficiency degrades by 15-35% upon exposure to sunlight. A 7% efficient cell soon ages to 5% efficiency. Thin film amorphous silicon cells work better than crystalline cells in dim light. They are put to good use in solar powered calculators.
>
> Non-silicon based solar cells make up about 7% of the market. These are thin-film polycrystalline products. Various compound semiconductors are the subject of research and development. Some non-silicon products are in production. Generally, the efficiency is better than amorphous silicon, but not nearly as good as crystalline silicon.
>
> **Cadmium telluride** as a polycrystalline thin film on metal or glass can have a higher efficiency than amorphous silicon thin films. If deposited on metal, that layer is the negative contact to the cadmium telluride thin film. The transparent P-type cadmium sulfide atop the cadmium telluride serves as a buffer layer. The positive top contact is transparent, electrically conductive fluorine doped tin oxide. These layers may be laid down on a sacrificial foil in place of the glass in the process in the following pargraph. The sacrificial foil is removed after the cell is mounted to a permanent substrate.
>
> ![[c136-111.webp|432]]
>
> A process for depositing cadmium telluride on glass begins with the deposition of N-type transparent, electrically conducive, tin oxide on a glass substrate. The next layer is P-type cadmium telluride; though, N-type or intrinsic may be used. These two layers constitute the NP junction. A P+ (heavy P-type) layer of lead telluride aids in establishing a low resistance contact. A metal layer makes the final contact to the lead telluride. These layers may be laid down by vacuum deposition, chemical vapor deposition (CVD), screen printing, electrodeposition, or atmospheric pressure chemical vapor deposition (APCVD) in helium. [10]
>
> A variation of cadmium telluride is mercury cadmium telluride. Having lower bulk resistance and lower contact resistance improves efficiency over cadmium telluride.
>
> ![[c136-112.webp|413]]
>
> **Cadmium Indium Gallium diSelenide** : A most promising thin film solar cell at this time (2007) is manufactured on a ten inch wide roll of flexible polyimide– Cadmium Indium Gallium diSelenide (CIGS). It has a spectacular efficiency of 10%. Though, commercial grade crystalline silicon cells surpassed this decades ago, CIGS should be cost competitive. The deposition processes are at a low enough temperature to use a polyimide polymer as a substrate instead of metal or glass. (Figure 3.79) The CIGS is manufactured in a roll to roll process, which should drive down costs. GIGS cells may also be produced by an inherently low cost electrochemical process. [7]
>
> - REVIEW:
>
> - Most solar cells are silicon single crystal or multicrystal because of their good efficiency and moderate cost.
>
> - Less efficient thin films of various amorphous or polycrystalline materials comprise the rest of the market.
>
> - Table 3.5 compares selected solar cells.
>
> Table 3.5: Solar cell properties Solar cell type Maximum efficiency
>
> Practical efficiency
>
> Notes
>
> Selenium, polycrystalline 0.7% - 1883, Charles Fritts Silicon, single crystal - 4% 1950’s, first silicon solar cell Silicon, single crystal PERL, terrestrial, space
>
> 25% - solar cars, cost=100x commercial Silicon, single crystal, commercial terrestrial
>
> 24% 14-17% \$5-\$10/peak watt
>
> Cypress Semiconductor, Sunpower, silicon single crystal
>
> 21.5% 19% all contacts on cell back
>
> Gallium Indium Phosphide/ Gallium Arsenide/ Germanium, single crystal, multilayer
>
> - 32% Preferred for space.
>
> Advanced terrestrial version of above.
>
> - 40.7% Uses optical concentrator.
>
> Silicon, multicrystalline 18.5% 15.5% - Thin films, - - - Silicon, amorphous 13% 5-7% Degrades in sun light. Good indoors for calculators or cloudy outdoors. Cadmium telluride, polycrystalline
>
> 16% - glass or metal substrate
>
> Copper indium arsenide diselenide, polycrystalline
>
> 18% 10% 10 inch flexible polymer web. [17] Organic polymer, 100% plastic 4.5% - R&D project
>
> #### 3.12.7 Varicap or varactor diodes
>
> A variable capacitance diode is known as a varicap diode or as a varactor. If a diode is reverse biased, an insulating depletion region forms between the two semiconductive layers. In many diodes the width of the depletion region may be changed by varying the reverse bias. This varies the capacitance. This effect is accentuated in varicap diodes. The schematic symbols is shown in Figure 3.80, one of which is packaged as common cathode dual diode.
>
> ![[c136-113.webp|542]]
>
> ![[c136-114.webp|212]]
>
> If a varicap diode is part of a resonant circuit as in Figure 3.80, the frequency may be varied with a control voltage, Vcontrol. A large capacitance, low Xc, in series with the varicap prevents Vcontrol from being shorted out by inductor L. As long as the series capacitor is large, it has minimal effect on the frequency of resonant circuit. Coptional may be used to set the center resonant frequency. Vcontrol can then vary the frequency about this point. Note that the required active circuitry to make the resonant network oscillate is not shown. For an example of a varicap diode tuned AM radio receiver see “electronic varicap diode tuning,” (page 438)
>
> Some varicap diodes may be referred to as abrupt, hyperabrupt, or super hyper abrupt. These refer to the change in junction capacitance with changing reverse bias as being abrupt or hyper-abrupt, or super hyperabrupt. These diodes offer a relatively large change in capacitance. This is useful when oscillators or filters are swept over a large frequency range. Varying the bias of abrupt varicaps over the rated limits, changes capacitance by a 4:1 ratio, hyperabrupt by 10:1, super hyperabrupt by 20:1.
>
> Varactor diodes may be used in frequency multiplier circuits. See “Practical analog semiconductor circuits,” Varactor multiplier
>
> #### 3.12.8 Snap diode
>
> The snap diode, also known as the step recovery diode is designed for use in high ratio frequency multipliers up to 20 gHz. When the diode is forward biased, charge is stored in the PN junction. This charge is drawn out as the diode is reverse biased. The diode looks like a low impedance current source during forward bias. When reverse bias is applied it still looks like a low impedance source until all the charge is withdrawn. It then “snaps” to a high impedance state causing a voltage impulse, rich in harmonics. An applications is a comb generator, a generator of many harmonics. Moderate power 2x and 4x multipliers are another application.
>
> #### 3.12.9 PIN diodes
>
> A PIN diode is a fast low capacitance switching diode. Do not confuse a PIN switching diode with a PIN photo diode (page 153). A PIN diode is manufactured like a silicon switching diode with an intrinsic region added between the PN junction layers. This yields a thicker depletion region, the insulating layer at the junction of a reverse biased diode. This results in lower capacitance than a reverse biased switching diode.
>
> ![[c136-115.webp|396]]
>
> PIN diodes are used in place of switching diodes in radio frequency (RF) applications, for example, a T/R switch (page 441). The 1n4007 1000 V, 1 A general purpose power diode is reported to be usable as a PIN switching diode. The high voltage rating of this diode is achieved by the inclusion of an intrinsic layer dividing the PN junction. This intrinsic layer makes the 1n4007 a PIN diode. Another PIN diode application is as the antenna switch (page 441) for a direction finder receiver.
>
> PIN diodes serve as variable resistors when the forward bias is varied. One such application is the voltage variable attenuator (page 441). The low capacitance characteristic of PIN diodes, extends the frequency flat response of the attenuator to microwave frequencies.
>
> #### 3.12.10 IMPATT diode
>
> ¡The IMPact Avalanche Transit Time diode is a high power radio frequency (RF) generator operating from 3 to 100 gHz. IMPATT diodes are fabricated from silicon, gallium arsenide, or silicon carbide.
>
> An IMPATT diode is reverse biased above the breakdown voltage. The high doping levels produce a thin depletion region. The resulting high electric field rapidly accelerates carriers which free other carriers in collisions with the crystal lattice. Holes are swept into the P+ region. Electrons drift toward the N regions. The cascading effect creates an avalanche current which increases even as voltage across the junction decreases. The pulses of current lag the voltage peak across the junction. A “negative resistance” effect in conjunction with a resonant circuit produces oscillations at high power levels (high for semiconductors).
>
> ![[c136-116.webp|124]]
>
> ![[c136-117.webp|463]]
>
> The resonant circuit in the schematic diagram of Figure 3.82 is the lumped circuit equivalent of a waveguide section, where the IMPATT diode is mounted. DC reverse bias is applied through a choke which keeps RF from being lost in the bias supply. This may be a section of waveguide known as a bias Tee. Low power RADAR transmitters may use an IMPATT diode as a power source. They are too noisy for use in the receiver. [20]
>
> #### 3.12.11 Gunn diode
>
> Diode, gunn Gunn diode
>
> ![[c136-118.webp|118]]
>
> A gunn diode is solely composed of N-type semiconductor. As such, it is not a true diode. Figure 3.83 shows a lightly doped N−layer surrounded by heavily doped N+ layers. A voltage applied across the N-type gallium arsenide gunn diode creates a strong electric field across the lightly doped N−layer.
>
> ![[c136-119.webp|542]]
>
> ![[c136-120.webp|111]]
>
> As voltage is increased, conduction increases due to electrons in a low energy conduction band. As voltage is increased beyond the threshold of approximately 1 V, electrons move from the lower conduction band to the higher energy conduction band where they no longer con- tribute to conduction. In other words, as voltage increases, current decreases, a negative resistance condition. The oscillation frequency is determined by the transit time of the conduction electrons, which is inversely related to the thickness of the N−layer.
>
> The frequency may be controlled to some extent by embedding the gunn diode into a resonant circuit. The lumped circuit equivalent shown in Figure 3.83 is actually a coaxial transmission line or waveguide. Gallium arsenide gunn diodes are available for operation from 10 to 200 gHz at 5 to 65 mw power. Gunn diodes may also serve as amplifiers. [19] [14]
>
> #### 3.12.12 Shockley diode
>
> The Shockley diodeis a 4-layer thyristor used to trigger larger thyristors. It only conducts in one direction when triggered by a voltage exceeding the breakover voltage, about 20 V. See “Thyristors,” The Shockley Diode. The bidirectional version is called a diac. See “Thyristors,” The DIAC.
>
> #### 3.12.13 Constant-current diodes
>
> A constant-current diode, also known as a current-limiting diode, or current-regulating diode, does exactly what its name implies: it regulates current through it to some maximum level. The constant current diode is a two terminal version of a JFET. If we try to force more current through a constant-current diode than its current-regulation point, it simply “fights back” by dropping more voltage. If we were to build the circuit in Figure 3.84(a) and plot diode current against diode voltage, we’d get a graph that rises at first and then levels off at the current regulation point as in Figure 3.84(b).
>
> ![[c136-121.webp|514]]
>
> One application for a constant-current diode is to automatically limit current through an LED or laser diode over a wide range of power supply voltages as in Figure 3.85.
>
> Of course, the constant-current diode’s regulation point should be chosen to match the LED or laser diode’s optimum forward current. This is especially important for the laser diode, not so much for the LED, as regular LEDs tend to be more tolerant of forward current variations.
>
> Another application is in the charging of small secondary-cell batteries, where a constant charging current leads to predictable charging times. Of course, large secondary-cell battery banks might also benefit from constant-current charging, but constant-current diodes tend to be very small devices, limited to regulating currents in the milliamp range.
>
> ![[c136-122.webp|394]]

## 3.13 Other diode technologies

> [!sec]- Read 3.13
> #### 3.13.1 SiC diodes
>
> Diodes manufactured from silicon carbide are capable of high temperature operation to 400oC. This could be in a high temperature environment: down hole oil well logging, gas turbine engines, auto engines. Or, operation in a moderate environment at high power dissipation. Nuclear and space applications are promising as SiC is 100 times more resistant to radiation compared with silicon. SiC is a better conductor of heat than any metal. Thus, SiC is better than silicon at conducting away heat. Breakdown voltage is several kV. SiC power devices are expected to reduce electrical energy losses in the power industry by a factor of 100.
>
> #### 3.13.2 Polymer diode
>
> Diodes based on organic chemicals have been produced using low temperature processes. Hole rich and electron rich conductive polymers may be ink jet printed in layers. Most of the research and development is of the organic LED (OLED). However, development of inexpensive printable organic RFID (radio frequency identification) tags is on going. In this effort, a pentacene organic rectifier has been operated at 50 MHz. Rectification to 800 MHz is a development goal. An inexpensive metal insulator metal (MIM) diode acting like a back-to-back zener diode clipper has been delveloped. Also, a tunnel diode like device has been fabricated.

## 3.14 SPICE models

> [!sec]- Read 3.14
> The SPICE circuit simulation program provides for modeling diodes in circuit simulations. The diode model is based on characterization of individual devices as described in a product data sheet and manufacturing process characteristics not listed. Some information has been extracted from a 1N4004 data sheet in Figure 3.86.
>
> The diode statement begins with a diode element name which must begin with “d” plus optional characters. Example diode element names include: d1, d2, dtest, da, db, d101. Two node numbers specify the connection of the anode and cathode, respectively, to other components. The node numbers are followed by a model name, referring to a subsequent “.model” statement.
>
> ![[c136-123.webp|430]]
>
> ![[c136-124.webp|422]]
>
> The model statement line begins with “.model,” followed by the model name matching one or more diode statements. Next, a “d” indicates a diode is being modeled. The remainder of the model statement is a list of optional diode parameters of the form Parameter- Name=ParameterValue. None are used in Example below. Example2 has some parameters defined. For a list of diode parameters, see Table 3.6.
>
> ![[c136-125.webp|500]]
>
> ![[c136-126.webp|216]]
>
> ![[c136-127.webp|545]]
>
> The easiest approach to take for a SPICE model is the same as for a data sheet: consult the manufacturer’s web site. Table 3.7 lists the model parameters for some selected diodes. A fallback strategy is to build a SPICE model from those parameters listed on the data sheet. A third strategy, not considered here, is to take measurements of an actual device. Then, calculate, compare and adjust the SPICE parameters to the measurements.
>
> If diode parameters are not specified as in “Example” model above, the parameters take on
>
> Table 3.6: Diode SPICE parameters Symbol Name Parameter Units Default IS IS Saturation current (diode equation)
>
> A 1E-14
>
> RS RS Parsitic resistance (series resistance)
>
> n N Emission coefficient, 1 to 2 - 1 τ D TT Transit time s 0 CD(0) CJO Zero-bias junction capacitance F 0 φ0 VJ Junction potential V 1 m M Junction grading coefficient - 0.5 - - 0.33 for linearly graded junction
>
> - -
>
> - - 0.5 for abrupt junction - - Eg EG Activation energy: eV 1.11 - - Si: 1.11 - - - - Ge: 0.67 - - - - Schottky: 0.69 - - pi XTI IS temperature exponent - 3.0 - - pn junction: 3.0 - - - - Schottky: 2.0 - - kf KF Flicker noise coefficient - 0 af AF Flicker noise exponent - 1 FC FC Forward bias depletion capacitance coefficient
>
> - 0.5
>
> BV BV Reverse breakdown voltage V ∞ IBV IBV Reverse breakdown current A 1E-3 the default values listed in Table 3.6 and Table 3.7. These defaults model integrated circuit diodes. These are certainly adequate for preliminary work with discrete devices For more critical work, use SPICE models supplied by the manufacturer [5], SPICE vendors, and other sources. [16]
>
> Table 3.7: SPICE parameters for selected diodes; sk=schottky Ge=germanium; else silicon. Part IS RS N TT CJO M VJ EG XTI BV IBV Default 1E-14 0 1 0 0 0.5 1 1.11 3 ∞ 1m 1N5711 sk 315n 2.8 2.03 1.44n 2.00p 0.333 - 0.69 2 70 10u 1N5712 sk 680p 12 1.003 50p 1.0p 0.5 0.6 0.69 2 20 - 1N34 Ge 200p 84m 2.19 144n 4.82p 0.333 0.75 0.67 - 60 15u 1N4148 35p 64m 1.24 5.0n 4.0p 0.285 0.6 - - 75 - 1N3891 63n 9.6m 2 110n 114p 0.255 0.6 - - 250 - 10A04 10A 844n 2.06m 2.06 4.32u 277p 0.333 - - - 400 10u 1N4004 1A 76.9n 42.2m 1.45 4.32u 39.8p 0.333 - - - 400 5u
>
> 1N4004 data sheet
>
> 18.8n - 2 - 30p 0.333 - - - 400 5u
>
> Otherwise, derive some of the parameters from the data sheet. First select a value for spice parameter N between 1 and 2. It is required for the diode equation (n). Massobrio [1] pp 9, recommends ”.. n, the emission coefficient is usually about 2.” In Table 3.7, we see that power rectifiers 1N3891 (12 A), and 10A04 (10 A) both use about 2. The first four in the table are not relevant because they are schottky, schottky, germanium, and silicon small signal, respectively. The saturation current, IS, is derived from the diode equation, a value of (VD, ID) on the graph in Figure 3.86, and N=2 (n in the diode equation).
>
> ![[c136-128.webp|493]]
>
> The numerical values of IS=18.8n and N=2 are entered in last line of Table 3.7 for comparison to the manufacturers model for 1N4004, which is considerably different. RS defaults to 0 for now. It will be estimated later. The important DC static parameters are N, IS, and RS.
>
> Rashid [15] suggests that TT, τ D, the transit time, be approximated from the reverse recovery stored charge QRR, a data sheet parameter (not available on our data sheet) and IF , forward current.
>
> We take the TT=0 default for lack of QRR. Though it would be reasonable to take TT for a similar rectifier like the 10A04 at 4.32u. The 1N3891 TT is not a valid choice because it is a fast recovery rectifier. CJO, the zero bias junction capacitance is estimated from the VR vs CJ graph in Figure 3.86. The capacitance at the nearest to zero voltage on the graph is 30 pF at 1 V. If simulating high speed transient response, as in switching regulator power supplies, TT and CJO parameters must be provided.
>
> The junction grading coefficient M is related to the doping profile of the junction. This is not a data sheet item. The default is 0.5 for an abrupt junction. We opt for M=0.333 corresponding to a linearly graded junction. The power rectifiers in Table 3.7 use lower values for M than 0.5.
>
> We take the default values for VJ and EG. Many more diodes use VJ=0.6 than shown in Table 3.7. However the 10A04 rectifier uses the default, which we use for our 1N4004 model (Da1N4001 in Table 3.6). Use the default EG=1.11 for silicon diodes and rectifiers. Table 3.6 lists values for schottky and germanium diodes. Take the XTI=3, the default IS temperature coefficient for silicon devices. See Table 3.6 for XTI for schottky diodes.
>
> The abbreviated data sheet, Figure 3.86, lists IR = 5 µA @ VR = 400 V, corresponding to IBV=5u and BV=400 respectively. The 1n4004 SPICE parameters derived from the data sheet are listed in the last line of Table 3.7 for comparison to the manufacturer’s model listed above it. BV is only necessary if the simulation exceeds the reverse breakdown voltage of the diode, as is the case for zener diodes. IBV, reverse breakdown current, is frequently omitted, but may be entered if provided with BV.
>
> ![[c136-129.webp|539]]
>
> *Figure 3.87: SPICE circuit for comparison of manufacturer model (D1), calculated datasheet model (D2), and default model (D3).*
>
> We compare the three models in Figure 3.88. and to the datasheet graph data in Table 3.9. VD is the diode voltage versus the diode currents for the manufacturer’s model, our calculated datasheet model and the default diode model. The last column “1N4004 graph” is from the datasheet voltage versus current curve in Figure 3.86 which we attempt to match. Comparison of the currents for the three model to the last column shows that the default model is good at low currents, the manufacturer’s model is good at high currents, and our calculated datasheet model is best of all up to 1 A. Agreement is almost perfect at 1 A because the IS calculation is based on diode voltage at 1 A. Our model grossly over states current above 1 A.
>
> ![[c136-130.webp|542]]
>
> ![[c136-131.webp|541]]
>
> The solution is to increase RS from the default RS=0. Changing RS from 0 to 8m in the datasheet model causes the curve to intersect 10 A (not shown) at the same voltage as the manufacturer’s model. Increasing RS to 28.6m shifts the curve further to the right as shown in Figure 3.89. This has the effect of more closely matching our datasheet model to the datasheet graph (Figure 3.86). Table 3.10 shows that the current 1.224470e+01 A at 1.4 V matches the
>
> Table 3.9: Comparison of manufacturer model, calculated datasheet model, and default model to 1N4004 datasheet graph of V vs I.
>
> ![[c136-132.webp|493]]
>
> graph at 12 A. However, the current at 0.925 V has degraded from 1.096870e+00 above to 7.318536e-01.
>
> ![[c136-133.webp|542]]
>
> Suggested reader exercise: decrease N so that the current at VD=0.925 V is restored to 1 A. This may increase the current (12.2 A) at VD=1.4 V requiring an increase of RS to decrease current to 12 A.
>
> **Zener diode:** There are two approaches to modeling a zener diode: set the BV parameter to the zener voltage in the model statement, or model the zener with a subcircuit containing a diode clamper set to the zener voltage. An example of the first approach sets the breakdown voltage BV to 15 for the 1n4469 15 V zener diode model (IBV optional):
>
> ![[c136-134.webp|542]]
>
> The second approach models the zener with a subcircuit. Clamper D1 and VZ in Figure 3.90 models the 15 V reverse breakdown voltage of a 1N4477A zener diode. Diode DR accounts for the forward conduction of the zener in the subcircuit.
>
> ![[c136-135.webp|134]]
>
> ![[c136-136.webp|445]]
>
> **Tunnel diode:** A tunnel diode may be modeled by a pair of field effect transistors (JFET) in a SPICE subcircuit. [11] An oscillator circuit is also shown in this reference.
>
> **Gunn diode:** A Gunn diode may also be modeled by a pair of JFET’s. [12] This reference shows a microwave relaxation oscillator.
>
> - REVIEW:
>
> - Diodes are described in SPICE by a diode component statement referring to .model statement. The .model statement contains parameters describing the diode. If parameters are not provided, the model takes on default values.
>
> - Static DC parameters include N, IS, and RS. Reverse breakdown parameters: BV, IBV.
>
> - Accurate dynamic timing requires TT and CJO parameters
>
> - Models provided by the manufacturer are highly recommended.
>
> #### Contributors
>
> Contributors to this chapter are listed in chronological order of their contributions, from most recent to first. See Appendix 2 (Contributor List) for dates and contact information.
>
> **Jered Wierzbicki** (December 2002): Pointed out error in diode equation – Boltzmann’s constant shown incorrectly.

## Bibliography

> [!sec]- Read Bibliography
> [1] Paolo Antognetti, Giuseppe Massobrio “Semiconductor Device Modeling with SPICE,”
>
> ISBN 0-07-002107-4, 1988
>
> ![[c136-137.webp|533]]
>
> [3] D.A. Brunner, et al,, “A Cockcroft-Walton Base for the FEU84-3 Photomultiplier Tube,”
>
> Department of Physics, Indiana University, Bloomington, Indiana 47405 January 1998, at http://dustbunny.physics.indiana.edu/˜paul/cwbase/
>
> [4] Brenton Burnet, “The Basic Physics and Design of III-V Multijunction Solar,” NREL, at
>
> ![[c136-138.webp|559]]
>
> [8] Christiana Honsberg, Stuart Bowden, “Photovoltaics CDROM,” at http://www.udel.edu/igert/pvcdrom/
>
> ![[c136-139.webp|533]]
>
> [10] Kim W Mitchell, “Method of making a thin film cadmium telluride solar cell,” United
>
> [11] Karl H. Muller “RF/Microwave Analysis” Intusoft Newsletter #51, November 1997, at
>
> [12] “A Gunn Diode Relaxation Oscillator,” Intusoft Newsletter #52, February 1998, at
>
> ![[c136-140.webp|539]]
>
> [15] Muhammad H. Rashid, “SPICE for Power Electronics and Electric Power,” ISBN 0-13-
>
> 030420-4, 1993
>
> ![[c136-141.webp|539]]
>
> [17] Neil Thomas, “Advancing CIGS Solar Cell Manufacturing Technology,” April 6, 2007 at
>
> [18] P.J. Verlinden, Sinton, K. Wickham, R.M. Swanson Crane, “BACKSIDE- CONTACT SILICON SOLAR CELLS WITH IMPROVED EFFICIENCY.” at http://www.sunpowercorp.com/techpapers/EPSEC97.pdf
>
> ![[c136-142.webp|539]]
>
> [20] L. Yuan, M. R. Melloch, J. A. Cooper, K. J. Webb,“Silicon Carbide IM- PATT Oscillators for High-Power Microwave and Millimeter-Wave Generation,” IEEE/Cornell Conference on Advanced Concepts in High Speed Semiconductor Devices and Circuits, Ithaca, NY, August 7-9, 2000. at http://www.ecn.purdue.edu/WBG/Device Research/IMPATT Diodes/Index.html
>
> [21] Alan Seabaugh, Zhaoming HU, Qingmin LIU, David Rink, Jinli Wang, “Silicon Based Tunnel Diodes and Integrated Circuits,” at http://www.nd.edu/˜nano/0a1003QFDpaper v1.pdf
>
> [22] S. M. Sze, G. Gibbons, “Avalanche breakdown voltages of abrupt and linearly graded p-n junctions in Ge, Si, GaAs, and Ga P,” Appl. Phys. Lett., 8, 111 (1966).
>
> [23] Lisa Zyga, “40% efficient solar cells to be used for solar electricity”, PhysOrgForum, at

> [!pagefoot]
> [[136 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
