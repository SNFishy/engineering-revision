---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 125
page: "source"
field: "ac"
title: "125 Resonance"
pdf_pages: [130, 161]
tags: ["oc/ch125", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 125"]]})
```

> [!tabs]
> **Source** [[125 Simple Notes|Simple]] [[125 Trainers|Trainers]] [[125 Derivations|Derivs]] [[125 Flashcards|Flashcards]] [[125 Practice Questions|Questions]] [[125 Exam Paper|Paper]] [[125 Definitions|Defs]] [[125 Equations|Eqns]] [[124 Source Notes|◀ 124]] [[126 Source Notes|126 ▶]]

# 125 · Resonance

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 125, "strip": true})
```

> [!hero] Chapter 125 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Electric Circuits*, Volume II (AC). CC BY 1.0. Book pages 130–161 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 125, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 125})
```

> [!toc]- Contents · 7 sections
> [[#6.1 An electric pendulum|6.1]] [[#6.2 Simple parallel (tank circuit) resonance|6.2]] [[#6.3 Simple series resonance|6.3]] [[#6.4 Applications of resonance|6.4]] [[#6.5 Resonance in series-parallel circuits|6.5]] [[#6.6 Q and bandwidth of a resonant circuit|6.6]] [[#6.7 Contributors|6.7]]

## 6.1 An electric pendulum

> [!sec]- Read 6.1
> Capacitors store energy in the form of an electric field, and electrically manifest that stored energy as a potential: static voltage. Inductors store energy in the form of a magnetic field, and electrically manifest that stored energy as a kinetic motion of electrons: current. Capacitors and inductors are flip-sides of the same reactive coin, storing and releasing energy in complementary modes. When these two types of reactive components are directly connected together, their complementary tendencies to store energy will produce an unusual result.
>
> If either the capacitor or inductor starts out in a charged state, the two components will exchange energy between them, back and forth, creating their own AC voltage and current cycles. If we assume that both components are subjected to a sudden application of voltage (say, from a momentarily connected battery), the capacitor will very quickly charge and the inductor will oppose change in current, leaving the capacitor in the charged state and the inductor in the discharged state: (Figure 6.1)
>
> The capacitor will begin to discharge, its voltage decreasing. Meanwhile, the inductor will begin to build up a “charge” in the form of a magnetic field as current increases in the circuit: (Figure 6.2)
>
> ![[c125-001.webp|357]]
>
> ![[c125-002.webp|491]]
>
> *Figure 6.2: Capacitor discharging: voltage decreasing, Inductor charging: current increasing.*
>
> The inductor, still charging, will keep electrons flowing in the circuit until the capacitor has been completely discharged, leaving zero voltage across it: (Figure 6.3)
>
> ![[c125-003.webp|541]]
>
> The inductor will maintain current flow even with no voltage applied. In fact, it will generate a voltage (like a battery) in order to keep current in the same direction. The capacitor, being the recipient of this current, will begin to accumulate a charge in the opposite polarity as before: (Figure 6.4)
>
> When the inductor is finally depleted of its energy reserve and the electrons come to a halt, the capacitor will have reached full (voltage) charge in the opposite polarity as when it started: (Figure 6.5)
>
> Now we’re at a condition very similar to where we started: the capacitor at full charge and zero current in the circuit. The capacitor, as before, will begin to discharge through the inductor, causing an increase in current (in the opposite direction as before) and a decrease in voltage as it depletes its own energy reserve: (Figure 6.6)
>
> Eventually the capacitor will discharge to zero volts, leaving the inductor fully charged with
>
> ![[c125-004.webp|542]]
>
> ![[c125-005.webp|541]]
>
> ![[c125-006.webp|535]]
>
> full current through it: (Figure 6.7)
>
> ![[c125-007.webp|541]]
>
> The inductor, desiring to maintain current in the same direction, will act like a source again, generating a voltage like a battery to continue the flow. In doing so, the capacitor will begin to charge up and the current will decrease in magnitude: (Figure 6.8)
>
> ![[c125-008.webp|535]]
>
> Eventually the capacitor will become fully charged again as the inductor expends all of its energy reserves trying to maintain current. The voltage will once again be at its positive peak and the current at zero. This completes one full cycle of the energy exchange between the capacitor and inductor: (Figure 6.9)
>
> ![[c125-009.webp|541]]
>
> This oscillation will continue with steadily decreasing amplitude due to power losses from stray resistances in the circuit, until the process stops altogether. Overall, this behavior is akin to that of a pendulum: as the pendulum mass swings back and forth, there is a transformation of energy taking place from kinetic (motion) to potential (height), in a similar fashion to the way energy is transferred in the capacitor/inductor circuit back and forth in the alternating forms of current (kinetic motion of electrons) and voltage (potential electric energy).
>
> At the peak height of each swing of a pendulum, the mass briefly stops and switches directions. It is at this point that potential energy (height) is at a maximum and kinetic energy (motion) is at zero. As the mass swings back the other way, it passes quickly through a point where the string is pointed straight down. At this point, potential energy (height) is at zero and kinetic energy (motion) is at maximum. Like the circuit, a pendulum’s back-and-forth oscillation will continue with a steadily dampened amplitude, the result of air friction (resistance) dissipating energy. Also like the circuit, the pendulum’s position and velocity measurements trace two sine waves (90 degrees out of phase) over time: (Figure 6.10)
>
> ![[c125-010.webp|371]]
>
> ![[c125-011.webp|542]]
>
> ![[c125-012.webp|112]]
>
> In physics, this kind of natural sine-wave oscillation for a mechanical system is called Simple Harmonic Motion (often abbreviated as “SHM”). The same underlying principles govern both the oscillation of a capacitor/inductor circuit and the action of a pendulum, hence the similarity in effect. It is an interesting property of any pendulum that its periodic time is governed by the length of the string holding the mass, and not the weight of the mass itself. That is why a pendulum will keep swinging at the same frequency as the oscillations decrease in amplitude. The oscillation rate is independent of the amount of energy stored in it.
>
> The same is true for the capacitor/inductor circuit. The rate of oscillation is strictly dependent on the sizes of the capacitor and inductor, not on the amount of voltage (or current) at each respective peak in the waves. The ability for such a circuit to store energy in the form of oscillating voltage and current has earned it the name tank circuit. Its property of maintaining a single, natural frequency regardless of how much or little energy is actually being stored in it gives it special significance in electric circuit design.
>
> However, this tendency to oscillate, or resonate, at a particular frequency is not limited to circuits exclusively designed for that purpose. In fact, nearly any AC circuit with a combination of capacitance and inductance (commonly called an “LC circuit”) will tend to manifest unusual effects when the AC power source frequency approaches that natural frequency. This is true regardless of the circuit’s intended purpose.
>
> If the power supply frequency for a circuit exactly matches the natural frequency of the circuit’s LC combination, the circuit is said to be in a state of resonance. The unusual effects will reach maximum in this condition of resonance. For this reason, we need to be able to predict what the resonant frequency will be for various combinations of L and C, and be aware of what the effects of resonance are.
>
> - REVIEW:
>
> - A capacitor and inductor directly connected together form something called a tank circuit, which oscillates (or resonates) at one particular frequency. At that frequency, energy is alternately shuffled between the capacitor and the inductor in the form of alternating voltage and current 90 degrees out of phase with each other.
>
> - When the power supply frequency for an AC circuit exactly matches that circuit’s natural oscillation frequency as set by the L and C components, a condition of resonance will have been reached.

## 6.2 Simple parallel (tank circuit) resonance

> [!sec]- Read 6.2
> A condition of resonance will be experienced in a tank circuit (Figure 6.11) when the reactances of the capacitor and inductor are equal to each other. Because inductive reactance increases with increasing frequency and capacitive reactance decreases with increasing frequency, there will only be one frequency where these two reactances will be equal.
>
> ![[c125-013.webp|340]]
>
> In the above circuit, we have a 10 µF capacitor and a 100 mH inductor. Since we know the equations for determining the reactance of each at a given frequency, and we’re looking for that point where the two reactances are equal to each other, we can set the two reactance formulae equal to each other and solve for frequency algebraically:
>
> ![[c125-014.webp|225]]
>
> So there we have it: a formula to tell us the resonant frequency of a tank circuit, given the values of inductance (L) in Henrys and capacitance (C) in Farads. Plugging in the values of L and C in our example circuit, we arrive at a resonant frequency of 159.155 Hz.
>
> What happens at resonance is quite interesting. With capacitive and inductive reactances equal to each other, the total impedance increases to infinity, meaning that the tank circuit draws no current from the AC power source! We can calculate the individual impedances of the 10 µF capacitor and the 100 mH inductor and work through the parallel impedance formula to demonstrate this mathematically:
>
> ![[c125-015.webp|194]]
>
> ![[c125-016.webp|190]]
>
> As you might have guessed, I chose these component values to give resonance impedances that were easy to work with (100 Ωeven). Now, we use the parallel impedance formula to see what happens to total Z:
>
> ![[c125-017.webp|118]]
>
> ![[c125-018.webp|197]]
>
> ![[c125-019.webp|51]]
>
> ![[c125-020.webp|213]]
>
> We can’t divide any number by zero and arrive at a meaningful result, but we can say that the result approaches a value of infinity as the two parallel impedances get closer to each other. What this means in practical terms is that, the total impedance of a tank circuit is infinite (behaving as an open circuit) at resonance. We can plot the consequences of this over a wide power supply frequency range with a short SPICE simulation: (Figure 6.12)
>
> The 1 pico-ohm (1 pΩ) resistor is placed in this SPICE analysis to overcome a limitation of SPICE: namely, that it cannot analyze a circuit containing a direct inductor-voltage source loop. (Figure 6.12) A very low resistance value was chosen so as to have minimal effect on circuit behavior.
>
> This SPICE simulation plots circuit current over a frequency range of 100 to 200 Hz in twenty even steps (100 and 200 Hz inclusive). Current magnitude on the graph increases from
>
> ![[c125-021.webp|355]]
>
> ![[c125-022.webp|485]]
>
> ![[c125-023.webp|358]]
>
> left to right, while frequency increases from top to bottom. The current in this circuit takes a sharp dip around the analysis point of 157.9 Hz, which is the closest analysis point to our predicted resonance frequency of 159.155 Hz. It is at this point that total current from the power source falls to zero.
>
> The plot above is produced from the above spice circuit file ( \*.cir), the command (.plot) in the last line producing the text plot on any printer or terminal. A better looking plot is produced by the “nutmeg” graphical post-processor, part of the spice package. The above spice ( \*.cir) does not require the plot (.plot) command, though it does no harm. The following commands produce the plot below: (Figure 6.13)
>
> ![[c125-024.webp|388]]
>
> Incidentally, the graph output produced by this SPICE computer analysis is more generally known as a Bode plot. Such graphs plot amplitude or phase shift on one axis and frequency on the other. The steepness of a Bode plot curve characterizes a circuit’s “frequency response,” or how sensitive it is to changes in frequency.
>
> - REVIEW:
>
> - Resonance occurs when capacitive and inductive reactances are equal to each other.
>
> - For a tank circuit with no resistance (R), resonant frequency can be calculated with the following formula:
>
> ![[c125-025.webp|136]]
>
> - The total impedance of a parallel LC circuit approaches infinity as the power supply frequency approaches resonance.
>
> ![[c125-026.webp|458]]
>
> - A Bode plot is a graph plotting waveform amplitude or phase on one axis and frequency on the other.

## 6.3 Simple series resonance

> [!sec]- Read 6.3
> A similar effect happens in series inductive/capacitive circuits. (Figure 6.14) When a state of resonance is reached (capacitive and inductive reactances equal), the two impedances cancel each other out and the total impedance drops to zero!
>
> ![[c125-027.webp|250]]
>
> ![[c125-028.webp|259]]
>
> ![[c125-029.webp|89]]
>
> ![[c125-030.webp|198]]
>
> ![[c125-031.webp|66]]
>
> With the total series impedance equal to 0 Ωat the resonant frequency of 159.155 Hz, the result is a short circuit across the AC power source at resonance. In the circuit drawn above, this would not be good. I’ll add a small resistor (Figure 6.15) in series along with the capacitor and the inductor to keep the maximum circuit current somewhat limited, and perform another SPICE analysis over the same range of frequencies: (Figure 6.16)
>
> ![[c125-032.webp|320]]
>
> ![[c125-033.webp|134]]
>
> As before, circuit current amplitude increases from bottom to top, while frequency increases from left to right. (Figure 6.16) The peak is still seen to be at the plotted frequency point of 157.9 Hz, the closest analyzed point to our predicted resonance point of 159.155 Hz. This would suggest that our resonant frequency formula holds as true for simple series LC circuits as it does for simple parallel LC circuits, which is the case:
>
> ![[c125-034.webp|325]]
>
> ![[c125-035.webp|118]]
>
> A word of caution is in order with series LC resonant circuits: because of the high currents which may be present in a series LC circuit at resonance, it is possible to produce dangerously high voltage drops across the capacitor and the inductor, as each component possesses significant impedance. We can edit the SPICE netlist in the above example to include a plot of voltage across the capacitor and inductor to demonstrate what happens: (Figure 6.17)
>
> ![[c125-036.webp|194]]
>
> According to SPICE, voltage across the capacitor and inductor reach a peak somewhere around 70 volts! This is quite impressive for a power supply that only generates 1 volt. Needless to say, caution is in order when experimenting with circuits such as this. This SPICE voltage is lower than the expected value due to the small (20) number of steps in the AC analysis statement (.ac lin 20 100 200). What is the expected value?
>
> ![[c125-037.webp|521]]
>
> XL = 2πfL = 2π(159.155)(100mH)=j100Ω XC = 1/(2πfC) = 1/(2π(159.155)(10µF)) = -j100Ω Z = 1 +j100 -j100 = 1 Ω I = V/Z = (1 V)/(1 Ω) = 1 A VL = IZ = (1 A)(j100) = j100 V VC = IZ = (1 A)(-j100) = -j100 V VR = IR = (1 A)(1)= 1 V Vtotal = VL + VC + VR Vtotal = j100 -j100 +1 = 1 V The expected values for capacitor and inductor voltage are 100 V. This voltage will stress these components to that level and they must be rated accordingly. However, these voltages are out of phase and cancel yielding a total voltage across all three components of only 1 V, the applied voltage. The ratio of the capacitor (or inductor) voltage to the applied voltage is the “Q” factor.
>
> - REVIEW:
>
> - The total impedance of a series LC circuit approaches zero as the power supply frequency approaches resonance.
>
> - The same formula for determining resonant frequency in a simple tank circuit applies to simple series circuits as well.
>
> - Extremely high voltages can be formed across the individual components of series LC circuits at resonance, due to high current flows and substantial individual component impedances.

## 6.4 Applications of resonance

> [!sec]- Read 6.4
> So far, the phenomenon of resonance appears to be a useless curiosity, or at most a nuisance to be avoided (especially if series resonance makes for a short-circuit across our AC voltage source!). However, this is not the case. Resonance is a very valuable property of reactive AC circuits, employed in a variety of applications.
>
> One use for resonance is to establish a condition of stable frequency in circuits designed to produce AC signals. Usually, a parallel (tank) circuit is used for this purpose, with the capacitor and inductor directly connected together, exchanging energy between each other. Just as a pendulum can be used to stabilize the frequency of a clock mechanism’s oscillations, so can a tank circuit be used to stabilize the electrical frequency of an AC oscillator circuit. As was noted before, the frequency set by the tank circuit is solely dependent upon the values of L and C, and not on the magnitudes of voltage or current present in the oscillations: (Figure 6.18)
>
> ![[c125-038.webp|376]]
>
> ![[c125-039.webp|132]]
>
> Another use for resonance is in applications where the effects of greatly increased or decreased impedance at a particular frequency is desired. A resonant circuit can be used to “block” (present high impedance toward) a frequency or range of frequencies, thus acting as a sort of frequency “filter” to strain certain frequencies out of a mix of others. In fact, these particular circuits are called filters, and their design constitutes a discipline of study all by itself: (Figure 6.19)
>
> ![[c125-040.webp|430]]
>
> In essence, this is how analog radio receiver tuner circuits work to filter, or select, one station frequency out of the mix of different radio station frequency signals intercepted by the antenna.
>
> - REVIEW:
>
> - Resonance can be employed to maintain AC circuit oscillations at a constant frequency, just as a pendulum can be used to maintain constant oscillation speed in a timekeeping mechanism.
>
> - Resonance can be exploited for its impedance properties: either dramatically increasing or decreasing impedance for certain frequencies. Circuits designed to screen certain frequencies out of a mix of different frequencies are called filters.

## 6.5 Resonance in series-parallel circuits

> [!sec]- Read 6.5
> In simple reactive circuits with little or no resistance, the effects of radically altered impedance will manifest at the resonance frequency predicted by the equation given earlier. In a parallel (tank) LC circuit, this means infinite impedance at resonance. In a series LC circuit, it means zero impedance at resonance:
>
> ![[c125-041.webp|118]]
>
> However, as soon as significant levels of resistance are introduced into most LC circuits, this simple calculation for resonance becomes invalid. We’ll take a look at several LC circuits with added resistance, using the same values for capacitance and inductance as before: 10 µF and 100 mH, respectively. According to our simple equation, the resonant frequency should be 159.155 Hz. Watch, though, where current reaches maximum or minimum in the following SPICE analyses:
>
> ![[c125-042.webp|134]]
>
> Here, an extra resistor (Rbogus) (Figure 6.22)is necessary to prevent SPICE from encountering trouble in analysis. SPICE can’t handle an inductor connected directly in parallel with any voltage source or any other inductor, so the addition of a series resistor is necessary to “break up” the voltage source/inductor loop that would otherwise be formed. This resistor is chosen to be a very low value for minimum impact on the circuit’s behavior.
>
> ![[c125-043.webp|369]]
>
> ![[c125-044.webp|542]]
>
> ![[c125-045.webp|333]]
>
> ![[c125-046.webp|134]]
>
> ![[c125-047.webp|542]]
>
> Switching our attention to series LC circuits, (Figure 6.24) we experiment with placing significant resistances in parallel with either L or C. In the following series circuit examples, a 1 Ωresistor (R1) is placed in series with the inductor and capacitor to limit total current at resonance. The “extra” resistance inserted to influence resonant frequency effects is the 100 Ω resistor, R2. The results are shown in (Figure 6.25).
>
> ![[c125-048.webp|263]]
>
> ![[c125-049.webp|425]]
>
> ![[c125-050.webp|134]]
>
> ![[c125-051.webp|542]]
>
> And finally, a series LC circuit with the significant resistance in parallel with the capacitor. (Figure 6.26) The shifted resonance is shown in (Figure 6.27)
>
> The tendency for added resistance to skew the point at which impedance reaches a maximum or minimum in an LC circuit is called antiresonance. The astute observer will notice a pattern between the four SPICE examples given above, in terms of how resistance affects the resonant peak of a circuit:
>
> - Parallel (“tank”) LC circuit:
>
> - R in series with L: resonant frequency shifted down
>
> ![[c125-052.webp|419]]
>
> ![[c125-053.webp|134]]
>
> ![[c125-054.webp|542]]
>
> - R in series with C: resonant frequency shifted up
>
> - Series LC circuit:
>
> - R in parallel with L: resonant frequency shifted up
>
> - R in parallel with C: resonant frequency shifted down
>
> Again, this illustrates the complementary nature of capacitors and inductors: how resistance in series with one creates an antiresonance effect equivalent to resistance in parallel with the other. If you look even closer to the four SPICE examples given, you’ll see that the frequencies are shifted by the same amount, and that the shape of the complementary graphs are mirror-images of each other!
>
> Antiresonance is an effect that resonant circuit designers must be aware of. The equations for determining antiresonance “shift” are complex, and will not be covered in this brief lesson. It should suffice the beginning student of electronics to understand that the effect exists, and what its general tendencies are.
>
> Added resistance in an LC circuit is no academic matter. While it is possible to manufacture capacitors with negligible unwanted resistances, inductors are typically plagued with substantial amounts of resistance due to the long lengths of wire used in their construction. What is more, the resistance of wire tends to increase as frequency goes up, due to a strange phenomenon known as the skin effect where AC current tends to be excluded from travel through the very center of a wire, thereby reducing the wire’s effective cross-sectional area. Thus, inductors not only have resistance, but changing, frequency-dependent resistance at that.
>
> As if the resistance of an inductor’s wire weren’t enough to cause problems, we also have to contend with the “core losses” of iron-core inductors, which manifest themselves as added resistance in the circuit. Since iron is a conductor of electricity as well as a conductor of magnetic flux, changing flux produced by alternating current through the coil will tend to induce electric currents in the core itself (eddy currents). This effect can be thought of as though the iron core of the transformer were a sort of secondary transformer coil powering a resistive load: the less-than-perfect conductivity of the iron metal. This effects can be minimized with laminated cores, good core design and high-grade materials, but never completely eliminated.
>
> One notable exception to the rule of circuit resistance causing a resonant frequency shift is the case of series resistor-inductor-capacitor (“RLC”) circuits. So long as all components are connected in series with each other, the resonant frequency of the circuit will be unaffected by the resistance. (Figure 6.28) The resulting plot is shown in (Figure 6.29).
>
> ![[c125-055.webp|214]]
>
> ![[c125-056.webp|220]]
>
> ![[c125-057.webp|407]]
>
> Maximum current at 159.2 Hz once again! Note that the peak of the current graph (Figure 6.29) has not changed from the earlier series LC circuit (the one with the 1 Ωtoken resistance in it), even though the resistance is now 100 times greater. The only thing that has changed is the “sharpness” of the curve. Obviously, this circuit does not resonate as strongly as one with less series resistance (it is said to be “less selective”), but at least it has the same natural frequency!
>
> ![[c125-058.webp|542]]
>
> It is noteworthy that antiresonance has the effect of dampening the oscillations of freerunning LC circuits such as tank circuits. In the beginning of this chapter we saw how a capacitor and inductor connected directly together would act something like a pendulum, exchanging voltage and current peaks just like a pendulum exchanges kinetic and potential energy. In a perfect tank circuit (no resistance), this oscillation would continue forever, just as a frictionless pendulum would continue to swing at its resonant frequency forever. But frictionless machines are difficult to find in the real world, and so are lossless tank circuits. Energy lost through resistance (or inductor core losses or radiated electromagnetic waves or . . .) in a tank circuit will cause the oscillations to decay in amplitude until they are no more. If enough energy losses are present in a tank circuit, it will fail to resonate at all.
>
> Antiresonance’s dampening effect is more than just a curiosity: it can be used quite effectively to eliminate unwanted oscillations in circuits containing stray inductances and/or capacitances, as almost all circuits do. Take note of the following L/R time delay circuit: (Figure 6.30)
>
> The idea of this circuit is simple: to “charge” the inductor when the switch is closed. The rate of inductor charging will be set by the ratio L/R, which is the time constant of the circuit in seconds. However, if you were to build such a circuit, you might find unexpected oscillations (AC) of voltage across the inductor when the switch is closed. (Figure 6.31) Why is this? There’s no capacitor in the circuit, so how can we have resonant oscillation with just an inductor, resistor, and battery?
>
> ![[c125-059.webp|206]]
>
> ![[c125-060.webp|406]]
>
> All inductors contain a certain amount of stray capacitance due to turn-to-turn and turnto-core insulation gaps. Also, the placement of circuit conductors may create stray capacitance. While clean circuit layout is important in eliminating much of this stray capacitance, there will always be some that you cannot eliminate. If this causes resonant problems (unwanted AC oscillations), added resistance may be a way to combat it. If resistor R is large enough, it will cause a condition of antiresonance, dissipating enough energy to prohibit the inductance and stray capacitance from sustaining oscillations for very long.
>
> Interestingly enough, the principle of employing resistance to eliminate unwanted resonance is one frequently used in the design of mechanical systems, where any moving object with mass is a potential resonator. A very common application of this is the use of shock absorbers in automobiles. Without shock absorbers, cars would bounce wildly at their resonant frequency after hitting any bump in the road. The shock absorber’s job is to introduce a strong antiresonant effect by dissipating energy hydraulically (in the same way that a resistor dissipates energy electrically).
>
> - REVIEW:
>
> - Added resistance to an LC circuit can cause a condition known as antiresonance, where the peak impedance effects happen at frequencies other than that which gives equal capacitive and inductive reactances.
>
> - Resistance inherent in real-world inductors can contribute greatly to conditions of antiresonance. One source of such resistance is the skin effect, caused by the exclusion of AC current from the center of conductors. Another source is that of core losses in iron-core inductors.
>
> - In a simple series LC circuit containing resistance (an “RLC” circuit), resistance does not produce antiresonance. Resonance still occurs when capacitive and inductive reactances are equal.

## 6.6 Q and bandwidth of a resonant circuit

> [!sec]- Read 6.6
> The Q, quality factor, of a resonant circuit is a measure of the “goodness” or quality of a resonant circuit. A higher value for this figure of merit corresponds to a more narrow bandwith, which is desirable in many applications. More formally, Q is the ratio of power stored to power dissipated in the circuit reactance and resistance, respectively:
>
> ![[c125-061.webp|463]]
>
> This formula is applicable to series resonant circuits, and also parallel resonant circuits if the resistance is in series with the inductor. This is the case in practical applications, as we are mostly concerned with the resistance of the inductor limiting the Q. Note: Some text may show X and R interchanged in the “Q” formula for a parallel resonant circuit. This is correct for a large value of R in parallel with C and L. Our formula is correct for a small R in series with L.
>
> A practical application of “Q” is that voltage across L or C in a series resonant circuit is Q times total applied voltage. In a parallel resonant circuit, current through L or C is Q times the total applied current.
>
> #### 6.6.1 Series resonant circuits
>
> A series resonant circuit looks like a resistance at the resonant frequency. (Figure 6.32) Since the definition of resonance is XL=XC, the reactive components cancel, leaving only the resistance to contribute to the impedance. The impedance is also at a minimum at resonance. (Figure 6.33) Below the resonant frequency, the series resonant circuit looks capacitive since the impedance of the capacitor increases to a value greater than the decreasing inducitve reactance, leaving a net capacitive value. Above resonance, the inductive reactance increases, capacitive reactance decreases, leaving a net inductive component.
>
> ![[c125-062.webp|542]]
>
> Current is maximum at resonance, impedance at a minumum. Current is set by the value of the resistance. Above or below resonance, impedance increases.
>
> The resonant current peak may be changed by varying the series resistor, which changes the Q. (Figure 6.34) This also affects the broadness of the curve. A low resistance, high Q circuit has a narrow bandwidth, as compared to a high resistance, low Q circuit. Bandwidth in terms of Q and resonant frequency:
>
> Bandwidth is measured between the 0.707 current amplitude points. The 0.707 current points correspond to the half power points since P = I2R, (0.707)2 = (0.5). (Figure 6.35)
>
> ![[c125-063.webp|269]]
>
> ![[c125-064.webp|477]]
>
> ![[c125-065.webp|502]]
>
> ![[c125-066.webp|542]]
>
> ![[c125-067.webp|363]]
>
> In Figure 6.35, the 100% current point is 50 mA. The 70.7% level is 0.707(50 mA)=35.4 mA. The upper and lower band edges read from the curve are 291 Hz for fl and 355 Hz for fh. The bandwidth is 64 Hz, and the half power points are ± 32 Hz of the center resonant frequency:
>
> ![[c125-068.webp|229]]
>
> Since BW = fc/Q:
>
> #### 6.6.2 Parallel resonant circuits
>
> A parallel resonant circuit is resistive at the resonant frequency. (Figure 6.36) At resonance XL=XC, the reactive components cancel. The impedance is maximum at resonance. (Figure 6.37) Below the resonant frequency, the parallel resonant circuit looks inductive since the impedance of the inductor is lower, drawing the larger proportion of current. Above resonance, the capacitive reactance decreases, drawing the larger current, thus, taking on a capacitive characteristic.
>
> ![[c125-069.webp|542]]
>
> Impedance is maximum at resonance in a parallel resonant circuit, but decreases above or below resonance. Voltage is at a peak at resonance since voltage is proportional to impedance (E=IZ). (Figure 6.37)
>
> A low Q due to a high resistance in series with the inductor produces a low peak on a broad response curve for a parallel resonant circuit. (Figure 6.38) conversely, a high Q is due to a low resistance in series with the inductor. This produces a higher peak in the narrower response curve. The high Q is achieved by winding the inductor with larger diameter (smaller gague), lower resistance wire.
>
> The bandwidth of the parallel resonant response curve is measured between the half power points. This corresponds to the 70.7% voltage points since power is proportional to E2. ((0.707)2=0.50) Since voltage is proportional to impedance, we may use the impedance curve. (Figure 6.39)
>
> In Figure 6.39, the 100% impedance point is 500 Ω. The 70.7% level is 0.707(500)=354 Ω. The upper and lower band edges read from the curve are 281 Hz for fl and 343 Hz for fh. The bandwidth is 62 Hz, and the half power points are ± 31 Hz of the center resonant frequency:
>
> ![[c125-070.webp|236]]
>
> ![[c125-071.webp|402]]
>
> ![[c125-072.webp|312]]
>
> ![[c125-073.webp|542]]

## 6.7 Contributors

> [!sec]- Read 6.7
> Contributors to this chapter are listed in chronological order of their contributions, from most recent to first. See Appendix 2 (Contributor List) for dates and contact information.
>
> **Jason Starck** (June 2000): HTML document formatting, which led to a much betterlooking second edition.

> [!pagefoot]
> [[125 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
