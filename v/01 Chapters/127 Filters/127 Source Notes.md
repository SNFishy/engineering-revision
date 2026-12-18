---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 127
page: "source"
field: "ac"
title: "127 Filters"
pdf_pages: [200, 227]
tags: ["oc/ch127", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 127"]]})
```

> [!tabs]
> **Source** [[127 Simple Notes|Simple]] [[127 Trainers|Trainers]] [[127 Derivations|Derivs]] [[127 Flashcards|Flashcards]] [[127 Practice Questions|Questions]] [[127 Exam Paper|Paper]] [[127 Definitions|Defs]] [[127 Equations|Eqns]] [[126 Source Notes|◀ 126]] [[128 Source Notes|128 ▶]]

# 127 · Filters

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 127, "strip": true})
```

> [!hero] Chapter 127 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Electric Circuits*, Volume II (AC). CC BY 1.0. Book pages 200–227 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 127, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 127})
```

> [!toc]- Contents · 8 sections
> [[#8.1 What is a filter?|8.1]] [[#8.2 Low-pass filters|8.2]] [[#8.3 High-pass filters|8.3]] [[#8.4 Band-pass filters|8.4]] [[#8.5 Band-stop filters|8.5]] [[#8.6 Resonant filters|8.6]] [[#8.7 Summary|8.7]] [[#8.8 Contributors|8.8]]

## 8.1 What is a filter?

> [!sec]- Read 8.1
> It is sometimes desirable to have circuits capable of selectively filtering one frequency or range of frequencies out of a mix of different frequencies in a circuit. A circuit designed to perform this frequency selection is called a filter circuit, or simply a filter. A common need for filter circuits is in high-performance stereo systems, where certain ranges of audio frequencies need to be amplified or suppressed for best sound quality and power efficiency. You may be familiar with equalizers, which allow the amplitudes of several frequency ranges to be adjusted to suit the listener’s taste and acoustic properties of the listening area. You may also be familiar with crossover networks, which block certain ranges of frequencies from reaching speakers. A tweeter (high-frequency speaker) is inefficient at reproducing low-frequency signals such as drum beats, so a crossover circuit is connected between the tweeter and the stereo’s output terminals to block low-frequency signals, only passing high-frequency signals to the speaker’s connection terminals. This gives better audio system efficiency and thus better performance. Both equalizers and crossover networks are examples of filters, designed to accomplish filtering of certain frequencies.
>
> Another practical application of filter circuits is in the “conditioning” of non-sinusoidal voltage waveforms in power circuits. Some electronic devices are sensitive to the presence of harmonics in the power supply voltage, and so require power conditioning for proper operation. If a distorted sine-wave voltage behaves like a series of harmonic waveforms added to the fundamental frequency, then it should be possible to construct a filter circuit that only allows the fundamental waveform frequency to pass through, blocking all (higher-frequency) harmonics.
>
> We will be studying the design of several elementary filter circuits in this lesson. To reduce the load of math on the reader, I will make extensive use of SPICE as an analysis tool, displaying Bode plots (amplitude versus frequency) for the various kinds of filters. Bear in mind, though, that these circuits can be analyzed over several points of frequency by repeated series-parallel analysis, much like the previous example with two sources (60 and 90 Hz), if the student is willing to invest a lot of time working and re-working circuit calculations for each frequency.
>
> - REVIEW:
>
> - A filter is an AC circuit that separates some frequencies from others within mixed-frequency signals.
>
> - Audio equalizers and crossover networks are two well-known applications of filter circuits.
>
> - A Bode plot is a graph plotting waveform amplitude or phase on one axis and frequency on the other.

## 8.2 Low-pass filters

> [!sec]- Read 8.2
> By definition, a low-pass filter is a circuit offering easy passage to low-frequency signals and difficult passage to high-frequency signals. There are two basic kinds of circuits capable of accomplishing this objective, and many variations of each one: The inductive low-pass filter in Figure 8.1 and the capacitive low-pass filter in Figure 8.3
>
> ![[c127-001.webp|240]]
>
> The inductor’s impedance increases with increasing frequency. This high impedance in series tends to block high-frequency signals from getting to the load. This can be demonstrated with a SPICE analysis: (Figure 8.2)
>
> ![[c127-002.webp|179]]
>
> ![[c127-003.webp|518]]
>
> ![[c127-004.webp|243]]
>
> The capacitor’s impedance decreases with increasing frequency. This low impedance in parallel with the load resistance tends to short out high-frequency signals, dropping most of the voltage across series resistor R1. (Figure 8.4)
>
> ![[c127-005.webp|186]]
>
> ![[c127-006.webp|515]]
>
> The inductive low-pass filter is the pinnacle of simplicity, with only one component comprising the filter. The capacitive version of this filter is not that much more complex, with only a resistor and capacitor needed for operation. However, despite their increased complexity, capacitive filter designs are generally preferred over inductive because capacitors tend to be “purer” reactive components than inductors and therefore are more predictable in their behavior. By “pure” I mean that capacitors exhibit little resistive effects than inductors, making them almost 100% reactive. Inductors, on the other hand, typically exhibit significant dissipative (resistor-like) effects, both in the long lengths of wire used to make them, and in the magnetic losses of the core material. Capacitors also tend to participate less in “coupling” effects with other components (generate and/or receive interference from other components via mutual electric or magnetic fields) than inductors, and are less expensive.
>
> However, the inductive low-pass filter is often preferred in AC-DC power supplies to filter out the AC “ripple” waveform created when AC is converted (rectified) into DC, passing only the pure DC component. The primary reason for this is the requirement of low filter resistance for the output of such a power supply. A capacitive low-pass filter requires an extra resistance in series with the source, whereas the inductive low-pass filter does not. In the design of a high-current circuit like a DC power supply where additional series resistance is undesirable, the inductive low-pass filter is the better design choice. On the other hand, if low weight and compact size are higher priorities than low internal supply resistance in a power supply design, the capacitive low-pass filter might make more sense.
>
> All low-pass filters are rated at a certain cutoff frequency. That is, the frequency above which the output voltage falls below 70.7% of the input voltage. This cutoff percentage of 70.7 is not really arbitrary, all though it may seem so at first glance. In a simple capacitive/resistive low-pass filter, it is the frequency at which capacitive reactance in ohms equals resistance in ohms. In a simple capacitive low-pass filter (one resistor, one capacitor), the cutoff frequency is given as:
>
> ![[c127-007.webp|81]]
>
> Inserting the values of R and C from the last SPICE simulation into this formula, we arrive at a cutoff frequency of 45.473 Hz. However, when we look at the plot generated by the SPICE simulation, we see the load voltage well below 70.7% of the source voltage (1 volt) even at a frequency as low as 30 Hz, below the calculated cutoff point. What’s wrong? The problem here is that the load resistance of 1 kΩaffects the frequency response of the filter, skewing it down from what the formula told us it would be. Without that load resistance in place, SPICE produces a Bode plot whose numbers make more sense: (Figure 8.5)
>
> ![[c127-008.webp|186]]
>
> When dealing with filter circuits, it is always important to note that the response of the filter depends on the filter’s component values and the impedance of the load. If a cutoff frequency equation fails to give consideration to load impedance, it assumes no load and will fail to give accurate results for a real-life filter conducting power to a load.
>
> One frequent application of the capacitive low-pass filter principle is in the design of circuits having components or sections sensitive to electrical “noise.” As mentioned at the beginning of the last chapter, sometimes AC signals can “couple” from one circuit to another via capacitance (Cstray) and/or mutual inductance (Mstray) between the two sets of conductors. A prime example of this is unwanted AC signals (“noise”) becoming impressed on DC power lines supplying sensitive circuits: (Figure 8.6)
>
> ![[c127-009.webp|542]]
>
> ![[c127-010.webp|74]]
>
> ![[c127-011.webp|109]]
>
> ![[c127-012.webp|541]]
>
> The oscilloscope-meter on the left shows the “clean” power from the DC voltage source. After coupling with the AC noise source via stray mutual inductance and stray capacitance, though, the voltage as measured at the load terminals is now a mix of AC and DC, the AC being unwanted. Normally, one would expect Eload to be precisely identical to Esource, because the uninterrupted conductors connecting them should make the two sets of points electrically common. However, power conductor impedance allows the two voltages to differ, which means the noise magnitude can vary at different points in the DC system.
>
> If we wish to prevent such “noise” from reaching the DC load, all we need to do is connect a low-pass filter near the load to block any coupled signals. In its simplest form, this is nothing more than a capacitor connected directly across the power terminals of the load, the capacitor behaving as a very low impedance to any AC noise, and shorting it out. Such a capacitor is called a decoupling capacitor: (Figure 8.7)
>
> ![[c127-013.webp|74]]
>
> ![[c127-014.webp|109]]
>
> ![[c127-015.webp|487]]
>
> A cursory glance at a crowded printed-circuit board (PCB) will typically reveal decoupling capacitors scattered throughout, usually located as close as possible to the sensitive DC loads. Capacitor size is usually 0.1 µF or more, a minimum amount of capacitance needed to produce a low enough impedance to short out any noise. Greater capacitance will do a better job at filtering noise, but size and economics limit decoupling capacitors to meager values.
>
> - REVIEW:
>
> - A low-pass filter allows for easy passage of low-frequency signals from source to load, and difficult passage of high-frequency signals.
>
> - Inductive low-pass filters insert an inductor in series with the load; capacitive low-pass filters insert a resistor in series and a capacitor in parallel with the load. The former filter design tries to “block” the unwanted frequency signal while the latter tries to short it out.
>
> - The cutoff frequency for a low-pass filter is that frequency at which the output (load) voltage equals 70.7% of the input (source) voltage. Above the cutoff frequency, the output voltage is lower than 70.7% of the input, and vice versa.

## 8.3 High-pass filters

> [!sec]- Read 8.3
> A high-pass filter’s task is just the opposite of a low-pass filter: to offer easy passage of a high-frequency signal and difficult passage to a low-frequency signal. As one might expect, the inductive (Figure 8.10) and capacitive (Figure 8.8) versions of the high-pass filter are just the opposite of their respective low-pass filter designs:
>
> ![[c127-016.webp|243]]
>
> The capacitor’s impedance (Figure 8.8) increases with decreasing frequency. (Figure 8.9) This high impedance in series tends to block low-frequency signals from getting to load.
>
> ![[c127-017.webp|194]]
>
> The inductor’s impedance (Figure 8.10) decreases with decreasing frequency. (Figure 8.11) This low impedance in parallel tends to short out low-frequency signals from getting to the load resistor. As a consequence, most of the voltage gets dropped across series resistor R1.
>
> This time, the capacitive design is the simplest, requiring only one component above and beyond the load. And, again, the reactive purity of capacitors over inductors tends to favor their use in filter design, especially with high-pass filters where high frequencies commonly cause inductors to behave strangely due to the skin effect and electromagnetic core losses.
>
> As with low-pass filters, high-pass filters have a rated cutoff frequency, above which the output voltage increases above 70.7% of the input voltage. Just as in the case of the capacitive
>
> ![[c127-018.webp|480]]
>
> ![[c127-019.webp|240]]
>
> ![[c127-020.webp|380]]
>
> ![[c127-021.webp|483]]
>
> low-pass filter circuit, the capacitive high-pass filter’s cutoff frequency can be found with the same formula:
>
> ![[c127-022.webp|81]]
>
> In the example circuit, there is no resistance other than the load resistor, so that is the value for R in the formula.
>
> Using a stereo system as a practical example, a capacitor connected in series with the tweeter (treble) speaker will serve as a high-pass filter, imposing a high impedance to lowfrequency bass signals, thereby preventing that power from being wasted on a speaker inefficient for reproducing such sounds. In like fashion, an inductor connected in series with the woofer (bass) speaker will serve as a low-pass filter for the low frequencies that particular speaker is designed to reproduce. In this simple example circuit, the midrange speaker is subjected to the full spectrum of frequencies from the stereo’s output. More elaborate filter networks are sometimes used, but this should give you the general idea. Also bear in mind that I’m only showing you one channel (either left or right) on this stereo system. A real stereo would have six speakers: 2 woofers, 2 midranges, and 2 tweeters.
>
> For better performance yet, we might like to have some kind of filter circuit capable of passing frequencies that are between low (bass) and high (treble) to the midrange speaker so that none of the low- or high-frequency signal power is wasted on a speaker incapable of efficiently reproducing those sounds. What we would be looking for is called a band-pass filter, which is the topic of the next section.
>
> - REVIEW:
>
> ![[c127-023.webp|542]]
>
> - A high-pass filter allows for easy passage of high-frequency signals from source to load, and difficult passage of low-frequency signals.
>
> - Capacitive high-pass filters insert a capacitor in series with the load; inductive high-pass filters insert a resistor in series and an inductor in parallel with the load. The former filter design tries to “block” the unwanted frequency signal while the latter tries to short it out.
>
> - The cutoff frequency for a high-pass filter is that frequency at which the output (load) voltage equals 70.7% of the input (source) voltage. Above the cutoff frequency, the output voltage is greater than 70.7% of the input, and vice versa.

## 8.4 Band-pass filters

> [!sec]- Read 8.4
> There are applications where a particular band, or spread, or frequencies need to be filtered from a wider range of mixed signals. Filter circuits can be designed to accomplish this task by combining the properties of low-pass and high-pass into a single filter. The result is called a band-pass filter. Creating a bandpass filter from a low-pass and high-pass filter can be illustrated using block diagrams: (Figure 8.14)
>
> What emerges from the series combination of these two filter circuits is a circuit that will only allow passage of those frequencies that are neither too high nor too low. Using real components, here is what a typical schematic might look like Figure 8.14. The response of the band-pass filter is shown in (Figure 8.15)
>
> Band-pass filters can also be constructed using inductors, but as mentioned before, the reactive “purity” of capacitors gives them a design advantage. If we were to design a bandpass
>
> ![[c127-024.webp|308]]
>
> ![[c127-025.webp|364]]
>
> ![[c127-026.webp|331]]
>
> ![[c127-027.webp|194]]
>
> ![[c127-028.webp|542]]
>
> filter using inductors, it might look something like Figure 8.16.
>
> ![[c127-029.webp|277]]
>
> The fact that the high-pass section comes “first” in this design instead of the low-pass section makes no difference in its overall operation. It will still filter out all frequencies too high or too low.
>
> While the general idea of combining low-pass and high-pass filters together to make a bandpass filter is sound, it is not without certain limitations. Because this type of band-pass filter works by relying on either section to block unwanted frequencies, it can be difficult to design such a filter to allow unhindered passage within the desired frequency range. Both the low- pass and high-pass sections will always be blocking signals to some extent, and their combined effort makes for an attenuated (reduced amplitude) signal at best, even at the peak of the “pass-band” frequency range. Notice the curve peak on the previous SPICE analysis: the load voltage of this filter never rises above 0.59 volts, although the source voltage is a full volt. This signal attenuation becomes more pronounced if the filter is designed to be more selective (steeper curve, narrower band of passable frequencies).
>
> There are other methods to achieve band-pass operation without sacrificing signal strength within the pass-band. We will discuss those methods a little later in this chapter.
>
> - REVIEW:
>
> - A band-pass filter works to screen out frequencies that are too low or too high, giving easy passage only to frequencies within a certain range.
>
> - Band-pass filters can be made by stacking a low-pass filter on the end of a high-pass filter, or vice versa.
>
> - “Attenuate” means to reduce or diminish in amplitude. When you turn down the volume control on your stereo, you are “attenuating” the signal being sent to the speakers.

## 8.5 Band-stop filters

> [!sec]- Read 8.5
> Also called band-elimination, band-reject, or notch filters, this kind of filter passes all frequencies above and below a particular range set by the component values. Not surprisingly, it can be made out of a low-pass and a high-pass filter, just like the band-pass design, except that this time we connect the two filter sections in parallel with each other instead of in series. (Figure 8.17)
>
> ![[c127-030.webp|351]]
>
> Constructed using two capacitive filter sections, it looks something like (Figure 8.18). The low-pass filter section is comprised of R1, R2, and C1 in a “T” configuration. The highpass filter section is comprised of C2, C3, and R3 in a “T” configuration as well. Together, this arrangement is commonly known as a “Twin-T” filter, giving sharp response when the component values are chosen in the following ratios:
>
> ![[c127-031.webp|309]]
>
> ![[c127-032.webp|355]]
>
> C2 = C3 = (0.5)C1 Given these component ratios, the frequency of maximum rejection (the “notch frequency”) can be calculated as follows:
>
> ![[c127-033.webp|87]]
>
> The impressive band-stopping ability of this filter is illustrated by the following SPICE analysis: (Figure 8.19)
>
> ![[c127-034.webp|164]]
>
> - REVIEW:
>
> - A band-stop filter works to screen out frequencies that are within a certain range, giving easy passage only to frequencies outside of that range. Also known as band-elimination, band-reject, or notch filters.
>
> ![[c127-035.webp|288]]
>
> - Band-stop filters can be made by placing a low-pass filter in parallel with a high-pass filter. Commonly, both the low-pass and high-pass filter sections are of the “T” configuration, giving the name “Twin-T” to the band-stop combination.
>
> - The frequency of maximum attenuation is called the notch frequency.

## 8.6 Resonant filters

> [!sec]- Read 8.6
> So far, the filter designs we’ve concentrated on have employed either capacitors or inductors, but never both at the same time. We should know by now that combinations of L and C will tend to resonate, and this property can be exploited in designing band-pass and band-stop filter circuits.
>
> Series LC circuits give minimum impedance at resonance, while parallel LC (“tank”) circuits give maximum impedance at their resonant frequency. Knowing this, we have two basic strategies for designing either band-pass or band-stop filters.
>
> For band-pass filters, the two basic resonant strategies are this: series LC to pass a signal (Figure 8.20), or parallel LC (Figure 8.22) to short a signal. The two schemes will be contrasted and simulated here:
>
> Series LC components pass signal at resonance, and block signals of any other frequencies from getting to the load. (Figure 8.21)
>
> A couple of points to note: see how there is virtually no signal attenuation within the “pass band” (the range of frequencies near the load voltage peak), unlike the band-pass filters made from capacitors or inductors alone. Also, since this filter works on the principle of series LC
>
> ![[c127-036.webp|281]]
>
> ![[c127-037.webp|231]]
>
> ![[c127-038.webp|542]]
>
> resonance, the resonant frequency of which is unaffected by circuit resistance, the value of the load resistor will not skew the peak frequency. However, different values for the load resistor will change the “steepness” of the Bode plot (the “selectivity” of the filter).
>
> The other basic style of resonant band-pass filters employs a tank circuit (parallel LC combination) to short out signals too high or too low in frequency from getting to the load: (Figure 8.22)
>
> ![[c127-039.webp|298]]
>
> The tank circuit will have a lot of impedance at resonance, allowing the signal to get to the load with minimal attenuation. Under or over resonant frequency, however, the tank circuit will have a low impedance, shorting out the signal and dropping most of it across series resistor R1. (Figure 8.23)
>
> ![[c127-040.webp|246]]
>
> Just like the low-pass and high-pass filter designs relying on a series resistance and a parallel “shorting” component to attenuate unwanted frequencies, this resonant circuit can never provide full input (source) voltage to the load. That series resistance will always be dropping some amount of voltage so long as there is a load resistance connected to the output of the filter.
>
> It should be noted that this form of band-pass filter circuit is very popular in analog radio tuning circuitry, for selecting a particular radio frequency from the multitudes of frequencies available from the antenna. In most analog radio tuner circuits, the rotating dial for station selection moves a variable capacitor in a tank circuit.
>
> The variable capacitor and air-core inductor shown in Figure 8.24 photograph of a simple radio comprise the main elements in the tank circuit filter used to discriminate one radio station’s signal from another.
>
> ![[c127-041.webp|495]]
>
> ![[c127-042.webp|542]]
>
> Just as we can use series and parallel LC resonant circuits to pass only those frequencies within a certain range, we can also use them to block frequencies within a certain range, creating a band-stop filter. Again, we have two major strategies to follow in doing this, to use either series or parallel resonance. First, we’ll look at the series variety: (Figure 8.25)
>
> ![[c127-043.webp|260]]
>
> When the series LC combination reaches resonance, its very low impedance shorts out the signal, dropping it across resistor R1 and preventing its passage on to the load. (Figure 8.26)
>
> ![[c127-044.webp|231]]
>
> Next, we will examine the parallel resonant band-stop filter: (Figure 8.27) The parallel LC components present a high impedance at resonant frequency, thereby blocking the signal from the load at that frequency. Conversely, it passes signals to the load at any other frequencies. (Figure 8.28)
>
> ![[c127-045.webp|246]]
>
> ![[c127-046.webp|542]]
>
> ![[c127-047.webp|268]]
>
> ![[c127-048.webp|542]]
>
> Once again, notice how the absence of a series resistor makes for minimum attenuation for all the desired (passed) signals. The amplitude at the notch frequency, on the other hand, is very low. In other words, this is a very “selective” filter.
>
> In all these resonant filter designs, the selectivity depends greatly upon the “purity” of the inductance and capacitance used. If there is any stray resistance (especially likely in the inductor), this will diminish the filter’s ability to finely discriminate frequencies, as well as introduce antiresonant effects that will skew the peak/notch frequency.
>
> A word of caution to those designing low-pass and high-pass filters is in order at this point. After assessing the standard RC and LR low-pass and high-pass filter designs, it might occur to a student that a better, more effective design of low-pass or high-pass filter might be realized by combining capacitive and inductive elements together like Figure 8.29.
>
> The inductors should block any high frequencies, while the capacitor should short out any high frequencies as well, both working together to allow only low frequency signals to reach the load.
>
> At first, this seems to be a good strategy, and eliminates the need for a series resistance. However, the more insightful student will recognize that any combination of capacitors and inductors together in a circuit is likely to cause resonant effects to happen at a certain frequency. Resonance, as we have seen before, can cause strange things to happen. Let’s plot a SPICE analysis and see what happens over a wide frequency range: (Figure 8.30)
>
> What was supposed to be a low-pass filter turns out to be a band-pass filter with a peak somewhere around 526 Hz! The capacitance and inductance in this filter circuit are attaining resonance at that point, creating a large voltage drop around C1, which is seen at the load,
>
> ![[c127-049.webp|281]]
>
> ![[c127-050.webp|127]]
>
> ![[c127-051.webp|322]]
>
> regardless of L2’s attenuating influence. The output voltage to the load at this point actually exceeds the input (source) voltage! A little more reflection reveals that if L1 and C2 are at resonance, they will impose a very heavy (very low impedance) load on the AC source, which might not be good either. We’ll run the same analysis again, only this time plotting C1’s voltage, vm(2) in Figure 8.31, and the source current, I(v1), along with load voltage, vm(3):
>
> ![[c127-052.webp|480]]
>
> Sure enough, we see the voltage across C1 and the source current spiking to a high point at the same frequency where the load voltage is maximum. If we were expecting this filter to provide a simple low-pass function, we might be disappointed by the results.
>
> The problem is that an L-C filter has an input impedance and an output impedance which must be matched. The voltage source impedance must match the input impedance of the filter, and the filter output impedance must be matched by “rload” for a flat response. The input and output impedance is given by the square root of (L/C).
>
> Taking the component values from (Figure 8.29), we can find the impedance of the filter, and the required , Rg and Rload to match it.
>
> ![[c127-053.webp|294]]
>
> In Figure 8.32 we have added Rg = 316 Ωto the generator, and changed the load Rload from 1000 Ωto 316 Ω. Note that if we needed to drive a 1000 Ωload, the L/C ratio could have been adjusted to match that resistance.
>
> ![[c127-054.webp|387]]
>
> ![[c127-055.webp|186]]
>
> ![[c127-056.webp|539]]
>
> *Figure 8.33: The response of impedance matched L-C low-pass filter is nearly flat up to the cut-off frequency.*
>
> The point to make in comparing the response of the unmatched filter (Figure 8.30) to the matched filter (Figure 8.33) is that variable load on the filter produces a considerable change in voltage. This property is directly applicable to L-C filtered power supplies– the regulation is poor. The power supply voltage changes with a change in load. This is undesirable.
>
> This poor load regulation can be mitigated by a swinging choke. This is a choke, inductor, designed to saturate when a large DC current passes through it. By saturate, we mean that the DC current creates a “too” high level of flux in the magnetic core, so that the AC component of current cannot vary the flux. Since induction is proportional to dΦ/dt, the inductance is decreased by the heavy DC current. The decrease in inductance decreases reactance XL. Decreasing reactance, reduces the voltage drop across the inductor; thus, increasing the voltage at the filter output. This improves the voltage regulation with respect to variable loads.
>
> Despite the unintended resonance, low-pass filters made up of capacitors and inductors are frequently used as final stages in AC/DC power supplies to filter the unwanted AC “ripple” voltage out of the DC converted from AC. Why is this, if this particular filter design possesses a potentially troublesome resonant point?
>
> The answer lies in the selection of filter component sizes and the frequencies encountered from an AC/DC converter (rectifier). What we’re trying to do in an AC/DC power supply filter is separate DC voltage from a small amount of relatively high-frequency AC voltage. The filter inductors and capacitors are generally quite large (several Henrys for the inductors and thousands of µF for the capacitors is typical), making the filter’s resonant frequency very, very low. DC of course, has a “frequency” of zero, so there’s no way it can make an LC circuit resonate. The ripple voltage, on the other hand, is a non-sinusoidal AC voltage consisting of a fundamental frequency at least twice the frequency of the converted AC voltage, with harmonics many times that in addition. For plug-in-the-wall power supplies running on 60 Hz AC power (60 Hz United States; 50 Hz in Europe), the lowest frequency the filter will ever see is 120 Hz (100 Hz in Europe), which is well above its resonant point. Therefore, the potentially troublesome resonant point in a such a filter is completely avoided.
>
> The following SPICE analysis calculates the voltage output (AC and DC) for such a filter, with series DC and AC (120 Hz) voltage sources providing a rough approximation of the mixedfrequency output of an AC/DC converter.
>
> ![[c127-057.webp|421]]
>
> ![[c127-058.webp|186]]
>
> ![[c127-059.webp|410]]
>
> ![[c127-060.webp|470]]
>
> With a full 12 volts DC at the load and only 34.12 µV of AC left from the 1 volt AC source imposed across the load, this circuit design proves itself to be a very effective power supply filter.
>
> The lesson learned here about resonant effects also applies to the design of high-pass filters using both capacitors and inductors. So long as the desired and undesired frequencies are well to either side of the resonant point, the filter will work OK. But if any signal of significant magnitude close to the resonant frequency is applied to the input of the filter, strange things will happen!
>
> - REVIEW:
>
> - Resonant combinations of capacitance and inductance can be employed to create very effective band-pass and band-stop filters without the need for added resistance in a circuit that would diminish the passage of desired frequencies.
>
> ![[c127-061.webp|136]]

## 8.7 Summary

> [!sec]- Read 8.7
> As lengthy as this chapter has been up to this point, it only begins to scratch the surface of filter design. A quick perusal of any advanced filter design textbook is sufficient to prove my point. The mathematics involved with component selection and frequency response prediction is daunting to say the least – well beyond the scope of the beginning electronics student. It has been my intent here to present the basic principles of filter design with as little math as possible, leaning on the power of the SPICE circuit analysis program to explore filter performance. The benefit of such computer simulation software cannot be understated, for the beginning student or for the working engineer.
>
> Circuit simulation software empowers the student to explore circuit designs far beyond the reach of their math skills. With the ability to generate Bode plots and precise figures, an intuitive understanding of circuit concepts can be attained, which is something often lost when a student is burdened with the task of solving lengthy equations by hand. If you are not familiar with the use of SPICE or other circuit simulation programs, take the time to become so! It will be of great benefit to your study. To see SPICE analyses presented in this book is an aid to understanding circuits, but to actually set up and analyze your own circuit simulations is a much more engaging and worthwhile endeavor as a student.

## 8.8 Contributors

> [!sec]- Read 8.8
> Contributors to this chapter are listed in chronological order of their contributions, from most recent to first. See Appendix 2 (Contributor List) for dates and contact information.
>
> **Jason Starck** (June 2000): HTML document formatting, which led to a much betterlooking second edition.

> [!pagefoot]
> [[127 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
