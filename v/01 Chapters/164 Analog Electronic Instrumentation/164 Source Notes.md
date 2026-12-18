---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 164
page: "source"
field: "inst"
title: "164 Analog Electronic Instrumentation"
pdf_pages: [890, 943]
tags: ["oc/ch164", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 164"]]})
```

> [!tabs]
> **Source** [[164 Simple Notes|Simple]] [[164 Trainers|Trainers]] [[164 Derivations|Derivs]] [[164 Flashcards|Flashcards]] [[164 Practice Questions|Questions]] [[164 Exam Paper|Paper]] [[164 Definitions|Defs]] [[164 Equations|Eqns]] [[163 Source Notes|◀ 163]] [[165 Source Notes|165 ▶]]

# 164 · Analog Electronic Instrumentation

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 164, "strip": true})
```

> [!hero] Chapter 164 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Industrial Instrumentation*. CC BY 4.0. Book pages 890–943 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 164, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 164})
```

> [!toc]- Contents · 8 sections
> [[#Introduction|Introduction]] [[#13.2 Relating 4 to 20 mA signals to instrument variables|13.2]] [[#13.3 Controller output current loops|13.3]] [[#13.4 4-wire (“self-powered”) transmitter current loops|13.4]] [[#13.5 2-wire (“loop-powered”) transmitter current loops|13.5]] [[#13.6 4-wire “passive” versus “active” output transmitters|13.6]] [[#13.7 Troubleshooting current loops|13.7]] [[#13.8 Review of fundamental principles|13.8]]

## Introduction

> [!sec]- Read Introduction
> An “analog” electronic signal is a voltage or current proportionate to the value of some physical measurement or control quantity. An instrument is often classified as being “analog” simply by virtue of using an analog signal standard to communicate information, even if the internal construction and design of the instrument may be mostly digital in nature. This is to distinguish such instruments from those making use of no analog electronic signals at all (e.g. wireless or Fieldbus instruments).
>
> #### 13.1 4 to 20 mA analog current signals
>
> The most popular form of signal transmission used in modern industrial instrumentation systems (as of this writing) is the 4 to 20 milliamp DC standard. This is an analog signal standard, meaning that the electric current is used to proportionately represent measurements or command signals. Typically, a 4 milliamp current value represents 0% of scale, a 20 milliamp current value represents 100% of scale, and any current value in between 4 and 20 milliamps represents a commensurate percentage in between 0% and 100%. The following table shows the corresponding current and percentage values for each 25% increment between 0% and 100%. Every instrument technician tasked with maintaining 4-20 mA instruments commits these values to memory, because they are referenced so often:
>
> Current value % of scale 4 mA 0% 8 mA 25% 12 mA 50% 16 mA 75% 20 mA 100%
>
> 864 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> For example, if we were to calibrate a 4-20 mA temperature transmitter for a measurement range of 50 to 250 degrees C, we could relate the current and measured temperature values on a graph like this:
>
> ![[c164-001.webp|401]]
>
> ![[c164-002.webp|75]]
>
> This is not unlike 3-15 pounds per square inch (PSI) pneumatic signal standard, where a varying air pressure signal proportionately represents some process variable. Both 3-15 PSI and 4-20 mA signal standards are referred to as live zero because their ranges begin with a non-zero value. This “live” zero provides a simple means of discriminating between a legitimate 0% signal value and a failed signal (e.g. leaking tube or severed cable)1.
>
> 13.1. 4 TO 20 MA ANALOG CURRENT SIGNALS 865
>
> An important concept to grasp with all analog instrumentation is that instruments sending and receiving analog signals must be compatibly ranged in order to properly represent the desired variable. To illustrate, let us consider a temperature measurement system consisting of a thermocouple2, a temperature transmitter, a 250 ohm resistor (to convert the 4-20 mA analog signal into a 1-5 volt analog signal), and a special voltmeter functioning as a temperature indicator:
>
> ![[c164-003.webp|488]]
>
> Note how the output range of each sending device matches the input range of its corresponding receiving device. If we view this system as a path for information to flow from the thermocouple’s tip to the transmitter to the resistor and finally to the voltmeter/indicator, we see that the analog output range of each device must correspond to the analog input range of the next device, or else the real-world meaning of the analog signal will be lost.
>
> This correspondence does not happen automatically, but must be established by the instrument technician building the system. In this case, it would be the technician’s responsibility to properly adjust the range of the temperature transmitter, and also to ensure the indicator’s display scale was properly labeled. Both the thermocouple and the resistor are non-adjustable devices, their input/output characteristics being fixed by physical laws.
>
> ![[c164-004.webp|540]]
>
> 866 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> DC current signals are also used in control systems to command the positioning of a final control element, such as a control valve or a variable-speed motor drive (VSD). In these cases, the milliamp value does not directly represent a process measurement, but rather how the degree to which the final control element influences the process. Typically (but not always!), 4 milliamps commands a closed (shut) control valve or a stopped motor, while 20 milliamps commands a wide-open valve or a motor running at full speed. Final control elements often are equipped with adjustable ranges so that an accurate correspondence between the analog signal and the desired control action may be ensured.
>
> Thus, most industrial control systems use at least two diﬀerent 4-20 mA signals: one to represent the process variable (PV) and one to represent the command signal to the final control element (the “manipulated variable” or MV):
>
> ![[c164-005.webp|367]]
>
> The relationship between these two signals depends entirely on the response of the controller. There is no reason to ever expect the PV and MV current signals to be equal to each other except by chance, for they represent entirely diﬀerent variables. In fact, if the controller is reverse-acting, it is entirely normal for the two current signals to be inversely related: as the PV signal increases going to a reverse-acting controller, the output signal will decrease. If the controller is placed into “manual” mode by a human operator, the output signal will have no automatic relation to the PV signal at all, instead being entirely determined by the operator’s whim.
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 867

## 13.2 Relating 4 to 20 mA signals to instrument variables

> [!sec]- Read 13.2
> A 4 to 20 mA current signal represents some signal along a 0 to 100 percent scale. Usually, this scale is linear as shown by this graph:
>
> ![[c164-006.webp|357]]
>
> Being a linear function, we may use the standard slope-intercept linear equation to relate signal percentage to current values:
>
> Where, y = Output from instrument x = Input to instrument m = Slope b = y-intercept point (i.e. the live zero of the instrument’s range)
>
> Once we determine suitable values for m and b, we may then use this linear equation to predict any value for y given x, and vice-versa. This is very useful for predicting the 4-20 mA signal output of a process transmitter, or the expected stem position of a 4-20 mA controlled valve, or any other correspondence between a 4-20 mA signal and some physical variable.
>
> Before we may use this equation for any practical purpose, we must determine the slope (m) and intercept (b) values appropriate for the instrument we wish to apply the equation to. Next, we will see some examples of how to do this.
>
> 868 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> For the linear function shown, we may determine the slope value (m) by dividing the line’s rise by its run. Two sets of convenient points we may use in calculating rise over run are 4 and 20 milliamps (for the rise), and 0 and 100 percent (for the run):
>
> ![[c164-007.webp|409]]
>
> m = Rise
>
> Run = (20 −4)
>
> (100 −0) = 16
>
>  16
>
> ![[c164-008.webp|59]]
>
> To calculate the y-intercept (b), all we need to do is solve for b at some known coordinate pair of x and y. Again, we find convenient points3 for this task at 0 percent and 4 milliamps:
>
> 4 =  16
>
> 0 + b
>
> 4 = 0 + b b = 4
>
> ![[c164-009.webp|539]]
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 869
>
> Now we have a complete formula for converting a percentage value into a milliamp value:
>
>  16 x + 4
>
> We may now use this formula to calculate how many milliamps represent any given percentage of signal. For example, suppose we needed to convert a percentage of 34.7% into a corresponding 4-20 mA current. We would do so like this:
>
>  16
>
> 34.7 + 4 y = 5.552 + 4 y = 9.552
>
> Thus, 34.7% is equivalent to 9.552 milliamps in a 4-20 mA signal range.
>
> The slope-intercept formula for linear functions may be applied to any linear instrument, as illustrated in the following examples.
>
> 870 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> #### 13.2.1 Example calculation: controller output to valve
>
> ![[c164-010.webp|422]]
>
> An electronic loop controller outputs a signal of 8.55 mA to a direct-responding control valve (where 4 mA is shut and 20 mA is wide open). How far open should the control valve be at this MV signal level?
>
> To solve for percentage of stem travel (x) at 8.55 milliamps of signal current (y), we may use the linear equation developed previously to predict current in milliamps (y) from signal value in percent (x):
>
> ![[c164-011.webp|90]]
>
> x + 4 x = 28.4
>
> Therefore, we should expect the valve to be 28.4% open at an applied MV signal of 8.55 milliamps.
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 871
>
> #### 13.2.2 Example calculation: flow transmitter
>
> ![[c164-012.webp|329]]
>
> A flow transmitter is ranged 0 to 350 gallons per minute, 4-20 mA output, direct-responding. Calculate the current signal value at a flow rate of 204 GPM.
>
> One way we could solve for the amount of signal current is to convert the flow value of 204 GPM into a ratio of the flowmeter’s full-flow value, then apply the same formula we used in the previous example relating percentage to milliamps. Converting the flow rate into a “per unit” ratio is a matter of simple division, since the flow measurement range is zero-based:
>
> 204 GPM 350 GPM = 0.583 per unit
>
> Converting a “per unit” ratio into percent merely requires multiplication by 100, since “percent” literally means “per 100”:
>
> 0.583 per unit × 100% = 58.3%
>
> Next, we plug this percentage value into the formula:
>
>  16
>
> 58.3 + 4 y = 9.33 + 4 y = 13.33
>
> Therefore, the transmitter should output a PV signal of 13.3 mA at a flow rate of 204 GPM.
>
> 872 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> An alternative approach is to set up a linear equation specifically for this flowmeter given its measurement range (0 to 350 GPM) and output signal range (4 to 20 mA). We will begin this process by sketching a simple graph relating flow rate to current:
>
> ![[c164-013.webp|364]]
>
> The slope (m) for this equation is rise over run, in this case 16 milliamps of rise for 350 GPM of run:
>
> ![[c164-014.webp|127]]
>
>  16
>
> ![[c164-015.webp|59]]
>
> The y-intercept for this equation is 4, since the current output will be 4 milliamps at zero flow:
>
>  16 x + 4
>
> Now that the linear equation is set up for this particular flowmeter, we may plug in the 204 GPM value for x and solve for current:
>
>  16
>
> 204 + 4 y = 9.33 + 4 y = 13.33
>
> Just as before, we arrive at a current of 13.33 milliamps representing a flow rate of 204 GPM.
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 873
>
> #### 13.2.3 Example calculation: temperature transmitter
>
> ![[c164-016.webp|201]]
>
> An electronic temperature transmitter is ranged 50 to 140 degrees Fahrenheit and has a 4-20 mA output signal. Calculate the current output by this transmitter if the measured temperature is 79 degrees Fahrenheit.
>
> First, we will set up a linear equation describing this temperature transmitter’s function:
>
> ![[c164-017.webp|237]]
>
> ![[c164-018.webp|70]]
>
> Calculating and substituting the slope (m) value for this equation, using the full rise-over-run of the linear function:
>
> ![[c164-019.webp|133]]
>
> 16
>
> ![[c164-020.webp|52]]
>
> 874 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> The y-intercept value will be diﬀerent4 for this example than it was for previous examples, since the measurement range is not zero-based. However, the procedure for finding this value is the same – plug any corresponding x and y values into the equation and solve for b. In this case, I will use the values of 4 mA for y and 50 oF for x:
>
> 4 = 16
>
> 50 + b
>
> 4 = 8.89 + b
>
> ![[c164-021.webp|53]]
>
> Therefore, our customized linear equation for this temperature transmitter is as follows:
>
> ![[c164-022.webp|69]]
>
> 16
>
> At a sensed temperature of 79 oF, the transmitter’s output current will be 9.16 mA:
>
> 16
>
> 79 −4.89 y = 14.04 −4.89 y = 9.16
>
> ![[c164-023.webp|540]]
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 875
>
> We may apply the same alternative method of solution to this problem as we did for the flowmeter example: first converting the process variable into a simple “per unit” ratio or percentage of measurement range, then using that percentage to calculate current in milliamps. The “tricky” aspect of this example is the fact the temperature measurement range does not begin at zero.
>
> Converting 79 oF into a percentage of a 50-to-140 oF range requires that we first subtract the live-zero value, then divide by the span:
>
> Per unit ratio = 79 −50
>
> 140 −50 = 0.3222
>
> Percentage = 0.3222 per unit × 100% = 32.22%
>
> Next, plugging this percentage value into our standard linear equation for 4-20 mA signals:
>
>  16
>
> 32.22 + 4 y = 5.16 + 4 y = 9.16
>
> Again, we arrive at the exact same figure for transmitter output current: 9.16 milliamps at a measured temperature of 79 oF.
>
> The choice to calculate transmitter current by first setting up a “customized” linear equation for the transmitter in question or by converting the measured value into a percentage and using a “standard” linear equation for current is arbitrary. Either method will produce accurate results, although it could be argued that the “customized equation” approach may save time if many diﬀerent current values must be calculated.
>
> Certainly, if you are programming a computer to convert a received milliamp signal value into a measurement range (such as degrees Fahrenheit), it makes more sense to have the computer evaluate a single equation rather than perform multiple steps of calculations as we do when using percentage values as an intermediate step between the input and output value calculations. Evaluating one equation rather than two saves processing time.
>
> 876 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> #### 13.2.4 Example calculation: pH transmitter
>
> ![[c164-024.webp|255]]
>
> A pH transmitter has a calibrated range of 4 pH to 10 pH, with a 4-20 mA output signal. Calculate the pH sensed by the transmitter if its output signal is 11.3 mA.
>
> First, we will set up a linear equation describing this temperature transmitter’s function:
>
> ![[c164-025.webp|290]]
>
> ![[c164-026.webp|287]]
>
> Note how we are free to set up 4-20 mA as the independent variable (x axis) and the pH as the dependent variable (y axis). We could arrange current on the y axis and the process measurement on the x axis as before, but this would force us to manipulate the linear equation to solve for x.
>
> Calculating and substituting the slope (m) value for this equation, using the full rise-over-run of the linear function:
>
> ![[c164-027.webp|188]]
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 877
>
> Solving for the y-intercept value using the coordinate values of 4 pH and 4 mA, we see again that this is an application where b̸ = 4 mA. This is due to the fact that the instrument’s input range (i.e. the domain of the y = mx + b function) does not begin at zero:
>
> 4 =  6
>
> 4 + b
>
> 4 = 1.5 + b b = 2.5
>
> Therefore, our customized linear equation for this pH transmitter is as follows:
>
> ![[c164-028.webp|56]]
>
> x + 2.5
>
> Calculating the corresponding pH value for an output current signal of 11.3 mA now becomes a very simple matter:
>
> ![[c164-029.webp|56]]
>
> 11.3 + 2.5 y = 4.24 + 2.5 y = 6.74
>
> Therefore, the transmitter’s 11.3 mA output signal reflects a measured pH value of 6.74 pH.
>
> 878 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> #### 13.2.5 Example calculation: reverse-acting I/P transducer signal
>
> ![[c164-030.webp|349]]
>
> ![[c164-031.webp|61]]
>
> A current-to-pressure transducer is used to convert a 4-20 mA electronic signal into a 3-15 PSI pneumatic signal. This particular transducer is configured for reverse action instead of direct, meaning that its pressure output at 4 mA should be 15 PSI and its pressure output at 20 mA should be 3 PSI. Calculate the necessary current signal value to produce an output pressure of 12.7 PSI.
>
> Reverse-acting instruments are still linear, and therefore still follow the slope-intercept line formula y = mx + b, albeit with a negative slope:
>
> ![[c164-032.webp|354]]
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 879
>
> Calculating and substituting the slope (m) value for this equation, using the full rise-over-run of the linear function. Note how the “rise” is actually a “fall” from 20 milliamps down to 4 milliamps, yielding a negative value for m:
>
> ![[c164-033.webp|287]]
>
> Solving for the y-intercept value using the coordinate values of 3 PSI and 20 mA:
>
> 20 = 
>
> −16
>
> 3 + b
>
> 20 = −4 + b b = 24
>
> Therefore, our customized linear equation for this I/P transducer is as follows:
>
> ![[c164-034.webp|66]]
>
> x + 24
>
> Calculating the corresponding current signal for an output pressure of 12.7 PSI:
>
> ![[c164-035.webp|66]]
>
> 12.7 + 24 y = −16.93 + 24 y = 7.07
>
> Therefore, a current signal of 7.07 mA is necessary to drive the output of this reverse-acting I/P transducer to a pressure of 12.7 PSI.
>
> 880 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> #### 13.2.6 Example calculation: PLC analog input scaling
>
> ![[c164-036.webp|388]]
>
> An Allen-Bradley SLC500 programmable logic controller (PLC) uses a 16-bit analog-to-digital converter in its model 1746-NI4 analog input card to convert 4-20 mA signals into digital number values ranging from 3277 (at 4 mA) to 16384 (at 20 mA). However, these raw numbers from the PLC’s analog card must be mathematically scaled inside the PLC to represent real-world units of measurement, in this case 0 to 700 GPM of flow. Formulate a scaling equation to program into the PLC so that 4 mA of current registers as 0 GPM, and 20 mA of current registers as 700 GPM.
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 881
>
> We are already given the raw number values from the analog card’s analog-to-digital converter (ADC) circuit for 4 mA and 20 mA: 3277 and 16384, respectively. These values define the domain of our linear graph:
>
> ![[c164-037.webp|359]]
>
> Calculating and substituting the slope (m) value for this equation, using the full rise-over-run of the linear function:
>
>  700
>
>  700 −0 16384 −3277
>
> ![[c164-038.webp|52]]
>
> 13107
>
> Solving for the y-intercept value using the coordinate values of 0 GPM and 3277 ADC counts:
>
> 0 =  700
>
> 3277 + b
>
> 13107
>
> 0 = 175 + b b = −175
>
> Therefore, our PLC scaling equation for this particular flowmeter is as follows:
>
>  700
>
> ![[c164-039.webp|52]]
>
> 13107
>
> 882 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> This type of scaling calculation is so common in PLC applications that Allen-Bradley has provided a special SCL (“scale”) instruction just for this purpose. Instead of “slope” (m) and “intercept” (b), the instruction prompts the human programmer to enter “rate” and “oﬀset” values, respectively. Furthermore, the rate in Allen-Bradley’s SCL instruction is expressed as the numerator of a fraction where the denominator is fixed at 10000, allowing fractional (less than one) slope values to be specified using integer numbers. Aside from these details, the concept is exactly the same.
>
> Expressing our slope of 700 13107 as a fraction with 10000 as the denominator is a simple matter of solving for the numerator using cross-multiplication and division:
>
> 700 13107 = r 10000 r = 534
>
> Thus, the SCL instruction would be configured as follows5
>
> ![[c164-040.webp|357]]
>
> ![[c164-041.webp|539]]
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 883
>
> #### 13.2.7 Graphical interpretation of signal ranges
>
> An illustration some students find helpful in understanding analog signal ranges is to consider the signal range as a length expressed on a number line. For example, the common 4-20 mA analog current signal range would appear as such:
>
> If one were to ask the percentage corresponding to a 14.4 mA signal on a 4-20 mA range, it would be as simple as determining the length of a line segment stretching from the 4 mA mark to the 14.4 mA mark:
>
> ![[c164-042.webp|304]]
>
> ![[c164-043.webp|299]]
>
> As a percentage, this thick line is 10.4 mA long (the distance between 14.4 mA and 4 mA) over a total (possible) length of 16 mA (the total span between 20 mA and 4 mA). Thus:
>
> 14.4 mA −4 mA
>
> Percentage =
>
> 100%
>
> 20 mA −4 mA
>
> 10.4 mA
>
> Percentage =
>
> 100%
>
> 16 mA
>
> Percentage = 65%
>
> 884 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> This same “number line” approach may be used to visualize any conversion from one analog scale to another. Consider the case of an electronic pressure transmitter calibrated to a pressure range of −5 to +25 PSI, having an (obsolete) current signal output range of 10 to 50 mA. The appropriate current signal value for an applied pressure of +12 PSI would be represented on the number line as such:
>
> ![[c164-044.webp|451]]
>
> Finding the “length” of this line segment in units of milliamps is as simple as setting up a proportion between the length of the line in units of PSI over the total (span) in PSI, to the length of the line in units of mA over the total (span) in mA:
>
> 17 PSI 30 PSI = ? mA 40 mA Solving for the unknown (?) current by cross-multiplication and division yields a value of 22.67 mA. Of course, this value of 22.67 mA only tells us the length of the line segment on the number line; it does not directly tell us the current signal value. To find that, we must add the “live zero” oﬀset of 10 mA, for a final result of 32.67 mA.
>
> ![[c164-045.webp|315]]
>
> Thus, an applied pressure of +12 PSI to this transmitter should result in a 32.67 mA output signal.
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 885
>
> #### 13.2.8 Thinking in terms of per unit quantities
>
> Although it is possible to generate a “custom” linear equation in the form of y = mx + b for any linear-responding instrument relating input directly to output, a more general approach may be used to relate input to output values by translating all values into (and out of) per unit quantities. A “per unit” quantity is simply a ratio between a given quantity and its maximum value. A half-full glass of water could thus be described as having a fullness of 0.5 per unit. The concept of percent (“per one hundred”) is very similar, the only diﬀerence between per unit and percent being the base value of comparison: half-full glass of water has a fullness of 0.5 per unit (i.e. 1 2 of the glass’s full capacity), which is the same thing as 50 percent (i.e. 50 on a scale of 100, with 100 representing complete fullness).
>
> Let’s now apply this concept to a realistic 4-20 mA signal application. Suppose you were given a liquid level transmitter with an input measurement range of 15 to 85 inches and an output range of 4 to 20 milliamps, respectively, and you desired to know how many milliamps this transmitter should output at a measured liquid level of 32 inches. Both the measured level and the milliamp signal may be expressed in terms of per unit ratios, as shown by the following graphs:
>
> ![[c164-046.webp|503]]
>
> So long as we choose to express process variable and analog signal values as a per unit ratios ranging from 0 to 1, we see how m (the slope of the line) is simply equal to the span of the process variable or analog signal range, and b is simply equal to the lower-range value (LRV) of the process variable or analog signal range. The advantage of thinking in terms of “per unit” is the ability to quickly and easily write linear equations for any given range. In fact, this is so easy that we don’t even have to use a calculator to compute m in most cases, and we never have to calculate b because the LRV is explicitly given to us. The instrument’s input equation is y = 70x + 15 because the span of the 15-to-85 inch range is 70, and the LRV is 15. The instrument’s output equation is y = 16x+4 because the span of the 4-to-20 milliamp range is 16, and the LRV is 4.
>
> 886 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> If we manipulate each of the y = mx + b equations to solve for x (per unit of span), we may express the relationship between the input and output of any linear instrument as a pair of fractions with the per unit value serving as the proportional link between input and output:
>
> ![[c164-047.webp|390]]
>
> ![[c164-048.webp|365]]
>
> The question remains, how do we apply these equations to our example problem: calculating the milliamp value corresponding to a liquid level of 32 inches for this instrument? The answer to this question is that we must perform a two-step calculation: first, convert 32 inches into a per unit ratio, then convert that per unit ratio into a milliamp value.
>
> First, the conversion of inches into a per unit ratio, knowing that 32 is the value of y and we need to solve for x:
>
> 32 = 70x + 15
>
> 32 −15 = 70x
>
> 32 −15 70 = x x = 0.2429 per unit (i.e. 24.29%)
>
> Next, converting this per unit ratio into a corresponding milliamp value, knowing that y will now be the current signal value using m and b constants appropriate for the 4-20 milliamp range:
>
> y = 16x + 4 y = 16(0.2429) + 4 y = 3.886 + 4 y = 7.886 mA
>
> 13.2. RELATING 4 TO 20 MA SIGNALS TO INSTRUMENT VARIABLES 887
>
> Instead of deriving a single custom y = mx+b equation directly relating input (inches) to output (milliamps) for every instrument we encounter, we may use two simple and generic linear equations to do the calculation in two steps with “per unit” being the intermediate result. Expressed in general form, our linear equation is:
>
> Value = (Span)(Per unit) + LRV
>
> Value = (URV −LRV)(Per unit) + LRV
>
> Thus, to find the per unit ratio we simply take the value given to us, subtract the LRV of its range, and divide by the span of its range. To find the corresponding value we take this per unit ratio, multiply by the span of the other range, and then add the LRV of the other range.
>
> Example: Given a pressure transmitter with a measurement range of 150 to 400 PSI and a signal range of 4 to 20 milliamps, calculate the applied pressure corresponding to a signal of 10.6 milliamps.
>
> Solution: Take 10.6 milliamps and subtract the LRV (4 milliamps), then divide by the span (16 milliamps) to arrive at 41.25% (0.4125 per unit). Take this number and multiply by the span of the pressure range (400 PSI −150 PSI, or 250 PSI) and lastly add the LRV of the pressure range (150 PSI) to arrive at a final answer of 253.125 PSI.
>
> Example: Given a temperature transmitter with a measurement range of −88 degrees to +145 degrees and a signal range of 4 to 20 milliamps, calculate the proper signal output at an applied temperature of +41 degrees.
>
> Solution: Take 41 degrees and subtract the LRV (−88 degrees) which is the same as adding 88 to 41, then divide by the span (145 degrees −(−88) degrees, or 233 degrees) to arrive at 55.36% (0.5536 per unit). Take this number and multiply by the span of the current signal range (16 milliamps) and lastly add the LRV of the current signal range (4 milliamps) to arrive at a final answer of 12.86 milliamps.
>
> Example: Given a pH transmitter with a measurement range of 3 pH to 11 pH and a signal range of 4 to 20 milliamps, calculate the proper signal output at 9.32 pH.
>
> Solution: Take 9.32 pH and subtract the LRV (3 pH), then divide by the span (11 pH −3 pH, or 8 pH) to arrive at 79% (0.79 per unit). Take this number and multiply by the span of the current signal range (16 milliamps) and lastly add the LRV of the current signal range (4 milliamps) to arrive at a final answer of 16.64 milliamps.
>
> 888 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION

## 13.3 Controller output current loops

> [!sec]- Read 13.3
> The simplest form of 4-20 mA current loop is the type used to represent the output of a process controller, sending a command signal to a final control element. Here, the controller supplies both the electrical power and signal information to the final control element, which acts as an electrical load. To illustrate, consider the example of a controller sending a 4-20 mA signal to an I/P (currentto-pressure) signal converter, which then pneumatically drives a control valve:
>
> ![[c164-049.webp|458]]
>
> This particular controller has two digital displays, one for process variable (PV) and one for setpoint (SP), with a bargraph for displaying the output value (Out). One pushbutton provides the operator with a way to switch between Automatic and Manual modes (A/M), while two other pushbuttons provide means to decrement and increment either the setpoint value (in Automatic mode) or the Output value (in Manual mode).
>
> Inside the controller, a dependent current source provides the 4-20 mA DC current signal to the I/P transducer. Like all current sources, its purpose is to maintain current in the “loop” circuit regardless of circuit resistance or any external voltage sources. Unlike a constant current source, a “dependent” current source (represented by a diamond shape instead of a circle shape) varies its current value according to some external stimulus. In this case, either the mathematical function of the controller (Automatic mode) or the arbitrary action of the human operator (Manual mode) tells the current source how much DC current it should maintain in the circuit.
>
> For example, if the operator happened to switch the controller into Manual mode and set the output value at 50%, the proper amount of DC current for this signal percentage would be 12 mA (exactly half-way between 4 mA and 20 mA). If everything is working properly, the current in the “loop” circuit to the I/P transducer should remain exactly at 12 mA regardless of slight changes in wire resistance, I/P coil resistance, or anything else: the current source inside the controller will “fight” as hard as it has to in order to maintain this set amount of current. This current, as it flows
>
> 13.3. CONTROLLER OUTPUT CURRENT LOOPS 889 through the wire coil of the I/P transducer mechanism, creates a magnetic field inside the I/P to actuate the pneumatic mechanism and produce a 9 PSI pressure signal output to the control valve (9 PSI being exactly half-way between 3 PSI and 15 PSI in the 3-15 PSI signal standard range). This should move the control valve to the half-way position.
>
> The details of the controller’s internal current source are not terribly important. Usually, it takes the form of an operational amplifier circuit driven by the voltage output of a DAC (Digital-to-Analog Converter). The DAC converts a binary number (either from the controller’s automatic calculations, or from the human operator’s manual setting) into a small DC voltage, which then commands the opamp circuit to regulate output current at a proportional value.
>
> The scenario is much the same if we replace the I/P and control valve with a variable-speed motor drive. From the controller’s perspective, the only diﬀerence it sees is a resistive load instead of an inductive load. The input resistance of the motor drive circuit converts the 4-20 mA signal into an analog voltage signal (typically 1-5 V, but not always). This voltage signal then commands the motor drive circuitry, telling it to modulate the power going to the electric motor in order to drive it at the desired speed:
>
> ![[c164-050.webp|334]]
>
> ![[c164-051.webp|112]]
>
> Here, the variable-speed motor drive is a high-power electronic circuit that takes 3-phase AC power in and converts it to DC power at a variable voltage (that voltage level controlled by the 4-20 mA signal from the controller output). Another style of motor “drive” is one that takes in AC power and outputs 3-phase AC power at variable voltage and frequency to power an AC induction motor. This latter style is usually called a variable frequency drive or VFD, but it looks the same to the controller output: a fixed resistive load accepting the 4-20 mA output signal.
>
> 890 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> In some process applications the final control element is “reverse-acting” in that a controller output current value of 4 mA tells the FCE to go to its “full” (100%) capacity and a controller output current value of 20 mA commands the FCE to go to its minimum (0%) capacity. Such is the case with an I/P transducer driving an “air-to-close” pneumatic control valve, where the valve’s spring works to push the throttling mechanism open and air pressure on the valve diaphragm works to push the throttling mechanism shut. A practical reason for designing a control system like this is if the dictates of process safety require the valve go wide-open if ever the instrument air supply fails or the 4-20 mA output signal circuit fails.
>
> In such applications, we need to configure the controller in such a way that the output display (digital read-out and/or bargraph) is reverse-indicating so as to avoid confusing any human operator using the controller. Since 4 mA represents a wide-open control valve and 20 mA represents a fully shut control valve, a reverse-indicating controller will display 0% output when the current signal is 20 mA and 100% output when the current signal is 4 mA (i.e. the controller display is a direct representation of control valve stem position, not of the current signal itself):
>
> ![[c164-052.webp|507]]
>
> It should be noted that direct or reverse indication on the controller’s faceplate is unrelated to direct or reverse control action of the controller’s algorithm. The former is merely the way in which the output signal is graphically represented to the human operator while the latter is the relationship between the process variable (PV) signal and the controller’s output (MV) signal necessary for negative-feedback control. For the sake of argument, this controller’s automatic action could still be direct (i.e. greater PV signal = greater output signal) even though its output bargraph indication is reverse in order to faithfully show valve stem position to the human operator.
>
> 13.4. 4-WIRE (“SELF-POWERED”) TRANSMITTER CURRENT LOOPS 891

## 13.4 4-wire (“self-powered”) transmitter current loops

> [!sec]- Read 13.4
> DC electric current signals may also be used to communicate process measurement information from transmitters to controllers, indicators, recorders, alarms, and other input devices. Recall that the purpose of a transmitter is to sense some physical variable (e.g. pressure, temperature, flow) and then report that quantity in the form of a signal, in this case a 4 to 20 milliamp DC current proportional to that measured quantity. The simplest form of 4-20 mA measurement loop is one where the transmitter has two terminals for the 4-20 mA signal wires to connect, and two more terminals where a power source connects. These transmitters are called “4-wire” or “self-powered” units. The current signal from the transmitter connects to the process variable input terminals of the controller to complete the loop:
>
> ![[c164-053.webp|448]]
>
> Some process controllers are not equipped to directly accept milliamp input signals, but rather can only interpret DC voltage signals. In such cases we must connect a precision resistor across the controller’s input terminals to convert the 4-20 mA transmitter signal into a standardized analog voltage signal the controller can understand. A voltage signal range of 1 to 5 volts is standard, although some models of controller use diﬀerent voltage ranges and therefore require diﬀerent precision resistor values. If the voltage range is 1-5 volts and the current range is 4-20 mA, the precision resistor value must be 250 ohms according to Ohm’s Law.
>
> Since this is a digital controller, the input voltage at the controller terminals is interpreted by an analog-to-digital converter (ADC) circuit, which converts the measured voltage into a digital number the controller’s microprocessor can interpret.
>
> 892 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> In some installations, transmitter power is supplied through additional wires in the cable from a power source located near the controller:
>
> ![[c164-054.webp|388]]
>
> The obvious disadvantage of this scheme is the requirement of two more conductors in the cable. More conductors means the cable will be larger-diameter and more expensive for a given length. Cables with more conductors will require larger electrical conduit to fit in to, and all field wiring panels will have to contain more terminal blocks to marshal the additional conductors. If no suitable electrical power source exists at the transmitter location, though, a 4-wire cable is necessary to service a 4-wire transmitter.
>
> 13.5. 2-WIRE (“LOOP-POWERED”) TRANSMITTER CURRENT LOOPS 893

## 13.5 2-wire (“loop-powered”) transmitter current loops

> [!sec]- Read 13.5
> It is possible to convey electrical power and communicate analog information over the same two wires using 4 to 20 milliamps DC, if we design the transmitter to be loop-powered. A looppowered transmitter connects to a process controller with only two wires, which is why loop-powered transmitters are synonymously known as 2-wire transmitters:
>
> ![[c164-055.webp|469]]
>
> Here, the transmitter is not really a current source in the sense that a 4-wire transmitter is. Instead, a 2-wire transmitter’s circuitry is designed to act as a current regulator, limiting current in the series loop to a value representing the process measurement, while relying on a remote source of power to motivate the electric current. Please note the direction of the arrow in the transmitter’s dependent current source symbol, and how it relates to the voltage polarity marks. Refer back to the illustration of a 4-wire transmitter circuit for comparison. The current “source” in this looppowered transmitter actually behaves as an electrical load6, while the current source in the 4-wire transmitter functioned as a true electrical source.
>
> A loop-powered transmitter gets its operating power from the minimum terminal voltage and current available at its two terminals. With the typical source voltage being 24 volts DC, and the maximum voltage dropped across the controller’s 250 ohm resistor being 5 volts DC, the transmitter should always have at least 19 volts available at its terminals. Given the lower end of the 4-20 mA signal range, the transmitter should always have at least 4 mA of current to function on. Thus, the transmitter will always have a certain minimum amount of electrical power available on which to operate, while regulating current to signal the process measurement to the receiving instrument.
>
> ![[c164-056.webp|540]]
>
> 894 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> Internally, the electronic hardware of a 2-wire transmitter circuitry resembles the following (simplified) diagram. Note that everything shown within the shaded rectangle is represented by the “2-wire transmitter” circle in the previous diagram:
>
> ![[c164-057.webp|508]]
>
> All sensing, scaling, and output conditioning circuitry inside the transmitter must be designed to operate on less than 4 mA of DC current, and at a modest terminal voltage. In order to create loop currents exceeding 4 mA – as the transmitter must do in order to span the entire 4 to 20 milliamp signal range – the transmitter circuitry uses a transistor to shunt (bypass) extra current from one terminal to the other as needed to make the total current indicative of the process measurement. For example, if the transmitter’s internal operating current is only 3.8 mA, and it must regulate loop current at a value of 16 mA to represent a condition of 75% process measurement, the shunt transistor will be driven by the opamp to bypass exactly 12.2 mA of current (because 3.8 mA + 12.2 mA = 16.0 mA). The very low amount of electrical power available at a 2-wire transmitter’s terminals limits its functionality. If the transmitter requires more electrical power than can be delivered with 4 milliamps and 19 volts (minimum each), the only solution is to go with a 4-wire transmitter where the power conductors are separate from the signal conductors. An example of a process transmitter that must be 4-wire is a chemical analyzer such as a chromatograph, requiring enough power to operate an electrical heater, solenoid valves, and an on-board computer to process the sensor data. There is simply no way to operate a machine as complex and power-hungry as a 2010-era chromatograph on 4 milliamps and 19 volts! Early current-based industrial transmitters were not capable of operating on such low levels of electrical power, and so used a diﬀerent current signal standard: 10 to 50 milliamps DC. Loop power supplies for these transmitters ranged upwards of 90 volts to provide enough power for the transmitter. Safety concerns made the 10-50 mA standard unsuitable for some industrial
>
> 13.6. 4-WIRE “PASSIVE” VERSUS “ACTIVE” OUTPUT TRANSMITTERS 895 installations, and modern microelectronic circuitry with its reduced power consumption made the 4-20 mA standard practical for nearly all types of process transmitters.

## 13.6 4-wire “passive” versus “active” output transmitters

> [!sec]- Read 13.6
> Some self-powered (4-wire) analog electronic transmitters are designed to behave as electrical loads rather than as electrical sources. Such transmitters are commonly referred to as having passive or sinking 4-20 mA outputs, as opposed to the active or sourcing 4-wire transmitters previously described:
>
> ![[c164-058.webp|476]]
>
> At first this seems needlessly confusing. Why build a self-powered transmitter requiring a second power supply in the circuit to drive the 4-20 mA signal? The reason for this type of transmitter’s existence is the sheer popularity of loop-powered 2-wire 4-20 mA transmitters. Loop-powered field instruments have become so popular in industry that many control systems, PLCs, indicators, and other receiving devices have their own loop power supply built in so that these systems can only connect to loads and are therefore incompatible with current-sourcing 4-wire transmitters. Thus, “passive” or “sinking” 4-wire transmitters were developed to accommodate control systems designed to work (only) with loop-powered instruments.
>
> Some 4-wire transmitters are configurable for either passive or active (i.e. sinking versus sourcing) operation, requiring the installing technician to pay close attention in order for the circuit to properly function.
>
> 896 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION

## 13.7 Troubleshooting current loops

> [!sec]- Read 13.7
> A fundamental principle in instrumentation system troubleshooting is that every instrument has at least one input and at least one output, and that the output(s) should accurately correspond to the input(s). If an instrument’s output is not properly corresponding to its input according to the instrument’s design function, there must be something wrong with that instrument.
>
> Consider the inputs and outputs of several common instruments: transmitters, controllers, indicators, and control valves. Each of these instruments takes in (input) data in some form, and generates (output) data in some form. In any instrument “loop,” the output of one instrument feeds into the input of the next, such that information passes from one instrument to another. By intercepting the data communicated between components of an instrument system, we are able to locate and isolate faults. In order to properly understand the intercepted data, we must understand the inputs and outputs of the respective instruments and the basic functions of those instruments.
>
> The following illustrations highlight inputs and outputs for instruments commonly found in control systems:
>
> ![[c164-059.webp|349]]
>
> ![[c164-060.webp|431]]
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 897
>
> ![[c164-061.webp|496]]
>
> In order to check for proper correspondence between instrument inputs and outputs, we must be able to use appropriate test equipment to intercept the signals going into and out of those instruments. For 4-20 mA analog signal-based instruments, this means we must be able to use electrical meters capable of accurately measuring current and voltage.
>
> 898 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> #### 13.7.1 Using a standard milliammeter to measure loop current
>
> Since the signal of interest is represented by an electric current in an instrumentation current “loop” circuit, the obvious tool to use for troubleshooting is a multimeter capable of accurately measuring DC milliamperes. Unfortunately, though, there is a major disadvantage to the use of a milliammeter: the circuit must be “broken” at some point to connect the meter in series with the current, and this means the current will fall to 0 mA until the meter is connected (then fall to 0 mA when the meter is removed from the circuit). Interrupting the current means interrupting the flow of information conveyed by that current, be it a process measurement or a command signal to a final control element. This will have adverse eﬀects on a control system unless certain preparatory steps are taken.
>
> Before “breaking the loop” to connect your meter, one must first warn all appropriate personnel that the signal will be interrupted at least twice, falling to a value of −25% each time. If the signal to be interrupted is coming from a process transmitter to a controller, the controller should be placed in Manual mode so it will not cause an upset in the process (by moving the final control element in response to the sudden loss of PV signal). Also, process alarms should be temporarily disabled so they do not cause panic. If this current signal also drives process shutdown alarms, these should be temporarily disabled so that nothing shuts down upon interruption of the signal.
>
> If the current signal to be interrupted is a command signal from a controller to a final control element, the final control element either needs to be manually overridden so as to hold a fixed setting while the signal varies, or it needs to be bypasses completely by some other device(s). If the final control element is a control valve, this typically takes the form of opening a bypass valve and closing at least one block valve:
>
> ![[c164-062.webp|517]]
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 899
>
> Since the manually-operated bypass valve now performs the job the automatic control valve used to do, a human operator must remain posted at the bypass valve to carefully throttle it and maintain control of the process.
>
> Block and bypass valves for a large gas flow control valve may be seen in the following photograph:
>
> ![[c164-063.webp|450]]
>
> In consideration of the labor necessary to safely interrupt the current signal to a control valve in a live process, we see that the seemingly simple task of connecting a milliammeter in series with a 4-20 mA current signal is not as easy as it may first appear. Better ways must exist, no?
>
> 900 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> #### 13.7.2 Using a clamp-on milliammeter to measure loop current
>
> One better way to measure a 4-20 mA signal without interrupting it is to do so magnetically, using a clamp-on milliammeter. Modern Hall-eﬀect sensors are sensitive and accurate enough to monitor the weak magnetic fields created by the passage of small DC currents in wires. Ammeters using Hall-eﬀect sensors have are completely non-intrusive because they merely clamp around the wire, with no need to “break” the circuit. An example of a such a clamp-on current meter is the Fluke model 771, shown in this photograph:
>
> ![[c164-064.webp|179]]
>
> Note how this milliammeter not only registers loop current (3.98 mA as shown in the photograph), but it also converts the milliamp value into a percentage of range, following the 4 to 20 mA signal standard. One disadvantage to be aware of for clamp-on milliammeters is the susceptibility to error from strong external magnetic fields. Steady magnetic fields (from permanent magnets or DC-powered electromagnets) may be compensated for by performing a “zero” adjustment with the instrument held in a similar orientation prior to measuring loop current through a wire.
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 901
>
> #### 13.7.3 Using “test” diodes to measure loop current
>
> Another way to measure a 4-20 mA signal without interrupting it involves the use of a rectifying diode, originally installed in the loop circuit when it was commissioned. A “test” diode may be placed anywhere in series within the loop in such a way that it will be forward-biased. During normal operation, the diode will drop approximately 0.7 volts, as is typical for any silicon rectifying diode when forward biased. The following schematic diagram shows such a diode installed in a 2-wire transmitter loop circuit:
>
> ![[c164-065.webp|338]]
>
> If someone connects a milliammeter in parallel with this diode, however, the very low input resistance of the ammeters “shorts past” the diode and prevents any substantial voltage drop from forming across it. Without the necessary forward voltage drop, the diode eﬀectively turns oﬀand conducts 0 mA, leaving the entire loop current to pass through the ammeter:
>
> ![[c164-066.webp|338]]
>
> When the milliammeter is disconnected, the requisite 0.7 volt drop appears to turn on the diode, and all loop current flows through the diode again. At no time is the loop current ever interrupted, which means a technician may take current measurements this way and never have to worry about generating false process variable indications, setting oﬀalarms, or upsetting the process.
>
> Such a diode may be installed at the nearest junction box, between terminals on a terminal strip, or even incorporated into the transmitter itself. Some process transmitters have an extra pair of terminals labeled “Test” for this exact purpose. A diode is already installed in the transmitter, and these “test” terminals serve as points to connect the milliammeter across.
>
> 902 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> The following photograph shows an example of this on a Rosemount model 3051 diﬀerential pressure transmitter:
>
> ![[c164-067.webp|360]]
>
> Note the two test points labeled “TEST” below and to the right of the main screw terminals where the loop wiring attaches. Connecting an ammeter to these two test points allows for direct measurement of the 4-20 mA current signal without having to un-do any wire connections in the circuit.
>
> Transmitters equipped with analog meter movements for direct visual indication of the 4-20 mA signal usually connect the analog milliammeter in parallel with just such a diode. The reason for doing this is to maintain loop continuity in the event the fine-wire coil inside the milliammeter movement were to accidently break open.
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 903
>
> #### 13.7.4 Using shunt resistors to measure loop current
>
> A similar method for non-invasively measuring current in a 4-20 mA instrumentation circuit is to install a precision resistor in series. If the resistance value is precisely known, the technician merely needs to measure voltage across it with a voltmeter and use Ohm’s Law to calculate current:
>
> ![[c164-068.webp|338]]
>
> In electronics, such a precision resistor used for measuring current is often referred to as a shunt resistor. Shunt resistor values are commonly very small, for their purpose is to assist in current measurement without imposing undue voltage drop within a circuit. It is rare to find a 250 ohm resistor used strictly as a diagnostic shunt resistor, because the extra voltage drop (1 to 5 volts, depending on the current signal level) may “starve” loop-powered instruments of voltage necessary to operate. Shunt resistor values as low as 1 ohm may be found installed in 4-20 mA current loops at strategic locations where technicians may need to measure loop current7.
>
> ![[c164-069.webp|540]]
>
> 904 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> #### 13.7.5 Troubleshooting current loops with voltage measurements
>
> If neither component (diode nor shunt resistor) is pre-installed in the circuit, and if a Halleﬀect (clamp-on) precision milliammeter is unavailable, a technician may still perform useful troubleshooting measurements using nothing but a DC voltmeter. Here, however, one must be careful of how to interpret these voltage measurements, for they may not directly correspond to the loop current as was the case with measurements taken in parallel with the precision resistor.
>
> Take for example this 4-20 mA loop where a controller sends a command signal to an I/P transducer:
>
> ![[c164-070.webp|458]]
>
> There is no standardized resistance value for I/P transducer coils, and so the amount of voltage dropped across the I/P terminals for any given amount of loop current will be unique for every diﬀerent model of I/P. The Fisher model 567 I/P transducer built for 4-20 mA signals has a normal coil resistance of 176 ohms. Thus, we would expect to see a voltage drop of approximately 0.7 volts at 4 mA and a drop of approximately 3.5 volts at 20 mA across the I/P terminals. Since the controller output terminals are directly in parallel with the I/P terminals, we would expect to see approximately the same voltage there as well (slightly greater due to wire resistance). The lack of known precision in the I/P coil resistance makes it diﬃcult to tell exactly how much current is in the loop for any given voltage measurement we take with a voltmeter. However, if we do know the approximate coil resistance of the I/P, we can at least obtain an estimate of loop current, which is usually good enough for diagnostic purposes.
>
> If the I/P coil resistance is completely unknown, voltage measurements become useless for quantitative determination of loop current. Voltage measurements would be useful only for qualitatively determining loop continuity (i.e. whether there is a break in the wiring between the controller and I/P).
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 905
>
> Another example for consideration is this loop-powered 4-20 mA transmitter and controller circuit, where the controller supplies DC power for the loop:
>
> ![[c164-071.webp|524]]
>
> It is very common to find controllers with their own built-in loop power supplies, due to the popularity of loop-powered (2-wire) 4-20 mA transmitters. If we know the transmitter requires a DC voltage source somewhere in the circuit to power it up, it makes sense to include one in the controller, right?
>
> The only voltage measurement that directly and accurately corresponds to loop current is the voltage directly across the 250 ohm precision resistor. A loop current of 4 mA will yield a voltage drop of 1 volt, 12 mA will drop 3 volts, 20 mA will drop 5 volts, etc.
>
> A voltage measurement across the transmitter terminals will show us the diﬀerence in voltage between the 26 volt power supply and the voltage dropped across the 250 ohm resistor. In other words, the transmitter’s terminal voltage is simply what is left over from the source voltage of 26 volts after subtracting the resistor’s voltage drop. This makes the transmitter terminal voltage inversely proportional to loop current: the transmitter sees approximately 25 volts at 4 mA loop current (0% signal) and approximately 21 volts at 20 mA loop current (100% signal).
>
> The use of the word “approximate” is very intentional here, for loop power supplies are usually non-regulated. In other words, the “26 volt” rating is approximate and subject to change! One of the advantages of the loop-powered transmitter circuit is that the source voltage is largely irrelevant, so long as it exceeds the minimum value necessary to ensure adequate power to the transmitter. If the source voltage drifts for any reason, it will have no impact on the measurement signal at all, because the transmitter is built as a current regulator, regulating current in the loop to whatever value represents the process measurement, regardless of slight changes in loop source voltage, wire resistance, etc. This rejection of power supply voltage changes means the loop power supply need not be regulated, and so in practice it rarely is.
>
> This brings us to a common problem in loop-powered 4-20 mA transmitter circuits: maintaining suﬃcient operating voltage at the transmitter terminals. Recall that a loop-powered transmitter
>
> 906 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION relies on the voltage dropped across its terminals (combined with a current of less than 4 mA) to power its internal workings. This means the terminal voltage must not be allowed to dip below a certain minimum value, or else the transmitter will not have enough electrical power to continue its normal operation. This makes it possible to “starve” the transmitter of voltage if the loop power supply voltage is insuﬃcient, and/or if the loop resistance is excessive.
>
> To illustrate how this can be a problem, consider the following 4-20 mA measurement loop, where the controller supplies only 20 volts DC to power the loop, and an indicator is included in the circuit to provide operators with a field-mounted indication of the transmitter’s measurement:
>
> ![[c164-072.webp|524]]
>
> The indicator contains its own 250 ohm resistor to provide a 1-5 volt signal for the meter mechanism to sense. This means the total loop resistance has now risen from 250 ohms to 500 ohms (plus any wire resistance). At full current (20 mA), this total circuit resistance will drop (at least) 10 volts, leaving 10 volts or less at the transmitter terminals to power the transmitter’s internal workings. 10 volts may not be enough for the transmitter to successfully operate, though. The Rosemount model 3051 pressure transmitter, for example, requires a minimum of 10.5 volts at the terminals to operate.
>
> However, the transmitter will operate just fine at lower loop current levels. When the loop current is only 4 mA, for example, the combined voltage drop across the two 250 ohm resistors will be only 2 volts, leaving about 18 volts at the transmitter terminals: more than enough for practically any model of 4-20 mA loop-powered transmitter to successfully operate. Thus, the problem of insuﬃcient supply voltage only manifests itself when the process measurement nears 100% of range. This could be a diﬃcult problem to diagnose, since it appears only during certain process conditions and not others. A technician looking only for wiring faults (loose connections, corroded terminals, etc.) would never find the problem.
>
> When a loop-powered transmitter is starved of voltage, its behavior becomes erratic. This is especially true of “smart” transmitters with built-in microprocessor circuitry. If the terminal voltage
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 907 dips below the required minimum, the microprocessor circuit shuts down. When the circuit shuts down, the current draw decreases accordingly. This causes the terminal voltage to rise again, at which point the microprocessor has enough voltage to start up. As the microprocessor “boots” back up again, it increases loop current to reflect the near-100% process measurement. This causes the terminal voltage to sag, which subsequently causes the microprocessor to shut down again. The result is a slow on/oﬀcycling of the transmitter’s current, which makes the process controller think the process variable is surging wildly. The problem disappears, though, as soon as the process measurement decreases enough that the transmitter is allowed enough terminal voltage to operate normally.
>
> 908 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> #### 13.7.6 Using loop calibrators
>
> Special-purpose electronic test instruments called loop calibrators exist for the express purpose of 4-20 mA current loop circuit troubleshooting. These versatile instruments are generally capable of not only measuring current, but also sourcing current to unpowered devices in a loop, and also simulating loop-powered 4-20 mA transmitters.
>
> A very popular loop calibrator unit is the Altek model 334A, a battery-powered, hand-held unit with a rotary knob for current adjustment and toggle switches for mode setting. The following illustration shows how this calibrator would be used to measure current in a functioning input signal loop8:
>
> ![[c164-073.webp|456]]
>
> Here, the loop wiring is broken at the negative terminal of the loop-powered transmitter, and the calibrator connected in series to measure current. If this loop had a test diode installed, the calibrator could be connected in parallel with the diode to achieve the same function. Note the polarity of the calibrator’s test leads in relation to the circuit being tested: the calibrator is acting
>
> ![[c164-074.webp|539]]
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 909 as a passive device (i.e. as a load rather than as a source), with the more positive loop terminal connected to the calibrator’s red test lead and the more negative terminal connected to the black test lead.
>
> The same loop calibrator may be used to source (or drive) a 4-20 mA signal into an indicating instrument to test the function of that instrument independently. Here, we see the Altek calibrator used as a current source to send a 16.00 mA signal to the PV (process variable) input of the controller, in order to check that the controller properly senses and displays the analog current signal:
>
> ![[c164-075.webp|456]]
>
> No transmitter need be included in this illustration, because the calibrator takes its place. Note how the calibrator functions here as an active source of current rather than a passive load as it was in the last example. Not only does it supply the information (i.e. regulate the current), but it also provides the energy in the circuit. The DC power source inside the controller is not used for loop power, because the calibrator in “source” mode provides the necessary power to drive current through the 250 ohm resistor.
>
> 910 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> A very common use of a loop calibrator in “source” mode is to test a control valve for proper calibration, quick response, and to measure friction. Here, the loop calibrator takes place of the loop controller output, serving as the sole source of current to the I/P transducer:
>
> ![[c164-076.webp|532]]
>
> This circuit configuration is extremely useful to any instrument technician testing the response of a control valve, because it allows the signal to be finely adjusted while in the direct presence of the valve to monitor its motion. If a control valve is suspected of having excessive friction in its moving parts, for instance, a technician may test the valve by incrementing and decrementing the loop calibrator’s source current in progressively smaller steps. Large step-changes in current should cause the valve to overcome friction and move, but small step-changes will fail to move the valve mechanism when frictional forces exceed the incremental forces produced by the changing pressure.
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 911
>
> A photograph showing this very use of a loop calibrator in a valve rebuild shop appears here:
>
> ![[c164-077.webp|299]]
>
> In this particular example, the loop calibrator connects to a device on the control valve called a positioner, which is a more sophisticated device than an I/P transducer. In addition to converting a 4-20 mA signal into an air pressure, the positioner also actively monitors the valve stem’s position to ensure it goes to the correct position for any given 4-20 mA command signal. Here, the technician is using the loop calibrator to verify the control valve faithfully obeys the command signal through the entire 4 to 20 milliamp signal range.
>
> 912 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> An alternative method of sending a known current signal into an indicating instrument providing loop power is to set the loop calibrator such that it mimics (or simulates) the behavior of a loop-powered (2-wire) transmitter. In this mode, the calibrator regulates loop current at a userdetermined value, but provides no motivating voltage to drive this current. Instead, it passively relies on the loop’s regular voltage source to provide the necessary power:
>
> ![[c164-078.webp|478]]
>
> Note the polarity of the calibrator’s test leads: current entering the red lead and exiting the black lead, behaving as an electrical load just the same as a loop-powered transmitter. Like a 2-wire transmitter, the calibrator in simulate mode regulates the circuit current while depending on an external voltage source for energy.
>
> A loop calibrator’s simulate transmitter mode is especially useful for testing the transmitter cable and controller input to ensure any 4-20 mA signal sent by a transmitter will be correctly received and displayed by the controller. This sort of test is commonly performed on newly-installed control systems as part of the commissioning procedure, prior to start-up of the controlled process, in order to verify the controller’s process variable input, 24 VDC power supply, and transmitter wiring are all properly functioning. Typically an instrument technician would simulate several diﬀerent current values (e.g. 4 mA, 8 mA, 12 mA, 16 mA, 20 mA) with the calibrator in “simulate” mode while someone else monitors the controller’s PV display and alarms to check for proper function.
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 913
>
> A legacy loop calibrator still familiar to many instrument technicians at the time of this writing is the classic Transmation model 1040:
>
> ![[c164-079.webp|269]]
>
> Other examples of vintage loop calibrator technology include the Nassau model 8060 (left) and the Biddle Versa-Cal (right):
>
> ![[c164-080.webp|225]]
>
> ![[c164-081.webp|225]]
>
> 914 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION
>
> A modern loop calibrator manufactured by Fluke is the model 705:
>
> ![[c164-082.webp|269]]
>
> With this calibrator, the measure, source, and simulate modes are accessed by repeatedly pushing a button, with the current mode displayed on the screen:
>
> ![[c164-083.webp|135]]
>
> ![[c164-084.webp|135]]
>
> ![[c164-085.webp|135]]
>
> Note the dual-numeric display, showing both loop current and percentage (assuming a 4-20 mA range).
>
> 13.7. TROUBLESHOOTING CURRENT LOOPS 915
>
> #### 13.7.7 NAMUR signal levels
>
> One of the intrinsic benefits of a “live zero” analog signal standard such as 4-20 mA is that a wire break (open fault) can immediately be detected by the absence of current in the circuit. If the signal scale started at zero (e.g. 0-20 mA), there would be no way to electrically distinguish between a broken wire and a legitimate 0% signal value. In other words, the “live” LRV point of a 4-20 mA signal provides us with a way to indicate a certain type of circuit fault in addition to indicating an analog measurement during normal operation.
>
> The NAMUR signal standard takes this philosophy one step further by defining specific diagnostic meaning to values of current lying outside the 4-20 mA range:
>
> Signal level Fault condition Output ≤3.6 mA Sensing transducer failed low 3.6 mA < Output < 3.8 mA Sensing transducer failed (detected) low 3.8 mA ≤Output < 4.0 mA Measurement under-range 21.0 > Output ≥20.5 mA Measurement over-range Output ≥21.0 mA Sensing transducer failed high
>
> NAMUR-compliant transmitters are designed to limit their output signals between 3.8 mA and less than 21 mA when functioning properly. Signals lying outside this range indicate some form of failure has occurred within the transmitter or the circuit wiring.
>
> NAMUR-compliant control systems will recognize these errant milliamp values as fault states, and may be programmed to take specific action upon receiving these signal values. Such actions include forcing controllers into manual mode, initiating automatic shutdown procedures, or taking some other form of safe action appropriate to the knowledge of a failed process transmitter.
>
> 916 CHAPTER 13. ANALOG ELECTRONIC INSTRUMENTATION

## 13.8 Review of fundamental principles

> [!sec]- Read 13.8
> Shown here is a partial listing of principles applied in the subject matter of this chapter, given for the purpose of expanding the reader’s view of this chapter’s concepts and of their general interrelationships with concepts elsewhere in the book. Your abilities as a problem-solver and as a life-long learner will be greatly enhanced by mastering the applications of these principles to a wide variety of topics, the more varied the better.
>
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to instrument input/output scaling.
>
> - Electrical sources versus loads: electrical power sources output current (conventional flow) on their positive terminals and input current on their negative terminals (e.g. batteries and generators). Electrical loads do the opposite (e.g. resistors). Relevant to determining voltage drops and current directions in analog current loop circuits, as well as matching polarities between field instruments and controllers.
>
> - Voltage versus current sources: voltage sources try to maintain constant voltage with variable current, while current sources try to maintain constant current with variable voltage. Relevant to the operation of 4-20 mA signaling circuits: loop transmitter act as current sources (or in some cases as current regulators), dropping as much or as little voltage as needed to maintain the desired amount of current in the circuit.
>
> - Self-balancing opamp circuits: all self-balancing operational amplifier circuits work on the principle of negative feedback maintaining a nearly zero diﬀerential input voltage to the opamp. Making the “simplifying assumption” that the opamp’s diﬀerential input voltage is exactly zero assists in circuit analysis, as does the assumption that the input terminals draw negligible current.
>
> #### References
>
> “Designing a 4-20mA Current Loop Using the MAX1459 Sensor Signal Conditioner” application note 1064, Maxim Integrated Products, 2005.
>
> Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Software and Digital Networks, Third Edition, CRC Press, New York, NY, 2002.
>
> “NAMUR” whitepaper, Emerson Process Management, 2007.

> [!pagefoot]
> [[164 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
