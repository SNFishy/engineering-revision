---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 166
page: "source"
field: "inst"
title: "166 Instrument Calibration"
pdf_pages: [1282, 1337]
tags: ["oc/ch166", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 166"]]})
```

> [!tabs]
> **Source** [[166 Simple Notes|Simple]] [[166 Trainers|Trainers]] [[166 Derivations|Derivs]] [[166 Flashcards|Flashcards]] [[166 Practice Questions|Questions]] [[166 Exam Paper|Paper]] [[166 Definitions|Defs]] [[166 Equations|Eqns]] [[165 Source Notes|◀ 165]] [[167 Source Notes|167 ▶]]

# 166 · Instrument Calibration

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 166, "strip": true})
```

> [!hero] Chapter 166 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Industrial Instrumentation*. CC BY 4.0. Book pages 1282–1337 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 166, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 166})
```

> [!toc]- Contents · 12 sections
> [[#Introduction|Introduction]] [[#18.1 Calibration versus re-ranging|18.1]] [[#18.2 Zero and span adjustments (analog instruments)|18.2]] [[#18.3 Calibration errors and testing|18.3]] [[#18.4 Damping adjustments|18.4]] [[#18.5 LRV and URV settings, digital trim (digital transmitters)|18.5]] [[#18.6 An analogy for calibration versus ranging|18.6]] [[#18.7 Calibration procedures|18.7]] [[#18.8 Instrument turndown|18.8]] [[#18.9 NIST traceability|18.9]] [[#18.10 Practical calibration standards|18.10]] [[#18.11 Review of fundamental principles|18.11]]

## Introduction

> [!sec]- Read Introduction
> Every instrument has at least one input and one output. For a pressure sensor, the input would be some fluid pressure and the output would (most likely) be an electronic signal. For a loop indicator, the input would be a 4-20 mA current signal and the output would be a human-readable display. For a variable-speed motor drive, the input would be an electronic signal and the output would be electric power to the motor.
>
> Calibration and ranging are two tasks associated with establishing an accurate correspondence between any instrument’s input signal and its output signal. Simply defined, calibration assures the instrument accurately senses the real-world variable it is supposed to measure or control. Simply defined, ranging establishes the desired relationship between an instrument’s input and its output.

## 18.1 Calibration versus re-ranging

> [!sec]- Read 18.1
> To calibrate an instrument means to check and adjust (if necessary) its response so the output accurately corresponds to its input throughout a specified range. In order to do this, one must expose the instrument to an actual input stimulus of precisely known quantity. For a pressure gauge, indicator, or transmitter, this would mean subjecting the pressure instrument to known fluid pressures and comparing the instrument response against those known pressure quantities. One cannot perform a true calibration without comparing an instrument’s response to known, physical stimuli.
>
> To range an instrument means to set the lower and upper range values so it responds with the desired sensitivity to changes in input. For example, a pressure transmitter set to a range of 0 to 200 PSI (0 PSI = 4 mA output ; 200 PSI = 20 mA output) could be re-ranged to respond on a scale of 0 to 150 PSI (0 PSI = 4 mA ; 150 PSI = 20 mA).
>
> In analog instruments, re-ranging could (usually) only be accomplished by re-calibration, since the same adjustments were used to achieve both purposes. In digital instruments, calibration and ranging are typically separate adjustments (i.e. it is possible to re-range a digital transmitter without having to perform a complete recalibration), so it is important to understand the diﬀerence.
>
> 1255
>
> 1256 CHAPTER 18. INSTRUMENT CALIBRATION

## 18.2 Zero and span adjustments (analog instruments)

> [!sec]- Read 18.2
> The purpose of calibration is to ensure the input and output of an instrument reliably correspond to one another throughout the entire range of operation. We may express this expectation in the form of a graph, showing how the input and output of an instrument should relate. For the vast majority of industrial instruments this graph will be linear:
>
> ![[c166-001.webp|330]]
>
> This graph shows how any given percentage of input should correspond to the same percentage of output, all the way from 0% to 100%.
>
> 18.2. ZERO AND SPAN ADJUSTMENTS (ANALOG INSTRUMENTS) 1257
>
> Things become more complicated when the input and output axes are represented by units of measurement other than “percent.” Take for instance a pressure transmitter, a device designed to sense a fluid pressure and output an electronic signal corresponding to that pressure. Here is a graph for a pressure transmitter with an input range of 0 to 100 pounds per square inch (PSI) and an electronic output signal range of 4 to 20 milliamps (mA) electric current:
>
> ![[c166-002.webp|225]]
>
> ![[c166-003.webp|91]]
>
> ![[c166-004.webp|291]]
>
> Although the graph is still linear, zero pressure does not equate to zero current. This is called a live zero, because the 0% point of measurement (0 PSI fluid pressure) corresponds to a non-zero (“live”) electronic signal. 0 PSI pressure may be the LRV (Lower Range Value) of the transmitter’s input, but the LRV of the transmitter’s output is 4 mA, not 0 mA.
>
> Any linear, mathematical function may be expressed in “slope-intercept” equation form:
>
> Where, y = Vertical position on graph x = Horizontal position on graph m = Slope of line b = Point of intersection between the line and the vertical (y) axis
>
> This instrument’s calibration is no diﬀerent. If we let x represent the input pressure in units of PSI and y represent the output current in units of milliamps, we may write an equation for this instrument as follows:
>
> y = 0.16x + 4
>
> On the actual instrument (the pressure transmitter), there are two adjustments which let us match the instrument’s behavior to the ideal equation. One adjustment is called the zero while the
>
> 1258 CHAPTER 18. INSTRUMENT CALIBRATION other is called the span. These two adjustments correspond exactly to the b and m terms of the linear function, respectively: the “zero” adjustment shifts the instrument’s function vertically on the graph (b), while the “span” adjustment changes the slope of the function on the graph (m). By adjusting both zero and span, we may set the instrument for any range of measurement within the manufacturer’s limits.
>
> The relation of the slope-intercept line equation to an instrument’s zero and span adjustments reveals something about how those adjustments are actually achieved in any instrument. A “zero” adjustment is always achieved by adding or subtracting some quantity, just like the y-intercept term b adds or subtracts to the product mx. A “span” adjustment is always achieved by multiplying or dividing some quantity, just like the slope m forms a product with our input variable x.
>
> Zero adjustments typically take one or more of the following forms in an instrument:
>
> - Bias force (spring or mass force applied to a mechanism)
>
> - Mechanical oﬀset (adding or subtracting a certain amount of motion)
>
> - Bias voltage (adding or subtracting a certain amount of potential)
>
> Span adjustments typically take one of these forms:
>
> - Fulcrum position for a lever (changing the force or motion multiplication)
>
> - Amplifier gain (multiplying or dividing a voltage signal)
>
> - Spring rate (changing the force per unit distance of stretch)
>
> It should be noted that for most analog instruments, zero and span adjustments are interactive. That is, adjusting one has an eﬀect on the other. Specifically, changes made to the span adjustment almost always alter the instrument’s zero point1. An instrument with interactive zero and span adjustments requires much more eﬀort to accurately calibrate, as one must switch back and forth between the lower- and upper-range points repeatedly to adjust for accuracy.

## 18.3 Calibration errors and testing

> [!sec]- Read 18.3
> The eﬃcient identification and correction of instrument calibration errors is an important function for instrument technicians. For some technicians – particularly those working in industries where calibration accuracy is mandated by law – the task of routine calibration consumes most of their working time. For other technicians calibration may be an occasional task, but nevertheless these technicians must be able to quickly diagnose calibration errors when they cause problems in instrumented systems. This section describes common instrument calibration errors and the procedures by which those errors may be detected and corrected.
>
> ![[c166-005.webp|540]]
>
> 18.3. CALIBRATION ERRORS AND TESTING 1259
>
> #### 18.3.1 Typical calibration errors
>
> Recall that the slope-intercept form of a linear equation describes the response of any linear instrument:
>
> Where, y = Output m = Span adjustment x = Input b = Zero adjustment
>
> A zero shift calibration error shifts the function vertically on the graph, which is equivalent to altering the value of b in the slope-intercept equation. This error aﬀects all calibration points equally, creating the same percentage of error across the entire range. Using the same example of a pressure transmitter with 0 to 100 PSI input range and 4 to 20 mA output range:
>
> ![[c166-006.webp|316]]
>
> If a transmitter suﬀers from a zero calibration error, that error may be corrected by carefully moving the “zero” adjustment until the response is ideal, essentially altering the value of b in the linear equation.
>
> 1260 CHAPTER 18. INSTRUMENT CALIBRATION
>
> A span shift calibration error shifts the slope of the function, which is equivalent to altering the value of m in the slope-intercept equation. This error’s eﬀect is unequal at diﬀerent points throughout the range:
>
> ![[c166-007.webp|316]]
>
> If a transmitter suﬀers from a span calibration error, that error may be corrected by carefully moving the “span” adjustment until the response is ideal, essentially altering the value of m in the linear equation.
>
> 18.3. CALIBRATION ERRORS AND TESTING 1261
>
> A linearity calibration error causes the instrument’s response function to no longer be a straight line. This type of error does not directly relate to a shift in either zero (b) or span (m) because the slope-intercept equation only describes straight lines:
>
> ![[c166-008.webp|225]]
>
> ![[c166-009.webp|291]]
>
> Some instruments provide means to adjust the linearity of their response, in which case this adjustment needs to be carefully altered. The behavior of a linearity adjustment is unique to each model of instrument, and so you must consult the manufacturer’s documentation for details on how and why the linearity adjustment works. If an instrument does not provide a linearity adjustment, the best you can do for this type of problem is “split the error” between high and low extremes, so the maximum absolute error at any point in the range is minimized.
>
> 1262 CHAPTER 18. INSTRUMENT CALIBRATION
>
> A hysteresis calibration error occurs when the instrument responds diﬀerently to an increasing input compared to a decreasing input. The only way to detect this type of error is to do an up-down calibration test, checking for instrument response at the same calibration points going down as going up:
>
> ![[c166-010.webp|229]]
>
> ![[c166-011.webp|291]]
>
> Hysteresis errors are almost always caused by mechanical friction on some moving element (and/or a loose coupling between mechanical elements) such as bourdon tubes, bellows, diaphragms, pivots, levers, or gear sets. Friction always acts in a direction opposite to that of relative motion, which is why the output of an instrument with hysteresis problems always lags behind the changing input, causing the instrument to register falsely low on a rising stimulus and falsely high on a falling stimulus. Flexible metal strips called flexures – which are designed to serve as frictionless pivot points in mechanical instruments – may also cause hysteresis errors if cracked or bent. Thus, hysteresis errors cannot be remedied by simply making calibration adjustments to the instrument – one must usually replace defective components or correct coupling problems within the instrument mechanism.
>
> In practice, most calibration errors are some combination of zero, span, linearity, and hysteresis problems. An important point to remember is that with rare exceptions, zero errors always accompany other types of errors. In other words, it is extremely rare to find an instrument with a span, linearity, or hysteresis error that does not also exhibit a zero error. For this reason, technicians often perform a single-point calibration test of an instrument as a qualitative indication of its calibration health. If the instrument performs within specification at that one point, its calibration over the entire range is probably good. Conversely, if the instrument fails to meet specification at that one point, it definitely needs to be recalibrated.
>
> 18.3. CALIBRATION ERRORS AND TESTING 1263
>
> A very common single-point test for instrument technicians to perform on diﬀerential pressure (“DP”) instruments is to close both block valves on the three-valve manifold assembly and then open the equalizing valve, to produce a known condition of 0 PSI diﬀerential pressure:
>
> ![[c166-012.webp|338]]
>
> ![[c166-013.webp|89]]
>
> ![[c166-014.webp|89]]
>
> Most DP instrument ranges encompass 0 PSI, making this a very simple single-point check. If the technician “blocks and equalizes” a DP instrument and it properly reads zero, its calibration is probably good across the entire range. If the DP instrument fails to read zero during this test, it definitely needs to be recalibrated.
>
> 1264 CHAPTER 18. INSTRUMENT CALIBRATION
>
> #### 18.3.2 As-found and as-left documentation
>
> An important principle in calibration practice is to document every instrument’s calibration as it was found and as it was left after adjustments were made. The purpose for documenting both conditions is to make data available for calculating instrument drift over time. If only one of these conditions is documented during each calibration event, it will be diﬃcult to determine how well an instrument is holding its calibration over long periods of time. Excessive drift is often an indicator of impending failure, which is vital for any program of predictive maintenance or quality control.
>
> Typically, the format for documenting both As-Found and As-Left data is a simple table showing the points of calibration, the ideal instrument responses, the actual instrument responses, and the calculated error at each point. The following table is an example for a pressure transmitter with a range of 0 to 200 PSI over a five-point scale:
>
> Percent Input Output current Output current Error of range pressure (ideal) (measured) (percent of span) 0% 0 PSI 4.00 mA 25% 50 PSI 8.00 mA 50% 100 PSI 12.00 mA 75% 150 PSI 16.00 mA 100% 200 PSI 20.00 mA
>
> The following photograph shows a single-point “As-Found” calibration report on a temperature indicating controller, showing the temperature of the calibration standard (−78.112 degrees Celsius), the display of the instrument under test (IUT, −79 degrees Celsius), and the error between the two (−0.888 degrees Celsius):
>
> ![[c166-015.webp|269]]
>
> Note that the mathematical sign of the error is important. An instrument that registers −79 degrees when it should register −78.112 degrees exhibits a negative error, since its response is lower (i.e. more negative) than it should be. Expressed mathematically: Error = IUT −Standard. When the error must be expressed in percentage of span, the formula becomes:
>
> Error = IUT −Standard
>
> Span × 100%
>
> 18.3. CALIBRATION ERRORS AND TESTING 1265
>
> #### 18.3.3 Up-tests and Down-tests
>
> It is not uncommon for calibration tables to show multiple calibration points going up as well as going down, for the purpose of documenting hysteresis and deadband errors. Note the following example, showing a transmitter with a maximum hysteresis of 0.313 % (the oﬀending data points are shown in bold-faced type):
>
> Percent Input Output current Output current Error of range pressure (ideal) (measured) (percent of span) 0% 0 PSI 4.00 mA 3.99 mA −0.0625 % 25% ↑ 50 PSI 8.00 mA 7.98 mA −0.125 % 50% ↑ 100 PSI 12.00 mA 11.99 mA −0.0625 % 75% ↑ 150 PSI 16.00 mA 15.99 mA −0.0625 % 100% ↑ 200 PSI 20.00 mA 20.00 mA 0 % 75% ↓ 150 PSI 16.00 mA 16.01 mA +0.0625 % 50% ↓ 100 PSI 12.00 mA 12.02 mA +0.125 % 25% ↓ 50 PSI 8.00 mA 8.03 mA +0.188 % 0% ↓ 0 PSI 4.00 mA 4.01 mA +0.0625 %
>
> Note again how error is expressed as either a positive or a negative quantity depending on whether the instrument’s measured response is above or below what it should be under each condition. The values of error appearing in this calibration table, expressed in percent of span, are all calculated by the following formula:
>
> ![[c166-016.webp|115]]
>
> (100%)
>
> Error =
>
> In the course of performing such a directional calibration test, it is important not to overshoot any of the test points. If you do happen to overshoot a test point in setting up one of the input conditions for the instrument, simply “back up” the test stimulus and re-approach the test point from the same direction as before. Unless each test point’s value is approached from the proper direction, the data cannot be used to determine hysteresis/deadband error.
>
> 1266 CHAPTER 18. INSTRUMENT CALIBRATION
>
> #### 18.3.4 Automated calibration
>
> Maintaining the calibration of instruments at a large industrial facility is a daunting task. Aside from the actual labor of checking and adjusting calibration, records must be kept not only of instrument performance but also of test conditions and criteria (e.g. calibration tolerance, time interval between calibrations, number of points to check, specific procedures, etc.). Any practical method to minimize human error in this process is welcome. For this reason, automated and semi-automated calibration tools have been developed to help manage the data associated with calibration, and to make the instrument technician’s job more manageable.
>
> An example of a fully automated calibration system is a process chemical analyzer where a set of solenoid valves direct chemical samples of known composition to the analyzer at programmed time intervals, a computer inside the analyzer recording the analyzer’s error (compared to the known standard) and auto-adjusting the analyzer in order to correct for whatever errors are detected. In the following illustration we see a schematic of a gas analyzer with two compressed-gas cylinders holding gases of 0% and 100% concentration of the compound(s) of interest, called “zero gas” and “span gas”, connected through solenoid valves so that the chemical analyzer may be automatically tested against these standards:
>
> ![[c166-017.webp|393]]
>
> ![[c166-018.webp|81]]
>
> The only time a human technician need attend to the analyzer is when parameters not monitored by the auto-calibration system must be checked, and when the auto-calibration system detects an
>
> 18.3. CALIBRATION ERRORS AND TESTING 1267 error too large to self-correct (thus indicating a fault).
>
> An example of a semi-automated calibration system is an instrument such as Fluke’s series of Documenting Process Calibrators (DPC). These devices function as standards for electrical measurements such as voltage, current, and resistance, with built-in database capability for storing calibration records and test conditions:
>
> ![[c166-019.webp|207]]
>
> A technician using a documenting calibrator such as this is able to log As-Found and As-Left data in the device’s memory and download the calibration results to a computer database at some later time. The calibrator may also be programmed with test conditions for each specific instrument on the technician’s work schedule, eliminating the need for that technician to look up each instrument’s test conditions in a book, and thereby reducing the potential for human error.
>
> 1268 CHAPTER 18. INSTRUMENT CALIBRATION
>
> An example of database software used to schedule routine instrument calibrations and archive the results is Fluke’s DPCTrack2, a point-and-click user interface serving as a front-end to an SQL database where the instrument data is maintained in digital format on the computer’s hard drive:
>
> ![[c166-020.webp|539]]
>
> Calibration management software allows managers to define calibration schedules, tolerances, and even technician work assignments, the software allowing for downloading of this setup information into a hand-held calibrator unit, as well as uploading and archival of calibration results following the procedure.
>
> In some industries, this degree of rigor in calibration record-keeping is merely helpful; in other industries it is vital for business. Examples of the latter include pharmaceutical manufacturing, where regulatory agencies (such as the Food and Drug Administration in the United States) enforces rigorous standards for manufacturing quality including requirements for frequent testing and data archival of process instrument accuracy. Record-keeping in such industries is not limited to As- Found and As-Left calibration results, either; each and every action taken on that instrument by a human being must be recorded and archived so that a complete audit of causes may be conducted should there ever be an incident of product mis-manufacture.
>
> 18.4. DAMPING ADJUSTMENTS 1269

## 18.4 Damping adjustments

> [!sec]- Read 18.4
> The vast majority of modern process transmitters (both analog and digital) come equipped with a feature known as damping. This feature is essentially a low-pass filter function placed in-line with the signal, reducing the amount of process “noise” reported by the transmitter.
>
> Imagine a pressure transmitter sensing water pressure at the outlet of a large pump. The flow of water exiting a pump tends to be extremely turbulent, and any pressure-sensing device connected to the immediate discharge port of a pump will interpret this turbulence as fluctuations in pressure. This means the pressure signal output by the transmitter will fluctuate as well, causing any indicator or control system connected to that transmitter to register a “noisy” water pressure:
>
> ![[c166-021.webp|337]]
>
> ![[c166-022.webp|56]]
>
> Such “noise” wreaks havoc with most forms of feedback control, since the control system will interpret these rapid fluctuations as real pressure changes requiring corrective action. Although it is possible to configure some control systems to ignore such noise, the best solution is to correct the problem at the source either by relocating the pressure transmitter’s impulse line tap to a place where it will not be exposed to so much turbulence, or somehow prevent that sensed turbulence from being represented in the transmitter’s signal.
>
> Since this noise is of a much greater frequency than the normal cycles of pressure in a process system, it is relatively easy to reduce the amount of noise in the transmitter signal simply by filtering that electronic signal using a low-pass filter circuit.
>
> 1270 CHAPTER 18. INSTRUMENT CALIBRATION
>
> The simplest low-pass filter circuit is nothing more than a resistor and capacitor:
>
> ![[c166-023.webp|196]]
>
> Low-frequency voltage signals applied to this circuit emerge at the output terminal relatively unattenuated, because the reactance of the capacitor is quite large at low frequencies. High-frequency signals applied to the same circuit become attenuated by the capacitor, which tends to “short” those signals to ground with its low reactance to high frequencies. The performance of such a filter circuit is primarily characterized by its cutoﬀfrequency, mathematically defined as f = 1 2πRC . The cutoﬀ frequency is the point at which only 70.7% of the input signal appears at the output (i.e. a −3 dB attenuation in voltage).
>
> If successfully applied to a process transmitter, such low-pass filtering has the eﬀect of “quieting” an otherwise noisy signal so only the real process pressure changes are seen, while the eﬀect of turbulence (or whatever else was causing the noise) becomes minimal. In the world of process control, the intentional low-pass filtering of process measurement signals is often referred to as damping because its eﬀect is to “damp” (attenuate) the eﬀects of process noise:
>
> ![[c166-024.webp|337]]
>
> ![[c166-025.webp|56]]
>
> 18.4. DAMPING ADJUSTMENTS 1271
>
> In order for damping to be a useful tool for the technician in mitigating measurement noise, it must be adjustable. In the case of the RC filter circuit, the degree of damping (cutoﬀfrequency) may be adjusted by changing the value or either R or C, with R being the easier component to adjust. This next photograph shows the location of an adjustable resistance on the printed circuit board of a Rosemount model 1151 analog pressure transmitter:
>
> ![[c166-026.webp|269]]
>
> In digital transmitters where the damping is performed by a digital algorithm2, damping may be adjusted by setting a numerical value in the transmitter’s configuration parameters. In pneumatic transmitters, damping could be implemented by installing viscous elements to the mechanism, or more simply by adding volume to the signal line (e.g. excess tubing length, larger tubing diameter, or even “capacity tanks” connected to the tube for increased volume).
>
> The key question for the technician then becomes, “how much damping should be applied?” Insuﬃcient damping will allow too much noise to reach the control system (causing “noisy” trends, indications, and erratic control), while excessive damping will cause the transmitter to understate the significance of sudden (real) process changes. In my experience there is a bad tendency for instrument technicians to apply excessive damping in transmitters. A transmitter with too much damping (i.e. cutoﬀfrequency set too low, or time constant value set too high) causes the trend graph to be very smooth, which at first appears to be a good thing. After all, the whole point of a control system is to hold the process variable tightly to setpoint, so the appearance of a “flat line” process variable trend is enticing indeed. However, the problem with excessive damping is that the transmitter gives a sluggish response to any sudden changes in the real process variable.
>
> ![[c166-027.webp|540]]
>
> 1272 CHAPTER 18. INSTRUMENT CALIBRATION
>
> A dual-trend graph of a pressure transmitter experiencing a sudden increase in process pressure shows this principle, where the undamped transmitter signal is shown in the upper portion and the over-damped signal in the lower portion (please note the vertical oﬀset between these two trends is shown only for your convenience in comparing the two trend shapes):
>
> ![[c166-028.webp|337]]
>
> ![[c166-029.webp|56]]
>
> Excessive damping causes the transmitter to “lie” to the control system by reporting a process variable that changes much slower than it actually does. The degree to which this “lie” adversely aﬀects the control system (and/or the human operator’s judgment in manually responding to the change in pressure) depends greatly on the nature of the control system and its importance to the overall plant operation.
>
> One way damping may cause control problems is in systems where the loop controller is aggressively tuned. In such systems, even relatively small amounts of damping may cause the actual process variable to overshoot setpoint because the controller “thinks” the process variable is responding too slowly and takes action to speed its response. A common example of this is liquid flow control, where the process variable signal is typically “noisy” and the control action is typically aggressive. A technician may introduce damping to the transmitter with good intent, but unexpectedly causes the control system to wildly overshoot setpoint (or even oscillate) because the controller is trying to get a “sluggish” process variable to respond quicker than the transmitter filtering will allow the signal to change. In reality, the process variable (fluid flow rate) is not sluggish at all, but only appears that way because the transmitter is damped. What is worse, this instability will not appear on a trend of the process variable because the control system never sees the real process variable, but only the “lie” reported by the over-damped transmitter. If any rule may be given as to how much damping to use in any transmitter, it is this: use as little as necessary to achieve good control.
>
> Damping should be set to absolute minimum during calibration, so the results of applying stimuli to the transmitter will be immediately seen by the technician.
>
> 18.5. LRV AND URV SETTINGS, DIGITAL TRIM (DIGITAL TRANSMITTERS) 1273

## 18.5 LRV and URV settings, digital trim (digital transmitters)

> [!sec]- Read 18.5
> The advent of “smart” field instruments containing microprocessors has been a great advance for industrial instrumentation. These devices have built-in diagnostic ability, greater accuracy (due to digital compensation of sensor nonlinearities), and the ability to communicate digitally3 with host devices for reporting of various parameters.
>
> A simplified block diagram of a “smart” pressure transmitter looks something like this:
>
> ![[c166-030.webp|492]]
>
> 1274 CHAPTER 18. INSTRUMENT CALIBRATION
>
> It is important to note all the adjustments within this device, and how this compares to the relative simplicity of an all-analog pressure transmitter:
>
> ![[c166-031.webp|492]]
>
> Note how the only calibration adjustments available in the analog transmitter are the “zero” and “span” settings. This is clearly not the case with smart transmitters. Not only can we set lowerand upper-range values (LRV and URV) in a smart transmitter, but it is also possible to calibrate the analog-to-digital and digital-to-analog converter circuits independently of each other. What this means for the calibration technician is that a full calibration procedure on a smart transmitter potentially requires more work and a greater number of adjustments than an all-analog transmitter4.
>
> A common mistake made among students and experienced technicians alike is to confuse the range settings (LRV and URV) for actual calibration adjustments. Just because you digitally set the LRV of a pressure transmitter to 0.00 PSI and the URV to 100.00 PSI does not necessarily mean it will register accurately at points within that range! The following example will illustrate this fallacy.
>
> Suppose we have a smart pressure transmitter ranged for 0 to 100 PSI with an analog output range of 4 to 20 mA, but this transmitter’s pressure sensor is fatigued from years of use such that an
>
> ![[c166-032.webp|540]]
>
> 18.5. LRV AND URV SETTINGS, DIGITAL TRIM (DIGITAL TRANSMITTERS) 1275 actual applied pressure of 100 PSI generates a signal that the analog-to-digital converter interprets as only 96 PSI5. Assuming everything else in the transmitter is in perfect condition, with perfect calibration, the output signal will still be in error:
>
> ![[c166-033.webp|491]]
>
> As the saying goes, “a chain is only as strong as its weakest link.” Here we see how the calibration of the most sophisticated pressure transmitter may be corrupted despite perfect calibration of both analog/digital converter circuits, and perfect range settings in the microprocessor. The microprocessor “thinks” the applied pressure is only 96 PSI, and it responds accordingly with a 19.36 mA output signal. The only way anyone would ever know this transmitter was inaccurate at 100 PSI is to actually apply a known value of 100 PSI fluid pressure to the sensor and note the incorrect response. The lesson here should be clear: digitally setting a smart instrument’s LRV and URV points does not constitute a legitimate calibration of the instrument.
>
> For this reason, smart instruments always provide a means to calibrate both the ADC and DAC circuits, to ensure the microprocessor “sees” the correct representation of the applied stimulus and to ensure the microprocessor’s output signal gets accurately converted into a DC current, respectively. This calibration function is called digital trim.
>
> ![[c166-034.webp|540]]
>
> 1276 CHAPTER 18. INSTRUMENT CALIBRATION
>
> A convenient way to test a digital transmitter’s analog/digital converters is to monitor the microprocessor’s process variable (PV) and analog output (AO) registers while comparing the real input and output values against trusted calibration standards. A HART communicator device6 provides this “internal view” of the registers so we may see what the microprocessor “sees.” The following example shows a diﬀerential pressure transmitter with a sensor (analog-to-digital) calibration error:
>
> ![[c166-035.webp|322]]
>
> Here, the calibration standard for pressure input to the transmitter is a digital pressure gauge, registering 25.00 inches of water column. The digital multimeter (DMM) is our calibration standard for the current output, and it registers 11.93 milliamps. Since we would expect an output of 12.00 milliamps at this pressure (given the transmitter’s range values of 0 to 50 inches W.C.), we immediately know from the pressure gauge and multimeter readings that some sort of calibration error exists in this transmitter. Comparing the HART communicator’s displays of PV and AO against our calibration standards reveals more information about the nature of this error: we see that the AO value (11.930 mA) agrees with the multimeter while the PV value (24.781 ”W.C.) does not agree with the digital pressure gauge. This tells us the calibration error lies within the sensor (input) of the transmitter and not with the DAC (output). Thus, the correct calibration procedure to perform on this errant transmitter is a sensor trim.
>
> ![[c166-036.webp|540]]
>
> 18.5. LRV AND URV SETTINGS, DIGITAL TRIM (DIGITAL TRANSMITTERS) 1277
>
> In this next example, we see what an output (DAC) error would look like with another diﬀerential pressure transmitter subjected to the same test:
>
> ![[c166-037.webp|322]]
>
> Once again, the calibration standard for pressure input to the transmitter is a digital pressure gauge, registering 25.00 inches of water column. A digital multimeter (DMM) still serves as our calibration standard for the current output, and it registers 11.93 milliamps. Since we expect 12.00 milliamps output at this pressure (given the transmitter’s range values of 0 to 50 inches W.C.), we immediately know from the pressure gauge and multimeter readings that some sort of calibration error exists in this transmitter (just as before). Comparing the HART communicator’s displays of PV and AO against our calibration standards reveals more information about the nature of this error: we see that the PV value (25.002 inches W.C.) agrees with the digital pressure gauge while the AO value (12.001 mA) does not agree with the digital multimeter. This tells us the calibration error lies within the digital-to-analog converter (DAC) of the transmitter and not with the sensor (input). Thus, the correct calibration procedure to perform on this errant transmitter is an output trim.
>
> Note how in both scenarios it was absolutely necessary to interrogate the transmitter’s microprocessor registers with a HART communicator to determine where the error was located. Merely comparing the pressure and current standards’ indications was not enough to tell us any more than the fact we had some sort of calibration error inside the transmitter. Not until we viewed the microprocessor’s own values of PV and AO could we determine whether the calibration error was related to the ADC (input), the DAC (output), or perhaps even both.
>
> 1278 CHAPTER 18. INSTRUMENT CALIBRATION
>
> Sadly, I have witnessed technicians attempt to use the LRV and URV settings in a manner not unlike the zero and span adjustments on an analog transmitter to correct errors such as these. While it may be possible to get an out-of-calibration transmitter to yield correct output current signal values over its calibrated range of input values by skewing the LRV and URV settings, it defeats the purpose of having separate “trim” and “range” settings inside the transmitter. Also, it causes confusion if ever the control system connected to the transmitter interrogates process variable values digitally rather than interpreting it via the 4-20 mA loop current signal. Finally, “calibrating” a transmitter by programming it with skewed LRV/URV settings corrupts the accuracy of any intentionally nonlinear functions such as square-root characterization (used for flow measurement applications) or strapping tables (used for liquid level measurement applications in vessels where the cross-sectional area varies with liquid height).
>
> Once digital trims have been performed on both input and output converters, of course, the technician is free to re-range the microprocessor as many times as desired without re-calibration. This capability is particularly useful when re-ranging is desired for special conditions, such as process start-up and shut-down when certain process variables drift into uncommon regions. An instrument technician may use a hand-held HART communicator device to re-set the LRV and URV range values to whatever new values are desired by operations staﬀwithout having to re-check calibration by applying known physical stimuli to the instrument. So long as the ADC and DAC trims are both correct, the overall accuracy of the instrument will still be good with the new range. With analog instruments, the only way to switch to a diﬀerent measurement range was to change the zero and span adjustments, which necessitated the re-application of physical stimuli to the device (a full re-calibration). Here and here alone we see where calibration is not necessary for a smart instrument. If overall measurement accuracy must be verified, however, there is no substitute for an actual physical calibration, and this entails both ADC and DAC “trim” procedures for a smart instrument.
>
> Completely digital (“Fieldbus”) transmitters are similar to “smart” analog-output transmitters with respect to distinct trim and range adjustments. For an explanation of calibration and ranging on FOUNDATION Fieldbus transmitters, refer to section 16.5.3 beginning on page 1194.
>
> 18.6. AN ANALOGY FOR CALIBRATION VERSUS RANGING 1279

## 18.6 An analogy for calibration versus ranging

> [!sec]- Read 18.6
> The concepts of calibration (trimming) and ranging are often diﬃcult for new students of instrumentation to immediately grasp. A simple analogy useful for understanding these topics is that of setting a digital alarm clock.
>
> Suppose you purchase a digital alarm clock to wake you up at 7:00 AM in the morning so that you can get to school on time. It would be foolish to simply unpack your new clock from its box, power it up, and set the wake-up time to 7:00 AM expecting it will wake you at the correct time. Before trusting this alarm time of 7:00 AM, you would first have to synchronize your new clock to some standard time source (such as the time broadcast by your local telephone service, or better yet the shortwave radio broadcast of WWV or WWVH7) so that it accurately registers time for the zone in which you live. Otherwise, the wake-up setting of 7:00 AM will be hopelessly uncertain.
>
> Once your clock is synchronized against a trusted time source, however, the wake-up (alarm) time may be set at will. If your class schedule changed, allowing one more hour of sleep, you could re-set the wake-up time from 7:00 AM to 8:00 AM without any need to re-synchronize (re-calibrate) the clock. The only reason for re-synchronizing your clock to the time standard is to compensate for inevitable drift due to imperfections in the clock circuitry.
>
> Synchronizing the clock to a standard time source is analogous to “calibrating” or “trimming” a smart transmitter: you are establishing an accurate correspondence between what the device’s microprocessor perceives and what the actual (real-life) values are. This step need only be done at the very beginning of the device’s service, and every so often as warranted by the device’s calibration drift over time8.
>
> Setting the wake-up (alarm) time on the clock is analogous to setting the LRV and URV parameters of a smart transmitter: you are defining the action(s) taken by the device at certain measured values. For the alarm clock, you are defining the hour and minute of day when the alarm sounds. For the transmitter, you are defining the measured variable values at which it will output 4 mA and 20 mA (for a 4-20 mA analog output range).
>
> By contrast, an analog transmitter blends the functions of calibration and ranging into one. A useful analogy for this is to imagine using a simple wind-up mechanical timer to wake you at 7:00 AM. Such a crude timing device does not even register time in hours and minutes like a digital alarm clock: instead, it simply counts down time from its starting point and sounds an alarm when the descending count reaches zero. In order to set this device for a 7:00 AM wake-up alarm, you must first determine the current time and then calculate how many hours the timer must run before the time reaches 7:00 AM (e.g. if you are setting the wind-up alarm when you go to bed at 10:30 PM, this would equate to a timing period of 8.5 hours).
>
> Every single time you set this wind-up alarm, you must consult a time standard to know how many hours and minutes of count-down time to set it for. If you decide to wake up at a diﬀerent time in the morning, you must (once again) consult a standard time source, perform the necessary
>
> ![[c166-038.webp|540]]
>
> 1280 CHAPTER 18. INSTRUMENT CALIBRATION arithmetic, and set the timer accordingly. Setting the alarm time on this mechanism necessitates re-calibrating it to the local standard time without exception. Here, there is no distinction between synchronization and alarm setting; no distinction between calibration and ranging – to do one is to do the other.

## 18.7 Calibration procedures

> [!sec]- Read 18.7
> As described earlier in this chapter, calibration refers to the adjustment of an instrument so its output accurately corresponds to its input throughout a specified range. The only way we can know that an instrument’s output accurately corresponds to its input over a continuous range is to subject that instrument to known input values while measuring the corresponding output signal values. This means we must use trusted standards to establish known input conditions and to measure output9 signals. The following examples show both input and output standards used in the calibration of pressure and temperature transmitters:
>
> ![[c166-039.webp|540]]
>
> ![[c166-040.webp|540]]
>
> 18.7. CALIBRATION PROCEDURES 1281
>
> ![[c166-041.webp|540]]
>
> It is the purpose of this section to describe procedures for eﬃciently calibrating diﬀerent types of instruments.
>
> 1282 CHAPTER 18. INSTRUMENT CALIBRATION
>
> #### 18.7.1 Linear instruments
>
> The simplest calibration procedure for an analog, linear instrument is the so-called zero-and-span method. The method is as follows:
>
> 1. Apply the lower-range value stimulus to the instrument, wait for it to stabilize
>
> 2. Move the “zero” adjustment until the instrument registers accurately at this point
>
> 3. Apply the upper-range value stimulus to the instrument, wait for it to stabilize
>
> 4. Move the “span” adjustment until the instrument registers accurately at this point
>
> 5. Repeat steps 1 through 4 as necessary to achieve good accuracy at both ends of the range
>
> An improvement over this crude procedure is to check the instrument’s response at several points between the lower- and upper-range values. A common example of this is the so-called five-point calibration where the instrument is checked at 0% (LRV), 25%, 50%, 75%, and 100% (URV) of range. A variation on this theme is to check at the five points of 10%, 25%, 50%, 75%, and 90%, while still making zero and span adjustments at 0% and 100%. Regardless of the specific percentage points chosen for checking, the goal is to ensure that we achieve (at least) the minimum necessary accuracy at all points along the scale, so the instrument’s response may be trusted when placed into service.
>
> Yet another improvement over the basic five-point test is to check the instrument’s response at five calibration points decreasing as well as increasing. Such tests are often referred to as Updown calibrations. The purpose of such a test is to determine if the instrument has any significant hysteresis: a lack of responsiveness to a change in direction.
>
> Some analog instruments provide a means to adjust linearity. This adjustment should be moved only if absolutely necessary! Quite often, these linearity adjustments are very sensitive, and prone to over-adjustment by zealous fingers. The linearity adjustment of an instrument should be changed only if the required accuracy cannot be achieved across the full range of the instrument. Otherwise, it is advisable to adjust the zero and span controls to “split” the error between the highest and lowest points on the scale, and leave linearity alone.
>
> 18.7. CALIBRATION PROCEDURES 1283
>
> The procedure for calibrating a “smart” digital transmitter – also known as trimming – is a bit diﬀerent. Unlike the zero and span adjustments of an analog instrument, the “low” and “high” trim functions of a digital instrument are typically non-interactive. This means you should only have to apply the low- and high-level stimuli once during a calibration procedure. Trimming the sensor of a “smart” instrument consists of these four general steps:
>
> 1. Apply the lower-range value stimulus to the instrument, wait for it to stabilize
>
> 2. Execute the “low” sensor trim function
>
> 3. Apply the upper-range value stimulus to the instrument, wait for it to stabilize
>
> 4. Execute the “high” sensor trim function
>
> Likewise, trimming the output (Digital-to-Analog Converter, or DAC) of a “smart” instrument consists of these six general steps:
>
> 1. Execute the “low” output trim test function
>
> 2. Measure the output signal with a precision milliammeter, noting the value after it stabilizes
>
> 3. Enter this measured current value when prompted by the instrument
>
> 4. Execute the “high” output trim test function
>
> 5. Measure the output signal with a precision milliammeter, noting the value after it stabilizes
>
> 6. Enter this measured current value when prompted by the instrument
>
> After both the input and output (ADC and DAC) of a smart transmitter have been trimmed (i.e. calibrated against standard references known to be accurate), the lower- and upper-range values may be set. In fact, once the trim procedures are complete, the transmitter may be ranged and ranged again as many times as desired. The only reason for re-trimming a smart transmitter is to ensure accuracy over long periods of time where the sensor and/or the converter circuitry may have drifted out of acceptable limits. This stands in stark contrast to analog transmitter technology, where re-ranging necessitates re-calibration every time.
>
> #### 18.7.2 Nonlinear instruments
>
> The calibration of inherently nonlinear instruments is much more challenging than for linear instruments. No longer are two adjustments (zero and span) suﬃcient, because more than two points are necessary to define a curve.
>
> Examples of nonlinear instruments include expanded-scale electrical meters, square root characterizers, and position-characterized control valves.
>
> Every nonlinear instrument will have its own recommended calibration procedure, so I will defer you to the manufacturer’s literature for your specific instrument. I will, however, oﬀer one piece of advice: when calibrating a nonlinear instrument, document all the adjustments you make (e.g. how many turns on each calibration screw) just in case you find the need to “re-set” the instrument back to its original condition. More than once I have struggled to calibrate a nonlinear instrument only to find myself further away from good calibration than where I originally started. In times like these, it is good to know you can always reverse your steps and start over!
>
> 1284 CHAPTER 18. INSTRUMENT CALIBRATION
>
> #### 18.7.3 Discrete instruments
>
> The word “discrete” means individual or distinct. In engineering, a “discrete” variable or measurement refers to a true-or-false condition. Thus, a discrete sensor is one that is only able to indicate whether the measured variable is above or below a specified setpoint.
>
> Examples of discrete instruments are process switches designed to turn on and oﬀat certain values. A pressure switch, for example, used to turn an air compressor on if the air pressure ever falls below 85 PSI, is an example of a discrete instrument.
>
> Discrete instruments require periodic calibration just like continuous instruments. Most discrete instruments have just one calibration adjustment: the set-point or trip-point. Some process switches have two adjustments: the set-point as well as a deadband adjustment. The purpose of a deadband adjustment is to provide an adjustable buﬀer range that must be traversed before the switch changes state. To use our 85 PSI low air pressure switch as an example, the set-point would be 85 PSI, but if the deadband were 5 PSI it would mean the switch would not change state until the pressure rose above 90 PSI (85 PSI + 5 PSI).
>
> When calibrating a discrete instrument, you must be sure to check the accuracy of the set-point in the proper direction of stimulus change. For our air pressure switch example, this would mean checking to see that the switch changes states at 85 PSI falling, not 85 PSI rising. If it were not for the existence of deadband, it would not matter which way the applied pressure changed during the calibration test. However, deadband will always be present in a discrete instrument, whether that deadband is adjustable or not.
>
> For example, a pressure switch with a deadband of 5 PSI set to trip at 85 PSI falling would re-set at 90 PSI rising. Conversely, a pressure switch (with the same deadband of 5 PSI) set to trip at 85 PSI rising would re-set at 80 PSI falling. In both cases, the switch “trips” at 85 PSI, but the direction of pressure change specified for that trip point defines which side of 85 PSI the re-set pressure will be found.
>
> A procedure to eﬃciently calibrate a discrete instrument without too many trial-and-error attempts is to set the stimulus at the desired value (e.g. 85 PSI for our hypothetical low-pressure switch) and then move the set-point adjustment in the opposite direction as the intended direction of the stimulus (in this case, increasing the set-point value until the switch changes states). The basis for this technique is the realization that most comparison mechanisms cannot tell the diﬀerence between a rising process variable and a falling setpoint (or vice-versa). Thus, a falling pressure may be simulated by a rising set-point adjustment. You should still perform an actual changing-stimulus test to ensure the instrument responds properly under realistic circumstances, but this “trick” will help you achieve good calibration in less time.
>
> 18.8. INSTRUMENT TURNDOWN 1285

## 18.8 Instrument turndown

> [!sec]- Read 18.8
> An important performance parameter for transmitter instruments is something often referred to as turndown or rangedown. “Turndown” is defined as the ratio of maximum allowable span to the minimum allowable span for a particular instrument.
>
> Suppose a pressure transmitter has a maximum calibration range of 0 to 300 pounds per square inch (PSI), and a turndown of 20:1. This means that a technician may adjust the span anywhere between 300 PSI (e.g. range = 0 to 300 PSI) and 15 PSI (e.g. range = 0 to 15 PSI). This is important to know in order to select the proper transmitter for any given measurement application. The odds of you finding a transmitter with just the perfect factory-calibrated range for your measurement application may be quite small, meaning you will have to adjust its range to fit your needs. The turndown ratio tells you how far you will be able to practically adjust your instrument’s range.
>
> For example, suppose you were working at a facility where the operations personnel requested a pressure transmitter installed on a process vessel with a measurement range of 50 PSI to 90 PSI. You go to the warehouse where all the new instruments are stocked, and find a pressure transmitter with a (maximum) range of zero to 1000 PSI, and a turndown ratio of 20:1. Dividing the maximum span of 1000 PSI by 20, we arrive at a minimum span of 50 PSI. The span requested by operations for this pressure transmitter is 40 PSI (90 PSI −50 PSI), which means the transmitter you found in the warehouse will not be able to “turn down” that far. At best, we could range it for 50 PSI to 100 PSI, or perhaps for 40 PSI to 90 PSI, but not the 50 PSI to 90 PSI requested by operations. At this point, you could return to the operations personnel to ask if a 50 PSI span would be acceptable – if not, you will have to order a diﬀerent pressure transmitter with a smaller span (or with a greater turndown ratio10).
>
> Another important consideration with turndown is the accuracy of the instrument at the stated turndown. The further an instrument is “turned down” from its maximum span, generally the worse its accuracy becomes at that reduced span. For example, the Micro Motion “ELITE” series of Coriolis mass flowmeters11 are advertised to perform within an accuracy envelope of ±0.05% at turndown ratios up to 20:1, but that measurement uncertainty increases to ±0.25% at a turndown of 100:1, and to ±1.25% at a turndown of 500:1. It should be noted that the degradation of measurement accuracy at large turndown ratios is not some defect of Micro Motion flowmeters (far from it!), but rather an inescapable consequence of pushing an instrument’s turndown to its limit.
>
> ![[c166-042.webp|540]]
>
> 1286 CHAPTER 18. INSTRUMENT CALIBRATION

## 18.9 NIST traceability

> [!sec]- Read 18.9
> As defined previously, calibration means the comparison and adjustment (if necessary) of an instrument’s response to a stimulus of precisely known quantity, to ensure operational accuracy. In order to perform a calibration, one must be reasonably sure that the physical quantity used to stimulate the instrument is accurate in itself. For example, if I try calibrating a pressure gauge to read accurately at an applied pressure of 200 PSI, I must be reasonably sure that the pressure I am using to stimulate the gauge is actually 200 PSI. If it is not 200 PSI, then all I am doing is adjusting the pressure gauge to register 200 PSI when in fact it is sensing something diﬀerent.
>
> Ultimately, this is a philosophical question of epistemology: how do we know what is true? There are no easy answers here, but teams of scientists and engineers known as metrologists devote their professional lives to the study of calibration standards to ensure we have access to the best approximation of “truth” for our calibration purposes. Metrology is the science of measurement, and the central repository of expertise on this science within the United States of America is the National Institute of Standards and Technology, or the NIST (formerly known as the National Bureau of Standards, or NBS).
>
> Experts at the NIST work to ensure we have means of tracing measurement accuracy back to intrinsic standards, which are quantities inherently fixed (as far as anyone knows). The vibrational frequency of an isolated cesium atom when stimulated by radio energy, for example, is an intrinsic standard used for the measurement of time (forming the basis of the so-called atomic clock). So far as anyone knows, this frequency is fixed in nature and cannot vary: each and every isolated cesium atom has the exact same resonant frequency. The distance traveled in a vacuum by 1650763.73 wavelengths of light emitted by an excited krypton-86 (86Kr) atom is the intrinsic standard for one meter of length. Again, so far as anyone knows, this distance is fixed in nature and cannot vary. This means any suitably equipped laboratory in the world should be able to build their own intrinsic standards to reproduce the exact same quantities based on the same (universal) physical constants. The accuracy of an intrinsic standard is ultimately a function of nature rather than a characteristic of the device. Intrinsic standards therefore serve as absolute references which we may calibrate certain instruments against.
>
> 18.9. NIST TRACEABILITY 1287
>
> The machinery necessary to replicate intrinsic standards for practical use is quite expensive and usually delicate. This means the average metrologist (let alone the average industrial instrument technician) simply will never have access to one. While the concept of an intrinsic standard is tantalizing in its promise of ultimate accuracy and repeatability, it is simply beyond the reach of most laboratories to maintain. An example of an intrinsic standard is this Josephson Junction array in the primary metrology lab at the Fluke corporation’s headquarters in Everett, Washington:
>
> ![[c166-043.webp|450]]
>
> A Josephson junction functions as an intrinsic standard for voltage, generating extremely precise DC voltages in response to a DC excitation current and a microwave radiation flux. Josephson junctions are superconducting devices, and as such must be operated in an extremely cold environment, hence the dewar vessel filled with liquid helium in the right-hand side of the photograph. The microwave radiation flux itself must be of a precisely known frequency, as the Josephson voltage varies in direct proportion to this frequency. Thus, the microwave frequency source is synchronized with the NIST’s atomic clock (another intrinsic standard).
>
> While theoretically capable of generating voltages with uncertainties in the low parts per billion range, a Josephson Array such as this one maintained by Fluke is quite an expensive12 beast, being too impractical for most working labs and shops to justify owning. In order for these intrinsic
>
> ![[c166-044.webp|540]]
>
> 1288 CHAPTER 18. INSTRUMENT CALIBRATION standards to be useful within the industrial world, we use them to calibrate other instruments, which are then used to calibrate other instruments, and so on until we arrive at the instrument we intend to calibrate for field service in a process. So long as this “chain” of instruments is calibrated against each other regularly enough to ensure good accuracy at the end-point, we may calibrate our field instruments with confidence. The documented confidence is known as NIST traceability: that the accuracy of the field instrument we calibrate is ultimately ensured by a trail of documentation leading to intrinsic standards maintained by the NIST. This “paper trail” proves to anyone interested that the accuracy of our calibrated field instruments is of the highest pedigree.
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1289

## 18.10 Practical calibration standards

> [!sec]- Read 18.10
> As previously defined, calibration refers to the checking and adjustment of an instrument so that its output faithfully corresponds to its input throughout a specified range. In order to calibrate an instrument, we must have some means of knowing the input and/or output quantities associated with the instrument under test. A substance or device used as a reference to compare against an instrument’s response is called a calibration standard. Simply put, a calibration standard is something we may compare the calibrated instrument to. Thus, any calibration can only be as good as the standard used13.
>
> Calibration standards fall into two broad categories: standards used to produce accurate physical quantities (e.g. pressure, temperature, voltage, current, etc.), and standards used to simply measure physical quantities to a high degree of accuracy. An example of the former would be the use of boiling water (at sea level) to produce a temperature of 100 degrees Celsius (212 degrees Fahrenheit) in order to calibrate a temperature gauge, whereas an example of the latter would be the use of a laboratory-quality precision thermometer to measure some arbitrary source of temperature in comparison to the temperature gauge being calibrated.
>
> In metrology labs, the ultimate standards are based on fundamental constants of nature, and are called intrinsic standards. A modern example of an intrinsic standard for time is the so-called atomic clock, using isolated atoms of Cesium to produce frequencies which are inherently fixed and reproduceable world-wide. Instrument shops located in industrial facilities cannot aﬀord the capital and consumable costs associated with intrinsic standards, and so must rely on other devices for their calibration purposes. Ideally, there should be a “chain” of calibration from any device used as a shop standard traceable all the way back to some intrinsic standard in a national-level or primary metrology lab.
>
> Calibration standards used in instrument shops for industrial calibration work should therefore be periodically sent to a local metrology lab for re-standardization, where their accuracy may be checked against other (higher-level) standards which themselves are checked against even higherlevel calibration standards, ultimately traceable all the way to intrinsic standards. In each step of the calibration “chain,” there is a progressive degree of measurement uncertainty. Intrinsic standards possess the least amount of uncertainty, while field instruments (e.g. pressure transmitters, temperature gauges, etc.) exhibit the greatest uncertainties.
>
> It is important that the degree of uncertainty in the accuracy of a test instrument is significantly less than the degree of uncertainty we hope to achieve in the instruments we calibrate. Otherwise, calibration becomes a pointless exercise. This ratio of uncertainties is called the Test Uncertainty Ratio, or TUR. A good rule-of-thumb is to maintain a TUR of at least 4:1 (ideally 10:1 or better), the test equipment being many times more accurate (less uncertain) than the field instruments we calibrate with them.
>
> I have personally witnessed the confusion and wasted time that results from trying to calibrate a
>
> ![[c166-045.webp|540]]
>
> 1290 CHAPTER 18. INSTRUMENT CALIBRATION field instrument to a tighter tolerance than what the calibration standard is capable of. In one case, an instrument technician attempted to calibrate a pneumatic pressure transmitter to a tolerance of ± 0.25% of span using a test gauge that was only good for ± 1% of the same span. This poor technician kept going back and forth, adjusting the transmitter’s zero and span screws over and over again in a futile attempt to reign in the transmitter’s response within the stated specification of ± 0.25%. After giving up, he tested the test gauges by comparing three of them at once, tied together on a common air pressure tube. When he did this, it became clear that no two test gauges would consistently agree with each other within the specified tolerance over the 3 to 15 PSI range. As he raised and lowered the pressure, the gauges’ indications would deviate from one another far more than ± 0.25% across the measurement range. Simply put, the inherent uncertainty of the gauges exceeded the uncertainty he was trying to calibrate the transmitter to. As a result, his calibration “standard” was in fact shifting on him as he performed the calibration. His actions were analogous to trying to set up a fixed-position cannon to repeatedly hit a moving target.
>
> The lesson to be learned here is to always ensure the standards used to calibrate industrial instruments are reliably accurate (enough). No calibration standard is perfect, but perfection is not what we need. Our goal is to be accurate enough that the final calibration will be reliable within specified boundaries.
>
> The next few subsections describe various standards used in instrument shops to calibrate industrial instruments.
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1291
>
> #### 18.10.1 Electrical standards
>
> Electrical calibration equipment – used to calibrate instruments measuring voltage, current, and resistance – must be periodically calibrated against higher-tier standards maintained by outside laboratories. In years past, instrument shops would often maintain their own standard cell batteries (often called Weston cells) as a primary voltage reference. These special-purpose batteries produced 1.0183 volts DC at room temperature with low uncertainty and drift, but were sensitive to vibration and non-trivial to actually use. Now, electronic voltage references have all but displaced standard cells in calibration shops and laboratories, but these references must be checked and adjusted for drift in order to maintain their NIST traceability.
>
> One enormous benefit of electronic calibration references is that they are able to generate accurate currents and resistances in addition to voltage (and not just voltage at one fixed value, either!). Modern electronic references are digitally-controlled as well, which lends themselves well to automated testing in assembly-line environments, and/or programmed multi-point calibrations with automatic documentation of as-found and as-left calibration data. A photograph of some electronic calibration references appears here:
>
> ![[c166-046.webp|450]]
>
> 1292 CHAPTER 18. INSTRUMENT CALIBRATION
>
> If a shop cannot aﬀord one of these versatile references for benchtop calibration use, an acceptable alternative in some cases is to purchase a high-accuracy multimeter and equip the calibration bench with adjustable voltage, current, and resistance sources. These sources will be simultaneously connected to the high-accuracy multimeter and the instrument under test, and adjusted until the high-accuracy meter registers the desired value. The measurement shown by the instrument under test is then compared against the reference meter and adjusted until matching (to within the required tolerance).
>
> The following illustration shows how a high-accuracy voltmeter could be used to calibrate a handheld voltmeter in this fashion:
>
> ![[c166-047.webp|516]]
>
> It should be noted that the variable voltage source shown in this test arrangement need not be sophisticated. It simply needs to be variable (to allow precise adjustment until the high-accuracy voltmeter registers the desired voltage value) and stable (so the adjustment will not drift appreciably over time). The accuracy of your calibration in the previous circuit originates not from the variable voltage source, but rather from the high-accuracy multimeter used as the calibration standard. It is the high-accuracy multimeter that serves as the calibration reference here, not the voltage source – it is the high-accuracy multimeter that functions as the standard.
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1293
>
> #### 18.10.2 Temperature standards
>
> The most common technologies for industrial temperature measurement are electrical in nature: RTDs and thermocouples. As such, the standards used to calibrate such devices are the same standards used to calibrate electrical instruments such as digital multimeters (DMMs). For RTDs, this means a precision resistance standard such as a decade box used to precisely set known quantities of electrical resistance. For thermocouples, this means a precision potentiometer used to generate precise quantities of low DC voltage (in the millivolt range, with microvolt resolution).
>
> Photographs of antique potentiometers used to calibrate thermocouple-sensing temperature instruments appear here:
>
> ![[c166-048.webp|251]]
>
> ![[c166-049.webp|258]]
>
> Modern, electronic calibrators are also available now for RTD and thermocouple instrument calibration, capable of sourcing accurate quantities of electrical resistance and DC millivoltage for the simulation of RTD and thermocouple elements, respectively. A photograph of a Fluke model 525A laboratory standard is shown here:
>
> ![[c166-050.webp|450]]
>
> Both the antique potentiometers and modern laboratory calibrators such as the Fluke 525A are self-contained sources useful for simulating the electrical outputs of temperature sensors. If you closely observe the potentiometer photos, you can see numbers engraved around the circumference of the dials, showing the user how much voltage the device output at any given setting.
>
> 1294 CHAPTER 18. INSTRUMENT CALIBRATION
>
> Given an accurate enough voltmeter, it is possible to construct your own calibration potentiometer for simulating the millivoltage output of a thermocouple. A simple voltage divider set up to reduce the DC voltage of an ordinary variable-voltage power supply will suﬃce, so long as it provides fine enough adjustment:
>
> ![[c166-051.webp|461]]
>
> Unlike the potentiometers of old, providing direct read-out of millivoltage at the potentiometer dial(s), we rely here on the accuracy of the precision multimeter to tell us when we have reached the required millivoltage with our power supply and voltage divider circuit. This means the highaccuracy multimeter functions as the calibration standard in this set-up, permitting the use of non-precision components in the rest of the circuit. Since the multimeter’s indication is the only variable being trusted as accurate when calibrating the thermocouple-input temperature transmitter, the multimeter is the only14 component in the circuit aﬀecting the uncertainty of our calibration.
>
> ![[c166-052.webp|540]]
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1295
>
> Electrically simulating the output of a thermocouple or RTD may suﬃce when the instrument we wish to calibrate uses a thermocouple or an RTD as its sensing element. However, there are some temperature-measuring instruments that are not electrical in nature: this category includes bimetallic thermometers, filled-bulb temperature systems, and optical pyrometers. In order to calibrate these types of instruments, we must accurately create the calibration temperatures in the instrument shop. In other words, the instrument to be calibrated must be subjected to an actual temperature of accurately known value.
>
> Even with RTDs and thermocouples – where the sensor signal may be easily simulated using electronic test equipment – there is merit in using an actual source of precise temperature to calibrate the temperature instrument. Simulating the voltage produced by a thermocouple at a precise temperature, for example, is fine for calibrating the instrument normally receiving the millivoltage signal from the thermocouple, but this calibration test does nothing to validate the accuracy of the thermocouple element itself! The best type of calibration for any temperaturemeasuring instrument, from the perspective of overall integrity, is to actually subject the sensing element to a precisely known temperature. For this we need special calibration equipment designed to produce accurate temperature samples on demand.
>
> A time-honored standard for low-temperature industrial calibrations is pure water, specifically the freezing and boiling points of water. Pure water at sea level (full atmospheric pressure) freezes at 32 degrees Fahrenheit (0 degrees Celsius) and boils at 212 degrees Fahrenheit (100 degrees Celsius). In fact, the Celsius temperature scale is defined by these two points of phase change for water at sea level15.
>
> To use water as a temperature calibration standard, simply prepare a vessel for one of two conditions: thermal equilibrium at freezing or thermal equilibrium at boiling. “Thermal equilibrium” in this context simply means equal temperature throughout the mixed-phase sample. In the case of freezing, this means a well-mixed sample of solid ice and liquid water. In the case of boiling, this means a pot of water at a steady boil (vaporous steam and liquid water in direct contact). What you are trying to achieve here is ample contact between the two phases (either solid and liquid; or liquid and vapor) to eliminate hot or cold spots. When the entire water sample is homogeneous in temperature and heterogeneous in phase (i.e. a mix of diﬀerent phases), the sample will have only one degree of thermodynamic freedom: its temperature is an exclusive function of atmospheric pressure. Since atmospheric pressure is relatively stable and well-known, this fixes the temperature at a constant value. For ultra-precise temperature calibrations in laboratories, the triple point of water is used as the reference. When water is brought to its triple point (i.e. all three phases of solid, liquid, and gas co-existing in direct contact with each other), the sample will have zero degrees of thermodynamic freedom, which means both its temperature and its pressure will become locked at stable values: pressure at 0.006 atmospheres, and temperature at 0.01 degrees Celsius.
>
> ![[c166-053.webp|540]]
>
> 1296 CHAPTER 18. INSTRUMENT CALIBRATION
>
> The following photograph shows a triple-point cell for water, used as a laboratory calibration standard:
>
> ![[c166-054.webp|218]]
>
> The major limitation of water as a temperature calibration standard is it only provides two16 points of calibration: 0 oC and 100 oC, with the latter17 being strongly pressure-dependent. If other reference temperatures are required for a calibration, some substance other than water must be used.
>
> ![[c166-055.webp|540]]
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1297
>
> A variety of substances with known phase-change points have been standardized as fixed points on the International Practical Temperature Scale (ITS-90). The following list is a sample of some of these substances and their respective phase states and temperatures18:
>
> - Neon (triple point) = −248.6 oC
>
> - Oxygen (triple point) = −218.8 oC
>
> - Mercury (triple point) = −38.83 oC
>
> - Tin (freezing point) = 231.93 oC
>
> - Zinc (freezing point) = 419.53 oC
>
> - Aluminum (freezing point) = 660.32 oC
>
> - Copper (freezing point) = 1084.62 oC
>
> Substances at the triple point must be in thermal equilibrium with solid, liquid, and vaporous phases co-existing. Substances at the freezing point must be a two-phase mixture of solid and liquid (i.e. a liquid in the process of freezing, neither a completely liquid nor a completely solid sample). The physical principle at work in all of these examples is that of latent heat: the thermal energy exchange required to change the phase of a substance. So long as the minimum heat exchange requirement for complete phase change is not met, a substance in the midst of phase transition will exhibit a fixed temperature, and therefore behave as a temperature standard. Small amounts of heat gain or loss to such a sample will merely change the proportion of one phase to another (e.g. how much solid versus how much liquid), but the temperature will remain locked at a constant value until the sample becomes a single phase.
>
> One major disadvantage of using phase changes to produce accurate temperatures in the shop is the limited availability of temperatures. If you need to create some other temperature for calibration purposes, you either need to find a suitable material with a phase change happening at that exact same temperature (good luck!) or you need to find a finely adjustable temperature source and use an accurate thermometer to compare your instrument under test against. The latter scenario is analogous to the use of a high-accuracy voltmeter and an adjustable voltage source to calibrate a voltage instrument: comparing one instrument (trusted to be accurate) against another (under test).
>
> Laboratory-grade thermometers are relatively easy to secure. Variable temperature sources suitable for calibration use include oil bath and sand bath calibrators. These devices are exactly what they sound like: small pots filled with either oil or sand, containing an electric heating element and a temperature control system using a laboratory-grade (NIST-traceable) thermal sensor. In the case of sand baths, a small amount of compressed air is introduced at the bottom of the vessel to “fluidize” the sand so the grains move around much like the molecules of a liquid, helping the system reach thermal equilibrium. To use a bath-type calibrator, place the temperature instrument to be calibrated such the sensing element dips into the bath, then wait for the bath to reach the desired temperature.
>
> ![[c166-056.webp|539]]
>
> 1298 CHAPTER 18. INSTRUMENT CALIBRATION
>
> An oil bath temperature calibrator is shown in the following photograph, with sockets to accept seven temperature probes into the heated oil reservoir:
>
> ![[c166-057.webp|269]]
>
> This particular oil bath unit has no built-in indication of temperature suitable for use as the calibration standard. A standard-grade thermometer or other temperature-sensing element must be inserted into the oil bath along with the sensor under test in order to provide a reference indication useful for calibration.
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1299
>
> Dry-block temperature calibrators also exist for creating accurate calibration temperatures in the instrument shop environment. Instead of a fluid (or fluidized powder) bath as the thermal medium, these devices use metal blocks with blind (dead-end) holes drilled for the insertion of temperaturesensing instruments.
>
> An inexpensive dry-block temperature calibrator intended for bench-top service is shown in this photograph:
>
> ![[c166-058.webp|450]]
>
> This particular dry-block temperature calibrator does provide direct visual indication of the block temperature by means of a digital display on its front panel. If greater accuracy is desired, a laboratory reference-grade temperature sensor may be inserted into the same block along with the sensor being tested, and that reference-grade sensor relied upon as the temperature standard rather than the dry-block calibrator’s digital display.
>
> Optical temperature instruments require a diﬀerent sort of calibration tool: one that emits radiation equivalent to that of the process object at certain specified temperatures. This type of calibration tool is called a blackbody calibrator 19, having a target area where the optical instrument may be aimed. Like oil and sand bath calibrators, a blackbody calibrator relies on an internal temperature sensing element as a reference, to control the optical emissions of the blackbody target at any specified temperature within a practical range.
>
> ![[c166-059.webp|540]]
>
> 1300 CHAPTER 18. INSTRUMENT CALIBRATION
>
> #### 18.10.3 Pressure standards
>
> In order to accurately calibrate a pressure instrument in a shop environment, we must create fluid pressures of known magnitude against which we compare the instrument being calibrated. As with other types of physical calibrations, our choice of standards falls into two broad categories: devices that inherently produce known pressures versus devices that accurately measure pressures created by some (other) adjustable source.
>
> A deadweight tester (sometimes referred to as a dead-test calibrator) is an example in the former category. These devices create accurately known pressures by means of precise masses and pistons of precise area:
>
> ![[c166-060.webp|288]]
>
> After connecting the gauge (or other pressure instrument) to be calibrated, the technician adjusts the secondary piston to cause the primary piston to lift oﬀits resting position and be suspended by oil pressure alone. So long as the mass placed on the primary piston is precisely known, Earth’s gravitational field is constant, and the piston is perfectly vertical, the fluid pressure applied to the instrument under test must be equal to the value described by the following equation:
>
> A Where,
>
> P = Fluid pressure F = Force exerted by the action of gravity on the mass (Fweight = mg) A = Area of piston
>
> The primary piston area, of course, is precisely set at the time of the deadweight tester’s manufacture and does not change appreciably throughout the life of the device.
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1301
>
> A very simple deadweight tester unit appears in the next photograph, mounted to a yellow wooden base:
>
> ![[c166-061.webp|360]]
>
> When suﬃcient pressure has been accumulated inside the tester to overcome the weight on the piston, the piston rises oﬀits rest and “floats” on the pressurized oil, as shown in this close-up photograph:
>
> ![[c166-062.webp|360]]
>
> A common operating practice for any deadweight tester is to gently spin the mass during testing so the primary piston continually rotates within its cylinder. Any motion will prevent static friction from taking hold, helping to ensure the only force on the primary piston is the force of the fluid within the deadweight tester.
>
> 1302 CHAPTER 18. INSTRUMENT CALIBRATION
>
> Most modern deadweight testers include extra features such as hand pumps and bleed valves in addition to secondary pistons, to facilitate both rapid and precise operation. The next photograph shows a newer deadweight tester, with these extra features:
>
> ![[c166-063.webp|450]]
>
> There is also such a thing as a pneumatic deadweight tester. In these devices, a constant flow of gas such as compressed air or bottled nitrogen vents through a bleed port operated by the primary piston. The piston moves as necessary to maintain just enough gas pressure inside the unit to suspend the mass(es) against gravity. This gas pressure passes on to the instrument under test, just as liquid pressure in a hydraulic deadweight tester passes to the test instrument for comparison:
>
> ![[c166-064.webp|288]]
>
> ![[c166-065.webp|59]]
>
> In fact, the construction and operation of a pneumatic deadweight tester is quite similar to a self-balancing (force-balance) pneumatic instrument mechanism with a baﬄe/nozzle assembly. A
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1303 moving element opens or closes a variable restriction downstream of a fixed restriction to generate a varying pressure. In this case, that pressure directly operates the bleed vent to self-regulate gas pressure at whatever value is necessary to suspend the mass against gravity.
>
> Deadweight testers (both hydraulic and pneumatic) lend themselves well to relatively high pressures, owing to the practical limitations of mass and piston area. You could use a deadweight tester to calibrate a 100 PSI pressure gauge used for measuring water mains pressure, for example, but you could not use a deadweight tester to calibrate a 0 to 1 ”W.C. (zero to one inch water column) pressure gauge used to measure draft pressure in a furnace flue.
>
> For low-pressure calibrations, the simple manometer is a much more practical standard. Manometers, of course, do not generate pressure on their own. In order to use a manometer to calibrate a pressure instrument, you must connect both devices to a source of variable fluid pressure, typically instrument air through a precision pressure regulator:
>
> ![[c166-066.webp|132]]
>
> ![[c166-067.webp|57]]
>
> ![[c166-068.webp|53]]
>
> ![[c166-069.webp|56]]
>
> The diﬀerence in liquid column heights (h) within the manometer shows the pressure applied to the gauge. As with the deadweight tester, the accuracy of this pressure measurement is bound by just a few physical constants, none of which are liable to sudden change. So long as the manometer’s liquid density is precisely known, Earth’s gravitational field is constant, and the manometer tubes are perfectly vertical, the fluid pressure indicated by the manometer must be equal to the value described by the following equation (two diﬀerent forms given):
>
> Where,
>
> P = Fluid pressure ρ = Mass density of fluid γ = Weight density of fluid g = Acceleration of gravity h = Height diﬀerence between manometer liquid columns
>
> 1304 CHAPTER 18. INSTRUMENT CALIBRATION
>
> Of course, with pressure-measuring test instruments of suitable accuracy (preferably NISTtraceable), the same sort of calibration jig may be used for virtually any desired range of pressures:
>
> ![[c166-070.webp|132]]
>
> ![[c166-071.webp|57]]
>
> ![[c166-072.webp|50]]
>
> ![[c166-073.webp|56]]
>
> When the electronic test gauge is designed for very low pressures (inches of water column), they are sometimes referred to as electronic manometers.
>
> Instrument calibrations performed in the field (i.e. in locations near or at the intended point of use rather than in a professionally-equipped shop) are almost always done this way: a pressuregenerating source is connected to both the instrument under test and a trusted calibration gauge (“test gauge”), and the two indications are compared at several points along the calibrated range. Test equipment suitable for field pressure calibrations include slack-tube manometers made from flexible plastic tubing hung from any available anchor point near eye level, and test gauges typically of the helical bourdon tube variety. Portable electronic test gauges are also available for field use, many with built-in hand pumps for generating precise air pressures.
>
> A noteworthy example of a pneumatic pressure calibrator for field use was a device manufactured by the Wallace & Tiernan corporation, aﬀectionately called a Wally box by at least one generation of instrument technicians. A “Wally box” consisted of a large dial pressure gauge (several inches in diameter) with a multi-turn needle and a very fine scale, connected to a network of valves and regulators which were used to set diﬀerent air pressures from any common compressed air source. The entire mechanism was housed in an impact-resistance case for ruggedness. One of the many nice features of this calibration instrument was a selector valve allowing the technician to switch between two diﬀerent pressures output by independent pressure regulators. Once the two pressure regulator values were set to the instrument’s lower- and upper-range values (LRV and URV), it was possible to switch back and forth between those two pressures at will, making the task of adjusting an analog instrument with interactive zero and span adjustments much easier than it would have been to precisely adjust a single pressure regulator again and again.
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1305
>
> #### 18.10.4 Flow standards
>
> Most forms of continuous flow measurement are inferential; that is, we measure flow indirectly by measuring some other variable (such as pressure, voltage, or frequency) directly. With this in mind, we may usually achieve reasonable calibration accuracy simply by calibrating the primary sensor and replacing the flow element (if inspection proves necessary). In the case of an orifice plate used to measure fluid flow rate, this would mean calibrating the diﬀerential pressure transmitter to measure pressure accurately and replacing the orifice plate if it shows signs of wear.
>
> In some cases, though, direct validation of flow measurement accuracy is needed. Most techniques of flow rate validation take the form of measuring accumulated fluid volume over time. This may prove to be complicated, especially if the fluids in question are hazardous in any way, and/or the flow rates are large, and/or the fluid is a gas or vapor.
>
> For simple validation of liquid flow rates, the flow may be diverted from its normal path in the process and into a container where either accumulated volume or accumulated weight may be measured over time. If the rate of flow into this container is constant, the accumulated volume (or weight) should increase linearly over time. The actual flow rate may then be calculated by dividing the change in volume (∆V ) by the time period over which the change in volume was measured (∆t). The resulting quotient is the average flow rate between those two points in time, which is an approximation of instantaneous flow rate:
>
> ∆t = Average flow dt = Instantaneous flow
>
> ![[c166-074.webp|53]]
>
> If a suitable vessel exists in the process with level-measuring capability (e.g. a liquid storage vessel equipped with a level transmitter), you may apply the same mathematical technique: use that vessel as an accumulator for the flow in question, tracking the accumulated (or lost) volume over time and then calculating ∆V
>
> ∆t . The accuracy of this technique rests on some additional factors, though:
>
> - The accuracy of the level transmitter (as a volume measuring instrument!)
>
> - The ability to ensure only one flow path in or out of that vessel
>
> The first condition listed here places significant limitations on the flow calibration accuracy one can achieve with this method. In essence, you are using the level instrument as the “test gauge” for the flow instrument, so it needs to be high-accuracy in order to achieve even reasonable accuracy for the flowmeter being calibrated.
>
> A more sophisticated approach for direct flow validation is the use of a device called a flow prover. A “flow prover” is a precision piston-and-cylinder mechanism used to precisely measure a quantity of liquid over time. Process flow is diverted through the prover, moving the piston over time. Sensors on the prover mechanism detect when the piston has reached certain positions, and time measurements taken at those diﬀerent positions enable the calculation of average flow ( ∆V
>
> 1306 CHAPTER 18. INSTRUMENT CALIBRATION
>
> #### 18.10.5 Analytical standards
>
> An analyzer measures intrinsic properties of a substance sample such as its density, chemical content, or purity. Whereas the other types of instruments discussed in this chapter measure quantities incidental to the composition of a substance (pressure, level, temperature, and flow rate), an analyzer measures something related to the nature of substance being processed.
>
> As previously defined, to calibrate an instrument means to check and adjust (if necessary) its response so the output accurately corresponds to its input throughout a specified range. In order to do this, one must expose the instrument to an actual input stimulus of precisely known quantity. This is no diﬀerent for an analytical instrument. In order to calibrate an analyzer, we must exposed it to known quantities of substances with the desired physical and/or chemical properties (density, chemical composition, etc.). In other words, we need to use chemical standards.
>
> A classic example of this is the calibration of a pH analyzer. pH is the measurement of hydrogen ion activity in an aqueous solution. The standard range of measurement is 0 pH to 14 pH, the number representing a negative power of 10 approximately describing the hydrogen ion molarity of the solution (how many moles of active hydrogen ions per liter of solution)20.
>
> The pH of a solution is typically measured with a pair of special electrodes immersed in the solution, which generate a voltage proportional to the pH of the solution. In order to calibrate a pH instrument, you must have a sample of liquid solution with a known pH value. For pH instrumentation, such calibration solutions are called buﬀers, because they are specially formulated to maintain stable pH values even in the face of (slight levels of) contamination.
>
> pH buﬀers may be purchased in liquid form or in powder form. Liquid buﬀer solutions may be used directly out of the bottle, while powdered buﬀers must be dissolved in appropriate quantities of de-ionized water to generate a solution ready for calibration use. Pre-mixed liquid buﬀers are convenient to use, but have a fairly limited shelf life. Powdered buﬀer capsules are generally superior for long-term storage, and also enjoy the advantage of occupying less storage space in their dry state than a liquid buﬀer solution.
>
> ![[c166-075.webp|539]]
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1307
>
> The following photograph shows a few 7.00 pH (± 0.02 pH) buﬀer capsules ready to be mixed with water to form a usable buﬀer solution:
>
> ![[c166-076.webp|270]]
>
> After preparing the buﬀer solution in a cup, the pH probe is inserted into the buﬀer solution and given time to stabilize21. One stabilized, the pH instrument may be adjusted to register the proper pH value. Buﬀer solutions should not be exposed to ambient air for any longer than necessary (especially alkaline buﬀers such as 10.0 pH) due to contamination22. Pre-mixed liquid buﬀer storage containers should be capped immediately after pouring into working cups. Used buﬀer solution should be discarded rather than re-used at a later date.
>
> Analyzers designed to measure the concentration of certain gases in air must be calibrated in a similar manner. Oxygen analyzers, for example, used to measure the concentration of free oxygen in the exhaust gases of furnaces, engines, and other combustion processes must be calibrated against known standards of oxygen concentration. An oxygen analyzer designed to measure oxygen concentration over a range of ambient (20.9% oxygen) to 0% oxygen may be calibrated with ambient air as one of the standard values23, and a sample of pure nitrogen gas (containing 0% oxygen) as the other standard value. An oxygen analyzer intended for the measurement of oxygen concentrations in excess of ambient air would require a diﬀerent standard, most likely a sample of 100% pure oxygen, as a calibration reference.
>
> ![[c166-077.webp|539]]
>
> 1308 CHAPTER 18. INSTRUMENT CALIBRATION
>
> An analyzer designed to measure the concentration of hydrogen sulfide (H2S), a toxic gas produced by anaerobic bacterial decomposition of organic matter, will require a sample of gas with a precisely known concentration of hydrogen sulfide mixed in it as a calibration reference. A typical reference gas concentration might be 25 or 50 parts per million (ppm). Gas mixtures with such precise concentration values as this may be purchased from chemical laboratories for the purpose of calibrating concentration analyzers, and are often referred to as span gases because they are used to set the span of analyzer instruments.
>
> Analytical instruments are generally subject to greater drifting over time than instruments that measure incidental quantities such as pressure, level, temperature, or flow rate. It is not uncommon for instrument technicians to be tasked with daily calibration checks of certain instruments responsible for monitoring atmospheric or water emissions at industrial facilities. For this reason, it is often practical to equip such critical analyzers with self-calibration systems. A self-calibration system is a system of solenoid (electrically controlled on-oﬀ) valves and reference gas bottles set up in such a way that a computer is able to switch the analyzer oﬀ-line and subject it to standard reference gases on a regular schedule to check calibration. Many analyzers are programmed to automatically calibrate themselves against these reference gases, thus eliminating tedious work for the instrument technician.
>
> 18.10. PRACTICAL CALIBRATION STANDARDS 1309
>
> A typical self-calibration system for a gas analyzer might look like this:
>
> ![[c166-078.webp|393]]
>
> ![[c166-079.webp|81]]
>
> The gas analyzer is equipped with its own auto-calibration controls and programming, allowing it to periodically shut oﬀthe process sample and switch to known reference gases for “zero” and “span” calibration checks. If these checks indicate excessive drift or any other questionable results, the analyzer has the ability to flag a maintenance alarm to alert an instrument technician to a potential problem that may require servicing. This sort of self-calibration and self-diagnostic capability saves the instrument technician from having to spend substantial time running manual calibration checks, yet alerts the technician if anything is in need of actual repair. Barring any component failures within this system, the only maintenance this system will need is periodic replacement of the calibration gas bottles.
>
> 1310 CHAPTER 18. INSTRUMENT CALIBRATION

## 18.11 Review of fundamental principles

> [!sec]- Read 18.11
> Shown here is a partial listing of principles applied in the subject matter of this chapter, given for the purpose of expanding the reader’s view of this chapter’s concepts and of their general interrelationships with concepts elsewhere in the book. Your abilities as a problem-solver and as a life-long learner will be greatly enhanced by mastering the applications of these principles to a wide variety of topics, the more varied the better.
>
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to instrument input/output scaling.
>
> - Zero shift: any shift in the oﬀset of an instrument is fundamentally additive, being represented by the “intercept” (b) variable of the slope-intercept linear formula y = mx + b. Relevant to instrument calibration: adjusting the “zero” of an instrument always adds to or subtracts from its response.
>
> - Span shift: any shift in the gain of an instrument is fundamentally multiplicative, being represented by the “slope” (m) variable of the slope-intercept linear formula y = mx + b. Relevant to instrument calibration: adjusting the “span” of an instrument always multiplies or divides its response.
>
> - Deadband and hysteresis: the diﬀerence in response with the independent variable increasing versus decreasing. Usually caused by friction in a mechanism. Relevant to the calibration testing of instruments, both analog and discrete. For continuous measurement devices, the response of a sensor at some stimulus value (increasing) will not be the exactly the same as the response of that same sensor at that same value when decreasing. For process switches, the “trip” the value at which a switch changes state when its stimulus increases is not the same value it changes state when its stimulus decreases.
>
> #### References
>
> Agy, D. et al., Calibration: Philosophy In Practice, Second Edition, Fluke Corporation, Everett, WA, 1994.
>
> Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Measurement and Analysis Volume I, Fourth Edition, CRC Press, New York, NY, 2003.
>
> “Micro Motion ELITE Coriolis Flow and Density Meters”, product data sheet DS-00374 revision L, Micro Motion, Inc., June 2009.

> [!pagefoot]
> [[166 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
