---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 172
page: "source"
field: "inst"
title: "172 Closed-loop Control"
pdf_pages: [2296, 2437]
tags: ["oc/ch172", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 172"]]})
```

> [!tabs]
> **Source** [[172 Simple Notes|Simple]] [[172 Trainers|Trainers]] [[172 Derivations|Derivs]] [[172 Flashcards|Flashcards]] [[172 Practice Questions|Questions]] [[172 Exam Paper|Paper]] [[172 Definitions|Defs]] [[172 Equations|Eqns]] [[171 Source Notes|◀ 171]] [[173 Source Notes|173 ▶]]

# 172 · Closed-loop Control

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 172, "strip": true})
```

> [!hero] Chapter 172 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Industrial Instrumentation*. CC BY 4.0. Book pages 2296–2437 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 172, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 172})
```

## Contents
[[#Introduction|Introduction]] · [[#29.1 Basic feedback control principles|29.1]] · [[#29.2 Diagnosing feedback control problems|29.2]] · [[#29.4 Proportional-only control|29.4]] · [[#29.6 Integral (reset) control|29.6]] · [[#29.7 Derivative (rate) control|29.7]] · [[#29.8 Summary of PID control terms|29.8]] · [[#29.9 P, I, and D responses graphed|29.9]] · [[#29.11 Pneumatic PID controllers|29.11]] · [[#29.12 Analog electronic PID controllers|29.12]] · [[#29.13 Digital PID controllers|29.13]] · [[#29.14 Practical PID controller features|29.14]] · [[#29.15 Digital PID algorithms|29.15]] · [[#29.16 Note to students|29.16]] · [[#29.17 Review of fundamental principles|29.17]]

## Introduction

> [!sec]- Read Introduction
> Instrumentation is the science of automated measurement and control. Applications of this science abound in modern research, industry, and everyday living. From automobile engine control systems to home thermostats to aircraft autopilots to the manufacture of pharmaceutical drugs, automation surrounds us. This chapter explains some of the fundamental principles of automatic process control.
>
> 2269
>
> 2270 CHAPTER 29. CLOSED-LOOP CONTROL

## 29.1 Basic feedback control principles

> [!sec]- Read 29.1
> Before we begin our discussion on process control, we must define a few key terms. First, we have what is known as the process: the physical system we wish to monitor and control. For the sake of illustration, consider a heat exchanger that uses high-temperature steam to transfer heat to a lowertemperature liquid. Heat exchangers are used frequently in the chemical industries to maintain the necessary temperature of a chemical solution, so the desired blending, separation, or reactions can occur. A very common design of heat exchanger is the “shell-and-tube” style, where a metal shell serves as a conduit for the chemical solution to flow through, while a network of smaller tubes runs through the interior of the shell, carrying steam or some other heat-transfer fluid. The hotter steam flowing through the tubes transfers heat energy to the cooler process fluid surrounding the tubes, inside the shell of the heat exchanger:
>
> ![[c172-001.webp|343]]
>
> ![[c172-002.webp|95]]
>
> ![[c172-003.webp|64]]
>
> In this case, the process is the entire heating system, consisting of the fluid we wish to heat, the heat exchanger, and the steam delivering the required heat energy. In order to maintain steady control of the process fluid’s exiting temperature, we must find a way to measure it and represent that measurement in signal form so it may be interpreted by other instruments taking some form of control action. In instrumentation terms, the measuring device is known as a transmitter, because it transmits the process measurement in the form of a signal.
>
> 29.1. BASIC FEEDBACK CONTROL PRINCIPLES 2271
>
> Transmitters are represented in process diagrams by small circles with identifying letters inside, in this case, “TT,” which stands for Temperature Transmitter:
>
> ![[c172-004.webp|103]]
>
> ![[c172-005.webp|157]]
>
> ![[c172-006.webp|64]]
>
> The signal output by the transmitter (represented by the “PV” dashed line), representing the heated fluid’s exiting temperature, is called the process variable. Like a variable in a mathematical equation that represents some story-problem quantity, this signal represents the measured quantity we wish to control in the process.
>
> In order to exert control over the process variable, we must have some way of altering fluid flow through the heat exchanger, either of the process fluid, the steam, or both. Generally, it makes more sense to alter the flow of the heating medium (the steam), and let the process fluid flow rate be dictated by the demands of the larger process. If this heat exchanger were part of an oil refinery unit, for example, it would be far better to throttle steam flow to control oil temperature rather than to throttle the oil flow itself, since altering the oil’s flow will also aﬀect other process variables upstream and downstream of the exchanger. Ideally, the heat exchanger temperature control system would provide consistent temperature of the exiting oil, for any given incoming oil temperature and flow-rate of oil through it.
>
> 2272 CHAPTER 29. CLOSED-LOOP CONTROL
>
> One convenient way to throttle steam flow into the heat exchanger is to use a control valve (labeled “TV” because it is a Temperature Valve). In general terms, a control valve is known as a final control element. Other types of final control elements exist (servo motors, variable-flow pumps, and other mechanical devices used to vary some physical quantity at will), but valves are the most common, and probably the simplest to understand. With a final control element in place, the steam flow becomes known as the manipulated variable, because it is the quantity we will manipulate in order to gain control over the process variable:
>
> ![[c172-007.webp|157]]
>
> ![[c172-008.webp|64]]
>
> Valves come in a wide variety of sizes and styles. Some valves are hand-operated: that is, they have a “wheel” or other form of manual control that may be moved to “pinch oﬀ” or “open up” the flow passage through the pipe. Other valves come equipped with signal receivers and positioner devices, which move the valve mechanism to various positions at the command of a signal (usually an electrical signal, like the type output by transmitter instruments). This feature allows for remote control, so a human operator or computer device may exert control over the manipulated variable from a distance. In the previous illustration, the steam control valve is equipped with such an electrical signal input, represented by the “control signal” dashed line.
>
> 29.1. BASIC FEEDBACK CONTROL PRINCIPLES 2273
>
> This brings us to the final component of the heat exchanger temperature control system: the controller. This is a device designed to interpret the transmitter’s process variable signal and decide how far open the control valve needs to be in order to maintain that process variable at the desired value.
>
> ![[c172-009.webp|70]]
>
> ![[c172-010.webp|157]]
>
> ![[c172-011.webp|64]]
>
> Here, the circle with the letters “TC” in the center represents the controller. Those letters stand for Temperature Controller, since the process variable being controlled is the process fluid’s temperature. Usually, the controller consists of a computer making automatic decisions to open and close the valve as necessary to stabilize the process variable at some predetermined setpoint.
>
> Note that the controller’s circle has a solid line going through the center of it, while the transmitter and control valve circles are open. An open circle represents a field-mounted device according to the ISA standard for instrumentation symbols, and a single solid line through the middle of a circle tells us the device is located on the front of a control panel in a main control room location. So, even though the diagram might appear as though these three instruments are located close to one another, they in fact may be quite far apart. Both the transmitter and the valve must be located near the heat exchanger (out in the “field” area rather than inside a building), but the controller may be located a long distance away where human operators can adjust the setpoint from inside a safe and secure control room.
>
> These elements comprise the essentials of a feedback control system: the process (the system
>
> 2274 CHAPTER 29. CLOSED-LOOP CONTROL to be controlled), the process variable (the specific quantity to be measured and controlled), the transmitter (the device used to measure the process variable and output a corresponding signal), the controller (the device that decides what to do to bring the process variable as close to setpoint as possible), the final control element (the device that directly exerts control over the process), and the manipulated variable (the quantity to be directly altered to eﬀect control over the process variable).
>
> Feedback control may be viewed as a sort of information “loop,” from the transmitter (measuring the process variable), to the controller, to the final control element, and through the process itself, back to the transmitter. Ideally, a process control “loop” not only holds the process variable at a steady level (the setpoint), but also maintains control over the process variable given changes in setpoint, and even changes in other variables of the process:
>
> ![[c172-012.webp|367]]
>
> Specifically, the type of feedback we are employing here to control the process is negative or degenerative feedback. The term “negative” refers to the direction of action the control system takes in response to any measured change in the process variable. If something happens to drive the process variable up, the control system will automatically respond in such a way as to bring the process variable back down where it belongs. If the process variable happens to sag below setpoint, the control system will automatically act to drive the process variable back up to setpoint. Whatever the process variable does in relation to setpoint, the control system takes the opposite (inverse, or negative) action in an attempt to stabilize it at setpoint.
>
> For example, if the unheated process fluid flow rate were to suddenly increase, the heat exchanger outlet temperature would fall due to the physics of heat transfer, but once this drop was detected by the transmitter and reported to the controller, the controller would automatically call for additional steam flow to compensate for the temperature drop, thus bringing the process variable back in agreement with the setpoint. Ideally, a well-designed and well-tuned control loop will sense and
>
> 29.1. BASIC FEEDBACK CONTROL PRINCIPLES 2275 compensate for any change in the process or in the setpoint, the end result being a process variable value that always holds steady at the setpoint value.
>
> The unheated fluid flow rate is an example of an uncontrolled, or wild, variable because our control system here has no ability to influence it. This flow is also referred to as a load because it “loads” or aﬀects the process variable we are trying to stabilize. Loads are present in nearly every controlled system, and indeed are the primary factor necessitating a control system at all. Referring back to our heat exchanger process again, we could adequately control the operating temperature of it with just a manually-set steam control valve if only none of the other factors (steam temperature, fluid flow rate, incoming fluid temperature, etc.) ever changed!
>
> Many types of processes lend themselves to feedback control. Consider an aircraft autopilot system, keeping an airplane on a steady course heading despite the eﬀects of loads such as sidewinds: reading the plane’s heading (process variable) from an electronic compass and using the rudder as a final control element to change the plane’s “yaw.” An automobile’s “cruise control” is another example of a feedback control system, with the process variable being the car’s velocity, and the final control element being the engine’s throttle. The purpose of a cruise control is to maintain constant driving speed despite the influence of loads such as hills, head-winds, tail-winds, and road roughness. Steam boilers with automatic pressure controls, electrical generators with automatic voltage and frequency controls, and water pumping systems with automatic flow controls are further examples of how feedback may be used to maintain control over certain process variables.
>
> Modern technology makes it possible to control nearly anything that may be measured in an industrial process. This extends beyond the pale of simple pressure, level, temperature, and flow variables to include even certain chemical properties.
>
> 2276 CHAPTER 29. CLOSED-LOOP CONTROL
>
> In municipal water and wastewater treatment systems, for example, numerous chemical quantities must be measured and controlled automatically to ensure maximum health and minimum environmental impact. Take for instance the chlorination of treated wastewater, before it leaves the wastewater treatment facility into a large body of water such as a river, bay, or ocean. Chlorine is added to the water to kill any residual bacteria so they do not consume oxygen in the body of water they are released to. Too little chlorine added, and not enough bacteria are killed, resulting in a high biological oxygen demand or BOD in the water which will asphyxiate the fish swimming in it. Too much chlorine added, and the chlorine itself poses a hazard to marine life. Thus, the chlorine content must be carefully controlled at a particular setpoint, and the control system must take aggressive action if the dissolved chlorine concentration strays too low or too high:
>
> ![[c172-013.webp|407]]
>
> Now that we have seen the basic elements of a feedback control system, we will concentrate on the algorithms used in the controller to maintain a process variable at setpoint. For the scope of this topic, an “algorithm” is a mathematical relationship between the process variable and setpoint inputs of a controller, and the output (manipulated variable). Control algorithms determine how the manipulated variable quantity is deduced from PV and SP inputs, and range from the elementary to the very complex. In the most common form of control algorithm, the so-called “PID” algorithm, calculus is used to determine the proper final control element action for any combination of input signals.
>
> 29.2. DIAGNOSING FEEDBACK CONTROL PROBLEMS 2277

## 29.2 Diagnosing feedback control problems

> [!sec]- Read 29.2
> Negative feedback systems, in general, tend to cause much confusion for those first learning their fundamental principles and behaviors. The closed-cycle “loop” formed by the interaction of sensing element, controller, final control element, and process means essentially that everything aﬀects everything else. This is especially problematic when the feedback control system in question contains a fault and must be diagnosed. For example, if an operator happens to notice that the process variable (as indicated by a manual measurement or by some trusted indicating instrument) is not holding to setpoint, it could be the result of a fault in any portion of the system (sensor, controller, FCE, or even the process itself).
>
> Recall that every feedback control loop consists of four basic elements: an element that senses the process variable (e.g. primary sensing element, transmitter), an element that decides what how to regulate this process variable (e.g. a PID controller), an element that influences the process variable (e.g. a control valve, motor drive, or some other final control device), and finally the process itself which reacts to the final control device’s actions:
>
> ![[c172-014.webp|367]]
>
> One of the basic diagnostic strategies for any instrumentation system is to assess whether the input value(s) and output value(s) correspond for each instrument. We may apply this same strategy to each of the four elements of a feedback control “loop” to identify where the problem might exist. If you encounter one of these four system portions whose output does not correspond with its input, you know that portion of the system is faulted.
>
> 2278 CHAPTER 29. CLOSED-LOOP CONTROL
>
> You can check each element of your feedback control loop by comparing its input with its output to see if each element is doing what it should. I recommend beginning with the controller (the decision-making element) because typically those values are the most easily monitored:
>
> - Decision-making: Carefully examine the controller faceplate, looking at the values of PV, SP, and Output. Is the controller taking appropriate action to force PV equal to SP? In other words, is the Output signal at a value you would expect if the controller were functioning properly to regulate the process variable at setpoint? If so, then the controller’s action and tuning are most likely not at fault. If not, then the problem definitely lies with the controller.
>
> - Sensing: Compare the controller’s displayed value for PV with the actual process variable value as indicated by local gauges, by feel, or by any other means of detection. If there is good correspondence between the controller’s PV display and the real process variable, then there probably isn’t anything wrong with the measurement portion of the control loop (e.g. transmitter, impulse lines, PV signal wiring, analog input of controller, etc.). If the displayed PV disagrees with the actual process variable value, then something is definitely wrong here.
>
> - Influencing: Compare the controller’s displayed value for Output with the actual status of the final control element. If there is good correspondence between the controller’s Output display and the FCE’s status, then there probably isn’t anything wrong with the output portion of the control loop (e.g. FCE, output signal wiring, analog output of controller, etc.). If the controller Output value diﬀers from the FCE’s state, then something is definitely wrong here.
>
> - Reacting: Compare the process variable value with the final control element’s state. Is the process doing what you would expect it to? If so, the problem is most likely not within the process (e.g. manual valves, relief valves, pumps, compressors, motors, and other process equipment). If, however, the process is not reacting the way you would expect it to given the final control element’s state, then something is definitely awry with the process itself.
>
> 29.3. ON/OFF CONTROL 2279
>
> #### 29.3 On/oﬀcontrol
>
> Once while working as an instrument technician in an aluminum foundry, a mechanic asked me what it was that I did. I began to explain my job, which was essentially to calibrate, maintain, troubleshoot, document, and modify (as needed) all automatic control systems in the facility. The mechanic seemed puzzled as I explained the task of “tuning” loop controllers, especially those controllers used to maintain the temperature of large, gas-fired industrial furnaces holding many tons of molten metal. “Why does a controller have to be ‘tuned’?” he asked. “All a controller does is turn the burner on when the metal’s too cold, and turn it oﬀwhen it becomes too hot!”
>
> In its most basic form, the mechanic’s assessment of the control system was correct: to turn the burner on when the process variable (molten metal temperature) drops below setpoint, and turn it oﬀwhen it rises above setpoint. However, the actual algorithm is much more complex than that, finely adjusting the burner intensity according to the amount of error between PV and SP, the amount of time the error has accumulated, and the rate-of-change of the error over time. In his casual observation of the furnace controllers, though, he had noticed nothing more than the full-on/full-oﬀaction of the controller.
>
> The technical term for a control algorithm that merely checks for the process variable exceeding or falling below setpoint is on/oﬀcontrol. In colloquial terms, it is known as bang-bang control, since the manipulated variable output of the controller rapidly switches between fully “on” and fully “oﬀ” with no intermediate state. Control systems this crude usually provide very imprecise control of the process variable. Consider our example of the shell-and-tube heat exchanger, if we were to implement simple on/oﬀcontrol1:
>
> ![[c172-015.webp|417]]
>
> As you can see, the degree of control is rather poor. The process variable “cycles” between the upper and lower setpoints (USP and LSP) without ever stabilizing at the setpoint, because that
>
> ![[c172-016.webp|539]]
>
> 2280 CHAPTER 29. CLOSED-LOOP CONTROL would require the steam valve to be position somewhere between fully closed and fully open.
>
> This simple control algorithm may be adequate for temperature control in a house, but not for a sensitive chemical process! Can you imagine what it would be like if an automobile’s cruise control system relied on this algorithm? Not only is the lack of precision a problem, but the frequent cycling of the final control element may contribute to premature failure due to mechanical wear. In the heat exchanger scenario, thermal cycling (hot-cold-hot-cold) will cause metal fatigue in the tubes, resulting in a shortened service life. Furthermore, every excursion of the process variable above setpoint is wasted energy, because the process fluid is being heated to a greater temperature than what is necessary.
>
> Clearly, the only practical answer to this dilemma is a control algorithm able to proportion the final control element rather than just operate it at zero or full eﬀect (the control valve fully closed or fully open). This, in its simplest form, is called proportional control.
>
> 29.4. PROPORTIONAL-ONLY CONTROL 2281

## 29.4 Proportional-only control

> [!sec]- Read 29.4
> Imagine a liquid-level control system for a vessel, where the position of a level-sensing float directly sets the stem position of a control valve. As the liquid level rises, the valve opens up proportionally:
>
> ![[c172-017.webp|438]]
>
> Despite its crude mechanical nature, this proportional control system would in fact help regulate the level of liquid inside the process vessel. If an operator wished to change the “setpoint” value of this level control system, he or she would have to adjust the coupling between the float and valve stems for more or less distance between the two. Increasing this distance (lengthening the connection) would eﬀectively raise the level setpoint, while decreasing this distance (shortening the connection) would lower the setpoint.
>
> 2282 CHAPTER 29. CLOSED-LOOP CONTROL
>
> We may generalize the proportional action of this mechanism to describe any form of controller where the output is a direct function of process variable (PV) and setpoint (SP):
>
> Where, m = Controller output e = Error (diﬀerence between PV and SP) Kp = Proportional gain b = Bias
>
> A new term introduced with this formula is e, the “error” or diﬀerence between process variable and setpoint. Error may be calculated as SP−PV or as PV−SP, depending on whether or not the controller must produce an increasing output signal in response to an increase in the process variable (“direct” acting), or output a decreasing signal in response to an increase in the process variable (“reverse” acting):
>
> m = Kp(PV −SP) + b (Direct-acting proportional controller)
>
> m = Kp(SP −PV) + b (Reverse-acting proportional controller)
>
> ![[c172-018.webp|504]]
>
> The optional “+” and “−” symbols clarify the eﬀect each input has on the controller output: a “−” symbol representing an inverting eﬀect and a “+” symbol representing a noninverting eﬀect. When we say that a controller is “direct-acting” or “reverse-acting” we are referring to it reaction to the PV signal, therefore the output signal from a “direct-acting” controller goes in the same direction as the PV signal and the output from a “reverse-acting” controller goes in the opposite direction of its PV signal. It is important to note, however, that the response to a change in setpoint (SP) will yield the opposite response as does a change in process variable (PV): a rising SP will drive the output of a direct-acting controller down while a rising SP drives the output of a reverse-acting controller up. “+” and “−” symbols explicitly show the eﬀect both inputs have on the controller output, helping to avoid confusion when analyzing the eﬀects of PV changes versus the eﬀects of SP changes.
>
> 29.4. PROPORTIONAL-ONLY CONTROL 2283
>
> The direction of action required of the controller is determined by the nature of the process, transmitter, and final control element. In the case of the crude mechanical level controller, the action needs to be direct so that a greater liquid level will result in a further-open control valve to drain the vessel faster. In the case of the automated heat exchanger shown earlier, we are assuming that an increasing output signal sent to the control valve results in increased steam flow, and consequently higher temperature, so our controller will need to be reverse-acting (i.e. an increase in measured temperature results in a decrease in output signal; error calculated as SP−PV):
>
> ![[c172-019.webp|70]]
>
> ![[c172-020.webp|157]]
>
> ![[c172-021.webp|64]]
>
> After the error has been calculated, the controller then multiplies the error signal by a constant value called the gain, which is programmed into the controller. The resulting figure, plus a “bias” quantity, becomes the output signal sent to the valve to proportion it. The “gain” value is exactly what it seems to be for anyone familiar with electronic amplifier circuits: a ratio of output to input. In this case, the gain of a proportional controller is the ratio of output signal change to input signal change, or how aggressive the controller reacts to changes in input (PV or SP).
>
> To give a numerical example, a loop controller set to have a gain of 4 will change its output signal by 40% if it sees an input change of 10%: the ratio of output change to input change will be 4:1. Whether the input change comes in the form of a setpoint adjustment, a drift in the process variable, or some combination of the two does not matter to the magnitude of the output change.
>
> The bias value of a proportional controller is simply the value of its output whenever process
>
> 2284 CHAPTER 29. CLOSED-LOOP CONTROL variable happens to be equal to setpoint (i.e. a condition of zero error). Without a bias term in the proportional control formula, the valve would always return to a fully shut (0%) condition if ever the process variable reached the setpoint value. The bias term allows the final control element to achieve a non-zero state at setpoint.
>
> If the controller could be configured for infinite gain, its response would duplicate on/oﬀcontrol. That is, any amount of error will result in the output signal becoming “saturated” at either 0% or 100%, and the final control element will simply turn on fully when the process variable drops below setpoint and turn oﬀfully when the process variable rises above setpoint. Conversely, if the controller is set for zero gain, it will become completely unresponsive to changes in either process variable or setpoint: the valve will hold its position at the bias point no matter what happens to the process.
>
> Obviously, then, we must set the gain somewhere between infinity and zero in order for this algorithm to function any better than on/oﬀcontrol. Just how much gain a controller needs to have depends on the process and all the other instruments in the control loop.
>
> If the gain is set too high, there will be oscillations as the PV converges on a new setpoint value:
>
> ![[c172-022.webp|417]]
>
> 29.4. PROPORTIONAL-ONLY CONTROL 2285
>
> If the gain is set too low, the process response will be stable under steady-state conditions but relatively slow to respond to changes in setpoint, as shown in the following trend recording:
>
> ![[c172-023.webp|417]]
>
> A characteristic deficiency of proportional control action, exacerbated with low controller gain values, is a phenomenon known as proportional-only oﬀset where the PV never fully reaches SP. A full explanation of proportional-only oﬀset is too lengthy for this discussion and will be presented in a subsequent section of the book, but may be summarized here simply by drawing attention to the proportional controller equation which tells us the output always returns to the bias value when PV reaches SP (i.e. m = b when PV = SP). If anything changes in the process to require a diﬀerent output value than the bias (b) to stabilize the PV, an error between PV and SP must develop to drive the controller output to that necessary output value. This means it is only by chance that the PV will settle precisely at the SP value – most of the time, the PV will deviate from SP in order to generate an output value suﬃcient to stabilize the PV and prevent it from drifting. This persistent error, or oﬀset, worsens as the controller gain is reduced. Increasing controller gain causes this oﬀset to decrease, but at the expense of oscillations.
>
> 2286 CHAPTER 29. CLOSED-LOOP CONTROL
>
> With proportional-only control, the choice of gain values is really a compromise between excessive oscillations and excessive oﬀset. A well-tuned proportional controller response is shown here:
>
> ![[c172-024.webp|417]]
>
> An unnecessarily confusing aspect of proportional control is the existence of two completely diﬀerent ways to express controller proportionality. In the proportional-only equation shown earlier, the degree of proportional action was specified by the constant Kp, called gain. However, there is another way to express the sensitivity of proportional action, and that is to state the percentage of error change necessary to make the output (m) change by 100%. Mathematically, this is the inverse of gain, and it is called proportional band (PB):
>
> Kp = 1 PB PB = 1 Kp
>
> Gain is always specified as a unitless value2, whereas proportional band is always specified as a percentage. For example, a gain value of 2.5 is equivalent to a proportional band value of 40%, because the error input to this controller must change by 40% in order to make the output change a full 100%.
>
> ![[c172-025.webp|540]]
>
> 29.4. PROPORTIONAL-ONLY CONTROL 2287
>
> Due to the existence of these two completely opposite conventions for specifying proportional action, you may see the proportional term of the control equation written diﬀerently depending on whether the author assumes the use of gain or the use of proportional band:
>
> Kp = gain PB = proportional band
>
> ![[c172-026.webp|144]]
>
> Many modern digital electronic controllers allow the user to conveniently select the unit they wish to use for proportional action. However, even with this ability, anyone tasked with adjusting a controller’s “tuning” values may be required to translate between gain and proportional band, especially if certain values are documented in a way that does not match the unit configured for the controller.
>
> When you communicate the proportional action setting of a process controller, you should always be careful to specify either “gain” or “proportional band” to avoid ambiguity. Never simply say something like, “The proportional setting is twenty,” for this could mean either:
>
> - Proportional band = 20%; Gain = 5 . . . or . . .
>
> - Gain = 20; Proportional band = 5%
>
> As you can see here, the real-life diﬀerence in controller response to an input disturbance (wave) depending on whether it has a proportional band of 20% or a gain of 20 is quite dramatic:
>
> ![[c172-027.webp|278]]
>
> 2288 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.5 Proportional-only oﬀset
>
> A fundamental limitation of proportional control has to do with its response to changes in setpoint and changes in process load. A “load” in a controlled process is any variable not controlled by the loop controller which nevertheless aﬀects the process variable the controller is trying to regulate. In other words, a “load” is any factor the loop controller must compensate for while maintaining the process variable at setpoint.
>
> In our hypothetical heat exchanger system, the temperature of the incoming process fluid is an example of a load:
>
> ![[c172-028.webp|287]]
>
> ![[c172-029.webp|64]]
>
> If the incoming fluid temperature were to suddenly decrease, the immediate eﬀect this would have on the process would be to decrease the outlet temperature (which is the temperature we are trying to maintain at a steady value). It should make intuitive sense that a colder incoming fluid will require more heat input to raise it to the same outlet temperature as before. If the heat input remains the same (at least in the immediate future), this colder incoming flow must make the outlet flow colder than it was before. Thus, incoming feed temperature has an impact on the outlet temperature whether we like it or not, and the control system must compensate for these unforeseen and uncontrolled changes. This is precisely the definition of a “load”: a burden3 on the control
>
> 29.5. PROPORTIONAL-ONLY OFFSET 2289 system.
>
> Of course, it is the job of the controller to counteract any tendency for the outlet temperature to stray from setpoint, but as we shall soon see this cannot be perfectly achieved with proportional control alone.
>
> Let us perform a “thought experiment” to demonstrate this phenomenon of proportional-only oﬀset. Imagine the controller has been controlling outlet temperature exactly at setpoint (PV = SP), and then suddenly the inlet feed temperature drops and remains colder than before. Recall that the equation for a reverse-acting proportional controller is as follows:
>
> m = Kp(SP −PV) + b
>
> Where, m = Controller output Kp = Proportional gain SP = Setpoint PV = Process variable b = Bias
>
> The introduction of colder feed fluid to the heat exchanger makes the outlet temperature (PV) begin to fall. As the PV falls, the controller calculates a positive error (SP −PV). This positive error, when multiplied by the controller’s gain value, drives the output to a greater value. This opens up the steam valve, adding more heat to the exchanger.
>
> As more heat is added, the rate of temperature drop slows down. The further the PV drops, the more the steam valve opens, until enough additional heat is being added to the heat exchanger to maintain a constant outlet temperature. However, this new stable PV value will be less than it was prior to the introduction of colder feed (i.e. less than the SP). In fact, the controller’s automatic action can never return the PV to its original (SP) value so long as the feed remains colder than before. The reason for this is that a greater flow of steam is necessary to balance a colder feed coming in, and the only way a proportional controller is ever going to automatically drive the steam valve to this greater-flow position is if an error develops between PV and SP. Thus, an oﬀset inevitably develops between PV and SP due to the load (colder feed).
>
> We may prove the inevitability of this oﬀset another way: imagine somehow that the PV did actually return to the SP value despite the colder feed fluid (remaining colder). If this happened, the steam valve would also return to its former throttling position where it was before the feed temperature dropped. However, we know that this former position will not allow enough steam through to the exchanger to overcome the colder feed – if it did, the PV never would have decreased to begin with! A further-open valve is precisely what we need to stabilize the PV given this colder feed, yet the only way the proportional-only controller can achieve this is if the PV actually falls below SP.
>
> To summarize: the only way a proportional-only controller can automatically generate a new output value (m) is if the PV deviates from SP. Therefore, load changes (requiring new output values to compensate) force the PV to deviate from SP.
>
> ![[c172-030.webp|539]]
>
> 2290 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Another “thought experiment” may be helpful to illustrate the phenomenon of proportionalonly oﬀset. Imagine building your own cruise control system for your automobile based on the proportional-only equation: the engine’s throttle position is a function of the diﬀerence between PV (road speed) and SP (the desired “target” speed). Let us further suppose that you carefully adjust the bias value of your cruise control system to achieve PV = SP on level ground at a speed of 70 miles per hour (70% on a 0 to 100 MPH speedometer scale), with the throttle at a position of 40%, and a gain (Kp) of 2:
>
> m = Kp(SP −PV) + b
>
> 40% = 2(70 −70) + 40%
>
> Imagine now that after cruising precisely at setpoint (70% = 70 MPH), the road begins to incline uphill for several miles. This, obviously, is a load on the cruise control system. With the cruise control disengaged, the automobile would slow down because the same throttle position (40%) suﬃcient to maintain setpoint (70 MPH) on level ground is not enough power to maintain that same setpoint on an incline.
>
> With the cruise control engaged, the engine throttle will automatically open further as speed drops. At a speed of 69 MPH, the throttle opens up to 42%. At a speed of 68 MPH, the throttle opens up to 44%. Every drop in speed of 1 MPH results in a 2% further-open throttle to send more power to the wheels.
>
> Suppose the demands of this particular inclined road require a 50% throttle position for this automobile to maintain a constant speed. In order for your proportional-only cruise control system to deliver this necessary 50% throttle position, the speed will have to “droop” by 5 MPH below setpoint:
>
> m = Kp(SP −PV) + b
>
> 50% = 2(70 −65) + 40%
>
> There is simply no other way for your proportional-only controller to automatically achieve the requisite 50% throttle position aside from letting the speed sag below setpoint by 5% (5 MPH). Given this fact, the only way the proportional-only cruise control will ever return the speed to setpoint (70 MPH) is if and when the load conditions change to allow for a lesser throttle position of 40%. So long as the load demands a diﬀerent throttle position than the bias value, the speed must deviate from the setpoint value of 70 MPH.
>
> This necessary error developing between PV and SP is called proportional-only oﬀset, sometimes called droop. The amount of droop depends on how severe the load change is, and how aggressive the controller responds (i.e. how much gain it has). The term “droop” is very misleading, as it is possible for the error to develop the other way (i.e. the PV might rise above SP due to a load change!). Imagine the opposite load-change scenario in our steam heat exchanger process, where the incoming feed temperature suddenly rises instead of falls. If the controller was controlling exactly at setpoint before this upset, the final result will be an outlet temperature that settles at some point above setpoint, enough so the controller is able to pinch the steam valve far enough closed to stop any further rise in temperature.
>
> 29.5. PROPORTIONAL-ONLY OFFSET 2291
>
> Proportional-only oﬀset also occurs as a result of setpoint changes. We could easily imagine the same sort of eﬀect following an operator’s increase of setpoint for the temperature controller on the heat exchanger. After increasing the setpoint, the controller immediately increases the output signal, sending more steam to the heat exchanger. As temperature rises, though, the proportional algorithm causes the output signal to decrease. When the rate of heat energy input by the steam equals the rate of heat energy carried away from the heat exchanger by the heated fluid (a condition of energy balance), the temperature stops rising. This new equilibrium temperature will not be at setpoint, assuming the temperature was holding at setpoint prior to the human operator’s setpoint increase. The new equilibrium temperature indeed cannot ever achieve any setpoint value higher than the one it did in the past, for if the error ever returned to zero (PV = SP), the steam valve would return to its old position, which we know would be insuﬃcient to raise the temperature of the heated fluid to a new value.
>
> An example of proportional-only control in the context of electronic power supply circuits is the following opamp voltage regulator, used to stabilize voltage to a load with power supplied by an unregulated voltage source:
>
> ![[c172-031.webp|434]]
>
> In this circuit, a zener diode establishes a “reference” voltage (which may be thought of as a “setpoint” for the controlling opamp to follow). The operational amplifier acts as the proportionalonly controller, sensing voltage at the load (PV), and sending a driving output voltage to the base of the power transistor to keep load voltage constant despite changes in the supply voltage or changes in load current (both “loads” in the process-control sense of the word, since they tend to influence voltage at the load circuit without being under the control of the opamp).
>
> If everything functions properly in this voltage regulator circuit, the load’s voltage will be stable over a wide range of supply voltages and load currents. However, the load voltage cannot ever precisely equal the reference voltage established by the zener diode, even if the operational amplifier (the “controller”) is without defect. The reason for this incapacity to perfectly maintain “setpoint” is the simple fact that in order for the opamp to generate any output signal at all, there absolutely must be a diﬀerential voltage between the two input terminals for the amplifier to amplify. Operational amplifiers (ideally) generate an output voltage equal to the enormously high gain value (AV ) multiplied by the diﬀerence in input voltages (in this case, Vref −Vload). If Vload (the “process
>
> 2292 CHAPTER 29. CLOSED-LOOP CONTROL variable”) were to ever achieve equality with Vref (the “setpoint”), the operational amplifier would experience absolutely no diﬀerential input voltage to amplify, and its output signal driving the power transistor would fall to zero. Therefore, there must always exist some oﬀset between Vload and Vref (between process variable and setpoint) in order to give the amplifier some input voltage to amplify.
>
> The amount of oﬀset is ridiculously small in such a circuit, owing to the enormous gain of the operational amplifier. If we take the opamp’s transfer function to be Vout = AV (V(+) −V(−)), then we may set up an equation predicting the load voltage as a function of reference voltage (assuming a constant 0.7 volt drop between the base and emitter terminals of the transistor):
>
> ![[c172-032.webp|128]]
>
> ![[c172-033.webp|131]]
>
> ![[c172-034.webp|167]]
>
> ![[c172-035.webp|174]]
>
> ![[c172-036.webp|175]]
>
> ![[c172-037.webp|164]]
>
> If, for example, our zener diode produced a reference voltage of 5.00000 volts and the operational amplifier had an open-loop voltage gain of 250000, the load voltage would settle at a theoretical value of 4.9999772 volts: just barely below the reference voltage value. If the opamp’s open-loop voltage gain were much less – say only 100 – the load voltage would only be 4.94356 volts. This still is quite close to the reference voltage, but definitely not as close as it would be with a greater opamp gain!
>
> Clearly, then, we can minimize proportional-only oﬀset by increasing the gain of the process controller gain (i.e. decreasing its proportional band). This makes the controller more “aggressive” so it will move the control valve further for any given change in PV or SP. Thus, not as much error needs to develop between PV and SP to move the valve to any new position it needs to go. However, too much controller gain makes the control system unstable: at best it will exhibit residual oscillations after setpoint and load changes, and at worst it will oscillate out of control altogether. Extremely high gains work well to minimize oﬀset in operational amplifier circuits, only because time delays are negligible between output and input. In applications where large physical processes are being controlled (e.g. furnace temperatures, tank levels, gas pressures, etc.) rather than voltages across small electronic loads, such high controller gains would be met with debilitating oscillations.
>
> If we are limited in how much gain we can program in to the controller, how do we minimize this oﬀset? One way is for a human operator to periodically place the controller in manual mode and move the control valve just a little bit more so the PV once again reaches SP, then place the controller back
>
> 29.5. PROPORTIONAL-ONLY OFFSET 2293 into automatic mode. In essence this technique adjusts the “Bias” term of the controller equation. The disadvantage of this technique is rather obvious: it requires human intervention. What is the point of having an automation system requiring periodic human intervention to maintain setpoint?
>
> A more sophisticated method for eliminating proportional-only oﬀset is to add a diﬀerent control action to the controller: one that takes action based on the amount of error between PV and SP and the amount of time that error has existed. We call this control mode integral, or reset.
>
> 2294 CHAPTER 29. CLOSED-LOOP CONTROL

## 29.6 Integral (reset) control

> [!sec]- Read 29.6
> Imagine a liquid-level control system for a vessel, where the position of a level-sensing float sets the position of a potentiometer, which then sets the speed of a motor-actuated control valve. If the liquid level is above setpoint, the valve continually opens up; if below setpoint, the valve continually closes oﬀ:
>
> ![[c172-038.webp|476]]
>
> Unlike the proportional control system where valve position was a direct function of float position, this control system sets the speed of the motor-driven valve according to the float position. The further away from setpoint the liquid level is, the faster the valve moves open or closed. In fact, the only time the valve will ever halt its motion is when the liquid level is precisely at setpoint; otherwise, the control valve will be in constant motion.
>
> This control system does its job in a very diﬀerent manner than the all-mechanical float-based proportional control system illustrated previously. Both systems are capable of regulating liquid level inside the vessel, but they take very diﬀerent approaches to doing so. One of the most significant diﬀerences in control behavior is how the proportional system would inevitably suﬀer from oﬀset (a persistent error between PV and SP), whereas this control system actively works at all times to eliminate oﬀset. The motor-driven control valve literally does not rest until all error has been eliminated!
>
> 29.6. INTEGRAL (RESET) CONTROL 2295
>
> Instead of characterizing this control system as proportional, we call it integral4 in honor of the calculus principle (“integration”) whereby small quantities are accumulated over some span to form a total. Don’t let the word “calculus” scare you! You are probably already familiar with the concept of numerical integration even though you may have never heard of the term before.
>
> Calculus is a form of mathematics dealing with changing variables, and how rates of change relate between diﬀerent variables. When we “integrate” a variable with respect to time, what we are doing is accumulating that variable’s value as time progresses. Perhaps the simplest example of this is a vehicle odometer, accumulating the total distance traveled by the vehicle over a certain time period. This stands in contrast to a speedometer, indicating the rate of distance traveled per unit of time.
>
> Imagine a car moving along at exactly 30 miles per hour. How far will this vehicle travel after 1 hour of driving this speed? Obviously, it will travel 30 miles. Now, how far will this vehicle travel if it continues for another 2 hours at the exact same speed? Obviously, it will travel 60 more miles, for a total distance of 90 miles since it began moving. If the car’s speed is a constant, calculating total distance traveled is a simple matter of multiplying that speed by the travel time.
>
> The odometer mechanism that keeps track of the mileage traveled by the car may be thought of as integrating the speed of the car with respect to time. In essence, it is multiplying speed times time continuously to keep a running total of how far the car has gone. When the car is traveling at a high speed, the odometer “integrates” at a faster rate. When the car is traveling slowly, the odometer “integrates” slowly.
>
> If the car travels in reverse, the odometer will decrement (count down) rather than increment (count up) because it sees a negative quantity for speed5. The rate at which the odometer decrements depends on how fast the car travels in reverse. When the car is stopped (zero speed), the odometer holds its reading and neither increments nor decrements.
>
> Now let us return to the context of an automated process to see how this calculus principle works inside a process controller. Integration is provided either by a pneumatic mechanism, an electronic opamp circuit, or by a microprocessor executing a digital integration algorithm. The variable being integrated is error (the diﬀerence between PV and SP) over time. Thus the integral mode of the controller ramps the output either up or down over time in response to the amount of error existing between PV and SP, and the sign of that error. We saw this “ramping” action in the behavior of the liquid level control system using a motor-driven control valve commanded by a float-positioned potentiometer: the valve stem continuously moves so long as the liquid level deviates from setpoint. The reason for this ramping action is to increase or decrease the output as far as it is necessary in order to completely eliminate any error and force the process variable to precisely equal setpoint. Unlike proportional action, which simply moves the output an amount proportional to any change in PV or SP, integral control action never stops moving the output until all error is eliminated.
>
> ![[c172-039.webp|540]]
>
> 2296 CHAPTER 29. CLOSED-LOOP CONTROL
>
> If proportional action is defined by the error telling the output how far to move, integral action is defined by the error telling the output how fast to move. One might think of integral as being how “impatient” the controller is, with integral action constantly ramping the output as far as it needs to go in order to eliminate error. Once the error is zero (PV = SP), of course, the integral action stops ramping, leaving the controller output (valve position) at its last value just like a stopped car’s odometer holds a constant value.
>
> If we add an integral term to the controller equation, we get something that looks like this6:
>
> ![[c172-040.webp|134]]
>
> Where, m = Controller output e = Error (diﬀerence between PV and SP) Kp = Proportional gain τi = Integral time constant (minutes) t = Time b = Bias
>
> The most confusing portion of this equation for those new to calculus is the part that says “ e dt”. The integration symbol (looks like an elongated letter “S”) tells us the controller will accumulate (“sum”) multiple products of error (e) over tiny slices of time (dt). Quite literally, the controller multiplies error by time (for very short segments of time, dt) and continuously adds up all those products to contribute to the output signal which then drives the control valve (or other final control element). The integral time constant (τi) is a value set by the technician or engineer configuring the controller, proportioning this cumulative action to make it more or less aggressive over time.
>
> To see how this works in a practical sense, let’s imagine how a proportional + integral controller would respond to the scenario of a heat exchanger whose inlet temperature suddenly dropped. As we saw with proportional-only control, an inevitable oﬀset occurs between PV and SP with changes in load, because an error must develop if the controller is to generate the diﬀerent output signal value necessary to halt further change in PV. We called this eﬀect proportional-only oﬀset.
>
> Once this error develops, though, integral action begins to work. Over time, a larger and larger quantity accumulates in the integral mechanism (or register) of the controller due to the persistent error between PV and SP. That accumulated value adds to the controller’s output, driving the steam control valve further and further open. This, of course, adds heat at a faster rate to the heat exchanger, which causes the outlet temperature to rise. As the temperature re-approaches setpoint, the error becomes smaller and thus the integral action proceeds at a slower rate (like a car’s odometer incrementing at a slower rate as the car’s speed decreases). So long as the PV is below SP (the outlet temperature is still too cool), the controller will continue to integrate upwards, driving the control valve further and further open. Only when the PV rises to exactly meet SP does
>
> ![[c172-041.webp|540]]
>
> 29.6. INTEGRAL (RESET) CONTROL 2297 integral action finally rest, holding the valve at a steady position. Integral action tirelessly works to eliminate any oﬀset between PV and SP, thus neatly eliminating the oﬀset problem experienced with proportional-only control action.
>
> As with proportional action, there are (unfortunately) two completely opposite ways to specify the degree of integral action oﬀered by a controller. One way is to specify integral action in terms of minutes or minutes per repeat. A large value of “minutes” for a controller’s integral action means a less aggressive integral action over time, just as a large value for proportional band means a less aggressive proportional action. The other way to specify integral action is the inverse: how many repeats per minute, equivalent to specifying proportional action in terms of gain (large value means aggressive action). For this reason, you will sometimes see the integral term of a PID equation written diﬀerently:
>
> τi = minutes per repeat Ki = repeats per minute
>
> ![[c172-042.webp|201]]
>
> Many modern digital electronic controllers allow the user to select the unit they wish to use for integral action, just as they allow a choice between specifying proportional action as gain or as proportional band.
>
> Integral is a highly eﬀective mode of process control. In fact, some processes respond so well to integral controller action that it is possible to operate the control loop on integral action alone, without proportional. Typically, though, process controllers implement some form of proportional plus integral (“PI”) control.
>
> Just as too much proportional gain will cause a process control system to oscillate, too much integral action (i.e. an integral time constant that is too short) will also cause oscillation. If the integration happens at too fast a rate, the controller’s output will “saturate” either high or low before the process variable can make it back to setpoint. Once this happens, the only condition that will “unwind” the accumulated integral quantity is for an error to develop of the opposite sign, and remain that way long enough for a canceling quantity to accumulate. Thus, the PV must cross over the SP, guaranteeing at least another half-cycle of oscillation.
>
> A similar problem called reset windup (or integral windup) happens when external conditions make it impossible for the controller to achieve setpoint. Imagine what would happen in the heat exchanger system if the steam boiler suddenly stopped producing steam. As outlet temperature dropped, the controller’s proportional action would open up the control valve in a futile eﬀort to raise temperature. If and when steam service is restored, proportional action would just move the valve back to its original position as the process variable returned to its original value (before the boiler died). This is how a proportional-only controller would respond to a steam “outage”: nice and predictably. If the controller had integral action, however, a much worse condition would result. All the time spent with the outlet temperature below setpoint causes the controller’s integral term to “wind up” in a futile attempt to admit more steam to the heat exchanger. This accumulated quantity can only be un-done by the process variable rising above setpoint for an equal error-time product7, which means when the steam supply resumes, the temperature will rise well above setpoint
>
> ![[c172-043.webp|540]]
>
> 2298 CHAPTER 29. CLOSED-LOOP CONTROL until the integral action finally “unwinds” and brings the control valve back to a same position again.
>
> Various techniques exist to manage integral windup. Controllers may be built with limits to restrict how far the integral term can accumulate under adverse conditions. In some controllers, integral action may be turned oﬀcompletely if the error exceeds a certain value. The surest fix for integral windup is human operator intervention, by placing the controller in manual mode. This typically resets the integral accumulator to a value of zero and loads a new value into the bias term of the equation to set the valve position wherever the operator decides. Operators usually wait until the process variable has returned at or near setpoint before releasing the controller into automatic mode again.
>
> While it might appear that operator intervention is again a problem to be avoided (as it was in the case of having to correct for proportional-only oﬀset), it is noteworthy to consider that the conditions leading to integral windup usually occur only during shut-down conditions. It is customary for human operators to run the process manually anyway during a shutdown, and so the switch to manual mode is something they would do anyway and the potential problem of windup often never manifests itself.
>
> Integral control action has the unfortunate tendency to create loop oscillations (“cycling”) if the final control element exhibits hysteresis, such as the case with a “sticky” control valve. Imagine for a moment our steam-heated heat exchanger system where the steam control valve possesses excessive packing friction and therefore refuses to move until the applied air pressure changes far enough to overcome that friction, at which point the valve “jumps” to a new position and then “sticks” in that new position. If the valve happens to stick at a stem position resulting in the product temperature settling slightly below setpoint, the controller’s integral action will continually increase the output signal going to the valve in an eﬀort to correct this error (as it should). However, when that output signal has risen far enough to overcome valve friction and move the stem further open, it is very likely the stem will once again “stick” but this time do so at a position making the product temperature settle above setpoint. The controller’s integral action will then ramp downward in an eﬀort to correct this new error, but due to the valve’s friction making precise positioning impossible, the controller can never achieve setpoint and therefore it cyclically “hunts” above and below setpoint.
>
> The best solution to this “reset cycling” phenomenon, of course, is to correct the hysteresis in the final control element. Eliminating friction in the control valve will permit precise positioning and allow the controller’s integral action to achieve setpoint as designed. Since it is practically impossible to eliminate all friction from a control valve, however, other solutions to this problem exist. One of them is to program the controller to stop integrating whenever the error is less than some pre-configured value (sometimes referred to as the “integral deadband” or “reset deadband” of the controller). By activating reset control action only for significant error values, the controller ignores small errors rather than “compulsively” trying to correct for any detected error no matter how small.
>
> ![[c172-044.webp|540]]
>
> 29.7. DERIVATIVE (RATE) CONTROL 2299

## 29.7 Derivative (rate) control

> [!sec]- Read 29.7
> The final element of PID control is the “D” term, which stands for derivative. This is a calculus concept like integral, except most people consider it easier to understand. Simply put, derivative is the expression of a variable’s rate-of-change with respect to another variable. Finding the derivative of a function (diﬀerentiation) is the inverse operation of integration. With integration, we calculated accumulated value of some variable’s product with time. With derivative, we calculate the ratio of a variable’s change per unit of time. Whereas integration is fundamentally a multiplicative operation (products), diﬀerentiation always involves division (ratios).
>
> A controller with derivative (or rate) action looks at how fast the process variable changes per unit of time, and takes action proportional to that rate of change. In contrast to integral (reset) action which represents the “impatience” of the controller, derivative (rate) action represents the “caution” of the controller.
>
> If the process variable starts to change at a high rate of speed, the job of derivative action is to move the final control element in such a direction as to counteract this rapid change, and thereby moderate the speed at which the process variable changes. In simple terms, derivative action works to limit how fast the error can change.
>
> What this will do is make the controller “cautious” with regard to rapid changes in process variable. If the process variable is headed toward the setpoint value at a rapid rate, the derivative term of the equation will diminish the output signal, thus tempering the controller’s response and slowing the process variable’s approach toward setpoint. This is analogous to a truck driver preemptively applying the brakes to slow the approach to an intersection, knowing that the heavy truck doesn’t “stop on a dime.” The heavier the truck’s load, the sooner a cautious driver will apply the brakes, to avoid “overshoot” beyond the stop sign and into the intersection. For this reason, derivative control action is also called pre-act in addition to being called rate, because it acts “ahead of time” to avoid overshoot.
>
> If we modify the controller equation to incorporate diﬀerentiation, it will look something like this:
>
> ![[c172-045.webp|175]]
>
> Where, m = Controller output e = Error (diﬀerence between PV and SP) Kp = Proportional gain τi = Integral time constant (minutes) τd = Derivative time constant (minutes) t = Time b = Bias dt term of the equation expresses the rate of change of error (e) over time (t). The lower-case letter “d” symbols represent the calculus concept of diﬀerentials which may be thought of in this context as very tiny increments of the following variables. In other words, de dt refers to the ratio of a very small change in error (de) over a very small increment of time (dt). On a graph, this is interpreted as the slope of a curve at a specific point (slope being defined as rise over run).
>
> 2300 CHAPTER 29. CLOSED-LOOP CONTROL
>
> It is also possible to build a controller with proportional and derivative actions, but lacking integral action. These are most commonly used in applications prone to wind-up8, and where the elimination of oﬀset is not critical:
>
> ![[c172-046.webp|111]]
>
> Many PID controllers oﬀer the option of calculating derivative response based on rates of change for the process variable (PV) only, rather than the error (PV −SP or SP −PV). This avoids huge “spikes” in the output of the controller if ever a human operator makes a sudden change in setpoint9. The mathematical expression for such a controller would look like this10:
>
> ![[c172-047.webp|187]]
>
> Even when derivative control action is calculated on PV alone (rather than on error), it is still useful for controlling processes dominated by large lag times. The presence of derivative control action in a PID controller generally means the proportional (P) and integral (I) terms may be adjusted more aggressively than before, since derivative (D) will act to limit overshoot. In other words, the judicious presence of derivative action in a PID controller lets us “get away” with using a bit more P and I action than we ordinarily could, resulting in faster approach to setpoint with minimal overshoot.
>
> It should be mentioned that derivative mode should be used with caution. Since it acts on rates of change, derivative action will “go crazy” if it sees substantial noise in the PV signal. Even small amounts of noise possess extremely large rates of change (defined as percent PV change per minute of time) owing to the relatively high frequency of noise compared to the timescale of physical process changes.
>
> Ziegler and Nichols, the engineers who wrote the ground-breaking paper entitled “Optimum Settings for Automatic Controllers” had these words to say regarding “pre-act” control (page 762 of the November 1942 Transactions of the A.S.M.E.):
>
> The latest control eﬀect made its appearance under the trade name “Pre-Act.” On some control applications, the addition of pre-act response made such a remarkable improvement that it appeared to be in embodiment of mythical “anticipatory” controllers. On other applications it appeared to be worse than useless. Only the diﬃculty of predicting the usefulness and adjustment of this response has kept it from being more widely used.
>
> ![[c172-048.webp|540]]
>
> 29.8. SUMMARY OF PID CONTROL TERMS 2301

## 29.8 Summary of PID control terms

> [!sec]- Read 29.8
> PID control can be a confusing concept to understand. Here, a brief summary of each term within PID (P. I, and D) is presented for your learning benefit.
>
> #### 29.8.1 Proportional control mode (P)
>
> Proportional – sometimes called gain or sensitivity – is a control action reproducing changes in input as changes in output. Proportional controller action responds to present changes in input by generating immediate and commensurate changes in output. When you think of “proportional action” (P), think prompt: this control action works immediately (never too soon or too late) to match changes in the input signal.
>
> Mathematically defined, proportional action is the ratio of output change to input change. This may be expressed as a quotient of diﬀerences, or as a derivative (a rate of change, using calculus notation):
>
> Gain value = ∆Output
>
> ∆Input dInput = dm
>
> Gain value = dOutput
>
> For example, if the PV input of a proportional-only process controller with a gain of 2 suddenly changes (“steps”) by 5 percent, and the output will immediately jump by 10 percent (∆Output = Gain × ∆Input). The direction of this output jump in relation to the direction of the input jump depends on whether the controller is configured for direct or reverse action.
>
> A legacy term used to express this same concept is proportional band: the mathematical reciprocal of gain. “Proportional band” is defined as the amount of input change necessary to evoke fullscale (100%) output change in a proportional controller. Incidentally, it is always expressed as a percentage, never as fraction or as a per unit value:
>
> Proportional Band value = ∆Input ∆Output
>
> Proportional Band value = dInput dOutput = de
>
> Using the same example of a proportional controller exhibiting an output “step” of 10% in response to a PV “step” of 5%, the proportional band would be 50%: the reciprocal of its gain ( 1
>
> 2 = 50%). Another way of saying this is that a 50% input “step” would be required to change the output of this controller by a full 100%, since its gain is set to a value of 2.
>
> 2302 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.8.2 Integral control mode (I)
>
> Integral – sometimes called reset or floating control – is a control action causing the output signal to change over time at a rate proportional to the amount of error (the diﬀerence between PV and SP values). Integral controller action responds to error accumulated over time, ramping the output signal are far as it needs to go to completely eliminate error. If proportional (P) action tells the output how far to move when an error appears, integral (I) action tells the output how fast to move when an error appears. If proportional (P) action acts on the present, integral (I) action acts on the past. Thus, how far the output signal gets driven by integral action depends on the history of the error over time: how much error existed, and for how long. When you think of “integral action” (I), think impatience: this control action drives the output further and further the longer PV fails to match SP.
>
> Mathematically defined, integral action is the ratio of output velocity to input error:
>
> Integral value (repeats per minute) = Output velocity
>
> Input error
>
> Integral value (repeats per minute) = e An alternate way to express integral action is to use the reciprocal unit of “minutes per repeat.” If we define integral action in these terms, the defining equations must be reciprocated:
>
> Integral time constant (minutes per repeat) = τi = Input error Output velocity
>
> Integral time constant (minutes per repeat) = τi = e dt For example, if an error of 5% appears between PV and SP on an integral-only process controller with an integral value of 3 repeats per minute (i.e. an integral time constant of 0.333 minutes per repeat), the output will begin ramping at a rate of 15% per minute ( dm dt = Integral value × e, or dm dt = e τi ). In most PI and PID controllers, integral response is also multiplied by proportional gain, so the same conditions applied to a PI controller that happened to also have a gain of 2 would result in an output ramping rate of 30% per minute ( dm dt = Gain value × Integral value × e, or dm dt = Gain value × e τi ). The direction of this ramping in relation to the direction (sign) of the error depends on whether the controller is configured for direct or reverse action.
>
> 29.9. P, I, AND D RESPONSES GRAPHED 2303
>
> #### 29.8.3 Derivative control mode (D)
>
> Derivative – sometimes called rate or pre-act – is a control action causing the output signal to be oﬀset by an amount proportional to the rate at which the input is changing. Derivative controller action responds to how quickly the input changes over time, biasing the output signal commensurate with that rate of input change. If proportional (P) action tells the output how far to move when an error appears, derivative (D) action tells the output how far to move when the input ramps. If proportional (P) action acts on the present and integral (I) action acts on the past, derivative (D) action acts on the future: it eﬀectively “anticipates” overshoot by tempering the output response according to how fast the process variable is rising or falling. When you think of “derivative action” (D), think discretion: this control action is cautious and prudent, working against change.
>
> Mathematically defined, derivative action is the ratio of output oﬀset to input velocity:
>
> Derivative time constant (minutes) = τd = Output oﬀset
>
> Input velocity
>
> Derivative time constant (minutes) = τd = ∆Output de dt For example, if the PV signal begins to ramp at a rate of 5% per minute on a process controller with a derivative time constant of 4 minutes, the output will immediately become oﬀset by 20% (∆Output = Derivative value × de dt ). In most PD and PID controllers, derivative response is also multiplied by proportional gain, so the same conditions applied to a PD controller that happened to also have a gain of 2 would result in an immediate oﬀset of 40% (∆Output = Gain value × Derivative value × de dt ). The direction (sign) of this oﬀset in relation to the direction of the input ramping depends on whether the controller is configured for direct or reverse action.

## 29.9 P, I, and D responses graphed

> [!sec]- Read 29.9
> A very helpful method for understanding the operation of proportional, integral, and derivative control terms is to analyze their respective responses to the same input conditions over time. This section is divided into subsections showing P, I, and D responses for several diﬀerent input conditions, in the form of graphs. In each graph, the controller is assumed to be direct-acting (i.e. an increase in process variable results in an increase in output).
>
> It should be noted that these graphic illustrations are all qualitative, not quantitative. There is too little information given in each case to plot exact responses. The illustrations of P, I, and D actions focus only on the shapes of the responses, not their exact numerical values.
>
> In order to quantitatively predict PID controller responses, one would have to know the values of all PID settings, as well as the original starting value of the output before an input change occurred and a time index of when the change(s) occurred.
>
> 2304 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.9.1 Responses to a single step-change
>
> ![[c172-049.webp|413]]
>
> Proportional action directly mimics the shape of the input change (a step). Integral action ramps at a rate proportional to the magnitude of the input step. Since the input step holds a constant value, the integral action ramps at a constant rate (a constant slope). Derivative action interprets the step as an infinite rate of change, and so generates a “spike11” driving the output to saturation.
>
> When combined into one PID output, the three actions produce this response:
>
> ![[c172-050.webp|413]]
>
> ![[c172-051.webp|540]]
>
> 29.9. P, I, AND D RESPONSES GRAPHED 2305
>
> #### 29.9.2 Responses to a momentary step-and-return
>
> ![[c172-052.webp|413]]
>
> Proportional action directly mimics the shape of the input change (an up-and-down step). Integral action ramps at a rate proportional to the magnitude of the input step, for as long as the PV is unequal to the SP. Once PV = SP again, integral action stops ramping and simply holds the last value12. Derivative action interprets both steps as infinite rates of change, and so generates “spikes13” at the leading and at the trailing edges of the step. Note how the leading (rising) edge causes derivative action to saturate high, while the trailing (falling) edge causes it to saturate low.
>
> ![[c172-053.webp|540]]
>
> 2306 CHAPTER 29. CLOSED-LOOP CONTROL
>
> When combined into one PID output, the three actions produce this response:
>
> ![[c172-054.webp|413]]
>
> 29.9. P, I, AND D RESPONSES GRAPHED 2307
>
> #### 29.9.3 Responses to two momentary steps-and-returns
>
> ![[c172-055.webp|413]]
>
> Proportional action directly mimics the shape of all input changes. Integral action ramps at a rate proportional to the magnitude of the input step, for as long as the PV is unequal to the SP. Once PV = SP again, integral action stops ramping and simply holds the last value. Derivative action interprets each step as an infinite rate of change, and so generates a “spike” at the leading and at the trailing edges of each step. Note how a leading (rising) edge causes derivative action to saturate high, while a trailing (falling) edge causes it to saturate low.
>
> When combined into one PID output, the three actions produce this response:
>
> ![[c172-056.webp|413]]
>
> 2308 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.9.4 Responses to a ramp-and-hold
>
> ![[c172-057.webp|413]]
>
> Proportional action directly mimics the ramp-and-hold shape of the input. Integral action ramps slowly at first (when the error is small) but increases ramping rate as error increases. When error stabilizes, integral rate likewise stabilizes. Derivative action oﬀsets the output according to the input’s ramping rate.
>
> When combined into one PID output, the three actions produce this response:
>
> ![[c172-058.webp|413]]
>
> 29.9. P, I, AND D RESPONSES GRAPHED 2309
>
> #### 29.9.5 Responses to an up-and-down ramp
>
> ![[c172-059.webp|413]]
>
> Proportional action directly mimics the up-and-down ramp shape of the input. Integral action ramps slowly at first (when the error is small) but increases ramping rate as error increases, then ramps slower as error decreases back to zero. Once PV = SP again, integral action stops ramping and simply holds the last value. Derivative action oﬀsets the output according to the input’s ramping rate: first positive then negative.
>
> When combined into one PID output, the three actions produce this response:
>
> ![[c172-060.webp|413]]
>
> 2310 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.9.6 Responses to a multi-slope ramp
>
> ![[c172-061.webp|413]]
>
> Proportional action directly mimics the ramp shape of the input. Integral action ramps slowly at first (when the error is small) but increases ramping rate as error increases, then accelerates its increase as the PV ramps even steeper. Once PV = SP again, integral action stops ramping and simply holds the last value. Derivative action oﬀsets the output according to the input’s ramping rate: first positive, then more positive, then it spikes negative when the PV suddenly returns to SP.
>
> When combined into one PID output, the three actions produce this response:
>
> ![[c172-062.webp|413]]
>
> 29.9. P, I, AND D RESPONSES GRAPHED 2311
>
> #### 29.9.7 Responses to a multiple ramps and steps
>
> ![[c172-063.webp|413]]
>
> Proportional action directly mimics the ramp-and-step shape of the input. Integral action ramps slowly at first (when the error is small) but increases ramping rate as error increases. Which each higher ramp-and-step in PV, integral action winds up at an ever-increasing rate. Since PV never equals SP again, integral action never stops ramping upward. Derivative action steps with each ramp of the PV.
>
> When combined into one PID output, the three actions produce this response:
>
> ![[c172-064.webp|413]]
>
> 2312 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.9.8 Responses to a sine wavelet
>
> ![[c172-065.webp|413]]
>
> As always, proportional action directly mimics the shape of the input. The 90o phase shift seen in the integral and derivative responses, compared to the PV wavelet, is no accident or coincidence. The derivative of a sinusoidal function is always a cosine function, which is mathematically identical to a sine function with the angle advanced by 90o:
>
> d dx(sin x) = cos x = sin(x + 90o)
>
> Conversely, the integral of a sine function is always a negative cosine function14, which is mathematically identical to a sine function with the angle retarded by 90o:
>
> sin x dx = −cos x = sin(x −90o)
>
> In summary, the derivative operation always adds a positive (leading) phase shift to a sinusoidal input waveform, while the integral operation always adds a negative (lagging) phase shift to a sinusoidal input waveform.
>
> ![[c172-066.webp|539]]
>
> 29.9. P, I, AND D RESPONSES GRAPHED 2313
>
> When combined into one PID output, these particular integral and derivative actions mostly cancel, since they happen to be sinusoidal wavelets of equal amplitude and opposite phase. Thus, the only way that the final (PID) output diﬀers from proportional-only action in this particular case is the “steps” caused by derivative action responding to the input’s sudden rise at the beginning and end of the wavelet:
>
> ![[c172-067.webp|413]]
>
> If the I and D tuning parameters were such that the integral and derivative responses were not equal in amplitude, their eﬀects would not completely cancel. Rather, the resultant of P, I, and D actions would be a sine wavelet having a phase shift somewhere between −90o and +90o exclusive, depending on the relative strengths of the P, I, and D actions.
>
> The 90 degree phase shifts associated with the integral and derivative operations are useful to understand when tuning PID controllers. If one is familiar with these phase shift relationships, it is relatively easy to analyze the response of a PID controller to a sinusoidal input (such as when a process oscillates following a sudden load or setpoint change) to determine if the controller’s response is dominated by any one of the three actions. This may be helpful in “de-tuning” an over-tuned (overly aggressive) PID controller, if an excess of P, I, or D action may be identified from a phase comparison of PV and output waveforms.
>
> 2314 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.9.9 Note to students regarding quantitative graphing
>
> A common exercise for students learning the function of PID controllers is to practice graphing a controller’s output given input (PV and SP) conditions, either qualitatively or quantitatively. This can be a frustrating experience for some students, as they struggle to accurately combine the eﬀects of P, I, and/or D responses into a single output trend. Here, I will present a way to ease the pain.
>
> Suppose for example you were tasked with graphing the response of a PD (proportional + derivative) controller to the following PV and SP inputs over time. You are told the controller has a gain of 1, a derivative time constant of 0.3 minutes, and is reverse-acting:
>
> ![[c172-068.webp|417]]
>
> 29.9. P, I, AND D RESPONSES GRAPHED 2315
>
> My first recommendation is to qualitatively sketch the individual P and D responses. Simply draw two diﬀerent trends, each one right above or below the given PV/SP trends, showing the shapes of each response over time. You might even find it easier to do if you re-draw the original PV and SP trends on a piece of non-graph paper with the qualitative P and D trends also sketched on the same piece of non-graph paper. The purpose of the qualitative sketches is to separate the task of determining shapes from the task of determining numerical values, in order to simplify the process.
>
> After sketching the separate P and D trends, label each one of the “features” (changes either up or down) in these qualitative trends. This will allow you to more easily combine the eﬀects into one output trend later:
>
> ![[c172-069.webp|382]]
>
> ![[c172-070.webp|434]]
>
> ![[c172-071.webp|434]]
>
> 2316 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Now, you may qualitatively sketch an output trend combining each of these “features” into one graph. Be sure to label each ramp or step originating with the separate P or D trends, so you know where each “feature” of the combined output graph originates from:
>
> ![[c172-072.webp|382]]
>
> ![[c172-073.webp|434]]
>
> ![[c172-074.webp|434]]
>
> ![[c172-075.webp|382]]
>
> Once the general shape of the output has been qualitatively determined, you may go back to the separate P and D trends to calculate numerical values for each of the labeled “features.”
>
> Note that each of the PV ramps is 15% in height, over a time of 15 seconds (one-quarter of a minute). With a controller gain of 1, the proportional response to each of these ramps will also be a ramp that is 15% in height.
>
> Taking our given derivative time constant of 0.3 minutes and multiplying that by the PV’s rate-of-change ( dPV dt ) during each of its ramping periods (15% per one-quarter minute, or 60% per minute) yields a derivative response of 18% during each of the ramping periods. Thus, each derivative response “step” will be 18% in height.
>
> 29.9. P, I, AND D RESPONSES GRAPHED 2317
>
> Going back to the qualitative sketches of P and D actions, and to the combined (qualitative) output sketch, we may apply the calculated values of 15% for each proportional ramp and 18% for each derivative step to the labeled “features.” We may also label the starting value of the output trend as given in the original problem (35%), to calculate actual output values at diﬀerent points in time. Calculating output values at specific points in the graph becomes as easy as cumulatively adding and subtracting the P and D “feature” values to the starting output value:
>
> ![[c172-076.webp|382]]
>
> ![[c172-077.webp|434]]
>
> ![[c172-078.webp|434]]
>
> 2318 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Now that we know the output values at all the critical points, we may quantitatively sketch the output trend on the original graph:
>
> ![[c172-079.webp|417]]
>
> #### 29.10 Diﬀerent PID equations
>
> For better or worse, there are no fewer than three diﬀerent forms of PID equations implemented in modern PID controllers: the parallel, ideal, and series. Some controllers oﬀer the choice of more than one equation, while others implement just one. It should be noted that more variations of PID equation exist than these three, but that these are the three major variations.
>
> 29.10. DIFFERENT PID EQUATIONS 2319
>
> #### 29.10.1 Parallel PID equation
>
> The equation used to describe PID control so far in this chapter is the simplest form, sometimes called the parallel equation, because each action (P, I, and D) occurs in separate terms of the equation, with the combined eﬀect being a simple sum:
>
> ![[c172-080.webp|153]]
>
> dt + b Parallel PID equation
>
> In the parallel equation, each action parameter (Kp, τi, τd) is independent of the others. At first, this may seem to be an advantage, for it means each adjustment made to the controller should only aﬀect one aspect of its action. However, there are times when it is better to have the gain parameter aﬀect all three control actions (P, I, and D)15.
>
> We may show the independence of the three actions mathematically, by breaking the equation up into three diﬀerent parts, each one describing its contribution to the output (∆m):
>
> ∆m = Kp∆e Proportional action e dt Integral action dt Derivative action
>
> ![[c172-081.webp|62]]
>
> As you can see, the three portions of this PID equation are completely separate, with each tuning parameter (Kp, τi, and τd) acting independently within its own term of the equation.
>
> ![[c172-082.webp|540]]
>
> 2320 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.10.2 Ideal PID equation
>
> An alternate version of the PID equation designed such that the gain (Kp) aﬀects all three actions is called the Ideal or ISA equation:
>
> ![[c172-083.webp|98]]
>
> ![[c172-084.webp|55]]
>
> e + 1
>
> + b Ideal or ISA PID equation
>
> Here, the gain constant (Kp) is distributed to all terms within the parentheses, equally aﬀecting all three control actions. Increasing Kp in this style of PID controller makes the P, the I, and the D actions equally more aggressive.
>
> We may show this mathematically, by breaking the “ideal” equation up into three diﬀerent parts, each one describing its contribution to the output (∆m):
>
> ∆m = Kp∆e Proportional action e dt Integral action dt Derivative action
>
> ![[c172-085.webp|79]]
>
> As you can see, all three portions of this PID equation are influenced by the gain (Kp) owing to algebraic distribution, but the integral and derivative tuning parameters (τi and τd) act independently within their own terms of the equation.
>
> 29.10. DIFFERENT PID EQUATIONS 2321
>
> #### 29.10.3 Series PID equation
>
> A third version, with origins in the peculiarities of pneumatic controller mechanisms and analog electronic circuits, is called the Series or Interacting equation:
>
> ![[c172-086.webp|106]]
>
> ![[c172-087.webp|95]]
>
> e + 1
>
> + b Series or Interacting PID equation
>
> Here, the gain constant (Kp) aﬀects all three actions (P, I, and D) just as with the “ideal” equation. The diﬀerence, though, is the fact that both the integral and derivative constants have an eﬀect on proportional action as well! That is to say, adjusting either τi or τd does not merely adjust those actions, but also influences the aggressiveness of proportional action16.
>
> We may show this mathematically, by breaking the “series” equation up into three diﬀerent parts, each one describing its contribution to the output (∆m):
>
> ![[c172-088.webp|110]]
>
> ∆e Proportional action e dt Integral action dt Derivative action
>
> ![[c172-089.webp|79]]
>
> As you can see, all three portions of this PID equation are influenced by the gain (Kp) owing to algebraic distribution. However, the proportional term is also aﬀected by the values of the integral and derivative tuning parameters (τi and τd). Therefore, adjusting τi aﬀects both the I and P actions, adjusting τd aﬀects both the D and P actions, and adjusting Kp aﬀects all three actions.
>
> This “interacting” equation is an artifact of certain pneumatic and electronic controller designs. Back when these were the dominant technologies, and PID controllers were modularly designed such that integral and derivative actions were separate hardware modules included in a controller at additional cost beyond proportional-only action, the easiest way to implement the integral and derivative actions was in a way that just happened to have an interactive eﬀect on controller gain. In other words, this odd equation form was a sort of compromise made for the purpose of simplifying the physical design of the controller.
>
> Interestingly enough, many digital PID controllers are programmed to implement the “interacting” PID equation even though it is no longer an artifact of controller hardware. The rationale for this programming is to have the digital controller behave identically to the legacy analog electronic or pneumatic controller it is replacing. This way, the proven tuning parameters of the old controller may be plugged into the new digital controller, yielding the same results. In essence, this is a form of “backward compatibility” between digital PID control and analog (electronic or pneumatic) PID control.
>
> ![[c172-090.webp|539]]
>
> 2322 CHAPTER 29. CLOSED-LOOP CONTROL

## 29.11 Pneumatic PID controllers

> [!sec]- Read 29.11
> A pneumatic controller receives a process variable (PV) signal as a variable air pressure, compares that signal against a desired setpoint (SP) value, and then mechanically generates another air pressure signal as the output, driving a final control element.
>
> Throughout this section I will make reference to a pneumatic controller mechanism of my own design. This mechanism does not directly correspond to any particular manufacturer or model of pneumatic controller, but shares characteristics common to many. This design is shown here for the purpose of illustrating the development of P, I, and D control actions in as simple a context as possible.
>
> 29.11. PNEUMATIC PID CONTROLLERS 2323
>
> #### 29.11.1 Proportional control action
>
> Many pneumatic PID controllers use the force-balance principle. One or more input signals (in the form of pneumatic pressures) exert a force on a beam by acting through diaphragms, bellows, and/or bourdon tubes, which is then counter-acted by the force exerted on the same beam by an output air pressure acting through a diaphragm, bellows, or bourdon tube. The self-balancing mechanical system “tries” to keep the beam motionless through an exact balancing of forces, the beam’s position precisely detected by a nozzle/baﬄe mechanism:
>
> ![[c172-091.webp|481]]
>
> The action of this particular controller is direct, since an increase in process variable signal (pressure) results in an increase in output signal (pressure). Increasing process variable (PV) pressure attempts to push the right-hand end of the beam up, causing the baﬄe to approach the nozzle. This blockage of the nozzle causes the nozzle’s pneumatic backpressure to increase, thus increasing the amount of force applied by the output feedback bellows on the left-hand end of the beam and returning the flapper (very nearly) to its original position. If we wished to reverse the controller’s action, all we would need to do is swap the pneumatic signal connections between the input bellows, so that the PV pressure was applied to the upper bellows and the SP pressure to the lower bellows.
>
> Any factor influencing the ratio of input pressure(s) to output pressure may be exploited as a gain (proportional band) adjustment in this mechanism. Changing bellows area (either both the PV and SP bellows equally, or the output bellows by itself) would influence this ratio, as would a change in output bellows position (such that it pressed against the beam at some diﬀerence distance
>
> 2324 CHAPTER 29. CLOSED-LOOP CONTROL from the fulcrum point). Moving the fulcrum left or right is also an option for gain control, and in fact is usually the most convenient to engineer.
>
> In this illustration the fulcrum is shown moved to two diﬀerent positions, to eﬀect a change in gain:
>
> ![[c172-092.webp|523]]
>
> Moving the fulcrum closer to the output bellows places that bellows at a mechanical disadvantage for generating torque (leverage) on the beam. This means any given change in input (PV or SP) force is more diﬃcult for the output bellows to counterbalance. The output pressure, therefore, must change to a greater degree in order for this force-balance mechanism to achieve balance. A greater change in output pressure for a given change in input pressure is the definition of a gain increase.
>
> Conversely, moving the fulcrum farther away from the output bellows increases that bellows’ mechanical advantage. This additional leverage makes it easier for the output bellows to counteract changes in input force, resulting in less output pressure change required to balance any given input pressure change. A lesser change in output pressure for a given change in input pressure is characteristic of a gain decrease.
>
> 29.11. PNEUMATIC PID CONTROLLERS 2325
>
> Some pneumatic controllers employ the motion-balance principle instead of the force-balance principle in their operation. In contrast to a force-balance system where opposing forces cancel each other to restrain motion of the mechanism, a motion-balance system freely moves as the signal pressures traverse their working ranges. A simple motion-balance proportional controller design appears here:
>
> ![[c172-093.webp|328]]
>
> ![[c172-094.webp|109]]
>
> As the process variable signal increases, the right-hand end of the lever is forced up. This motion draws the lever away from the nozzle, resulting in decreased nozzle backpressure. The decreased backpressure causes the output bellows to collapse17, moving the left-hand end of the lever down and returning the nozzle/lever gap to (approximately) where it was before the PV signal change. This behavior identifies this controller as reverse-acting. If direct action were desired, all we would need to do is swap the process variable and setpoint input pressure connections.
>
> Unlike the force-balance controller mechanism where the lever is maintained in an essentially stationary position by equal and opposite forces, the lever in this motion-balance system is free to tilt. In fact, tilting is precisely how a (nearly) constant nozzle gap is maintained: as one end of the lever moves (either up or down), the other end moves in the opposite direction to keep the nozzle/lever gap constant in the middle.
>
> ![[c172-095.webp|540]]
>
> 2326 CHAPTER 29. CLOSED-LOOP CONTROL
>
> The gain of such a mechanism may be changed by moving the position of the nozzle along the lever’s length. However, it must be understood that this position change will have the opposite eﬀect on gain compared with the fulcrum position change described for the force-balance mechanism. Here in the motion-balance system, it is the relative travel of each bellows that matters for gain, not the relative leverage (torque):
>
> ![[c172-096.webp|428]]
>
> With the nozzle positioned closer to the output bellows, that bellows need not stretch or collapse as much in order to maintain the nozzle gap constant even with a large motion at the input (righthand) end of the lever. The output pressure in this case will change only slightly for large changes in PV or SP pressures: characteristic of a low gain.
>
> Moving the nozzle closer to the input (PV and SP) bellows gives those bellows more influence over the nozzle/lever gap. The output bellows must expand and contract quite a bit more than the input bellows in order to maintain a constant nozzle gap for any motion at the input side. This requires a greater change in output pressure for a given change in input pressure: the definition of increased gain.
>
> 29.11. PNEUMATIC PID CONTROLLERS 2327
>
> #### 29.11.2 Automatic and manual modes
>
> A more practical pneumatic proportional controller mechanism is shown in the next illustration, complete with setpoint and bias adjustments, and a manual control mode:
>
> ![[c172-097.webp|491]]
>
> “Bumpless” transfer between automatic and manual modes is a very important feature for any loop controller because it allows human operators to change the mode of the controller without introducing an unnecessary disturbance to the process being controlled. Without provision for bumpless transfer, the output signal of the controller may suddenly change whenever the mode is switched between automatic and manual. This sudden signal change will cause the final control element to suddenly “step” to some new level of eﬀect on the process.
>
> In this particular pneumatic controller, bumpless auto/manual transfer is accomplished by the operator paying attention to the balance indicator revealing any air pressure diﬀerence between the output bellows and the output adjust pressure regulator. When in automatic mode, a switch to manual mode involves adjusting the output regulator until the balance indicator registers zero pressure diﬀerence, then switching the transfer valve to the “manual” position. The controller output is then at the direct command of the output adjust pressure regulator, and will not respond
>
> 2328 CHAPTER 29. CLOSED-LOOP CONTROL to changes in either PV or SP. “Bumplessly” switching back to automatic mode requires that the setpoint pressure regulator be adjusted until the balance indicator once again registers zero pressure diﬀerence, then switching the transfer valve to the “auto” position. The controller output will once again respond to changes in PV and SP.
>
> A photograph showing a Foxboro model 43AP pneumatic controller manual/auto transfer switch and balance indicator appears here:
>
> ![[c172-098.webp|360]]
>
> The metal ball within the curved plastic tube indicates equal pressures between automatic and manual modes when centered in the tube. To achieve bumpless transfer between automatic and manual modes, one must never switch the auto/manual valve unless that ball is centered. To center the ball while in automatic mode, the manual output pressure must be adjusted to achieve balance with the automatic-mode output pressure. To center the ball while in manual mode, the automaticmode output pressure must be adjusted to achieve balance with the manual-mode output pressure – a condition attained by adjusting the setpoint knob.
>
> 29.11. PNEUMATIC PID CONTROLLERS 2329
>
> #### 29.11.3 Derivative control action
>
> Derivative (rate) control action is relatively easy to add to this pneumatic controller mechanism. All we need to do is place a restrictor valve between the nozzle tube and the output feedback bellows, causing the bellows to delay filling or emptying its air pressure over time:
>
> ![[c172-099.webp|491]]
>
> If any sudden change occurs in PV or SP, the output pressure will saturate before the output bellows has the opportunity to equalize in pressure with the output signal tube. Thus, the output pressure “spikes” with any sudden “step change” in input: exactly what we would expect with derivative control action.
>
> If either the PV or the SP ramps over time, the output signal will ramp in direct proportion (proportional action), but there will also be an added oﬀset of pressure at the output signal in order to keep air flowing either in or out of the output bellows at a constant rate to generate the force necessary to balance the changing input signal. Thus, derivative action causes the output pressure to shift either up or down (depending on the direction of input change) more than it would with just proportional action alone in response to a ramping input: exactly what we would expect from a controller with both proportional and derivative control actions.
>
> 2330 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.11.4 Integral control action
>
> Adding integral action to our hypothetical pneumatic controller mechanism requires the placement of a second bellows (a “reset” bellows) opposite the output feedback bellows, and another restrictor valve to the mechanism18:
>
> ![[c172-100.webp|491]]
>
> This second bellows takes air pressure from the output line and translates it into force that opposes the original feedback bellows. At first, this may seem counter-productive, for it nullifies the ability of this mechanism to continuously balance the force generated by the PV and SP bellows. Indeed, it would render the force-balance system completely ineﬀectual if this new “reset” bellows were allowed to inflate and deflate with no time lag. However, with a time lag provided by the
>
> ![[c172-101.webp|540]]
>
> 29.11. PNEUMATIC PID CONTROLLERS 2331 restriction of the integral adjustment valve and the volume of the bellows (a sort of pneumatic “RC time constant”), the nullifying force of this bellows becomes delayed over time. As this bellows slowly fills (or empties) with pressurized air from the nozzle, the change in force on the beam causes the regular output bellows to have to “stay ahead” of the reset bellows action by constantly filling (or emptying) at some rate over time.
>
> To better understand this integrating action, let us perform a “thought experiment” on a simplified version of the controller. The following mechanism has been stripped of all unnecessary complexity so that we may focus on just the proportional and integral actions. Here, we envision the PV and SP air pressure signals diﬀering by 3 PSI, causing the force-balance mechanism to instantly respond with a 3 PSI output pressure to the feedback bellows (assuming a central fulcrum location, giving a controller gain of 1). The reset (integral) valve has been completely shut oﬀat the start of this thought experiment:
>
> ![[c172-102.webp|378]]
>
> With 0 PSI of air pressure in the reset bellows, it is as though the reset bellows does not exist at all. The mechanism is a simple proportional-only pneumatic controller.
>
> Now, imagine opening up the reset valve just a little bit, so that the output air pressure of 3 PSI begins to slowly fill the reset bellows. As the reset bellows fills with pressurized air, it begins to push down on the left-hand end of the force beam. This forces the baﬄe closer to the nozzle, causing the output pressure to rise. The regular output bellows has no restrictor valve to impede its filling, and so it immediately applies more upward force on the beam with the rising output pressure. With this greater output pressure, the reset bellows has an even greater “final” pressure to achieve, and so its rate of filling continues.
>
> 2332 CHAPTER 29. CLOSED-LOOP CONTROL
>
> The result of these two bellows’ opposing forces (one instantaneous, one time-delayed) is that the lower bellows’ pressure must always lead 3 PSI ahead of the upper bellows’ pressure in order to maintain a pressure diﬀerence of 3 PSI necessary to balance force with the PV and SP bellows (whose pressures diﬀer by 3 PSI). This creates a constant 3 PSI diﬀerential pressure across the reset restriction valve, resulting in a constant flow of air into the reset bellows at a rate determined by that pressure drop and the opening of the restrictor valve. Eventually this will cause the output pressure to saturate at maximum, but until then the practical importance of this rising pressure action is that the mechanism now exhibits integral control response to the constant error between PV and SP:
>
> ![[c172-103.webp|392]]
>
> The greater the diﬀerence in pressures between PV and SP (i.e. the greater the error), the more pressure drop will develop across the reset restriction valve, causing the reset bellows to fill (or empty, depending on the sign of the error) with compressed air at a faster rate19, causing the output pressure to change at a faster rate. Thus, we see in this mechanism the defining nature of integral control action: that the magnitude of the error determines the velocity of the output signal (its rate of change over time, or dm dt ). The rate of integration may be finely adjusted by changing the opening of the restrictor valve, or adjusted in large steps by connecting capacity tanks to the reset bellows to greatly increase its eﬀective volume.
>
> ![[c172-104.webp|540]]
>
> 29.11. PNEUMATIC PID CONTROLLERS 2333
>
> #### 29.11.5 Fisher MultiTrol
>
> Front (left) and rear (right) photographs of a real pneumatic controller (a Fisher “MultiTrol” unit) appear here:
>
> ![[c172-105.webp|225]]
>
> ![[c172-106.webp|225]]
>
> The mechanism is remarkably similar to the one used throughout the explanatory discussion, with the important distinction of being motion-balance instead of force balance. Proportional and integral control modes are implemented through the actions of four brass bellows pushing as opposing pairs at either end of a beam:
>
> ![[c172-107.webp|360]]
>
> The nozzle may be seen facing down at the middle of the beam, with the center of the beam acting as a baﬄe. Setpoint control is achieved by moving the position of the nozzle up and down with respect to the beam. A setpoint dial (labeled “Increase Output Pressure”) turns a cam which moves the nozzle closer to or farther away from the beam. This being a motion-balance system, an oﬀset in nozzle position equates to a biasing of the output signal, causing the controller to seek a new process variable value.
>
> 2334 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Instead of altering the position of a fulcrum to alter the gain (proportional band) of this controller, gain control is eﬀected through the use of a “pressure divider” valve proportioning the amount of output air pressure sent to the feedback bellows. Integral rate control is implemented exactly the same way as in the hypothetical controller mechanism illustrated in the discussion: by adjusting a valve restricting air flow to and from the reset bellows. Both valves are actuated by rotary knobs with calibrated scales. The reset knob is actually calibrated in units of minutes per repeat, while the proportional band knob is labeled with a scale of arbitrary numbers:
>
> ![[c172-108.webp|225]]
>
> ![[c172-109.webp|225]]
>
> Selection of direct versus reverse action is accomplished in the same way as selection between proportional and snap-action (on-oﬀ) control: by movable manifolds re-directing air pressure signals to diﬀerent bellows in the mechanism. The direct/reverse manifold appears in the left-hand photograph (the letter “D” stands for direct action) while the proportional/snap manifold appears in the right-hand photograph (the letter “P” stands for proportional control):
>
> ![[c172-110.webp|225]]
>
> ![[c172-111.webp|225]]
>
> 29.11. PNEUMATIC PID CONTROLLERS 2335
>
> Either setting is made by removing the screw holding the manifold plate to the controller body, rotating the plate one-quarter turn, and re-attaching. The following photograph shows one of the manifold plates removed and turned upside-down for inspection of the air passages:
>
> ![[c172-112.webp|270]]
>
> The two quarter-circumference slots seen in the manifold plate connect adjacent air ports together. Rotating the plate 90 degrees connects the four air ports together as two diﬀerent pairs.
>
> 2336 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.11.6 Foxboro model 43AP
>
> The Fisher MultiTrol pneumatic controller is a very simple device, intended for field-mounting near the pneumatic transmitter and control valve to form a control loop for non-precision applications. A more sophisticated field-mounted pneumatic controller is the Foxboro model 43AP, sporting actual PV and SP indicating pointers, plus more precise tuning controls. The following photographs show one of these controllers, with the access door closed (left) and open (right):
>
> ![[c172-113.webp|179]]
>
> ![[c172-114.webp|179]]
>
> At the heart of this controller is a motion-balance “pneumatic control unit” mechanism. A dial for setting proportional band (and direct/reverse action) appears on the front of the mechanism:
>
> ![[c172-115.webp|191]]
>
> ![[c172-116.webp|271]]
>
> 29.11. PNEUMATIC PID CONTROLLERS 2337
>
> Note the simple way in which direct and reverse actions are described on this dial: either increasing measurement, decreasing output (reverse action) or increasing measurement, increasing output (direct action).
>
> 2338 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.11.7 Foxboro model 130
>
> Foxboro also manufactured panel-mounted pneumatic controllers, the model 130 series, for largerscale applications where multiple controllers needed to be located in one compact space. A bank of four Foxboro model 130 pneumatic controllers appears in the next photograph:
>
> ![[c172-117.webp|360]]
>
> Each controller may be partially removed (slid out) from its slot in the rack, the P, I, and D settings adjustable on the left side panel with a screwdriver:
>
> ![[c172-118.webp|179]]
>
> ![[c172-119.webp|179]]
>
> 29.11. PNEUMATIC PID CONTROLLERS 2339
>
> With the side panel removed, the entire mechanism is open to viewing:
>
> ![[c172-120.webp|360]]
>
> The heart of the model 130 controller is a four-bellows force-balance mechanism, identical in principle to the hypothetical force-balance PID controller mechanism used throughout the explanatory discussion. Instead of the four bellows acting against a straight beam, however, these bellows push against a circular disk:
>
> ![[c172-121.webp|225]]
>
> ![[c172-122.webp|225]]
>
> 2340 CHAPTER 29. CLOSED-LOOP CONTROL
>
> A nozzle (shown in the next photograph) detects if the disk is out of position (unbalanced), sending a back-pressure signal to an amplifying relay which then drives the feedback bellows:
>
> ![[c172-123.webp|180]]
>
> The disk rocks along an axis established by a movable bar. As this bar is rotated at diﬀerent angles relative to the face of the disk, the fulcrum shifts with respect to the four bellows, providing a simple and eﬀective gain adjustment:
>
> ![[c172-124.webp|202]]
>
> ![[c172-125.webp|202]]
>
> If the moment arms (lever lengths) between the input (PV and SP) bellows and the feedback bellows are equal, both sets of bellows will have equal leverage, and the gain will be one (a proportional band setting of 100%). However, if the fulcrum bar is rotated to give the input bellows more leverage and the feedback bellows less leverage, the feedback bellows will have to “work harder” (exert more force) to counteract any imbalance of force created by the input (PV and SP) bellows, thus creating a greater gain: more output pressure for the same amount of input pressure.
>
> The fourth (lower-left) bellows acting on the disk provides an optional reset (integral) function. Its moment arm (lever length) of course is always equal to that of the feedback bellows, just as the PV and SP bellows’ moment arm lengths are always equal, being positioned opposite the fulcrum line.
>
> 29.11. PNEUMATIC PID CONTROLLERS 2341
>
> Selection between direct and reverse action works on the exact same principle as in the Fisher MultiTrol controller – by connecting four air ports in one of two paired configurations. A selector (movable with a hex wrench) turns an air signal port “switch” on the bottom of the four-bellows unit, eﬀectively switching the PV and SP bellows:
>
> ![[c172-126.webp|225]]
>
> ![[c172-127.webp|225]]
>
> An interesting characteristic of most pneumatic controllers is modularity of function: it is possible to order a pneumatic controller that is proportional-only (P), proportional plus integral (P+I), or full PID. Since each control mode requires additional components to implement, a P-only pneumatic controller costs less than a P+I pneumatic controller, which in turn costs less than a full PID pneumatic controller. This explains the relative scarcity of full PID pneumatic controllers in industry: why pay for additional functionality if less will suﬃce for the task at hand?
>
> #### 29.11.8 External reset (integral) feedback
>
> Some pneumatic controllers come equipped with an option for external reset: a feature useful in control systems to avoid integral windup if and when the process stops responding to changes in controller output. Instead of receiving a pneumatic signal directly from the output line of the controller, the reset bellows receives its signal through another pneumatic line, connected to a location in the control system where the final eﬀect of the output signal (m) is seen. If for some reason the final control element cannot achieve the state called for by the controller, the controller will sense this through the external reset signal, and will cease integration to avoid “wind-up.”
>
> 2342 CHAPTER 29. CLOSED-LOOP CONTROL
>
> In the following illustration20, the external reset signal comes from a pneumatic position transmitter (ZT) mounted to the sliding stem of the control valve, sending back a 3-15 PSI signal representing valve stem position:
>
> ![[c172-128.webp|417]]
>
> If something happens to the control valve causing it to freeze position when the controller commands it to move – suppose the stem encounters a mechanical “stop” limiting travel, or a piece of solid material jams the valve trim so it cannot close further – the pneumatic pressure signal sent from the position transmitter to the controller’s reset bellows will similarly freeze. After the
>
> ![[c172-129.webp|539]]
>
> 29.12. ANALOG ELECTRONIC PID CONTROLLERS 2343 pneumatic lag caused by the reset restrictor valve and bellows passes, the reset bellows force will remain fixed. This halts the controller’s integral action, which was formerly based on a “race” between the output feedback bellows and the reset bellows, causing the feedback bellows to “lead” the reset bellows pressure by an amount proportional to the error between PV and SP. This “race” caused the output pressure to wind either up or down depending on the sign of the error. Now that the reset bellows pressure is frozen due to the control valve stem position being frozen, however, the “race” comes to an end and the controller exhibits only proportional action. Thus, the dreaded eﬀect of integral windup – where the integral action of a controller continues to act even though the change in output is of no eﬀect on the process – is averted.

## 29.12 Analog electronic PID controllers

> [!sec]- Read 29.12
> Although analog electronic process controllers are considered a newer technology than pneumatic process controllers, they are actually “more obsolete” than pneumatic controllers. Panel-mounted (inside a control room environment) analog electronic controllers were a great improvement over panel-mounted pneumatic controllers when they were first introduced to industry, but they were superseded by digital controller technology later on. Field-mounted pneumatic controllers were either replaced by panel-mounted electronic controllers (either analog or digital) or left alone. Applications still exist for field-mounted pneumatic controllers, even now at the beginning of the 21st century, but very few applications exist for analog electronic controllers in any location.
>
> Analog electronic controllers enjoy two inherent advantages over digital electronic controllers: greater reliability21 and faster response. However, these advantages have been diminishing as digital control technology has advanced. Today’s digital electronic technology is far more reliable than the digital technology available during the heyday of analog electronic controllers. Now that digital controls have achieved very high levels of reliability, the first advantage of analog control is largely academic22, leaving only the second advantage for practical consideration. The advantage of faster speed may be fruitful in applications such as motion control, but for most industrial processes even the slowest digital controller is fast enough23. Furthermore, the numerous advantages oﬀered by digital technology (data recording, networking capability, self-diagnostics, flexible configuration, function blocks for implementing diﬀerent control strategies) severely weaken the relative importance of reliability and speed.
>
> Most analog electronic PID controllers utilize operational amplifiers in their designs. It is relatively easy to construct circuits performing amplification (gain), integration, diﬀerentiation, summation, and other useful control functions with just a few opamps, resistors, and capacitors.
>
> ![[c172-130.webp|540]]
>
> 2344 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.12.1 Proportional control action
>
> The basic proportional-only control algorithm follows this formula:
>
> Where, m = Controller output e = Error (diﬀerence between PV and SP) Kp = Proportional gain b = Bias
>
> The “error” variable (e) is the mathematical diﬀerence between process variable and setpoint. If the controller is direct-acting, e = PV −SP. If the controller is reverse-acting, e = SP −PV. Thus, m = Kp(PV −SP) + b Direct-acting m = Kp(SP −PV) + b Reverse-acting
>
> Mathematical operations such as subtraction, multiplication by a constant, and addition are quite easy to perform using analog electronic (operational amplifier) circuitry. Prior to the advent of reliable digital electronics for industrial applications, it was natural to use analog electronic circuitry to perform proportional control for process control loops.
>
> For example, the subtraction function necessary to calculate error (e) from process variable and setpoint signals may be performed with a three-amplifier “subtractor” circuit:
>
> ![[c172-131.webp|227]]
>
> This particular subtractor circuit calculates error for a reverse-acting controller. As the PV signal increases, the error signal decreases (becomes more negative). It could be modified for direct action simply by swapping the two inputs: SP on top and PV on bottom such that the Output becomes PV −SP.
>
> 29.12. ANALOG ELECTRONIC PID CONTROLLERS 2345
>
> Gain is really nothing more than multiplication by a constant, in this case the constant being Kp. A very simple one-amplifier analog circuit for performing this multiplication is the inverting24 amplifier circuit:
>
> ![[c172-132.webp|228]]
>
> ![[c172-133.webp|84]]
>
> With the potentiometer’s wiper in mid-position, the voltage gain of this circuit will be 1 (with an inverted polarity which we shall ignore for now). Moving the wiper toward the left-hand side of the potentiometer increases the circuit’s gain past unity, while moving the wiper toward the right-hand side of the potentiometer decreases the gain toward zero.
>
> In order to add the bias (b) term in the proportional control equation, we need an analog circuit capable of summing two voltage signals. This need is nicely met in the inverting summer circuit, shown here:
>
> ![[c172-134.webp|277]]
>
> ![[c172-135.webp|539]]
>
> 2346 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Combining all these analog functions together into one circuit, and adding a few extra features such as direct/reverse action selection, bias adjustment, and manual control with a null voltmeter to facilitate bumpless mode transfer, gives us this complete analog electronic proportional controller:
>
> ![[c172-136.webp|538]]
>
> #### 29.12.2 Derivative and integral control actions
>
> Diﬀerentiating and integrating live voltage signals with respect to time is quite simple using operational amplifier circuits. Instead of using all resistors in the negative feedback network, we may implement these calculus functions by using a combination of capacitors and resistors, exploiting the capacitor’s natural derivative relationship between voltage and current:
>
> dt Where,
>
> I = Current through the capacitor (amperes) C = Capacitance of capacitor (farads) V = Voltage across the capacitor (volts)
>
> dt = Rate-of-change of voltage across the capacitor (volts per second)
>
> 29.12. ANALOG ELECTRONIC PID CONTROLLERS 2347
>
> If we build an operational amplifier with a resistor providing negative feedback current through a capacitor, we create a diﬀerentiator circuit where the output voltage is proportional to the rateof-change of the input voltage:
>
> ![[c172-137.webp|281]]
>
> Since the inverting input of the operational amplifier is held to ground potential by feedback (a “virtual ground”), the capacitor experiences the full input voltage of signal A. So, as A varies over time, the current through that capacitor will directly represent the signal A’s rate of change over time (I = C dA dt ). This current passes through the feedback resistor, creating a voltage drop at the output of the amplifier directly proportional to signal A’s rate of change over time. Thus, the output voltage of this circuit reflects the input voltage’s instantaneous rate of change, albeit with an inverted polarity. The mathematical term RC is the time constant of this circuit. For a diﬀerentiator circuit such as this, we typically symbolize its time constant as τd (the “derivative” time constant).
>
> For example, if the input voltage to this diﬀerentiator circuit were to ramp at a constant rate of +4.3 volts per second (rising) with a resistor value of 10 kΩand a capacitor value of 33 µF (i.e. τd = 0.33 seconds), the output voltage would be a constant −1.419 volts:
>
> ![[c172-138.webp|186]]
>
> Vout = −(10000 Ω)(33 × 10−6 F)
>
> Recall that the purpose of derivative action in a PID controller is to react to sudden changes in either the error (e) or the process variable (PV). This circuit fulfills that function, by generating an output proportional to the input voltage’s rate of change.
>
> 2348 CHAPTER 29. CLOSED-LOOP CONTROL
>
> If we simply swap25 the locations of the resistor and capacitor in the feedback network of this operational amplifier circuit, we create an integrator circuit where the output voltage rate-of-change is proportional to the input voltage:
>
> ![[c172-139.webp|234]]
>
> ![[c172-140.webp|53]]
>
> This integrator circuit provides the exact inverse function of the diﬀerentiator. Rather than a changing input signal generating an output signal proportional to the input’s rate of change, an input signal in this circuit controls the rate at which the output signal changes.
>
> The way it works is by acting as a current source, pumping current into the capacitor at a value determined by the input voltage and the resistor value. Just as in the previous (diﬀerentiator) circuit where the inverting terminal of the amplifier was a “virtual ground” point, the input voltage in this circuit is impressed across the resistor R. This creates a current which must go through capacitor C on its way either to or from the amplifier’s output terminal. As we have seen in the capacitor’s equation (I = C dV dt ), a current forced through a capacitor causes the capacitor’s voltage to change over time. This changing voltage becomes the output signal of the integrator circuit. As in the case of the diﬀerentiator circuit, the mathematical term RC is the time constant of this circuit as well. Being an integrator, we customarily represent this “integral” time constant as τi.
>
> Any amount of change in output voltage (∆Vout) occurring between some initial time (t0) and a finishing time (tf) may be calculated by the following integral:
>
> ![[c172-141.webp|139]]
>
> If we wish to know the absolute output voltage at the end of that time interval, all we need to do is add the circuit’s initial output voltage (V0, i.e. the voltage stored in the capacitor at the initial time t0) to the calculated change:
>
> ![[c172-142.webp|540]]
>
> 29.12. ANALOG ELECTRONIC PID CONTROLLERS 2349
>
> For example, if we were to input a constant DC voltage of +1.7 volts to this circuit with a resistor value of 81 kΩand a capacitor value of 47 µF (i.e. τi = 3.807 seconds), the output voltage would ramp at a constant rate of −0.447 volts per second26. If the output voltage were to begin at −3.0 volts and be allowed to ramp for exactly 12 seconds at this rate, it would reach a value of −8.359 volts at the conclusion of that time interval:
>
> ![[c172-143.webp|288]]
>
> −3 V
>
> ![[c172-144.webp|90]]
>
> If, after ramping for some amount of time, the input voltage of this integrator circuit is brought to zero, the integrating action will cease. The circuit’s output will simply hold at its last value until another non-zero input signal voltage appears.
>
> Recall that the purpose of integral action in a PID controller is to eliminate oﬀset between process variable and setpoint by calculating the error-time product (how far PV deviates from SP, and for how long). This circuit will fulfills that function if the input voltage is the error signal, and the output voltage contributes to the output signal of the controller.
>
> ![[c172-145.webp|540]]
>
> 2350 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.12.3 Full-PID circuit design
>
> The following schematic diagram shows a full PID controller implemented using eight operational amplifiers, designed to input and output voltage signals representing PV, SP, and Output27:
>
> ![[c172-146.webp|504]]
>
> It is somewhat stunning to realize that such a controller, fully capable of controlling many industrial process types, may be constructed using only two integrated circuit “chips” (two “quad” operational amplifiers) and a handful of passive electronic components. The only significant engineering challenge in this simple circuit design is achieving slow enough time constants (in the
>
> ![[c172-147.webp|539]]
>
> 29.12. ANALOG ELECTRONIC PID CONTROLLERS 2351 range of minutes rather than seconds) in the integrator and diﬀerentiator functions using nonpolarized capacitors28.
>
> This controller implements the so-called ideal PID algorithm, with the proportional (gain) value distributing to the integral and derivative terms:
>
> ![[c172-148.webp|55]]
>
> ![[c172-149.webp|98]]
>
> e + 1
>
> Ideal PID equation
>
> We may determine this from the schematic diagram by noting that the I and D functions each receive their input signals from the output of the proportional amplifier (the one with the Rprop potentiometer). Adjusting Rprop aﬀects not only the controller’s proportional gain, but also the sensitivity of τi and τd.
>
> An actual implementation of this PID controller in printed circuit board form appears here:
>
> ![[c172-150.webp|286]]
>
> ![[c172-151.webp|539]]
>
> 2352 CHAPTER 29. CLOSED-LOOP CONTROL
>
> It is possible to construct an analog PID controller with fewer components. An example is shown here:
>
> ![[c172-152.webp|186]]
>
> ![[c172-153.webp|299]]
>
> As you can see, a single operational amplifier does all the work of calculating proportional, integral, and derivative responses. The first two amplifiers do nothing but buﬀer the input signals and calculate error (PV −SP, or SP −PV, depending on the direction of action).
>
> One of the consequences of consolidating all three control terms in a single amplifier is that those control terms interact with each other. The mathematical expression of this control action is shown here, called the series or interacting PID equation:
>
> ![[c172-154.webp|95]]
>
> ![[c172-155.webp|106]]
>
> e + 1
>
> Series or Interacting PID equation
>
> Not only does a change in gain (Kp) alter the relative responses of integral and derivative in the series equation (as it also does in the ideal equation), but changes in either integral or derivative time constants also have an eﬀect on proportional response! This is especially noticeable when the integral time constant is set to some very small value, which is typically the case on fast-responding, self-regulating processes such as liquid flow or liquid pressure control.
>
> It should be apparent that an analog controller implementing the series equation is simpler in construction than one implementing either the parallel or ideal PID equation. This also happens to be true for pneumatic PID controller mechanisms: the simplest analog controller designs all implement the series PID equation29.
>
> ![[c172-156.webp|540]]
>
> 29.12. ANALOG ELECTRONIC PID CONTROLLERS 2353
>
> #### 29.12.4 Single-loop analog controllers
>
> One popular analog electronic controller was the Foxboro model 62H, shown in the following photographs. Like the model 130 pneumatic controller, this electronic controller was designed to fit into a rack next to several other controllers. Tuning parameters were adjustable by moving potentiometer knobs under a side-panel accessible by partially removing the controller from its rack:
>
> ![[c172-157.webp|225]]
>
> ![[c172-158.webp|225]]
>
> The Fisher corporation manufactured a series of analog electronic controllers called the AC2, which were similar in construction to the Foxboro model 62H, but very narrow in width so that many could be fit into a compact panel space. Here we see a pair of Fisher AC2 controllers mounted side-by-side in the same rack, used to control liquid level in a pulping process:
>
> ![[c172-159.webp|189]]
>
> Like the pneumatic panel-mounted controllers preceding, and digital panel-mount controllers to follow, the tuning parameters for a panel-mounted analog electronic controller were typically
>
> 2354 CHAPTER 29. CLOSED-LOOP CONTROL accessed on the controller’s side. The controller could be slid partially out of the panel to reveal the P, I, and D adjustment knobs (as well as direct/reverse action switches and other configuration controls).
>
> Indicators on the front of an analog electronic controller served to display the process variable (PV), setpoint (SP), and manipulated variable (MV, or output) for operator information. Many analog electronic controllers did not have separate meter indications for PV and SP, but rather used a single meter movement to display the error signal, or diﬀerence between PV and SP. On the Foxboro model 62H, a hand-adjustable knob provided both indication and control over SP, while a small edge-reading meter movement displayed the error. A negative meter indication showed that the PV was below setpoint, and a positive meter indication showed that the PV was above setpoint.
>
> The Fisher AC2 analog electronic controller used the same basic technique, cleverly applied in such a way that the PV was displayed in real engineering units. The setpoint adjustment was a large wheel, mounted so the edge faced the operator. Along the circumference of this wheel was a scale showing the process variable range, from the LRV at one extreme of the wheel’s travel to the URV at the other extreme of the wheel’s travel. The actual setpoint value was the middle of the wheel from the operator’s view of the wheel edge. A single meter movement needle traced an arc along the circumference of the wheel along this same viewable range. If the error was zero (PV = SP), the needle would be positioned in the middle of this viewing range, pointed at the same value along the scale as the setpoint. If the error was positive, the needle would rise up to point to a larger (higher) value on the scale, and if the error was negative the needle would point to a smaller (lower) value on the scale. For any fixed value of PV, this error needle would therefore move in exact step with the wheel as it was rotated by the operator’s hand. Thus, a single adjustment and a single meter movement displayed both SP and PV in very clear and unambiguous form.
>
> Taylor manufactured a line of analog panel-mounted controllers that worked much the same way, with the SP adjustment being a graduated tape reeled to and fro by the SP adjustment knob. The middle of the viewable section of tape (as seen through a plastic window) was the setpoint value, and a single meter movement needle pointed to the PV value as a function of error. If the error happened to be zero (PV = SP), the needle would point to the middle of this viewable section of tape, which was the SP value.
>
> Another popular panel-mounted analog electronic controller was the Moore Syncro, which featured plug-in modules for implementing diﬀerent control algorithms (diﬀerent PID equations, nonlinear signal conditioning, etc.). These plug-in function modules were a hardware precursor to the software “function blocks” appearing in later generations of digital controllers: a simple way of organizing controller functionality so that technicians unfamiliar with computer programming could easily configure a controller to do diﬀerent types of control functions. Later models of the Syncro featured fluorescent bargraph displays of PV and SP for easy viewing in low-light conditions.
>
> 29.12. ANALOG ELECTRONIC PID CONTROLLERS 2355
>
> Analog single-loop controllers are largely a thing of the past, with the exception of some low-cost or specialty applications. An example of the former is shown here, a simple analog temperature controller small enough to fit in the palm of my hand:
>
> ![[c172-160.webp|360]]
>
> This particular controller happened to be part of a sulfur dioxide analyzer system, controlling the internal temperature of a gas regulator panel to prevent vapors in the sample stream from condensing in low spots of the tubing and regulator system. The accuracy of such a temperature control application was not critical – if temperature was regulated to ± 5 degrees Fahrenheit it would be more than adequate. This is an application where an analog controller makes perfect sense: it is very compact, simple, extremely reliable, and inexpensive. None of the features associated with digital PID controllers (programmability, networking, precision) would have any merit in this application.
>
> 2356 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.12.5 Multi-loop analog control systems
>
> In contrast to single-loop analog controllers, multi-loop systems control dozens or even hundreds of process loops at a time. Prior to the advent of reliable digital technology, the only electronic process control systems capable of handling the numerous loops within large industrial installations such as power generating plants, oil refineries, and chemical processing facilities were analog systems, and several manufacturers produced multi-loop analog systems just for these large-scale control applications.
>
> One of the most technologically advanced analog electronic products manufactured for industrial control applications was the Foxboro SPEC 200 system30. Although the SPEC 200 system used panel-mounted indicators, recorders, and other interface components resembling panel-mounted control systems, the actual control functions were implemented in a separate equipment rack which Foxboro called a nest31. Printed circuit boards plugged into each “nest” provided all the control functions (PID controllers, alarm units, integrators, signal selectors, etc.) necessary, with analog signal wires connecting the various functions together with panel-mounted displays and with field instruments to form a working system.
>
> Analog field instrument signals (4-20 mA, or in some cases 10-50 mA) were all converted to a 0-10 VDC range for signal processing within the SPEC 200 nest. Operational amplifiers (mostly the model LM301) formed the “building blocks” of the control functions, with a ± 15 VDC power supply providing DC power for everything to operate.
>
> ![[c172-161.webp|540]]
>
> 29.12. ANALOG ELECTRONIC PID CONTROLLERS 2357
>
> The following photographs show a model 2AX+A4 proportional-integral (P+I) controller card for a SPEC 200 system inserted into a metal frame (called a “module” by Foxboro). This module was designed to fit into a slot in a SPEC 200 “nest” where it would reside alongside many other similar cards, each card performing its own control function:
>
> ![[c172-162.webp|224]]
>
> ![[c172-163.webp|224]]
>
> Tuning and alarm adjustments may be seen in the right-hand photograph. This particular controller is set to a proportional band value of approximately 170%, and an integral time constant of just over 0.01 minutes per repeat. A two-position rotary switch near the bottom of the card selected either reverse (“Dec”) or direct (“Inc”) control action.
>
> The array of copper pins at the top of the module form the male half of a cable connector, providing connection between the control card and the front-panel instrument accessible to operations personnel. Since the tuning controls appear on the face of this controller card (making it a “card tuned” controller), they were not accessible to operators but rather only to the technical personnel with access to the nest area. Other versions of controller cards (“control station tuned”) had blank places where the P and I potentiometer adjustments appear on this model, with tuning adjustments provided on the panel-mounted instrument displays for easier access to operators.
>
> 2358 CHAPTER 29. CLOSED-LOOP CONTROL
>
> The set of ten screw terminals at the bottom of the module provided connection points for the input and output voltage signals. The following list gives the general descriptions of each terminal pair, with the descriptions for this particular P + I controller written in italic type:
>
> ![[c172-164.webp|67]]
>
> - Terminals (1+) and (1−): Input signal #1 (Process variable input)
>
> - Terminals (2+) and (2−): Output signal #1 (Manipulated variable output)
>
> - Terminals (3+) and (3−): Input #2, Output #4, or Option #1 (Remote setpoint)
>
> - Terminals (4+) and (4−): Input #3, Output #3, or Option #2 (Optional alarm)
>
> - Terminals (5+) and (5−): Input #4, Output #2, or Option #3 (Optional 24 VAC)
>
> A photograph of the printed circuit board (card) removed from the metal module clearly shows the analog electronic components:
>
> ![[c172-165.webp|360]]
>
> 29.13. DIGITAL PID CONTROLLERS 2359
>
> The following photograph shows a set of functioning Foxboro SPEC 200 controller modules residing in a “nest,” used to control a flow loop and a pressure loop in a wood pulping process. Both active controller modules are P + I units. An unused PID module resides just to the left of the flow controller module:
>
> ![[c172-166.webp|449]]
>
> Foxboro engineers went to great lengths in their design process to maximize reliability of the SPEC 200 system, already an inherently reliable technology by virtue of its simple, analog nature. As a result, the reliability of SPEC 200 control systems is the stuﬀof legend32.

## 29.13 Digital PID controllers

> [!sec]- Read 29.13
> The vast majority of PID controllers in service today are digital in nature. Microprocessors executing PID algorithms provide many advantages over any form of analog PID control (pneumatic or electronic), not the least of which being the ability to network with personal computer workstations and other controllers over wired or wireless (radio) networks.
>
> ![[c172-167.webp|540]]
>
> 2360 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.13.1 Stand-alone digital controllers
>
> If the internal components of a panel-mounted pneumatic or analog electronic controller (such as the Foxboro models 130 or 62, respectively) were completely removed and replaced by all-digital electronic componentry, the result would be a stand-alone digital PID controller. From the outside, such a digital controller looks very similar its technological ancestors, but its capabilities are far greater.
>
> An example of a popular panel-mounted digital controller is the Siemens model 353 (formerly the Moore Products model 353):
>
> ![[c172-168.webp|360]]
>
> This particular controller, like many high-end digital controllers and larger digital control systems, is programmed in a function block language. Each function block in the controller is a software subroutine performing a specific function on input signals, generating at least one output signal. Each function block has a set of configuration parameters telling it how to behave. For example, the PID function block in a digital controller would have parameters specifying direct or reverse action, gain (Kp), integral time constant (τi), derivative time constant (τd), output limits, etc.
>
> 29.13. DIGITAL PID CONTROLLERS 2361
>
> Even the “stock” configuration for simple, single-loop PID control is a collection of function blocks linked together:
>
> ![[c172-169.webp|316]]
>
> ![[c172-170.webp|56]]
>
> The beauty of function block programming is that the same blocks may be easily re-linked to implement custom control strategies. Take for instance the following function block program written for a Siemens model 353 controller to provide a pulse-width-modulation (PWM, or timeproportioned) output signal instead of the customary 4-20 mA DC analog output signal. The application is for an electric oven temperature control system, where the oven’s heating element could only be turned on and oﬀfully rather than continuously varied:
>
> ![[c172-171.webp|431]]
>
> 2362 CHAPTER 29. CLOSED-LOOP CONTROL
>
> In order to specify links between function blocks, each of the used lettered block inputs is mapped to the output channel of another block. In the case of the time-proportioned function block program, for example, the “P” (process variable) input of the PID function block is set to get its signal from the “01” output channel of the AIN1 (analog input 1) function block. The “TV” (tracking value) input of the SETPT (setpoint) function block is also set to the “01” output channel of the AIN1 function block, so that the setpoint value generator has access to the process variable value in order to implement setpoint tracking. Any function block output may drive an unlimited number of function block inputs (fan-out), but each function block input may receive a signal from only one function block output. This is a rule followed within all function block languages to prevent multiple block output signals from conflicting (attempting to insert diﬀerent signal values into the same input).
>
> In the Siemens controllers, function block programming may be done by entering configuration data using the front-panel keypad, or by using graphical software running on a personal computer networked with the controller.
>
> For applications not requiring so much capability, and/or requiring a smaller form factor, other panel-mounted digital controllers exist. The Honeywell model UDC3000 is a popular example of a 1/4 DIN (96 mm × 96 mm) size digital controller:
>
> ![[c172-172.webp|360]]
>
> Even smaller panel-mounted controllers are produced by a wide array of manufacturers for applications requiring minimum functionality: 1/8 DIN (96 mm × 48 mm), 1/16 DIN (48 mm × 48 mm), and even 1/32 DIN (48 mm × 24 mm) sizes are available.
>
> 29.13. DIGITAL PID CONTROLLERS 2363
>
> One of the advantageous capabilities of modern stand-alone controllers is the ability to exchange data over digital networks. This provides operations and maintenance personnel alike the ability to remotely monitor and even control (adjust setpoints, switch modes, change tuning parameters, etc.) the process controller from a computer workstation. The Siemens model 353 controller (with appropriate options) has the ability to digitally network over Ethernet, a very common and robust digital network standard. The following photographs show three such controllers connected to a network through a common 4-port Ethernet “hub” device:
>
> ![[c172-173.webp|224]]
>
> ![[c172-174.webp|224]]
>
> 2364 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Special software (in this case, Siemens Procidia) running on a computer workstation connected to the same Ethernet network acquires data from and sends data to the networked controllers. Screenshots of this software show typical displays allowing complete control over the function of the process controllers:
>
> ![[c172-175.webp|539]]
>
> 29.13. DIGITAL PID CONTROLLERS 2365
>
> #### 29.13.2 Direct digital control (DDC)
>
> A microprocessor operating at suﬃcient clock speed is able to execute more than one PID control algorithm for a process loop, by “time-sharing” its calculating power: devoting slices of time to the evaluation of each PID equation in rapid succession. This not only makes multiple-loop digital control possible for a single microprocessor, but also makes it very attractive given the microprocessor’s natural ability to manage data archival, transfer, and networking. A single computer is able to execute PID control for multiple loops, and also make that loop control data accessible between loops (for purposes of cascade, ratio, feedforward, and other control strategies) and accessible on networks for human operators and technicians to easily access.
>
> Such direct digital control (DDC) has been applied with great success to the problem of building automation, where temperature and humidity controls for large structures benefit from large-scale data integration. The following photograph shows a Siemens APOGEE building automation system with multiple I/O (input/output) cards providing interface between analog instrument signals and the microprocessor’s digital functions:
>
> ![[c172-176.webp|269]]
>
> 2366 CHAPTER 29. CLOSED-LOOP CONTROL
>
> A close-up view of an APOGEE processor shows the device handling all mathematical calculations for the PID control:
>
> ![[c172-177.webp|360]]
>
> Other than a few LEDs, there is no visual indication in this panel of what the system is doing at any particular time. Operators, engineers, and technicians alike must use software running on a networked personal computer to access data in this control system.
>
> 29.13. DIGITAL PID CONTROLLERS 2367
>
> An example of the HMI (Human-Machine Interface) software one might see used in conjunction with a DDC controller is shown here, also from a Siemens APOGEE building control system:
>
> ![[c172-178.webp|450]]
>
> This particular screenshot shows monitored and controlled variables for a heat exchanger (“heat wheel”) used to exchange heat between outgoing and incoming air for the building.
>
> 2368 CHAPTER 29. CLOSED-LOOP CONTROL
>
> A smaller-scale example of a DDC system is the Delta model DSC-1280 controller, an example shown in the following photograph:
>
> ![[c172-179.webp|269]]
>
> This system does not have plug-in I/O cards like the Siemens APOGEE, but instead is monolithic in design, with all inputs and outputs part of one large “motherboard” PCB. The model DSC-1280 controller has 12 input channels and 8 output channels (hence the model number “1280”). An Ethernet cable (RJ-45 plug) is seen in the upper-left corner of this unit, through which a remotelylocated personal computer communicates with the DDC using a high-level protocol called BACnet. In many ways, BACnet is similar to Modbus, residing at layer 7 of the OSI Reference Model (the so-called Application Layer), unconcerned with the details of data communication at the Physical or Data Link layers. This means, like Modbus, BACnet commands may be sent and received over a variety of lower-level network standards, with Ethernet being the preferred33 option at the time of this writing.
>
> ![[c172-180.webp|539]]
>
> 29.13. DIGITAL PID CONTROLLERS 2369
>
> Another example of a small-scale DDC is this Distech model ECP-410 unit:
>
> ![[c172-181.webp|450]]
>
> This controller uses LonWorks as its communication protocol rather than BACnet. Like BACnet, LonWorks is an upper-layer protocol and may be transported over Ethernet as well as simpler serial communication formats. The model ECP-410 DDC controller has a two-wire connection for its LonWorks network.
>
> Programming of DDC controllers ranges from text-based languages (similar to BASIC) to function-block programming. The Delta DSC-1280 is an example of a controller programmed in text, while the Distech ECP-410 supports function blocks in addition to text-based programming.
>
> 2370 CHAPTER 29. CLOSED-LOOP CONTROL
>
> The application-specific nature of DDC (environmental controls for the interior of large buildings and other facilities) lends itself to controller units pre-programmed to perform well-defined tasks rather than general-purpose controllers designed to be user-programmable for any task. An example of such a “fixed” program controller is the Distech model EC-RTU-L, designed to control a “rooftop unit” for air handling:
>
> ![[c172-182.webp|450]]
>
> 29.13. DIGITAL PID CONTROLLERS 2371
>
> A more common application of industrial DDC is the use of programmable logic controllers (PLCs) to control multiple loops. PLCs were originally invented for on/oﬀ(discrete) process control functions, but have subsequently grown in speed and capability to execute analog PID control functions as well. This next photograph shows an Allen-Bradley (Rockwell) ControlLogix PLC used to control the operation of a gas turbine engine. The PLC may be seen in the upper-left corner of the enclosure, with the rest of the enclosure devoted to terminal blocks and accessory components:
>
> ![[c172-183.webp|269]]
>
> A strong advantage of using PLCs for analog loop control is the ability to easily integrate discrete controls with the analog controls. It is quite easy, for example, to coordinate the sequential start-up and shut-down functions necessary for intermittent operation with the analog PID controls necessary for continuous operation, all within one programmable logic controller. It should be noted, however, that many early PLC implementations of PID algorithms were crude at best, lacking the finesse of stand-alone PID controllers. Even some modern PLC analog functions are mediocre34 at the time of this writing (2008).
>
> ![[c172-184.webp|539]]
>
> 2372 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.13.3 SCADA and telemetry systems
>
> A similar control system architecture to Direct Digital Control (DDC) – assigning a single microprocessor to the task of managing multiple control functions, with digital communication between the microprocessor units – is used for the management of systems which are by their very nature spread over wide geographical regions. Such systems are generally referred to as SCADA, which is an acronym standing for Supervisory Control And Data Acquisition.
>
> The typical SCADA system consists of multiple Remote Terminal Unit (RTU) devices connected to process transmitters and final control elements, implementing basic control functions such as motor start/stop and PID loop control. These RTU devices communicate digitally to a Master Terminal Unit (MTU) device at a central location where human operators may monitor the process and issue commands.
>
> ![[c172-185.webp|465]]
>
> 29.13. DIGITAL PID CONTROLLERS 2373
>
> A photograph of an RTU “rack” operating at a large electric power substation is shown here:
>
> ![[c172-186.webp|360]]
>
> Some RTU hardware, such as the substation monitoring system shown above, is custommanufactured for the application. Other RTU hardware is more general in purpose, intended for the monitoring and control of natural gas and oil production wells, but applicable to other applications as well.
>
> 2374 CHAPTER 29. CLOSED-LOOP CONTROL
>
> The Fisher ROC 800 – shown in the photograph below – is an example of an RTU designed to operate with a minimum of electrical power, so that a single solar panel and battery will be suﬃcient for year-round operation in remote environments. The particular unit shown is installed in a natural gas metering station, where is monitors gas pressure, temperature, and flow rate, and also controls the injection of an “odorizing” compound into the gas to give it a bad smell:
>
> ![[c172-187.webp|360]]
>
> 29.13. DIGITAL PID CONTROLLERS 2375
>
> Standard programmable logic controllers (PLCs) are ideal candidates for use as RTU devices. Modern PLCs have all the I/O, networking, and control algorithm capability necessary to function as remote terminal units. Commercially available Human-Machine Interface (HMI) software allowing personal computers to display PLC variable values potentially turns every PC into a Master Terminal Unit (MTU) where operators can view process variables, change setpoints, and issue other commands for controlling the process.
>
> A photograph of such HMI software used to monitor a SCADA system for a set of natural gas compressors is shown here:
>
> ![[c172-188.webp|360]]
>
> 2376 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Another photograph of a similar system used to monitor and control drinking water reservoirs for a city is shown here:
>
> ![[c172-189.webp|360]]
>
> A concept closely related to SCADA is that of telemetry, the word literally meaning “distance measuring” (i.e. measuring something over a distance). The acronym SCADA, by containing the word “control,” implies two-way communication (measurement and control) between the master location and the remote location. In applications where the flow of information is strictly one-way (simplex) from the remote location to the master location, “telemetry” is a more apt description.
>
> Telemetry systems find wide application in scientific research. Seismographs, river and stream flowmeters, weather stations, and other remotely-located measurement instruments connected (usually by radio links) to some centralized data collection center are all examples of telemetry. Any industrial measurement (-only) application spanning a large distance could likewise be classified as a telemetry system, although you will sometimes find the term “SCADA” applied even when the communication is simplex in nature.
>
> 29.13. DIGITAL PID CONTROLLERS 2377
>
> #### 29.13.4 Distributed Control Systems (DCS)
>
> A radically new concept appeared in the world of industrial control in the mid-1970’s: the notion of distributed digital control. Direct digital control during that era35 suﬀered a substantial problem: the potential for catastrophic failure if the single digital computer executing multiple PID control functions were to ever halt. Digital control brings many advantages, but it isn’t worth the risk if the entire operation will shut down (or catastrophically fail!) following a hardware or software failure within that one computer.
>
> Distributed control directly addressed this concern by having multiple control computers – each one responsible for only a handful of PID loops – distributed throughout the facility and networked together to share information with each other and with operator display consoles. With individual process control “nodes” scattered throughout the campus, each one dedicated to controlling just a few loops, there would be less concentration of liability as there would be with a single-computer DDC system. Such distribution of computing hardware also shortened the analog signal wiring, because now the hundreds or thousands of analog field instrument cables only had to reach as far as the distributed nodes, not all the way to a centralized control room. Only the networking cable had to reach that far, representing a drastic reduction in wiring needs. Furthermore, distributed control introduced the concept of redundancy to industrial control systems: where digital signal acquisition and processing hardware units were equipped with “spare” units designed to automatically take over all critical functions in the event of a primary failure.
>
> ![[c172-190.webp|540]]
>
> 2378 CHAPTER 29. CLOSED-LOOP CONTROL
>
> The following illustration shows a typical distributed control system (DCS) architecture:
>
> ![[c172-191.webp|80]]
>
> ![[c172-192.webp|81]]
>
> ![[c172-193.webp|80]]
>
> ![[c172-194.webp|120]]
>
> . . . . . .
>
> . . . . . .
>
> ![[c172-195.webp|492]]
>
> Each “rack” contains a microprocessor to implement all necessary control functions, with individual I/O (input/output) “cards” for converting analog field instrument signals into digital format, and vice-versa. Redundant processors, redundant network cables, and even redundant I/O cards address the possibility of component failure. DCS processors are usually programmed to perform routine self-checks36 on redundant system components to ensure availability of the spare components in the event of a failure.
>
> If there ever was a total failure in one of the “control racks” where the redundancy proved insuﬃcient for the fault(s), the only PID loops faulted will be those resident in that rack, not any of the other loops throughout the system. Likewise, if ever the network cables become severed or otherwise faulted, only the information flow between those two points will suﬀer; the rest of the system will continue to communicate data normally. Thus, one of the “hallmark” features of a DCS is its tolerance to serious faults: even in the event of severe hardware or software faults, the impact to process control is minimized by design.
>
> ![[c172-196.webp|539]]
>
> 29.13. DIGITAL PID CONTROLLERS 2379
>
> One of the very first distributed control systems in the world was the Honeywell TDC2000 system37, introduced in 1975. By today’s standards, the technology was crude38, but the concept was revolutionary.
>
> Each rack (called a “box” by Honeywell) consisted of an aluminum frame holding several large printed circuit boards with card-edge connectors. A “basic controller” box appears in the left-hand photograph. The right-hand photograph shows the termination board where the field wiring (4- 20 mA) connections were made. A thick cable connected each termination board to its respective controller box:
>
> ![[c172-197.webp|225]]
>
> ![[c172-198.webp|225]]
>
> Controller redundancy in the TDC2000 DCS took the form of a “spare” controller box serving as a backup for up to eight other controller boxes. Thick cables routed all analog signals to this spare controller, so that it would have access to them in the event it needed to take over for a failed controller. The spare controller would become active on the event of any fault in any of the other controllers, including failures in the I/O cards. Thus, this redundancy system provided for processor failures as well as I/O failures. All TDC2000 controllers communicated digitally by means of a dual coaxial cable network known as the “Data Hiway.” The dual cables provided redundancy in network communications.
>
> ![[c172-199.webp|540]]
>
> 2380 CHAPTER 29. CLOSED-LOOP CONTROL
>
> A typical TDC2000 operator workstation appears in the next photograph:
>
> ![[c172-200.webp|360]]
>
> Over the years following its 1975 introduction, the Honeywell system grew in sophistication with faster networks (the “Local Control Network” or LCN), more capable controller racks (the “Process Manager” or PM series), and better operator workstations. Many of these improvements were incremental, consisting of add-on components that could work with existing TDC2000 components so that the entire system need not be replaced to accept the new upgrades.
>
> Other control equipment manufacturers responded to the DCS revolution started by Honeywell and Yokogawa by oﬀering their own distributed control systems. The Bailey Network 90 (Net90) DCS, Bailey Infi90 DCS, and the Fisher Provox systems are examples. Foxboro, already an established leader in the control system field with their SPEC 200 analog system, first augmented the SPEC 200 with digital capabilities (the VIDEOSPEC workstation consoles, FOX I/A computer, INTERSPEC and FOXNET data networks), then developed an entirely digital distributed control system, the SPECTRUM.
>
> Some modern distributed control systems oﬀered at the time of this writing (2008) include:
>
> - ABB 800xA
>
> - Emerson DeltaV and Ovation
>
> - Foxboro (Invensys) I/A
>
> - Honeywell Experion PKS
>
> - Yokogawa CENTUM VP and CENTUM CS
>
> 29.13. DIGITAL PID CONTROLLERS 2381
>
> For a visual comparison with the Honeywell TDC2000 DCS, examine the following photograph of an Emerson DeltaV DCS rack, with processor and multiple I/O modules:
>
> ![[c172-201.webp|360]]
>
> A photograph of an Emerson Ovation DCS rack shows a vertically-oriented backplane accepting multiple I/O modules:
>
> ![[c172-202.webp|209]]
>
> 2382 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Many modern distributed control systems such as the Emerson DeltaV use regular personal computers rather than proprietary hardware as operator workstations. This cost-saving measure leverages existing computer and display technologies without sacrificing control-level reliability (since the control hardware and software is still industrial-grade):
>
> ![[c172-203.webp|360]]
>
> As previously mentioned in the Direct Digital Control (DDC) subsection, programmable logic controllers (PLCs) are becoming more and more popular as PID control platforms due to their ever-expanding speed, functionality, and relatively low cost. It is now possible with modern PLC hardware and networking capabilities to build a truly distributed control system with individual PLCs as the processing nodes, and with redundancy built into each of those nodes so that any single failure does not interrupt critical control functions. Such a system may be purchased at a fraction of the up-front cost of a fully-fledged DCS.
>
> However, what is currently lacking in the PLC world is the same level of hardware and software integration necessary to build a functional distributed control system that comes as ready-to-use as a system pre-built by a DCS manufacturer. In other words, if an enterprise chooses to build their own distributed control system using programmable logic controllers, they must be prepared to do a lot of programming work in order to emulate the same level of functionality and power as a pre-engineered DCS39. Any engineer or technician who has experienced the power of a modern DCS – with its self-diagnostic, “smart” instrument management, event auditing, advanced control strategy, preengineered redundancy, data collection and analysis, and alarm management capabilities – realizes these features are neither luxuries nor are they trivial to engineer. Woe to anyone who thinks these critical features may be created by incumbent staﬀat a lesser cost!
>
> ![[c172-204.webp|539]]
>
> 29.13. DIGITAL PID CONTROLLERS 2383
>
> #### 29.13.5 Fieldbus control
>
> The DCS revolution started in the mid-1970’s was fundamentally a moving of control system “intelligence” from a centralized location to distributed locations. Rather than have a single computer (or a panel full of single-loop controllers) located in a central control room implement PID control for a multitude of process loops, many (smaller) computers located closer to the process areas would execute the PID and other control functions, with network cables shuttling data between those distributed locations and the central control room.
>
> Beginning in the late 1980’s, the next logical step in this evolution of control architecture saw the relocation of control “intelligence” to the field instruments themselves. In other words, the new idea was to equip individual transmitters and control valve positioners with the necessary computational power to implement PID control all on their own, using digital networks to carry process data between the field instruments and any location desired. This is the fundamental concept of fieldbus.
>
> “Fieldbus” as a technical term has multiple definitions. Many manufacturers use the word “fieldbus” to describe any digital network used to transport data to and from field instruments. In this subsection, I use the word “fieldbus” to describe a design philosophy where field instruments possess all the necessary “intelligence” to control the process, with no need for separate centralized (or even distributed) control hardware. FOUNDATION Fieldbus is the first standard to embody this fully-distributed control concept, the technical details of this open standard maintained and promoted by the Fieldbus Foundation. The aim of this Foundation is to establish an open, technical standard for any manufacturer to follow in the design of their fieldbus instruments. This means a FOUNDATION Fieldbus (FF) transmitter manufactured by Smar will work seamlessly with a FF control valve positioner manufactured by Fisher, communicating eﬀortlessly with a FF-aware host system manufactured by ABB, and so on. This may be thought of in terms of being the digital equivalent of the 3-15 PSI pneumatic signal standard or the 4-20 mA analog electronic signal standard: so long as all instruments “talk” according to the same standard, brands and models may be freely interchanged to build any control system desired.
>
> 2384 CHAPTER 29. CLOSED-LOOP CONTROL
>
> To illustrate the general fieldbus concept, consider this flow control system:
>
> ![[c172-205.webp|455]]
>
> Here, a fieldbus coupling device provides a convenient junction point for cables coming from the transmitter, valve positioner, and host system. FOUNDATION Fieldbus devices both receive DC power and communicate digitally over the same twisted-pair cables. In this case, the host system provides DC power for the transmitter and positioner to function, while communication of process data occurs primarily between the transmitter and positioner (with little necessary involvement of the host system40).
>
> As with distributed control systems, FOUNDATION Fieldbus instruments are programmed using a function block language. In this case, we must have an analog input (for the transmitter’s measurement), a PID function block, and an analog output (for the valve positioner) to make a complete flow control system:
>
> ![[c172-206.webp|455]]
>
> ![[c172-207.webp|540]]
>
> 29.13. DIGITAL PID CONTROLLERS 2385
>
> The analog input (AI) block must reside in the transmitter, and the analog output (AO) block must reside in the valve positioner, since those blocks necessarily relate to the measured and controlled variables, respectively. However, the PID block may reside in either field device:
>
> ![[c172-208.webp|333]]
>
> Practical reasons do exist for choosing one location of the PID function block over the other, most notably the diﬀerence in communication loading between the two options41. However, there
>
> ![[c172-209.webp|540]]
>
> 2386 CHAPTER 29. CLOSED-LOOP CONTROL is no conceptual limitation to the location of the PID function block. In a fieldbus control system where the control “intelligence” is distributed all the way to the field instrument devices themselves, there are no limits to system flexibility.

## 29.14 Practical PID controller features

> [!sec]- Read 29.14
> In order for any PID controller to be practical, it must be able to do more than just implement the PID equation. This section identifies and explains some of the basic features found on most (but not all!) modern PID controllers:
>
> - Manual versus Automatic mode
>
> - Output tracking
>
> - Setpoint tracking
>
> - Alarming
>
> - PV characterization and damping
>
> - Setpoint limits
>
> - Output limits
>
> - PID tuning security
>
> 29.14. PRACTICAL PID CONTROLLER FEATURES 2387
>
> #### 29.14.1 Manual and automatic modes
>
> When a controller continually calculates output values based on PV and SP values over time, it is said to be operating in automatic mode. This mode, of course, is what is necessary to regulate any process. There are times, however, when it is desirable to allow a human operator to manually “override” the automatic action of the PID controller. Applicable instances include process startup and shut-down events, emergencies, and maintenance procedures. A controller that is being “overridden” by a human being is said to be in manual mode.
>
> A very common application of manual mode is during maintenance of the sensing element or transmitter. If an instrument technician needs to disconnect a process transmitter for calibration or replacement, the controller receiving that transmitter’s signal cannot be left in automatic mode. If it is, then the controller may42 take sudden corrective action the moment the transmitter’s signal goes dead. If the controller is first placed in manual mode before the technician disconnects the transmitter, however, the controller will ignore any changes in the PV signal, letting its output signal be adjusted at will by the human operator. If there is another indicator of the same process variable as the one formerly reported by the disconnected transmitter, the human operator may elect to read that other indicator and play the part of a PID controller, manually adjusting the final control element to maintain the alternate indicator at setpoint while the technician completes the transmitter’s maintenance.
>
> An extension of this “mode” concept applies to controllers configured to receive a setpoint from another device (called a remote or cascaded setpoint). In addition to an automatic and a manual mode selection, a third selection called cascade exists to switch the controller’s setpoint from human operator control to remote (or “cascade”) control.
>
> ![[c172-210.webp|540]]
>
> 2388 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.14.2 Output and setpoint tracking
>
> The provision of manual and automatic operating modes creates a set of potential problems for the PID controller. If, for example, a PID controller is switched from automatic to manual mode by a human operator, and then the output is manually adjusted to some new value, what will the output value do when the controller is switched back to automatic mode? In some crude PID controller designs, the result would be an immediate “jump” back to the output value calculated by the PID equation while the controller was in manual. In other words, some controllers never stop evaluating the PID equation – even while in manual mode – and will default to that automatically-calculated output value when the operating mode is switched from manual to automatic.
>
> This can be very frustrating to the human operator, who may wish to use the controller’s manual mode as a way to change the controller’s bias value. Imagine, for example, that a PD controller (no integral action) is operating in automatic mode at some low output value, which happens to be too low to achieve the desired setpoint. The operator switches the controller to manual mode and then raises the output value, allowing the process variable to approach setpoint. When PV nearly equals SP, the operator switches the controller’s mode back to automatic, expecting the PID equation to start working again from this new starting point. In a crude controller, however, the output would jump back to some lower value, right where the PD equation would have placed it for these PV and SP conditions.
>
> A feature designed to overcome this problem – which is so convenient that I consider it an essential feature of any controller with a manual mode – is called output tracking. With output tracking, the bias value of the controller shifts every time the controller is placed into manual mode and the output value manually changed. Thus, when the controller is switched from manual mode to automatic mode, the output does not immediately jump to some previously-calculated value, but rather “picks up” from the last manually-set value and begins to control from that point as dictated by the PID equation. In other words, output tracking allows a human operator to arbitrarily oﬀset the output of a PID controller by switching to manual mode, adjusting the output value, and then switching back to automatic mode. The output will continue its automatic action from this new starting point instead of the old starting point.
>
> A very important application of output tracking is in the manual correction of integral wind-up (sometimes called reset windup or just windup). This is what happens to a controller with integral action if for some reason the process variable cannot achieve setpoint no matter how far the output signal value is driven by integral action. An example might be on a temperature controller where the source of heat for the process is a steam system. If the steam system shuts down, the temperature controller cannot warm the process up to the temperature setpoint value no matter how far open the steam valve is driven by integral action. If the steam system is shut down for too long, the result will be a controller output saturated at maximum value in a futile attempt to warm the process. If and when the steam system starts back up, the controller’s saturated output will now send too much heating steam to the process, causing the process temperature to overshoot setpoint until integral action drives the output signal back down to some reasonable level. This situation may be averted, however, if the operator switches the temperature controller to manual mode as soon as the steam system shuts down. Even if this preventive step is not taken, the problem of overshoot may be averted upon steam system start-up if the operator uses output tracking by quickly switching the controller into manual mode, adjusting the output down to a reasonable level, and then switching back into automatic mode so that the controller’s output value is no longer “wound up” at a high
>
> 29.14. PRACTICAL PID CONTROLLER FEATURES 2389 level43.
>
> A similar feature to output tracking – also designed for the convenience of a human operator switching a PID controller between automatic and manual modes – is called setpoint tracking. The purpose of setpoint tracking is to equalize SP and PV while the controller is in manual mode, so that when the controller gets switched back into automatic mode, it will begin its automatic operation with no error (PV = SP).
>
> This feature is most useful during system start-ups, where the controller may have diﬃculty controlling the process in automatic mode under unusual conditions. Operators often prefer to run certain control loops in manual mode from the time of initial start-up until such time that the process is near normal operating conditions. At that point, when the operator is content with the stability of the process, the controller is assigned the responsibility of maintaining the process at setpoint. With setpoint tracking present in the controller, the controller’s SP value will be held equal to the PV value (whatever that value happens to be) for the entire time the controller is in manual mode. Once the operator decides it is proper to switch the controller into automatic mode, the SP value freezes at that last manual-mode PV value, and the controller will continue to control the PV at that SP value. Of course, the operator is free to adjust the SP value to any new value while the controller is in automatic mode, but this is at the operator’s discretion.
>
> Without setpoint tracking, the operator would have to make a setpoint adjustment either before or after switching the controller from manual mode to automatic mode, in order to ensure the controller was properly set up to maintain the process variable at the desired value. With setpoint tracking, the setpoint value will default to the process variable value when the controller was last in manual mode, which (it is assumed) will be close enough to the desired value to suﬃce for continued operation.
>
> Unlike output tracking, for which there is virtually no reason not to have the feature present in a PID controller, there may very well be applications where we do not wish to have setpoint tracking. For some processes44, the setpoint value should remain fixed at all times, and as such it would be undesirable to have the setpoint value drift around with the process variable value every time the controller was placed into manual mode.
>
> ![[c172-211.webp|540]]
>
> 2390 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.14.3 Alarm capabilities
>
> A common feature on many instrument systems is the ability to alert personnel to the onset of abnormal process conditions. The general term for this function is alarm. Process alarms may be triggered by process switches directly sensing abnormal conditions (e.g. high-temperature switches, low-level alarms, low-flow alarms, etc.), in which case they are called hard alarms. A soft alarm, by contrast, is an alarm triggered by some continuous measurement (i.e. a signal from a process transmitter rather than a process switch) exceeding a pre-programmed alarm limit value.
>
> Since PID controllers are designed to input continuous process measurements, it makes sense that a controller could be equipped with programmable alarm limit values as well, to provide “soft” alarm capability without adding additional instruments to the loop45. Not only is PV alarming easy to implement in most PID controllers, but deviation alarming is easy to implement as well. A “deviation alarm” is a soft alarm triggered by excessive deviation (error) between PV and SP. Such an event indicates control problems, since a properly-operating feedback loop should be able to maintain reasonable agreement between PV and SP at all times.
>
> Alarm capabilities find their highest level of refinement in modern distributed control systems (DCS), where the networked digital controllers of a DCS provide convenient access and advanced management of hard and soft alarms alike. Not only can alarms be accessed from virtually any location in a facility in a DCS, but they are usually time-stamped and archived for later analysis, which is an extremely important feature for the analysis of emergency events, and the continual improvement of process safety.
>
> #### 29.14.4 Output and setpoint limiting
>
> In some process applications, it may not be desirable to allow the controller to automatically manipulate the final control element (control valve, variable-speed motor, heater) over its full 0% - 100% range. In such applications, a useful controller feature is an output limit. For example, a PID flow controller may be configured to have a minimum output limit of 5%, so that it is not able to close the control valve any further than the 5% open position in order to maintain “minimum flow” through a pump. The valve may still be fully closed (0% stem position) in manual mode, but just not in automatic mode46.
>
> Similarly, setpoint values may be internally limited in some PID controllers, such that an operator cannot adjust the setpoint above some limiting value or below some other limiting value. In the event that the process variable must be driven outside these limits, the controller may be placed in manual mode and the process “manually” guided to the desired state by an operator.
>
> ![[c172-212.webp|540]]
>
> 29.14. PRACTICAL PID CONTROLLER FEATURES 2391
>
> #### 29.14.5 Security
>
> There is justifiable reason to prevent certain personnel from having access to certain parameters and configurations on PID controllers. Certainly, operations personnel need access to setpoint adjustments and automatic/manual mode controls, but it may be unwise to grant those same operators unlimited access to PID tuning constants and output limits. Similarly, instrument technicians may require access to a PID controller’s tuning parameters, but perhaps should be restricted from editing configuration programs maintained by the engineering staﬀ.
>
> Most digital PID controllers have some form of security access control, allowing for diﬀerent levels of permission in altering PID controller parameters and configurations. Security may be crude (a hidden switch located on a printed circuit board, which only the maintenance personnel should know about), sophisticated (login names and passwords, like a multi-user computer system), or anything in between, depending on the level of development invested in the feature by the controller’s manufacturer.
>
> An interesting solution to the problem of security in the days of analog control systems was the architecture of Foxboro’s SPEC 200 analog electronic control system. The controller displays, setpoint adjustments, and auto/manual mode controls were located on the control room panel where anyone could access them. All other adjustments (PID settings, alarm settings, limit settings) could be located in the nest area where all the analog circuit control cards resided. Since the “nest” racks could be physically located in a room separate from the control room, personnel access to the nest room served as access security to these system parameters.
>
> At first, the concept of controller parameter security may seen distrustful and perhaps even insulting to those denied access, especially when the denied persons possess the necessary knowledge to understand the functions and consequences of those parameters. It is not uncommon for soft alarm values to be “locked out” from operator access despite the fact that operators understand very well the purpose and functions of these alarms. At some facilities, PID tuning is the exclusive domain of process engineers, with instrument technicians and operators alike barred from altering PID tuning constants even though some operators and many technicians may well understand PID controller tuning.
>
> When considering security access, there is more to regard than just knowledge or ability. At a fundamental level, security is a task of limiting access commensurate with responsibility. In other words, security restrictions exist to exclude those not charged with particular responsibilities. Knowledge and ability are necessary conditions of responsibility (i.e. one cannot reasonably be held responsible for something beyond their knowledge or control), but they are not suﬃcient conditions of responsibility (i.e. knowing how to, and being able to perform a task does not confer responsibility for that task getting completed). An operator may very well understand how and why a soft alarm on a controller works, but the responsibility for altering the alarm value may reside with someone else whose job description it is to ensure the alarm values correspond to plant-wide policies.
>
> 2392 CHAPTER 29. CLOSED-LOOP CONTROL

## 29.15 Digital PID algorithms

> [!sec]- Read 29.15
> Instrument technicians should not have to concern themselves over the programming details internal to digital PID controllers. Ideally, a digital PID controller should simply perform the task of executing PID control with all the necessary features (setpoint tracking, output limiting, etc.) without the end-user having to know anything about those details. However, in my years of experience I have seen enough examples of poor PID implementation to warrant an explanatory section in this book, both so instrumentation professionals may recognize poor PID implementation when they see it, and also so those with the responsibility of designing PID algorithms may avoid some common mistakes.
>
> #### 29.15.1 Introduction to pseudocode
>
> In order to show digital algorithms, I will use a form of notation called pseudocode: a textbased language instructing a digital computing device to implement step-by-step procedures. “Pseudocode” is written to be easily read and understood by human beings, yet similar enough in syntax and structure to real computer programming languages for a human programmer to be able to easily translate to a high-level programming language such as BASIC, C++, or Java. Since pseudocode is not a formal computer language, we may use it to very eﬃciently describe certain algorithms (procedures) without having to abide by strict “grammatical” rules as we would if writing in a formal language such as BASIC, C++, or Java.
>
> Program loops
>
> Each line of text in the following listing represents a command for the digital computer to follow, one by one, in order from top to bottom. The LOOP and ENDLOOP markers represent the boundaries of a program loop, where the same set of encapsulated commands are executed over and over again in cyclic fashion:
>
> Pseudocode listing 47
>
> LOOP
>
> PRINT ” Hello World !” // This l i n e p r i n t s t e x t to the screen OUTPUT audible beep on the speaker // This l i n e beeps the speaker ENDLOOP
>
> In this particular case, the result of this program’s execution is a continuous printing of the words “Hello World!” to the computer’s display with a single “beep” tone accompanying each printed line. The words following a double-slash (//) are called comments, and exist only to provide explanatory text for the human reader, not the computer. Admittedly, this example program would be both impractical and annoying to actually run in a computer, but it does serve to illustrate the basic concept of a program “loop” shown in pseudocode.
>
> ![[c172-213.webp|539]]
>
> 29.15. DIGITAL PID ALGORITHMS 2393
>
> Assigning values
>
> For another example of pseudocode, consider the following program. This code causes a variable (x) in the computer’s memory to alternate between two values of 0 and 2 indefinitely:
>
> Pseudocode listing
>
> DECLARE x to be an i n t e ge r variable SET x = 2 // I n i t i a l i z i n g the value of x
>
> LOOP
>
> // This SET command a l t e r n a t e s the value of x with each pass SET x = 2 −x ENDLOOP
>
> The first instruction in this listing declares the type of variable x will be. In this case, x will be an integer variable, which means it may only represent whole-number quantities and their negative counterparts – no other values (e.g. fractions, decimals) are possible. If we wished to limit the scope of x even further to represent just 0 or 1 (i.e. a single bit), we would have to declare it as a Boolean variable. If we required x to be able to represent fractional values as well, we would have to declare it as a floating-point variable. Variable declarations are important in computer programming because it instructs the computer how much space in its random-access memory to allocate to each variable, which necessarily limits the range of numbers each variable may represent.
>
> The next instruction initializes x to a value of two. Like the declaration, this instruction need only happen once at the beginning of the program’s execution, and never again so long as the program continues to run. The single SET statement located between the LOOP and ENDLOOP markers, however, repeatedly executes as fast as the computer’s processor allows, causing x to rapidly alternate between the values of two and zero.
>
> It should be noted that the “equals” sign (=) in computer programming often has a diﬀerent meaning from that commonly implied in ordinary mathematics. When used in conjunction with the SET command, an “equals” sign assigns the value of the right-hand quantity to the left-hand variable. For example, the command SET x = 2 −x tells the computer to first calculate the quantity 2 −x and then set the variable x to this new value. It definitely does not mean to imply x is actually equal in value to 2 −x, which would be a mathematical contradiction. Thus, you should interpret the SET command to mean “set equal to . . .”
>
> 2394 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Testing values (conditional statements)
>
> If we mean to simply test for an equality between two quantities, we may use the same symbol (=) in the context of a diﬀerent command, such as “IF”:
>
> Pseudocode listing
>
> DECLARE x to be an i n t e ge r variable
>
> LOOP
>
> // ( other code manipulating the value of x goes here )
>
> IF x = 5 THEN
>
> PRINT ”The value of the number i s 5” OUTPUT audible beep on the speaker ENDIF ENDLOOP
>
> This program repeatedly tests whether or not the variable x is equal to 5, printing a line of text and producing a “beep” on the computer’s speaker if that test evaluates as true. Here, the context of the IF command tells us the equals sign is a test for equality rather than a command to assign a new value to x. If the condition is met (x = 5) then all commands contained within the IF/ENDIF set are executed.
>
> Some programming languages draw a more explicit distinction between the operations of equality test versus assignment by using diﬀerent symbol combinations. In C and C++, for example, a single equals sign (=) represents assignment while a double set of equals signs (==) represents a test for equality. In Structured Text (ST) PLC programming, a single equals sign (=) represents a test for equality, while a colon plus equals sign (:=) represents assignment. The combination of an exclamation point and an equals sign (!=) represents “not equal to,” used as a test condition to check for inequality between two quantities.
>
> 29.15. DIGITAL PID ALGORITHMS 2395
>
> Branching and functions
>
> A very important feature of any programming language is the ability for the path of execution to change (i.e. the program “flow” to branch in another direction) rather than take the exact same path every time. We saw shades of this with the IF statement in our previous example program: the computer would print some text and output a beep sound if the variable x happened to be equal to 5, but would completely skip the PRINT and OUTPUT commands if x happened to be any other value.
>
> An elegant way to modularize a program into separate pieces involves writing portions of the program as separate functions which may be “called” as needed by the main program. Let us examine how to apply this concept to the following conditional program:
>
> Pseudocode listing
>
> DECLARE x to be an i n t e ge r variable
>
> LOOP
>
> // ( other code manipulating the value of x goes here )
>
> IF x = 5 THEN
>
> PRINT ”The value of the number i s 5” OUTPUT audible beep on the speaker ELSEIF x = 7 THEN
>
> PRINT ”The value of the number i s 7” OUTPUT audible beep on the speaker ELSEIF x = 11 THEN
>
> PRINT ”The value of the number i s 11” OUTPUT audible beep on the speaker ENDIF ENDLOOP
>
> This program takes action (printing and outputting beeps) if ever the variable x equals either 5, 7, or 11, but not for any other values of x. The actions taken with each condition are quite similar: print the numerical value of x and output a single beep. In fact, one might argue this code is ugly because we have to keep repeating one of the commands verbatim: the OUTPUT command for each condition where we wish to computer to output a beep sound.
>
> 2396 CHAPTER 29. CLOSED-LOOP CONTROL
>
> We may streamline this program by placing the PRINT and OUTPUT commands into their own separate “function” written outside the main loop, and then call that function whenever we need it. The boundaries of this function’s code are marked by the BEGIN and END labels shown near the bottom of the listing:
>
> Pseudocode listing
>
> DECLARE n to be an i n t e ge r variable DECLARE x to be an i n t e ge r variable DECLARE PrintAndBeep to be a function
>
> LOOP
>
> // ( other code manipulating the value of x goes here )
>
> IF x = 5 OR x = 7 OR x = 11 THEN
>
> CALL PrintAndBeep (x) ENDIF ENDLOOP
>
> BEGIN PrintAndBeep (n)
>
> PRINT ”The value of the number i s ” (n) ”!” OUTPUT audible beep on the speaker RETURN END PrintAndBeep
>
> The main program loop is much shorter than before because the repetitive tasks of printing the value of x and outputting beep sounds has been moved to a separate function. In older computer languages, this was known as a subroutine, the concept being that flow through the main program (the “routine”) would branch to a separate sub-program (a “subroutine”) to do some specialized task and then return back to the main program when the sub-program was done with its task.
>
> Note that the program execution flow never reaches the PrintAndBeep function unless x happens to equal 5, 7, or 11. If the value of x never matches any of those specific conditions, the program simply keeps looping between the LOOP and ENDLOOP markers.
>
> 29.15. DIGITAL PID ALGORITHMS 2397
>
> Note also how the value of x gets passed on to the PrintAndBeep function, then read inside that function under another variable name, n. This was not strictly necessary for the purpose of printing the value of x, since x is the only variable in the main program. However, the use of a separate (“local”) variable within the PrintAndBeep function enables us at some later date to use that function to act on other variables within the main program while avoiding conflict. Take this program for example:
>
> Pseudocode listing
>
> DECLARE n to be an i n t e ge r variable DECLARE x to be an i n t e ge r variable DECLARE y to be an i n t e ge r variable DECLARE PrintAndBeep to be a function
>
> LOOP
>
> // ( other code manipulating the value of x and y goes here )
>
> IF x = 5 OR x = 7 OR x = 11 THEN
>
> CALL PrintAndBeep (x) ENDIF
>
> IF y = 0 OR y = 2 THEN
>
> CALL PrintAndBeep (y) ENDIF ENDLOOP
>
> BEGIN PrintAndBeep (n)
>
> PRINT ”The value of the number i s ” (n) ”!” OUTPUT audible beep on the speaker RETURN END PrintAndBeep
>
> Here, the PrintAndBeep function gets used to print certain values of x, then re-used to print certain values of y. If we had used x within the PrintAndBeep function instead of its own variable (n), the function would only be useful for printing the value of x. Being able to pass values to functions makes those functions more useful.
>
> A final note on branching and functions: most computer languages allow a function to call itself if necessary. This concept is known as recursion in computer science.
>
> 2398 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.15.2 Position versus velocity algorithms
>
> The canonical “ideal” or “ISA” variety of PID equation takes the following form:
>
> ![[c172-214.webp|98]]
>
> ![[c172-215.webp|55]]
>
> e + 1
>
> Where, m = Controller output e = Error (SP −PV or PV −SP, depending on controller action being direct or reverse) Kp = Controller gain τi = Integral (reset) time constant τd = Derivative (rate) time constant
>
> The same equation may be written in terms of “gains” rather than “time constants” for the integral and derivative terms. This re-writing exhibits the advantage of consistency from the perspective of PID tuning, where each tuning constant has the same (increasing) eﬀect as its numerical value grows larger:
>
> ![[c172-216.webp|183]]
>
> Where, m = Controller output e = Error Kp = Controller gain Ki = Integral (reset) gain (repeats per unit time) Kd = Derivative (rate) gain
>
> 29.15. DIGITAL PID ALGORITHMS 2399
>
> However the equation is written, there are two major ways in which it is commonly implemented in a digital computer. One way is the position algorithm, where the result of each pass through the program “loop” calculates the actual output value. If the final control element for the loop is a control valve, this value will be the position of that valve’s stem, hence the name position algorithm. The other way is the so-called velocity algorithm, where the result of each pass through the program “loop” calculates the amount the output value will change. Assuming a control valve for the final control element once again, the value calculated by this algorithm is the distance the valve stem will travel per scan of the program. In other words, the magnitude of this value describes how fast the valve stem will travel, hence the name velocity algorithm.
>
> Mathematically, the distinction between the position and velocity algorithms is a matter of diﬀerentials: the position equation solves for the output value (m) directly while the velocity equation solves for small increments (diﬀerentials) of m, or dm.
>
> A comparison of the position and velocity equations shows both the similarities and the diﬀerences:
>
> ![[c172-217.webp|184]]
>
> Position equation
>
> Velocity equation
>
> Of the two approaches to implementing PID control, the position algorithm makes the most intuitive sense and is the easiest to understand.
>
> We will begin our exploration of both algorithms by examining their application to proportionalonly control. This will be a simpler and “gentler” introduction than showing how to implement full PID control. The two respective proportional-only control equations we will consider are shown here:
>
> m = Kpe + Bias Position equation for P-only control dm = Kpde Velocity equation for P-only control
>
> You will notice how a “bias” term is required in the position equation to keep track of the output’s “starting point” each time a new output value is calculated. No such term is required in the velocity equation, because the computer merely calculates how far the output moves from its last value rather than the output’s value from some absolute reference.
>
> 2400 CHAPTER 29. CLOSED-LOOP CONTROL
>
> First, we will examine a simple pseudocode program for implementing the proportional-only equation in its “position” form:
>
> Pseudocode listing for a “position algorithm” proportional-only controller
>
> DECLARE PV, SP, and Out to be floating −point v a r i a b l e s DECLARE K p , Error , and Bias to be floating −point v a r i a b l e s DECLARE Action , and Mode to be boolean v a r i a b l e s
>
> LOOP
>
> SET PV = analog input channel N // Update PV SET K p = operator input channel Gain // From operator i n t e r f a c e
>
> IF Action = 1 THEN
>
> SET Error = SP −PV // Calculate error assuming reverse action ELSE THEN
>
> SET Error = PV −SP // Calculate error assuming d i r e c t action ENDIF
>
> IF Mode = 1 THEN // Automatic mode ( i f Mode = 1) SET Out = K p ∗Error + Bias SET SP = operator input channel SP // From operator i n t e r f a c e ELSE THEN // Manual mode ( i f Mode = 0) SET Out = operator input channel Out // From operator i n t e r f a c e SET SP = PV // Setpoint tracking SET Bias = Out // Output tracking ENDIF ENDLOOP
>
> The first SET instructions within the loop update the PV to whatever value is being measured by the computer’s analog input channel (channel N in this case), and the K p variable to whatever value is entered by the human operator through the use of a keypad, touch-screen interface, or networked computer. Next, a set of IF/THEN conditionals determines which way the error should be calculated: Error = SP −PV if the control action is “reverse” (Action = 1) and Error = PV − SP if the control action is “direct” (Action = 0).
>
> The next set of conditional instructions determines what to do in automatic versus manual modes. In automatic mode (Mode = 1), the output value is calculated according to the position equation and the setpoint comes from a human operator’s input. In manual mode (Mode = 0), the output value is no longer calculated by an equation but rather is obtained from the human operator’s input, the setpoint is forced equal to the process variable, and the Bias value is continually made equal to the value of the output. Setting SP = PV provides the convenient feature of setpoint tracking, ensuring an initial error value of zero when the controller is switched back to automatic mode. Setting the Bias equal to the output provides the essential feature of output tracking, where the controller begins automatic operation at an output value precisely equal to the last manual-mode output value.
>
> 29.15. DIGITAL PID ALGORITHMS 2401
>
> Next, we will examine a simple pseudocode program for implementing the proportional-only equation in its “velocity” form:
>
> Pseudocode listing for a “velocity algorithm” proportional-only controller
>
> DECLARE PV, SP, and Out to be floating −point v a r i a b l e s DECLARE K p , Error , and l a s t E r r o r to be floating −point v a r i a b l e s DECLARE Action , and Mode to be boolean v a r i a b l e s
>
> LOOP
>
> SET PV = analog input channel N // Update PV SET K p = operator input channel Gain // From operator i n t e r f a c e SET l a s t E r r o r = Error
>
> IF Action = 1 THEN
>
> SET Error = SP −PV // Calculate error assuming reverse action ELSE THEN
>
> SET Error = PV −SP // Calculate error assuming d i r e c t action ENDIF
>
> IF Mode = 1 THEN // Automatic mode ( i f Mode = 1) SET Out = Out + (K p ∗( Error −l a s t E r r o r )) SET SP = operator input channel SP // From operator i n t e r f a c e ELSE THEN // Manual mode ( i f Mode = 0) SET Out = operator input channel Out // From operator i n t e r f a c e SET SP = PV // Setpoint tracking ENDIF ENDLOOP
>
> The code for the velocity algorithm is mostly identical to the code for the position algorithm, with just a few minor changes. The first diﬀerence we encounter in reading the code from top to bottom is that we calculate a new variable called “last Error” immediately prior to calculating a new value for Error. The reason for doing this is to provide a way to calculate the diﬀerential change in error (de) from scan to scan of the program. The variable “last Error” remembers the value of Error during the previous scan of the program. Thus, the expression “Error −last Error” is equal to the amount the error has changed from last scan to the present scan.
>
> When the time comes to calculate the output value in automatic mode, we see the SET command calculating the change in output (K p multiplied by the change in error), then adding this change in output to the existing output value to calculate a new output value. This is how the program translates calculated output increments into an actual output value to drive a final control element. The mathematical expression “K p \* (Error −last Error)” defines the incremental change in output value, and this increment is then added to the current output value to generate a new output value.
>
> From a human operator’s point of view, the position algorithm and the velocity algorithm are identical with one exception: how each controller reacts to a sudden change in gain (K p). To understand this diﬀerence, let us perform a “thought experiment” where we imagine a condition of
>
> 2402 CHAPTER 29. CLOSED-LOOP CONTROL constant error between PV and SP. Suppose the controller is operating in automatic mode, with a setpoint of 60% and a (steady) process variable value of 57%. We should not be surprised that a constant error might exist for a proportional-only controller, since we should be well aware of the phenomenon of proportional-only oﬀset.
>
> How will this controller react if the gain is suddenly increased in value while operating in automatic mode? If the controller executes the position algorithm, the result of a sudden gain change will be a sudden change in its output value, since output is a direct function of error and gain. However, if the controller executes the velocity algorithm, the result of a sudden gain change will be no change to the output at all, so long as the error remains constant. Only when the error begins to change will there be any noticeable diﬀerence in the controller’s behavior compared to how it acted before the gain change. This is because the velocity algorithm is a function of gain and change in error, not error directly.
>
> Comparing the two responses, the velocity algorithm’s response to changes in gain is regarded as “better-mannered” than the position algorithm’s response to changes in gain. When tuning a controller, we would rather not have the controller’s output suddenly jump in response to simple gain changes48, and so the velocity algorithm is generally preferred. If we allow the gain of the algorithm to be set by another process variable49, the need for “stable” gain-change behavior becomes even more important.
>
> ![[c172-218.webp|540]]
>
> 29.16. NOTE TO STUDENTS 2403

## 29.16 Note to students

> [!sec]- Read 29.16
> PID control can be a frustrating subject for many students, even those with previous knowledge of calculus. At times it can seem like an impossibly abstract concept to master.
>
> Thankfully, there is a relatively simple way to make PID control more “real,” and that is hands-on experience with a real PID controller. I advise you acquire an electronic single-loop PID controller50 and set it up with an adjustable DC power supply and milliammeter as such:
>
> ![[c172-219.webp|422]]
>
> Most electronic controllers input a 1 to 5 VDC signal for the process variable (often with a 250 ohm resistor connected across the input terminals to generate a 1-5 VDC drop from a 4-20 mA current signal, which you will not need here). By adjusting the DC power supply between 1 and 5 volts DC, you will simulate a transmitter signal to the controller’s input between 0% and 100%.
>
> The milliammeter reads current output by the controller, 4 mA representing a 0% output signal and 20 mA representing a 100% output signal. With the power supply and milliammeter both connected to the appropriate terminals on the controller, you are all set to simulate input conditions and watch the controller’s output response.
>
> This arrangement does not simulate a process, and so there will be no feedback for you to observe. The purpose of this setup is to simply learn how the controller is supposed to respond to diﬀerent PV and SP conditions, so that you may gain an intuitive “feel” for the PID algorithm to supplement your theoretical understanding of it. Experimentation with a real process (or even a simulated process) comes later (see section 30.6 beginning on page 2493).
>
> ![[c172-220.webp|540]]
>
> 2404 CHAPTER 29. CLOSED-LOOP CONTROL
>
> Once you have all components connected, you should check to see that everything works:
>
> - Set power supply to 1, 3, and then 5 volts DC. The controller’s PV display should read 0%, 50%, and 100%, respectively. The PV display should follow closely to the power supply voltage signal over time. If the display seems to “lag” behind the power supply adjustment, then it means the controller has damping configured for the input signal. You should keep the damping set to the minimum possible value, so the controller is as responsive as it can be.
>
> - Put the controller in manual mode and set the output to 0%, 50%, and then 100%. The milliammeter should register 4 mA, 12 mA, and 20 mA, respectively.
>
> After checking these basic functions, you may proceed to do the following experiments. For each experiment, I recommend setting the PV input signal to 3 volts DC (50%), and manually setting the output to 50% (12 mA on the milliammeter). When you are ready to test the P,I,D responses of the controller, place the controller into automatic mode and then observe the results.
>
> #### 29.16.1 Proportional-only control action
>
> 1. Set the controller PV input to 50% (3 volts) and the output value to 50% in manual mode.
>
> 2. Configure the controller for reverse action (this is typically the default setting).
>
> 3. Configure the PID settings for proportional action only. This may be done by setting the gain equal to 1 (P.B. = 100%), the integral setting to zero repeats per minute (maximum minutes per repeat), and the derivative setting to zero minutes. Some controllers have the ability to switch to a “proportional-only” algorithm – if your controller has that ability, this is the best way to get set up for this exercise.
>
> 4. Switch the controller mode to “automatic.”
>
> 5. Adjust the PV signal to 75% (4 volts) and observe the output. How far does the output signal move from its starting value of 50%? How does the magnitude of this step relate to the magnitude of the PV step? Does the output signal drift or does it remain the same when you stop changing the PV signal?
>
> 6. Adjust the PV signal to 25% (2 volts) and observe the output. How far does the output signal move from its starting value of 50%? How does the magnitude of this step relate to the magnitude of the PV step? Does the output signal drift or does it remain the same when you stop changing the PV signal?
>
> 7. Change the controller’s gain setting to some diﬀerent value and repeat the previous two steps. How does the output step magnitude relate to the input step-changes in each case? Do you see the relationship between controller gain and how the output responds to changes in the input?
>
> 8. Smoothly vary the input signal back and forth between 0% and 100% (1 and 5 volts). How does the output respond when you do this? Try changing the gain setting again and re-checking.
>
> 9. Switch the controller’s action from reverse to direct, then repeat the previous step. How does the output respond now?
>
> 29.16. NOTE TO STUDENTS 2405
>
> #### 29.16.2 Integral-only control action
>
> 1. Set the controller PV input to 50% (3 volts) and the output value to 50% in manual mode.
>
> 2. Configure the controller for reverse action (this is typically the default setting).
>
> 3. Configure the PID settings for integral action only. If the controller has an “I-only” mode, this is the best way to get set up for this exercise. If there is no way to completely turn oﬀ proportional action, then I recommend setting the gain value to the minimum non-zero value allowed, and setting the integral constant to an aggressive value (many repeats per minute, or fractions of a minute per repeat). If your controller does have an integral-only option, I recommend setting the integral time constant at 1 minute. Set derivative action at zero minutes.
>
> 4. Switch the controller mode to “automatic.”
>
> 5. Adjust the PV signal to 75% (4 volts) and observe the output. Which way does the output signal move? Does the output signal drift or does it remain the same when you stop changing the PV signal? How does this action compare with the proportional-only test?
>
> 6. Adjust the PV signal to 25% (2 volts) and observe the output. Which way does the output signal move? Does the output signal drift or does it remain the same when you stop changing the PV signal? How does this action compare with the proportional-only test?
>
> 7. Change the controller’s integral setting to some diﬀerent value and repeat the previous two steps. How does the rate of output ramping relate to the input step-changes in each case? Do you see the relationship between the integral time constant and how the output responds to changes in the input?
>
> 8. Smoothly vary the input signal back and forth between 0% and 100% (1 and 5 volts). How does the output respond when you do this? Try changing the integral setting again and re-checking.
>
> 9. Where must you adjust the input signal to get the output to stop moving? When the output finally does settle, is its value consistent (i.e. does it always settle at the same value, or can it settle at diﬀerent values)?
>
> 10. Switch the controller’s action from reverse to direct, then repeat the previous two steps. How does the output respond now?
>
> 2406 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.16.3 Proportional plus integral control action
>
> 1. Set the controller PV input to 50% (3 volts) and the output value to 50% in manual mode.
>
> 2. Configure the controller for reverse action (this is typically the default setting).
>
> 3. Configure the PID settings with a proportional (gain) value of 1 (P.B. = 100%) and an integral value of 1 repeat per minute (or 1 minute per repeat). Set derivative action at zero minutes.
>
> 4. Switch the controller mode to “automatic.”
>
> 5. Adjust the PV signal to 75% (4 volts) and observe the output. Which way does the output signal move? Does the output signal drift or does it remain the same when you stop changing the PV signal? How does this action compare with the proportional-only test and with the integral-only test?
>
> 6. Adjust the PV signal to 25% (2 volts) and observe the output. Which way does the output signal move? Does the output signal drift or does it remain the same when you stop changing the PV signal? How does this action compare with the proportional-only test and with the integral-only test?
>
> 7. Change the controller’s gain setting to some diﬀerent value and repeat the previous two steps. Can you tell which aspect of the output signal’s response is due to proportional action and which aspect is due to integral action?
>
> 8. Change the controller’s integral setting to some diﬀerent value and repeat those same two steps. Can you tell which aspect of the output signal’s response is due to proportional action and which aspect is due to integral action?
>
> 9. Smoothly vary the input signal back and forth between 0% and 100% (1 and 5 volts). How does the output respond when you do this? Try changing the gain and/or integral settings again and re-checking.
>
> 10. Switch the controller’s action from reverse to direct, then repeat the previous two steps. How does the output respond now?
>
> 29.16. NOTE TO STUDENTS 2407
>
> #### 29.16.4 Proportional plus derivative control action
>
> 1. Set the controller PV input to 50% (3 volts) and the output value to 50% in manual mode.
>
> 2. Configure the controller for reverse action (this is typically the default setting).
>
> 3. Configure the PID settings with a proportional (gain) value of 1 (P.B. = 100%) and a derivative value of 1 minute. Set integral action at zero repeats per minute (maximum number of minutes per repeat).
>
> 4. Switch the controller mode to “automatic.”
>
> 5. Adjust the PV signal to 75% (4 volts) and observe the output. Which way does the output signal move? How does the output signal value compare while you are adjusting the input voltage versus after you reach 4 volts and take your hand oﬀthe adjustment knob? How does this action compare with the proportional-only test?
>
> 6. Adjust the PV signal to 25% (2 volts) and observe the output. Which way does the output signal move? How does the output signal value compare while you are adjusting the input voltage versus after you reach 4 volts and take your hand oﬀthe adjustment knob? How does this action compare with the proportional-only test?
>
> 7. Change the controller’s gain setting to some diﬀerent value and repeat the previous two steps. Can you tell which aspect of the output signal’s response is due to proportional action and which aspect is due to derivative action?
>
> 8. Change the controller’s derivative setting to some diﬀerent value and repeat those same two steps. Can you tell which aspect of the output signal’s response is due to proportional action and which aspect is due to derivative action?
>
> 9. Smoothly vary the input signal back and forth between 0% and 100% (1 and 5 volts). How does the output respond when you do this? Try changing the derivative setting again and re-checking.
>
> 10. Switch the controller’s action from reverse to direct, then repeat the previous two steps. How does the output respond now?
>
> 2408 CHAPTER 29. CLOSED-LOOP CONTROL
>
> #### 29.16.5 Full PID control action
>
> 1. Set the controller PV input to 50% (3 volts) and the output value to 50% in manual mode.
>
> 2. Configure the controller for reverse action (this is typically the default setting).
>
> 3. Configure the PID settings with a proportional (gain) value of 1 (P.B. = 100%), an integral value of 1 repeat per minute (or 1 minute per repeat), and a derivative action of 1 minute.
>
> 4. Switch the controller mode to “automatic.”
>
> 5. Adjust the PV signal to 75% (4 volts) and observe the output. Which way does the output signal move? Does the output signal drift or does it remain the same when you stop changing the PV signal? How does magnitude of the output signal compare while you are changing the input voltage, versus when the input signal is steady?
>
> 6. Adjust the PV signal to 25% (2 volts) and observe the output. Which way does the output signal move? Does the output signal drift or does it remain the same when you stop changing the PV signal? How does magnitude of the output signal compare while you are changing the input voltage, versus when the input signal is steady?
>
> 7. Change the controller’s gain setting to some diﬀerent value and repeat the previous two steps. Can you tell which aspect of the output signal’s response is due to proportional action, which aspect is due to integral action, and which aspect is due to derivative action?
>
> 8. Change the controller’s integral setting to some diﬀerent value and repeat the same two steps. Can you tell which aspect of the output signal’s response is due to proportional action, which aspect is due to integral action, and which aspect is due to derivative action?
>
> 9. Change the controller’s derivative setting to some diﬀerent value and repeat the same two steps. Can you tell which aspect of the output signal’s response is due to proportional action, which aspect is due to integral action, and which aspect is due to derivative action?
>
> 10. Smoothly vary the input signal back and forth between 0% and 100% (1 and 5 volts). How does the output respond when you do this? Try changing the gain, integral, and/or derivative settings again and re-checking.
>
> 11. Switch the controller’s action from reverse to direct, then repeat the previous two steps. How does the output respond now?
>
> 29.17. REVIEW OF FUNDAMENTAL PRINCIPLES 2409

## 29.17 Review of fundamental principles

> [!sec]- Read 29.17
> Shown here is a partial listing of principles applied in the subject matter of this chapter, given for the purpose of expanding the reader’s view of this chapter’s concepts and of their general interrelationships with concepts elsewhere in the book. Your abilities as a problem-solver and as a life-long learner will be greatly enhanced by mastering the applications of these principles to a wide variety of topics, the more varied the better.
>
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to proportional control algorithms.
>
> - Zero shift: any shift in the oﬀset of an instrument is fundamentally additive, being represented by the “intercept” (b) variable of the slope-intercept linear formula y = mx + b. Relevant to controller tuning: adjusting the “bias” of a loop controller always adds to or subtracts from its output signal.
>
> - Span shift: any shift in the gain of an instrument is fundamentally multiplicative, being represented by the “slope” (m) variable of the slope-intercept linear formula y = mx + b. Relevant to controller tuning: adjusting the “gain” of a loop controller always multiplies or divides the response of its output for a given input change.
>
> - Negative feedback: when the output of a system is degeneratively fed back to the input of that same system, the result is decreased (overall) gain and greater stability. Relevant to loop controller action: in order for a control system to be stable, the feedback must be negative.
>
> - Self-balancing pneumatic mechanisms: all self-balancing pneumatic instruments work on the principle of negative feedback maintaining a nearly constant baﬄe-nozzle gap. Forcebalance mechanisms maintain this constant gap by balancing force against force with negligible motion, like a tug-of-war. Motion-balance mechanisms maintain this constant gap by balancing one motion with another motion, like two dancers moving in unison.
>
> - Self-balancing opamp circuits: all self-balancing operational amplifier circuits work on the principle of negative feedback maintaining a nearly zero diﬀerential input voltage to the opamp. Making the “simplifying assumption” that the opamp’s diﬀerential input voltage is exactly zero assists in circuit analysis, as does the assumption that the input terminals draw negligible current.
>
> - Amplification: the control of a relatively large signal by a relatively small signal. Relevant to the role of loop controllers exerting influence over a process variable at the command of a measurement signal. In behaving as amplifiers, loop controllers may oscillate if certain criteria are met.
>
> - Barkhausen criterion: is overall loop gain is unity (1) or greater, and phase shift is 360o, the loop will sustain oscillations. Relevant to control system stability, explaining why the loop will “cycle” (oscillate) if gain is too high.
>
> - Time constant: (τ), defined as the amount of time it takes a system to change 63.2% of the way from where it began to where it will eventually stabilize. The system will be within 1%
>
> 2410 CHAPTER 29. CLOSED-LOOP CONTROL of its final value after 5 time constants’ worth of time has passed (5τ). Relevant to process control loops, where natural lags contribute to time constants, usually of multiple order.
>
> #### References
>
> “FOUNDATION Fieldbus”, document L454 EN, Samson AG, Frankfurt, Germany, 2000.
>
> “Identification and Description of Instrumentation, Control, Safety, and Information Systems and Components Implemented in Nuclear Power Plants”, EPRI, Palo Alto, CA: 2001. 1001503.
>
> Kernighan, Brian W. and Ritchie, Dennis M., The C Programming Language, Bell Telephone Laboratories, Incorporated, Murray Hill, NJ, 1978.
>
> Lavigne, John R., Instrumentation Applications for the Pulp and Paper Industry, The Foxboro Company, Foxboro, MA, 1979.
>
> Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Control Volume II, Third Edition, CRC Press, Boca Raton, FL, 1999.
>
> Mollenkamp, Robert A., Introduction to Automatic Process Control, Instrument Society of America, Research Triangle Park, NC, 1984.
>
> “Moore 353 Process Automation Controller User’s Manual”, document UM353-1, Revision 11, Siemens Energy and Automation, 2003.
>
> Shinskey, Francis G., Energy Conservation through Control, Academic Press, New York, NY, 1978.
>
> Shinskey, Francis G., Process-Control Systems – Application / Design / Adjustment, Second Edition, McGraw-Hill Book Company, New York, NY, 1979.
>
> “SPEC 200 Systems”, technical information document TI 200-100, Foxboro, 1980.
>
> “SPEC 200 System Configuration”, technical information document TI 200-105, Foxboro, January 1975.
>
> “SPEC 200 System Wiring”, technical information document TI 200-260, Foxboro, 1972.
>
> Ziegler, J. G., and Nichols, N. B., “Optimum Settings for Automatic Controllers”, Transactions of the American Society of Mechanical Engineers (ASME), Volume 64, pages 759-768, Rochester, NY, November 1942.

> [!pagefoot]
> [[172 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
