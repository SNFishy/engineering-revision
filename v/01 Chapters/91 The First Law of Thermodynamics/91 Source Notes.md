---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 91
page: "source"
field: "thermo"
title: "91 The First Law of Thermodynamics"
pdf_pages: [115, 146]
tags: ["oc/ch91", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 91"]]})
```

> [!tabs]
> **Source** [[91 Simple Notes|Simple]] [[91 Trainers|Trainers]] [[91 Derivations|Derivs]] [[91 Flashcards|Flashcards]] [[91 Practice Questions|Questions]] [[91 Exam Paper|Paper]] [[91 Definitions|Defs]] [[91 Equations|Eqns]] [[90 Source Notes|◀ 90]] [[92 Source Notes|92 ▶]]

# 91 · The First Law of Thermodynamics

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 91, "strip": true})
```

> [!hero] Chapter 91 · Source Notes
> Verbatim text of OpenStax, *University Physics Volume 2* (Ling, Sanny and Moebs). CC BY 4.0. Access for free at openstax.org. Book pages 115–146 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 91, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 91})
```

> [!toc]- Contents · 9 sections
> [[#Introduction|Introduction]] [[#3.1 Thermodynamic Systems|3.1]] [[#3.2 Work, Heat, and Internal Energy|3.2]] [[#3.3 First Law of Thermodynamics|3.3]] [[#FIRST LAW OF THERMODYNAMICS|FIRST LAW OF THERMODYNAMICS]] [[#3.4 Thermodynamic Processes|3.4]] [[#3.5 Heat Capacities of an Ideal Gas|3.5]] [[#3.6 Adiabatic Processes for an Ideal Gas|3.6]] [[#Chapter Review|Chapter Review]]

## Introduction

> [!sec]- Read Introduction
> ![[c91-001.webp|720]]
>
> *FIGURE 3.1 A weak cold front of air pushes all the smog in northeastern China into a giant smog blanket over the Yellow Sea, as captured by NASA’s Terra satellite in 2012. To understand changes in weather and climate, such as the event shown here, you need a thorough knowledge of thermodynamics. (credit: modification of work by NASA)*
>
> CHAPTER OUTLINE
>
> 3.1 Thermodynamic Systems 3.2 Work, Heat, and Internal Energy 3.3 First Law of Thermodynamics 3.4 Thermodynamic Processes 3.5 Heat Capacities of an Ideal Gas 3.6 Adiabatic Processes for an Ideal Gas
>
> INTRODUCTION
>
> Heat is the transfer of energy due to a temperature difference between two systems. Heat describes the process of converting from one form of energy into another. A car engine, for example, burns gasoline. Heat is produced when the burned fuel is chemically transformed into mostly and which are gases at the combustion temperature. These gases exert a force on a piston through a displacement, doing work and converting the piston’s kinetic energy into a variety of other forms—into the car’s kinetic energy; into electrical energy to run the spark plugs, radio, and lights; and back into stored energy in the car’s battery.
>
> Energy is conserved in all processes, including those associated with thermodynamic systems. The roles of heat transfer and internal energy change vary from process to process and affect how work is done by the system in that process. We will see that the first law of thermodynamics explains that a change in the internal energy of a system comes from changes in heat or work. Understanding the laws that govern thermodynamic processes and the relationship between the system and its surroundings is therefore paramount in gaining scientific knowledge of energy and energy consumption.

## 3.1 Thermodynamic Systems

> [!sec]- Read 3.1
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Define a thermodynamic system, its boundary, and its surroundings
>
> - Explain the roles of all the components involved in thermodynamics
>
> - Define thermal equilibrium and thermodynamic temperature
>
> - Link an equation of state to a system
>
> A thermodynamic system includes anything whose thermodynamic properties are of interest. It is embedded in its surroundings or environment; it can exchange heat with, and do work on, its environment through a boundary, which is the imagined wall that separates the system and the environment (Figure 3.2). In reality, the immediate surroundings of the system are interacting with it directly and therefore have a much stronger influence on its behavior and properties. For example, if we are studying a car engine, the burning gasoline inside the cylinder of the engine is the thermodynamic system; the piston, exhaust system, radiator, and air outside form the surroundings of the system. The boundary then consists of the inner surfaces of the cylinder and piston.
>
> ![[c91-002.webp|575]]
>
> Normally, a system must have some interactions with its surroundings. A system is called an isolated and closed system if it is completely separated from its environment—for example, a gas that is surrounded by immovable and thermally insulating walls. In reality, a closed system does not exist unless the entire universe is treated as the system, or it is used as a model for an actual system that has minimal interactions with its environment. Most systems are known as an open system, which can exchange energy and/or matter with its surroundings (Figure 3.3).
>
> ![[c91-003.webp|570]]
>
> When we examine a thermodynamic system, we ignore the difference in behavior from place to place inside the system for a given moment. In other words, we concentrate on the macroscopic properties of the system, which are the averages of the microscopic properties of all the molecules or entities in the system. Any thermodynamic system is therefore treated as a continuum that has the same behavior everywhere inside. We assume the system is in equilibrium. You could have, for example, a temperature gradient across the system. However, when we discuss a thermodynamic system in this chapter, we study those that have uniform properties throughout the system.
>
> Before we can carry out any study on a thermodynamic system, we need a fundamental characterization of the system. When we studied a mechanical system, we focused on the forces and torques on the system, and their balances dictated the mechanical equilibrium of the system. In a similar way, we should examine the heat transfer between a thermodynamic system and its environment or between the different parts of the system, and its balance should dictate the thermal equilibrium of the system. Intuitively, such a balance is reached if the temperature becomes the same for different objects or parts of the system in thermal contact, and the net heat transfer over time becomes zero.
>
> Thus, when we say two objects (a thermodynamic system and its environment, for example) are in thermal equilibrium, we mean that they are at the same temperature, as we discussed in Temperature and Heat. Let us consider three objects at temperatures and respectively. How do we know whether they are in thermal equilibrium? The governing principle here is the zeroth law of thermodynamics, as described in Temperature and Heat on temperature and heat:
>
> If object 1 is in thermal equilibrium with objects 2 and 3, respectively, then objects 2 and 3 must also be in thermal equilibrium.
>
> Mathematically, we can simply write the zeroth law of thermodynamics as
>
> This is the most fundamental way of defining temperature: Two objects must be at the same temperature thermodynamically if the net heat transfer between them is zero when they are put in thermal contact and have reached a thermal equilibrium.
>
> The zeroth law of thermodynamics is equally applicable to the different parts of a closed system and requires that the temperature everywhere inside the system be the same if the system has reached a thermal equilibrium. To simplify our discussion, we assume the system is uniform with only one type of material—for example, water in a tank. The measurable properties of the system at least include its volume, pressure, and temperature. The range of specific relevant variables depends upon the system. For example, for a stretched rubber band, the relevant variables would be length, tension, and temperature. The relationship between these three basic properties of the system is called the equation of state of the system and is written symbolically for a closed system as where V, p, and T are the volume, pressure, and temperature of the system at a given condition.
>
> ![[c91-004.webp|585]]
>
> In principle, this equation of state exists for any thermodynamic system but is not always readily available. The forms of for many materials have been determined either experimentally or theoretically. In the preceding chapter, we saw an example of an equation of state for an ideal gas,
>
> We have so far introduced several physical properties that are relevant to the thermodynamics of a thermodynamic system, such as its volume, pressure, and temperature. We can separate these quantities into two generic categories. The quantity associated with an amount of matter is an extensive variable, such as the volume and the number of moles. The other properties of a system are intensive variables, such as the pressure and temperature. An extensive variable doubles its value if the amount of matter in the system doubles, provided all the intensive variables remain the same. For example, the volume or total energy of the system doubles if we double the amount of matter in the system while holding the temperature and pressure of the system unchanged.

## 3.2 Work, Heat, and Internal Energy

> [!sec]- Read 3.2
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Describe the work done by a system, heat transfer between objects, and internal energy change of a system
>
> - Calculate the work, heat transfer, and internal energy change in a simple process
>
> We discussed the concepts of work and energy earlier in mechanics. Examples and related issues of heat transfer between different objects have also been discussed in the preceding chapters. Here, we want to expand these concepts to a thermodynamic system and its environment. Specifically, we elaborated on the concepts of heat and heat transfer in the previous two chapters. Here, we want to understand how work is done by or to a thermodynamic system; how heat is transferred between a system and its environment; and how the total energy of the system changes under the influence of the work done and heat transfer.
>
> #### Work Done by a System
>
> A force created from any source can do work by moving an object through a displacement. Then how does a thermodynamic system do work? Figure 3.4 shows a gas confined to a cylinder that has a movable piston at one end. If the gas expands against the piston, it exerts a force through a distance and does work on the piston. If the piston compresses the gas as it is moved inward, work is also done—in this case, on the gas. The work associated with such volume changes can be determined as follows: Let the gas pressure on the piston face be p. Then the force on the piston due to the gas is pA, where A is the area of the face. When the piston is pushed outward an infinitesimal distance dx, the magnitude of the work done by the gas is
>
> ![[c91-005.webp|585]]
>
> ![[c91-006.webp|373]]
>
> This integral is only meaningful for a quasi-static process, which means a process that takes place in infinitesimally small steps, keeping the system at thermal equilibrium. (We examine this idea in more detail later in this chapter.) Only then does a well-defined mathematical relationship (the equation of state) exist between the pressure and volume. This relationship can be plotted on a pV diagram of pressure versus volume, where the curve is the change of state. We can approximate such a process as one that occurs slowly, through a series of equilibrium states. The integral is interpreted graphically as the area under the pV curve (the shaded area of Figure 3.5). Work done by the gas is positive for expansion and negative for compression.
>
> ![[c91-007.webp|226]]
>
> *FIGURE 3.5 When a gas expands slowly from the work done by the system is represented by the shaded area under the pV curve.*
>
> Consider the two processes involving an ideal gas that are represented by paths AC and ABC in Figure 3.6. The first process is an isothermal expansion, with the volume of the gas changing its volume from . This isothermal process is represented by the curve between points A and C. The gas is kept at a constant temperature T by keeping it in thermal equilibrium with a heat reservoir at that temperature. From Equation 3.4 and the ideal gas law,
>
> ![[c91-008.webp|548]]
>
> The expansion is isothermal, so T remains constant over the entire process. Since n and R are also constant, the only variable in the integrand is V, so the work done by an ideal gas in an isothermal process is
>
> ![[c91-009.webp|181]]
>
> Notice that if (expansion), W is positive, as expected.
>
> The straight lines from A to B and then from B to C represent a different process. Here, a gas at a pressure first expands isobarically (constant pressure) and quasi-statically from , after which it cools quasi-statically at the constant volume until its pressure drops to . From A to B, the pressure is constant at p, so the work over this part of the path is
>
> ![[c91-010.webp|246]]
>
> From B to C, there is no change in volume and therefore no work is done. The net work over the path ABC is then
>
> A comparison of the expressions for the work done by the gas in the two processes of Figure 3.6 shows that they are quite different. This illustrates a very important property of thermodynamic work: It is path dependent. We cannot determine the work done by a system as it goes from one equilibrium state to another unless we know its thermodynamic path. Different values of the work are associated with different paths.
>
> ![[c91-011.webp|585]]
>
> #### EXAMPLE 3.1
>
> Studies of a van der Waals gas require an adjustment to the ideal gas law that takes into consideration that gas molecules have a definite volume (see The Kinetic Theory of Gases). One mole of a van der Waals gas has an equation of state where a and b are two parameters for a specific gas. Suppose the gas expands isothermally and quasi-statically from volume to volume How much work is done by the gas during the expansion?
>
> ![[c91-012.webp|139]]
>
> Because the equation of state is given, we can use Equation 3.4 to express the pressure in terms of V and T. Furthermore, temperature T is a constant under the isothermal condition, so V becomes the only changing variable under the integral.
>
> To evaluate this integral, we must express p as a function of V. From the given equation of state, the gas pressure is
>
> ![[c91-013.webp|97]]
>
> Because T is constant under the isothermal condition, the work done by 1 mol of a van der Waals gas in expanding from a volume to a volume is thus
>
> ![[c91-014.webp|294]]
>
> Significance
>
> By taking into account the volume of molecules, the expression for work is much more complex. If, however, we set and we see that the expression for work matches exactly the work done by an isothermal process for one mole of an ideal gas.
>
> #### CHECK YOUR UNDERSTANDING 3.1
>
> How much work is done by the gas, as given in Figure 3.6, when it expands quasi-statically along the path ADC?
>
> #### Internal Energy
>
> The internal energy of a thermodynamic system is, by definition, the sum of the mechanical energies of all the molecules or entities in the system. If the kinetic and potential energies of molecule i are and respectively, then the internal energy of the system is the average of the total mechanical energy of all the entities:
>
> ![[c91-015.webp|585]]
>
> where the summation is over all the molecules of the system, and the bars over K and U indicate average values. The kinetic energy of an individual molecule includes contributions due to its rotation and vibration, as well as its translational energy where is the molecule’s speed measured relative to the center of mass of the system. The potential energy is associated only with the interactions between molecule i and the other molecules of the system. In fact, neither the system’s location nor its motion is of any consequence as far as the internal energy is concerned. The internal energy of the system is not affected by moving it from the basement to the roof of a 100-story building or by placing it on a moving train.
>
> ![[c91-016.webp|56]]
>
> In an ideal monatomic gas, each molecule is a single atom. Consequently, there is no rotational or vibrational kinetic energy and . Furthermore, there are no interatomic interactions (collisions notwithstanding), so
>
> ![[c91-017.webp|125]]
>
> , which we set to zero. The internal energy is therefore due to translational kinetic energy only and
>
> ![[c91-018.webp|147]]
>
> From the discussion in the preceding chapter, we know that the average kinetic energy of a molecule in an ideal monatomic gas is where T is the Kelvin temperature of the gas. Consequently, the average mechanical energy per molecule of an ideal monatomic gas is also that is,
>
> ![[c91-019.webp|90]]
>
> ![[c91-020.webp|127]]
>
> The internal energy is just the number of molecules multiplied by the average mechanical energy per molecule. Thus for n moles of an ideal monatomic gas,
>
> ![[c91-021.webp|585]]
>
> Notice that the internal energy of a given quantity of an ideal monatomic gas depends on just the temperature and is completely independent of the pressure and volume of the gas. For other systems, the internal energy cannot be expressed so simply. However, an increase in internal energy can often be associated with an increase in temperature.
>
> We know from the zeroth law of thermodynamics that when two systems are placed in thermal contact, they eventually reach thermal equilibrium, at which point they are at the same temperature. As an example, suppose we mix two monatomic ideal gases. Now, the energy per molecule of an ideal monatomic gas is proportional to its temperature. Thus, when the two gases are mixed, the molecules of the hotter gas must lose energy and the molecules of the colder gas must gain energy. This continues until thermal equilibrium is reached, at which point, the temperature, and therefore the average translational kinetic energy per molecule, is the same for both gases. The approach to equilibrium for real systems is somewhat more complicated than for an ideal monatomic gas. Nevertheless, we can still say that energy is exchanged between the systems until their temperatures are the same.

## 3.3 First Law of Thermodynamics

> [!sec]- Read 3.3
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - State the first law of thermodynamics and explain how it is applied
>
> - Explain how heat transfer, work done, and internal energy change are related in any thermodynamic process
>
> Now that we have seen how to calculate internal energy, heat, and work done for a thermodynamic system undergoing change during some process, we can see how these quantities interact to affect the amount of change that can occur. This interaction is given by the first law of thermodynamics. British scientist and novelist C. P. Snow (1905–1980) is credited with a joke about the four laws of thermodynamics. His humorous statement of the first law of thermodynamics is stated “you can’t win,” or in other words, you cannot get more energy out of a system than you put into it. We will see in this chapter how internal energy, heat, and work all play a role in the first law of thermodynamics.
>
> Suppose Q represents the heat exchanged between a system and the environment, and W is the work done by or on the system. The first law states that the change in internal energy of that system is given by . Since added heat increases the internal energy of a system, Q is positive when it is added to the system and negative when it is removed from the system.
>
> When a gas expands, it does work and its internal energy decreases. Thus, W is positive when work is done by the system and negative when work is done on the system. This sign convention is summarized in Table 3.1. The first law of thermodynamics is stated as follows:
>
> ![[c91-022.webp|585]]

## FIRST LAW OF THERMODYNAMICS

> [!sec]- Read FIRST LAW OF THERMODYNAMICS
> Thermodynamic Sign Conventions for Heat and Work
>
> Process Convention
>
> ![[c91-023.webp|301]]
>
> Thermodynamic Sign Conventions for Heat and Work
>
> Process Convention
>
> ![[c91-024.webp|301]]
>
> The first law is a statement of energy conservation. It tells us that a system can exchange energy with its surroundings by the transmission of heat and by the performance of work. The net energy exchanged is then equal to the change in the total mechanical energy of the molecules of the system (i.e., the system’s internal energy). Thus, if a system is isolated, its internal energy must remain constant.
>
> Although Q and W both depend on the thermodynamic path taken between two equilibrium states, their difference does not. Figure 3.7 shows the pV diagram of a system that is making the transition from A to B repeatedly along different thermodynamic paths. Along path 1, the system absorbs heat and does work along path 2, it absorbs heat and does work and so on. The values of and may vary from path to path, but we have
>
> ![[c91-025.webp|246]]
>
> That is, the change in the internal energy of the system between A and B is path independent. In the chapter on potential energy and the conservation of energy, we encountered another path-independent quantity: the change in potential energy between two arbitrary points in space. This change represents the negative of the work done by a conservative force between the two points. The potential energy is a function of spatial coordinates, whereas the internal energy is a function of thermodynamic variables. For example, we might write for the internal energy. Functions such as internal energy and potential energy are known as state functions because their values depend solely on the state of the system.
>
> ![[c91-026.webp|583]]
>
> Often the first law is used in its differential form, which is
>
> Here is an infinitesimal change in internal energy when an infinitesimal amount of heat dQ is exchanged with the system and an infinitesimal amount of work dW is done by (positive in sign) or on (negative in sign) the system.
>
> ![[c91-027.webp|585]]
>
> #### EXAMPLE 3.2
>
> During a thermodynamic process, a system moves from state A to state B, it is supplied with 400 J of heat and does 100 J of work. (a) For this transition, what is the system’s change in internal energy? (b) If the system then moves from state B back to state A, what is its change in internal energy? (c) If in moving from A to B along a different path, of work is done on the system, how much heat does it absorb?
>
> ![[c91-028.webp|79]]
>
> The first law of thermodynamics relates the internal energy change, work done by the system, and the heat transferred to the system in a simple equation. The internal energy is a function of state and is therefore fixed at any given point regardless of how the system reaches the state.
>
> a. From the first law, the change in the system’s internal energy is b. Consider a closed path that passes through the states A and B. Internal energy is a state function, so is zero for a closed path. Thus
>
> This yields c. The change in internal energy is the same for any path, so and the heat exchanged is
>
> ![[c91-029.webp|214]]
>
> The negative sign indicates that the system loses heat in this transition.
>
> Significance
>
> When a closed cycle is considered for the first law of thermodynamics, the change in internal energy around the whole path is equal to zero. If friction were to play a role in this example, less work would result from this heat added. Example 3.3 takes into consideration what happens if friction plays a role.
>
> If the system were an ideal gas, the work would be the integral of , and positive work done by the system would imply an expansion ( ).
>
> Changing the path from A to B could not change the sign of the work done, since negative work would imply that
>
> , contradicting the conclusion reached in part a. Not every system is a gas, however, and not all work changes the volume of the system. For example, the work in this case may be a combination of positive work done by a spring being compressed a fixed amount and a variable, path dependent, amount of negative work by friction. In the first path of part a, friction does less work than the spring, so the total work is positive, but in the second path in part c, more of the work is done by friction, so the total work is negative.
>
> Notice that in Example 3.2, we did not assume that the transitions were quasi-static. This is because the first law is not subject to such a restriction. It describes transitions between equilibrium states but is not concerned with the intermediate states. The system does not have to pass through only equilibrium states. For example, if a gas in a steel container at a well-defined temperature and pressure is made to explode by means of a spark, some of the gas may condense, different gas molecules may combine to form new compounds, and there may be all sorts of turbulence in the container—but eventually, the system will settle down to a new equilibrium state. This system is clearly not in equilibrium during its transition; however, its behavior is still governed by the first law because the process starts and ends with the system in equilibrium states.
>
> ![[c91-030.webp|585]]
>
> #### EXAMPLE 3.3
>
> A machinist polishes a 0.50-kg copper fitting with a piece of emery cloth for 2.0 min. He moves the cloth across the fitting at a constant speed of 1.0 m/s by applying a force of 20 N, tangent to the surface of the fitting. (a) What is the total work done on the fitting by the machinist? (b) What is the increase in the internal energy of the fitting? Assume that the change in the internal energy of the cloth is negligible and that no heat is exchanged between the fitting and its environment. (c) What is the increase in the temperature of the fitting?
>
> The machinist’s force over a distance that can be calculated from the speed and time given is the work done on the system. The work, in turn, increases the internal energy of the system. This energy can be interpreted as the heat that raises the temperature of the system via its heat capacity. Be careful with the sign of each quantity.
>
> a. The power created by a force on an object or the rate at which the machinist does frictional work on the fitting is . Thus, in an elapsed time (2.0 min), the work done on the fitting is b. By assumption, no heat is exchanged between the fitting and its environment, so the first law gives for the change in the internal energy of the fitting:
>
> ![[c91-031.webp|251]]
>
> ![[c91-032.webp|151]]
>
> c. Since is path independent, the effect of the of work is the same as if it were supplied at atmospheric pressure by a transfer of heat. Thus, and the increase in the temperature of the fitting is where we have used the value for the specific heat of copper, .
>
> ![[c91-033.webp|188]]
>
> Significance
>
> If heat were released, the change in internal energy would be less and cause less of a temperature change than what was calculated in the problem.
>
> #### CHECK YOUR UNDERSTANDING 3.2
>
> The quantities below represent four different transitions between the same initial and final state. Fill in the blanks.
>
> ![[c91-034.webp|143]]
>
> ![[c91-035.webp|143]]
>
> ![[c91-036.webp|585]]
>
> #### EXAMPLE 3.4
>
> Consider the quasi-static expansions of an ideal gas between the equilibrium states A and C of Figure 3.6. If 515 J of heat are added to the gas as it traverses the path ABC, how much heat is required for the transition along ADC? Assume that and
>
> ![[c91-037.webp|445]]
>
> The difference in work done between process ABC and process ADC is the area enclosed by ABCD. Because the change of the internal energy (a function of state) is the same for both processes, the difference in work is thus the same as the difference in heat transferred to the system.
>
> For path ABC, the heat added is and the work done by the gas is the area under the path on the pV diagram, which is
>
> Along ADC, the work done by the gas is again the area under the path:
>
> Then using the strategy we just described, we have which leads to
>
> Significance
>
> The work calculations in this problem are made simple since no work is done along AD and BC and along AB and DC; the pressure is constant over the volume change, so the work done is simply . An isothermal line could also
>
> ![[c91-038.webp|585]]
>
> ![[c91-039.webp|585]]
>
> #### EXAMPLE 3.5
>
> Heat is added to 1 mol of an ideal monatomic gas confined to a cylinder with a movable piston at one end. The gas expands quasi-statically at a constant temperature of 300 K until its volume increases from V to 3V. (a) What is the change in internal energy of the gas? (b) How much work does the gas do? (c) How much heat is added to the gas?
>
> (a) Because the system is an ideal gas, the internal energy only changes when the temperature changes. (b) The heat added to the system is therefore purely used to do work that has been calculated in Work, Heat, and Internal
>
> Energy. (c) Lastly, the first law of thermodynamics can be used to calculate the heat added to the gas.
>
> a. We saw in the preceding section that the internal energy of an ideal monatomic gas is a function only of temperature. Since , for this process, b. The quasi-static isothermal expansion of an ideal gas was considered in the preceding section and was found c. With the results of parts (a) and (b), we can use the first law to determine the heat added:
>
> ![[c91-040.webp|332]]
>
> which leads to
>
> Significance
>
> An isothermal process has no change in the internal energy. Based on that, the first law of thermodynamics reduces to .
>
> ![[c91-041.webp|585]]
>
> #### CHECK YOUR UNDERSTANDING 3.3
>
> Why was it necessary to state that the process of Example 3.5 is quasi-static?
>
> ![[c91-042.webp|585]]
>
> #### EXAMPLE 3.6
>
> When 1.00 g of water at changes from the liquid to the gas phase at atmospheric pressure, its change in volume is (a) How much heat must be added to vaporize the water? (b) How much work is done by the water against the atmosphere in its expansion? (c) What is the change in the internal energy of the water?
>
> We can first figure out how much heat is needed from the latent heat of vaporization of the water. From the volume change, we can calculate the work done from because the pressure is constant. Then, the first law of thermodynamics provides us with the change in the internal energy.
>
> a. With representing the latent heat of vaporization, the heat required to vaporize the water is b. Since the pressure on the system is constant at , the work done by the water as it is vaporized is c. From the first law, the thermal energy of the water during its vaporization changes by
>
> ![[c91-043.webp|283]]
>
> Significance
>
> We note that in part (c), we see a change in internal energy, yet there is no change in temperature. Ideal gases that are not undergoing phase changes have the internal energy proportional to temperature. Internal energy in general is the sum of all energy in the system.
>
> #### CHECK YOUR UNDERSTANDING 3.4
>
> When 1.00 g of ammonia boils at atmospheric pressure and its volume changes from 1.47 to . Its heat of vaporization at this pressure is What is the change in the internal energy of the ammonia when it vaporizes?
>
> ![[c91-044.webp|141]]
>
> #### INTERACTIVE
>
> Engage the Phet simulation below to learn about the first law of thermodynamics. First, pump some heavy species molecules into the chamber. Then, play around by doing work (pushing the wall to the right where the person is located) to see how the internal energy changes (as seen by temperature). Then, look at how heat added changes the internal energy. Finally, you can set a parameter constant such as temperature and see what happens when you do work to keep the temperature constant (Note: You might see a change in these variables initially if you are moving around quickly in the simulation, but ultimately, this value will return to its equilibrium value).
>
> Access multimedia content (https://openstax.org/l/211stlawthermo)

## 3.4 Thermodynamic Processes

> [!sec]- Read 3.4
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Define a thermodynamic process
>
> - Distinguish between quasi-static and non-quasi-static processes
>
> - Calculate physical quantities, such as the heat transferred, work done, and internal energy change for isothermal, adiabatic, and cyclical thermodynamic processes
>
> In solving mechanics problems, we isolate the body under consideration, analyze the external forces acting on it, and then use Newton’s laws to predict its behavior. In thermodynamics, we take a similar approach. We start by identifying the part of the universe we wish to study; it is also known as our system. (We defined a system at the beginning of this chapter as anything whose properties are of interest to us; it can be a single atom or the entire Earth.) Once our system is selected, we determine how the environment, or surroundings, interact with the system. Finally, with the interaction understood, we study the thermal behavior of the system with the help of the laws of thermodynamics.
>
> The thermal behavior of a system is described in terms of thermodynamic variables. For an ideal gas, these variables are pressure, volume, temperature, and the number of molecules or moles of the gas. Different types of systems are generally characterized by different sets of variables. For example, the thermodynamic variables for a stretched rubber band are tension, length, temperature, and mass.
>
> The state of a system can change as a result of its interaction with the environment. The change in a system can be fast or slow and large or small. The manner in which a state of a system can change from an initial state to a final state is called a thermodynamic process. For analytical purposes in thermodynamics, it is helpful to divide up processes as either quasi-static or non-quasi-static, as we now explain.
>
> #### Quasi-static and Non-quasi-static Processes
>
> A quasi-static process refers to an idealized or imagined process where the change in state is made infinitesimally slowly so that at each instant, the system can be assumed to be at a thermodynamic equilibrium with itself and with the environment. For instance, imagine heating 1 kg of water from a temperature to at a constant pressure of 1 atmosphere. To heat the water very slowly, we may imagine placing the container with water in a large bath that can be slowly heated such that the temperature of the bath can rise infinitesimally slowly from to . If we put 1 kg of water at directly into a bath at , the temperature of the water will rise rapidly to in a non-quasi-static way.
>
> Quasi-static processes are done slowly enough that the system remains at thermodynamic equilibrium at each instant, despite the fact that the system changes over time. The thermodynamic equilibrium of the system is necessary for the system to have well-defined values of macroscopic properties such as the temperature and the pressure of the system at each instant of the process. Therefore, quasi-static processes can be shown as welldefined paths in state space of the system.
>
> Since quasi-static processes cannot be completely realized for any finite change of the system, all processes in nature are non-quasi-static. Examples of quasi-static and non-quasi-static processes are shown in Figure 3.8. Despite the fact that all finite changes must occur essentially non-quasi-statically at some stage of the change, we can imagine performing infinitely many quasi-static process corresponding to every quasi-static process. Since quasi-static processes can be solved analytically, we mostly study quasi-static processes in this book. We have already seen that in a quasi-static process the work by a gas is given by ∫pdV.
>
> ![[c91-045.webp|584]]
>
> #### Isothermal Processes
>
> An isothermal process is a change in the state of the system at a constant temperature. This process is accomplished by keeping the system in thermal equilibrium with a large heat bath during the process. Recall that a heat bath is an idealized “infinitely” large system whose temperature does not change. In practice, the temperature of a finite bath is controlled by either adding or removing a finite amount of energy as the case may be.
>
> As an illustration of an isothermal process, consider a cylinder of gas with a movable piston immersed in a large water tank whose temperature is maintained constant. Since the piston is freely movable, the pressure inside is balanced by the pressure outside by some weights on the piston, as in Figure 3.9.
>
> ![[c91-046.webp|580]]
>
> As weights on the piston are removed, an imbalance of forces on the piston develops. The net nonzero force on the piston would cause the piston to accelerate, resulting in an increase in volume. The expansion of the gas cools the gas to a lower temperature, which makes it possible for the heat to enter from the heat bath into the system until the temperature of the gas is reset to the temperature of the heat bath. If weights are removed in infinitesimal steps, the pressure in the system decreases infinitesimally slowly. This way, an isothermal process can be conducted quasi-statically. An isothermal line on a (p, V) diagram is represented by a curved line from starting point A to finishing point B, as seen in Figure 3.10. For an ideal gas, an isothermal process is hyperbolic, since for an ideal gas at constant temperature, .
>
> ![[c91-047.webp|583]]
>
> An isothermal process studied in this chapter is quasi-statically performed, since to be isothermal throughout the change of volume, you must be able to state the temperature of the system at each step, which is possible only if the system is in thermal equilibrium continuously. The system must go out of equilibrium for the state to change, but for quasi-static processes, we imagine that the process is conducted in infinitesimal steps such that these departures from equilibrium can be made as brief and as small as we like.
>
> Other quasi-static processes of interest for gases are isobaric and isochoric processes. An isobaric process is a process where the pressure of the system does not change, whereas an isochoric process is a process where the volume of the system does not change.
>
> #### Adiabatic Processes
>
> In an adiabatic process, the system is insulated from its environment so that although the state of the system changes, no heat is allowed to enter or leave the system, as seen in Figure 3.11. An adiabatic process can be conducted either quasi-statically or non-quasi-statically. When a system expands adiabatically, it must do work against the outside world, and therefore its energy goes down, which is reflected in the lowering of the temperature of the system. An adiabatic expansion leads to a lowering of temperature, and an adiabatic compression leads to an increase of temperature. We discuss adiabatic expansion again in Adiabatic Processes for an ideal Gas.
>
> ![[c91-048.webp|580]]
>
> #### Cyclic Processes
>
> We say that a system goes through a cyclic process if the state of the system at the end is same as the state at the beginning. Therefore, state properties such as temperature, pressure, volume, and internal energy of the system do not change over a complete cycle:
>
> When the first law of thermodynamics is applied to a cyclic process, we obtain a simple relation between heat into the system and the work done by the system over the cycle:
>
> Thermodynamic processes are also distinguished by whether or not they are reversible. A reversible process is one that can be made to retrace its path by differential changes in the environment. Such a process must therefore also be quasi-static. Note, however, that a quasi-static process is not necessarily reversible, since there may be dissipative forces involved. For example, if friction occurred between the piston and the walls of the cylinder containing the gas, the energy lost to friction would prevent us from reproducing the original states of the system.
>
> We considered several thermodynamic processes:
>
> 1. An isothermal process, during which the system’s temperature remains constant 2. An adiabatic process, during which no heat is transferred to or from the system 3. An isobaric process, during which the system’s pressure does not change 4. An isochoric process, during which the system’s volume does not change
>
> Many other processes also occur that do not fit into any of these four categories.
>
> #### INTERACTIVE
>
> View this site (https://openstax.org/l/21idegaspvdiag) to set up your own process in a pV diagram. See if you can calculate the values predicted by the simulation for heat, work, and change in internal energy.

## 3.5 Heat Capacities of an Ideal Gas

> [!sec]- Read 3.5
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Define heat capacity of an ideal gas for a specific process
>
> - Calculate the specific heat of an ideal gas for either an isobaric or isochoric process
>
> - Explain the difference between the heat capacities of an ideal gas and a real gas
>
> - Estimate the change in specific heat of a gas over temperature ranges
>
> We learned about specific heat and molar heat capacity in Temperature and Heat; however, we have not considered a process in which heat is added. We do that in this section. First, we examine a process where the system has a constant volume, then contrast it with a system at constant pressure and show how their specific heats are related.
>
> Let’s start with looking at Figure 3.12, which shows two vessels A and B, each containing the same type of ideal gas at a temperature T and a volume V. The only difference between the two vessels is that the piston at the top of A is fixed, whereas the one at the top of B is free to move against a constant external pressure p. We now consider what happens when the temperature of the gas in each vessel is slowly increased to with the addition of heat.
>
> ![[c91-049.webp|583]]
>
> Since the piston of vessel A is fixed, the volume of the enclosed gas does not change. Consequently, the gas does no work, and we have from the first law
>
> We represent the fact that the heat is exchanged at constant volume by writing where is the molar heat capacity at constant volume of the gas, and, as before, n is the number of moles of the gas. In addition, since for this particular process,
>
> We obtained this equation assuming the volume of the gas was fixed. However, internal energy is a state function that depends on only the temperature of an ideal gas. Therefore, gives the change in internal energy of an ideal gas for any process involving a temperature change dT.
>
> When the gas in vessel B is heated, it expands against the movable piston and does work In this case, the heat is added at constant pressure, and we write where is the molar heat capacity at constant pressure of the gas. Furthermore, since the ideal gas expands against a constant pressure,
>
> Finally, inserting the expressions for dQ and pdV into the first law, we obtain
>
> ![[c91-050.webp|585]]
>
> We have found for both an isochoric and an isobaric process. Because the internal energy of an ideal gas depends only on the temperature, must be the same for both processes. Thus,
>
> The derivation of Equation 3.10 was based only on the ideal gas law. Consequently, this relationship is approximately valid for all dilute gases, whether monatomic like He, diatomic like or polyatomic like
>
> In the preceding chapter, we found the molar heat capacity of an ideal gas under constant volume to be where d is the number of degrees of freedom of a molecule in the system. Table 3.3 shows the molar heat capacities of some dilute ideal gases at room temperature Table 2.3 lists the experimental values for some gases. The heat capacities of real gases are somewhat higher than those predicted by the expressions of and given in Equation 3.10. This indicates that vibrational motion in polyatomic molecules is significant, even at room temperature. Nevertheless, the difference in the molar heat capacities, is very close to R, even for the polyatomic gases.
>
> ![[c91-051.webp|57]]
>
> Molar Heat Capacities of Dilute Ideal Gases at Room Temperature
>
> ![[c91-052.webp|368]]
>
> (J/mol K) (J/mol K)
>
> ![[c91-053.webp|368]]

## 3.6 Adiabatic Processes for an Ideal Gas

> [!sec]- Read 3.6
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Define adiabatic expansion of an ideal gas
>
> - Demonstrate the qualitative difference between adiabatic and isothermal expansions
>
> When an ideal gas is compressed adiabatically work is done on it and its temperature increases; in an adiabatic expansion, the gas does work and its temperature drops. Adiabatic compressions actually occur in the cylinders of a car, where the compressions of the gas-air mixture take place so quickly that there is no time for the mixture to exchange heat with its environment. Nevertheless, because work is done on the mixture during the compression, its temperature does rise significantly. In fact, the temperature increases can be so large that the mixture can explode without the addition of a spark. Such explosions, since they are not timed, make a car run poorly—it usually “knocks.” Because ignition temperature rises with the octane of gasoline, one way to overcome this problem is to use a higher-octane gasoline.
>
> Another interesting adiabatic process is the free expansion of a gas. Figure 3.13 shows a gas confined by a membrane to one side of a two-compartment, thermally insulated container. When the membrane is punctured, gas rushes into the empty side of the container, thereby expanding freely. Because the gas expands “against a vacuum”
>
> ![[c91-054.webp|581]]
>
> If the gas is ideal, the internal energy depends only on the temperature. Therefore, when an ideal gas expands freely, its temperature does not change.
>
> A quasi-static, adiabatic expansion of an ideal gas is represented in Figure 3.14, which shows an insulated cylinder that contains an ideal gas. The gas is made to expand quasi-statically by removing one grain of sand at a time from the top of the piston. When the gas expands by dV, the change in its temperature is dT. The work done by the gas in the expansion is because the cylinder is insulated; and the change in the internal energy of the gas is, from Equation 3.9, Therefore, from the first law,
>
> ![[c91-055.webp|283]]
>
> ![[c91-056.webp|581]]
>
> Also, for an ideal gas,
>
> ![[c91-057.webp|99]]
>
> We now have two equations for dT. Upon equating them, we find that
>
> ![[c91-058.webp|174]]
>
> Now, we divide this equation by npV and use . We are then left with which becomes where we define as the ratio of the molar heat capacities:
>
> ![[c91-059.webp|84]]
>
> ![[c91-060.webp|585]]
>
> ![[c91-061.webp|585]]
>
> This equation is the condition that must be obeyed by an ideal gas in a quasi-static adiabatic process. For example, if an ideal gas makes a quasi-static adiabatic transition from a state with pressure and volume and to a state with and then it must be true that
>
> The adiabatic condition of Equation 3.12 can be written in terms of other pairs of thermodynamic variables by combining it with the ideal gas law. In doing this, we find that
>
> A reversible adiabatic expansion of an ideal gas is represented on the pV diagram of Figure 3.15. The slope of the curve at any point is
>
> ![[c91-062.webp|331]]
>
> The dashed curve shown on this pV diagram represents an isothermal expansion where T (and therefore pV) is constant. The slope of this curve is useful when we consider the second law of thermodynamics in the next chapter. This slope is
>
> ![[c91-063.webp|132]]
>
> Because the isothermal curve is not as steep as that for the adiabatic expansion.
>
> ![[c91-064.webp|585]]
>
> #### EXAMPLE 3.7
>
> Gasoline vapor is injected into the cylinder of an automobile engine when the piston is in its expanded position. The temperature, pressure, and volume of the resulting gas-air mixture are , and , respectively. The mixture is then compressed adiabatically to a volume of . Note that in the actual operation of an automobile engine, the compression is not quasi-static, although we are making that assumption here. A second, important approximation is that although the vapor is a gasoline-air mixture of nitrogen, oxygen, carbon dioxide, water, and hydrocarbons, we treat it as an ideal, diatomic gas. (a) What are the pressure and temperature of the mixture after the compression? (b) How much work is done by the mixture during the compression?
>
> ![[c91-065.webp|131]]
>
> Because we are modeling the process as a quasi-static adiabatic compression of an ideal gas, we have and . The work needed can then be evaluated with .
>
> ![[c91-066.webp|84]]
>
> a. For an adiabatic compression we have
>
> ![[c91-067.webp|89]]
>
> Since we are treating the vapor as an ideal, diatomic gas, we can use . So after the compression, the pressure of the mixture is
>
> ![[c91-068.webp|374]]
>
> From the ideal gas law, the temperature of the mixture after the compression is b. The work done by the mixture during the compression is
>
> ![[c91-069.webp|214]]
>
> ![[c91-070.webp|125]]
>
> With the adiabatic condition of Equation 3.12, we may write p as where The work is therefore
>
> ![[c91-071.webp|268]]
>
> Significance
>
> The negative sign on the work done indicates that the piston does work on the gas-air mixture. The engine would not work if the gas-air mixture did work on the piston.
>
> ![[c91-072.webp|45]]

## Chapter Review

> [!sec]- Read Chapter Review
> #### Key Terms
>
> **adiabatic process** process during which no heat is volume does not change isothermal process process during which the transferred to or from the system boundary imagined walls that separate the system system’s temperature remains constant molar heat capacity at constant pressure quantifies and its surroundings closed system system that is mechanically and the ratio of the amount of heat added removed to the temperature while measuring at constant pressure molar heat capacity at constant volume quantifies thermally isolated from its environment cyclic process process in which the state of the system at the end is same as the state at the beginning environment outside of the system being studied equation of state describes properties of matter the ratio of the amount of heat added removed to the temperature while measuring at constant volume open system system that can exchange energy and/ under given physical conditions equilibrium thermal balance established between or matter with its surroundings quasi-static process evolution of a system that goes two objects or parts within a system extensive variable variable that is proportional to the so slowly that the system involved is always in thermodynamic equilibrium reversible process process that can be reverted to amount of matter in the system first law of thermodynamics the change in internal energy for any transition between two equilibrium states is intensive variable variable that is independent of the restore both the system and its environment back to their original states together surroundings environment that interacts with an amount of matter in the system internal energy average of the total mechanical open system thermodynamic process manner in which a state of a energy of all the molecules or entities in the system isobaric process process during which the system’s system can change from initial state to final state thermodynamic system object and focus of pressure does not change isochoric process process during which the system’s thermodynamic study
>
> #### Key Equations
>
> Equation of state for a closed system
>
> ![[c91-073.webp|164]]
>
> Net work for a finite change in volume
>
> Internal energy of a system (average total energy)
>
> Internal energy of a monatomic ideal gas
>
> First law of thermodynamics
>
> Molar heat capacity at constant pressure
>
> Ratio of molar heat capacities
>
> Condition for an ideal gas in a quasi-static adiabatic process
>
> #### Summary
>
> - A general equation of state for a closed system has the form with an ideal gas as an illustrative example.
>
> 3.1 Thermodynamic Systems
>
> - A thermodynamic system, its boundary, and its surroundings must be defined with all the roles of the components fully explained before we can analyze a situation.
>
> - Thermal equilibrium is reached with two objects if a third object is in thermal equilibrium with the other two separately.
>
> 3.2 Work, Heat, and Internal Energy
>
> - Positive (negative) work is done by a thermodynamic system when it expands (contracts) under an external pressure.
>
> ![[c91-074.webp|45]]
>
> - Heat is the energy transferred between two objects (or two parts of a system) because of a temperature difference.
>
> - Internal energy of a thermodynamic system is its total mechanical energy.
>
> - There are several types of thermodynamic processes, including (a) isothermal, where the system’s temperature is constant; (b) adiabatic, where no heat is exchanged by the system; (c) isobaric, where the system’s pressure is constant; and (d) isochoric, where the system’s volume is constant.
>
> - As a consequence of the first law of thermodymanics, here is a summary of the thermodymaic processes: (a) isothermal:
>
> 3.3 First Law of Thermodynamics
>
> - The internal energy of a thermodynamic system is a function of state and thus is unique for every equilibrium state of the system.
>
> - The increase in the internal energy of the thermodynamic system is given by the heat added to the system less the work done by the system in any thermodynamics process.
>
> (b) adiabatic:
>
> ![[c91-075.webp|111]]
>
> (c) isobaric: and (d) isochoric:
>
> 3.5 Heat Capacities of an Ideal Gas
>
> 3.4 Thermodynamic Processes
>
> - For an ideal gas, the molar capacity at constant pressure is given by
>
> - The thermal behavior of a system is described in terms of thermodynamic variables. For an ideal gas, these variables are pressure, volume, temperature, and number of molecules or moles of the gas.
>
> - For systems in thermodynamic equilibrium, the thermodynamic variables are related by an equation of state.
>
> - A heat reservoir is so large that when it exchanges heat with other systems, its temperature does not change.
>
> - A quasi-static process takes place so slowly that the system involved is always in thermodynamic equilibrium.
>
> - A reversible process is one that can be made to retrace its path and both the temperature and pressure are uniform throughout the system.
>
> ![[c91-076.webp|140]]
>
> , where d is the number of degrees of freedom of each molecule/ entity in the system.
>
> - A real gas has a specific heat close to but a little bit higher than that of the corresponding ideal gas with
>
> 3.6 Adiabatic Processes for an Ideal Gas
>
> - A quasi-static adiabatic expansion of an ideal gas produces a steeper pV curve than that of the corresponding isotherm.
>
> - A realistic expansion can be adiabatic but rarely quasi-static.
>
> #### Conceptual Questions
>
> **5** . Is it possible for the temperature of a system to remain constant when heat flows into or out of it? If so, give examples.
>
> 3.1 Thermodynamic Systems
>
> **1** . Consider these scenarios and state whether work is done by the system on the environment (SE) or by the environment on the system (ES): (a) opening a carbonated beverage; (b) filling a flat tire; (c) a sealed empty gas can expands on a hot day, bowing out the walls.
>
> 3.3 First Law of Thermodynamics
>
> **6** . What does the first law of thermodynamics tell us about the energy of the universe?
>
> **7** . Does adding heat to a system always increase its internal energy?
>
> 3.2 Work, Heat, and Internal Energy
>
> **2** . Is it possible to determine whether a change in internal energy is caused by heat transferred, by work performed, or by a combination of the two?
>
> **8** . A great deal of effort, time, and money has been spent in the quest for a so-called perpetualmotion machine, which is defined as a hypothetical machine that operates or produces useful work indefinitely and/or a hypothetical machine that produces more work or energy than it consumes. Explain, in terms of the first law of thermodynamics, why or why not such a
>
> **3** . When a liquid is vaporized, its change in internal energy is not equal to the heat added. Why?
>
> **4** . Why does a bicycle pump feel warm as you inflate your tire?
>
> ![[c91-077.webp|45]]
>
> machine is likely to be constructed.
>
> the increase in temperature. Which is greater for water in this temperature region, or ?
>
> 3.4 Thermodynamic Processes
>
> **14** . Why are there two specific heats for gases and , yet only one given for solid?
>
> **9** . When a gas expands isothermally, it does work. What is the source of energy needed to do this work?
>
> 3.6 Adiabatic Processes for an Ideal Gas
>
> **10** . If the pressure and volume of a system are given, is the temperature always uniquely determined?
>
> **15** . Is it possible for to be smaller than unity?
>
> **16** . Would you expect to be larger for a gas or a solid? Explain.
>
> **11** . It is unlikely that a process can be isothermal unless it is a very slow process. Explain why. Is the same true for isobaric and isochoric processes? Explain your answer.
>
> **17** . There is no change in the internal energy of an ideal gas undergoing an isothermal process since the internal energy depends only on the temperature. Is it therefore correct to say that an isothermal process is the same as an adiabatic process for an ideal gas? Explain your answer.
>
> 3.5 Heat Capacities of an Ideal Gas
>
> **12** . How can an object transfer heat if the object does not possess a discrete quantity of heat?
>
> **18** . Does a gas do any work when it expands adiabatically? If so, what is the source of the energy needed to do this work?
>
> **13** . Most materials expand when heated. One notable exception is water between and which actually decreases in volume with
>
> #### Problems
>
> statically 0.50 mol of an ideal gas to one-fifth its original volume. Calculate the temperature of the gas, assuming it remains constant during the compression.
>
> 3.1 Thermodynamic Systems
>
> **19** . A gas follows on an isothermal curve, where p is the pressure, V is the volume, b is a constant, and c is a function of temperature. If c can be determined from the measurement of a single other thermodynamic parameter, it establishes a temperature scale for this gas. Show that a temperature scale under an isochoric process can be established with this gas, with pressure being the measured parameter, and is identical to that of an ideal gas.
>
> **24** . It is found that, when a dilute gas expands quasi-statically from 0.50 to 4.0 L, it does 250 J of work. Assuming that the gas temperature remains constant at 300 K, how many moles of gas are present?
>
> **25** . In a quasi-static isobaric expansion, 500 J of work are done by the gas. If the gas pressure is 0.80 atm, what is the fractional increase in the volume of the gas, assuming it was originally at 20.0 L?
>
> **20** . A mole of gas has isobaric expansion coefficient and isochoric pressuretemperature coefficient . Show that the equation of state is consistent with these coefficients.
>
> ![[c91-078.webp|73]]
>
> **26** . When a gas undergoes a quasi-static isobaric change in volume from 10.0 to 2.0 L, 15 J of work from an external source are required. What is the pressure of the gas?
>
> **21** . Find the isobaric expansion coefficient and the isothermal pressure-volume coefficient
>
> **27** . An ideal gas expands quasi-statically and isothermally from a state with pressure p and volume V to a state with volume 4V. Show that the work done by the gas in the expansion is pV(ln 4).
>
> of a solid that has equation of state
>
> ![[c91-079.webp|103]]
>
> 3.2 Work, Heat, and Internal Energy
>
> **22** . A gas at a pressure of 2.00 atm undergoes a quasi-static isobaric expansion from 3.00 to 5.00 L. How much work is done by the gas?
>
> **28** . As shown below, calculate the work done by the gas in the quasi-static processes represented by the paths (a) AB; (b) ADB; (c) ACB; and (d) ADCB.
>
> **23** . It takes 500 J of work to compress quasi- gas and (b) the ratio of the atomic masses of the two gases?
>
> ![[c91-080.webp|45]]
>
> ![[c91-081.webp|228]]
>
> **36** . The van der Waals coefficients for oxygen are and
>
> ![[c91-082.webp|133]]
>
> . Use these values to draw a van der Waals isotherm of oxygen at 100 K. On the same graph, draw isotherms of one mole of an ideal gas.
>
> **37** . Find the work done in the quasi-static processes shown below. The states are given as (p, V) values for the points in the pV plane: 1 (3 atm, 4 L), 2 (3 atm, 6 L), 3 (5 atm, 4 L), 4 (2 atm, 6 L), 5 (4 atm, 2 L), 6 (5 atm, 5 L), and 7 (2 atm, 5 L).
>
> **29** . (a) Calculate the work done on the gas along the closed path shown below. The curved section between R and S is semicircular when plotted using the indicated unit. (b) If the process is carried out in the opposite direction, what is the work done on the gas?
>
> ![[c91-083.webp|235]]
>
> ![[c91-084.webp|228]]
>
> **30** . An ideal gas expands quasi-statically to three times its original volume. Which process requires more work from the gas, an isothermal process or an isobaric one? Determine the ratio of the work done in these processes.
>
> **31** . A dilute gas at a pressure of 2.0 atm and a volume of 4.0 L is taken through the following quasi-static steps: (a) an isobaric expansion to a volume of 10.0 L, (b) an isochoric change to a pressure of 0.50 atm, (c) an isobaric compression to a volume of 4.0 L, and (d) an isochoric change to a pressure of 2.0 atm. Show these steps on a pV diagram and determine from your graph the net work done by the gas.
>
> 3.3 First Law of Thermodynamics
>
> **32** . What is the average mechanical energy of the atoms of an ideal monatomic gas at 300 K?
>
> **38** . When a dilute gas expands quasi-statically from 0.50 to 4.0 L, it does 250 J of work. Assuming that the gas temperature remains constant at 300 K, (a) what is the change in the internal energy of the gas? (b) How much heat is absorbed by the gas in this process?
>
> **33** . What is the internal energy of 6.00 mol of an ideal monatomic gas at ?
>
> **34** . Calculate the internal energy of 15 mg of helium at a temperature of
>
> **35** . Two monatomic ideal gases A and B are at the same temperature. If 1.0 g of gas A has the same internal energy as 0.10 g of gas B, what are (a) the ratio of the number of moles of each
>
> **39** . In an expansion of gas, 500 J of work are done by the gas. If the internal energy of the gas increased by 80 J in the expansion, how much heat does the gas absorb?
>
> ![[c91-085.webp|45]]
>
> **40** . An ideal gas expands quasi-statically and isothermally from a state with pressure p and volume V to a state with volume 4V. How much heat is added to the expanding gas?
>
> (a), how much work is done by the gas along ABC? (c) Along CD, the internal energy of the gas decreases by 50 J. How much heat is exchanged by the gas along this path?
>
> **41** . As shown below, if the heat absorbed by the gas along AB is 400 J, determine the quantities of heat absorbed along (a) ADB; (b) ACB; and (c) ADCB.
>
> ![[c91-086.webp|222]]
>
> ![[c91-087.webp|228]]
>
> **45** . When a gas expands along AB (see below), it does 20 J of work and absorbs 30 J of heat. When the gas expands along AC, it does 40 J of work and absorbs 70 J of heat. (a) How much heat does the gas exchange along BC? (b) When the gas makes the transition from C to A along CDA, 60 J of work are done on it from C to D. How much heat does it exchange along CDA?
>
> **42** . During the isobaric expansion from A to B represented below, 3,100 J of heat are added to the gas. What is the change in its internal energy?
>
> ![[c91-088.webp|221]]
>
> ![[c91-089.webp|204]]
>
> **43** . (a) What is the change in internal energy for the process represented by the closed path shown below? (b) How much heat is exchanged? (c) If the path is traversed in the opposite direction, how much heat is exchanged?
>
> **46** . A dilute gas is stored in the left chamber of a container whose walls are perfectly insulating (see below), and the right chamber is evacuated. When the partition is removed, the gas expands and fills the entire container. Calculate the work done by the gas. Does the internal energy of the gas change in this process?
>
> ![[c91-090.webp|228]]
>
> ![[c91-091.webp|251]]
>
> **44** . When a gas expands along path AC shown below, it does 100 J of work and absorbs either 200 or 400 J of heat. (a) Suppose you are told that along path ABC, the gas absorbs either 200 or 400 J of heat. Which of these values is correct? (b) Give the correct answer from part
>
> **47** . Ideal gases A and B are stored in the left and right chambers of an insulated container, as shown below. The partition is removed and the gases mix.
>
> ![[c91-092.webp|45]]
>
> Is any work done in this process? If the temperatures of A and B are initially equal, what happens to their common temperature after they are mixed?
>
> starting state is , and the final state is . Assume the system consists of n moles of the gas in a container that can exchange heat with the environment and whose volume can change freely. (a) Evaluate the work done by the gas during the change in the state. (b) Find the change in internal energy of the gas. (c) Find the heat input to the gas during the change. (d) What are initial and final temperatures?
>
> ![[c91-093.webp|251]]
>
> **52** . A metallic container of fixed volume of immersed in a large tank of temperature contains two compartments separated by a freely movable wall. Initially, the wall is kept in place by a stopper so that there are 0.02 mol of the nitrogen gas on one side and 0.03 mol of the oxygen gas on the other side, each occupying half the volume. When the stopper is removed, the wall moves and comes to a final position. The movement of the wall is controlled so that the wall moves in infinitesimal quasi-static steps. (a) Find the final volumes of the two sides assuming the ideal gas behavior for the two gases. (b) How much work does each gas do on the other? (c) What is the change in the internal energy of each gas? (d) Find the amount of heat that enters or leaves each gas.
>
> ![[c91-094.webp|94]]
>
> **48** . An ideal monatomic gas at a pressure of and a temperature of 300 K undergoes a quasi-static isobaric expansion from (a) What is the work done by the gas? (b) What is the temperature of the gas after the expansion? (c) How many moles of gas are there? (d) What is the change in internal energy of the gas? (e) How much heat is added to the gas?
>
> **49** . Consider the process for steam in a cylinder shown below. Suppose the change in the internal energy in this process is 30 kJ. Find the heat entering the system.
>
> **53** . A gas in a cylindrical closed container is adiabatically and quasi-statically expanded from a state A (3 MPa, 2 L) to a state B with volume of 6 L along the path (a) Plot the path in the pV plane. (b) Find the amount of work done by the gas and the change in the internal energy of the gas during the process.
>
> ![[c91-095.webp|240]]
>
> 3.4 Thermodynamic Processes
>
> **54** . Two moles of a monatomic ideal gas at (5 MPa, 5 L) is expanded isothermally until the volume is doubled (step 1). Then it is cooled isochorically until the pressure is 1 MPa (step 2). The temperature drops in this process. The gas is now compressed isothermally until its volume is back to 5 L, but its pressure is now 2 MPa (step 3). Finally, the gas is heated isochorically to return to the initial state (step 4). (a) Draw the four processes in the pV plane. (b) Find the total work done by the gas.
>
> **50** . The state of 30 moles of steam in a cylinder is changed in a cyclic manner from a-b-c-a, where the pressure and volume of the states are: a (30 atm, 20 L), b (50 atm, 20 L), and c (50 atm, 45 L). Assume each change takes place along the line connecting the initial and final states in the pV plane. (a) Display the cycle in the pV plane. (b) Find the net work done by the steam in one cycle. (c) Find the net amount of heat flow in the steam over the course of one cycle.
>
> **55** . Consider a transformation from point A to B in a two-step process. First, the pressure is lowered from 3 MPa at point A to a pressure of 1 MPa, while keeping the volume at 2 L by cooling the system. The state reached is labeled C. Then the system is heated at a constant pressure to reach
>
> **51** . A monatomic ideal gas undergoes a quasi-static process that is described by the function
>
> , where the pressure and volume are measured in SI units, the a volume of 6 L in the state B. (a) Find the amount of work done on the ACB path. (b) Find the amount of heat exchanged by the system when it goes from A to B on the ACB path. (c) Compare the change in the internal energy when the AB process occurs isothermally with the AB change through the two-step process on the ACB path.
>
> ![[c91-096.webp|45]]
>
> ![[c91-097.webp|235]]
>
> **56** . Consider a cylinder with a movable piston containing n moles of an ideal gas. The entire apparatus is immersed in a constant temperature bath of temperature T kelvin. The piston is then pushed slowly so that the pressure of the gas changes quasi-statically from to at constant temperature T. Find the work done by the gas in terms of n, R, T, and
>
> **59** . Two moles of helium gas are placed in a cylindrical container with a piston. The gas is at room temperature and under a pressure of When the pressure from the outside is decreased while keeping the temperature the same as the room temperature, the volume of the gas doubles. (a) Find the work the external agent does on the gas in the process. (b) Find the heat exchanged by the gas and indicate whether the gas takes in or gives up heat. Assume ideal gas behavior.
>
> ![[c91-098.webp|111]]
>
> **57** . An ideal gas expands isothermally along AB and does 700 J of work (see below). (a) How much heat does the gas exchange along AB? (b) The gas then expands adiabatically along BC and does 400 J of work. When the gas returns to A along CA, it exhausts 100 J of heat to its surroundings. How much work is done on the gas along this path?
>
> **60** . An amount of n moles of a monatomic ideal gas in a conducting container with a movable piston is placed in a large thermal heat bath at temperature and the gas is allowed to come to equilibrium. After the equilibrium is reached, the pressure on the piston is lowered so that the gas expands at constant temperature. The process is continued quasi-statically until the final volume is 4/3 of the initial volume (a) Find the change in the internal energy of the gas. (b) Find the work done by the gas. (c) Find the heat exchanged by the gas, and indicate, whether the gas takes in or gives up heat.
>
> ![[c91-099.webp|223]]
>
> 3.5 Heat Capacities of an Ideal Gas
>
> **61** . The temperature of an ideal monatomic gas rises by 8.0 K. What is the change in the internal energy of 1 mol of the gas at constant volume?
>
> **58** . Consider the processes shown below for a monatomic gas. (a) Find the work done in each of the processes AB, BC, AD, and DC. (b) Find the internal energy change in processes AB and BC. (c) Find the internal energy difference between states C and A. (d) Find the total heat added in the ADC process. (e) From the information given, can you find the heat added in process AD? Why or why not?
>
> **62** . For a temperature increase of at constant volume, what is the heat absorbed by (a) 3.0 mol of a dilute monatomic gas; (b) 0.50 mol of a dilute diatomic gas; and (c) 15 mol of a dilute polyatomic gas?
>
> **63** . If the gases of the preceding problem are initially at 300 K, what are their internal energies after they absorb the heat?
>
> **64** . Consider 0.40 mol of dilute carbon dioxide at a pressure of 0.50 atm and a volume of 50 L. What is the internal energy of the gas?
>
> ![[c91-100.webp|45]]
>
> **72** . An ideal diatomic gas at 80 K is slowly compressed adiabatically to one-third its original volume. What is its final temperature?
>
> **65** . When 400 J of heat are slowly added to 10 mol of an ideal monatomic gas, its temperature rises by . What is the work done on the gas?
>
> **73** . Compare the charge in internal energy of an ideal gas for a quasi-static adiabatic expansion with that for a quasi-static isothermal expansion. What happens to the temperature of an ideal gas in an adiabatic expansion?
>
> **66** . One mole of a dilute diatomic gas occupying a volume of 10.00 L expands against a constant pressure of 2.000 atm when it is slowly heated. If 400.0 J of heat are added in the process, what is its final volume?
>
> **74** . The temperature of n moles of an ideal gas changes from to in a quasi-static adiabatic transition. Show that the work done by the gas is given by
>
> 3.6 Adiabatic Processes for an Ideal Gas
>
> **67** . A monatomic ideal gas undergoes a quasi-static adiabatic expansion in which its volume is doubled. How is the pressure of the gas changed?
>
> **75** . A dilute gas expands quasi-statically to three times its initial volume. Is the final gas pressure greater for an isothermal or an adiabatic expansion? Does your answer depend on whether the gas is monatomic, diatomic, or polyatomic?
>
> **68** . An ideal gas has a pressure of 0.50 atm and a volume of 10 L. It is compressed adiabatically and quasi-statically until its pressure is 3.0 atm and its volume is 2.8 L. Is the gas monatomic, diatomic, or polyatomic?
>
> **76** . (a) An ideal gas expands adiabatically from a volume of to . If the initial pressure and temperature were
>
> **69** . Pressure and volume measurements of a dilute gas undergoing a quasi-static adiabatic expansion are shown below. Plot ln p vs. ln V and determine for this gas from your graph.
>
> and 300 K, respectively, what are the final pressure and temperature of the gas? Use for the gas. (b) In an isothermal process, an ideal gas expands from a volume of
>
> P (atm) V (L)
>
> ![[c91-101.webp|135]]
>
> to . If the initial pressure and temperature were and 300 K, respectively, what are the final pressure and temperature of the gas?
>
> ![[c91-102.webp|279]]
>
> **77** . On an adiabatic process of an ideal gas pressure, volume and temperature change such that is constant with for monatomic gas such as helium and for diatomic gas such as hydrogen at room temperature. Use numerical values to plot two isotherms of 1 mol of helium gas using ideal gas law and two adiabatic processes mediating between them. Use for your plot.
>
> **78** . Two moles of a monatomic ideal gas such as helium is compressed adiabatically and reversibly from a state (3 atm, 5 L) to a state with pressure 4 atm. (a) Find the volume and temperature of the final state. (b) Find the temperature of the initial state of the gas. (c) Find the work done by the gas in the process. (d) Find the change in internal energy of the gas in the process.
>
> **70** . An ideal monatomic gas at 300 K expands adiabatically and reversibly to twice its volume. What is its final temperature?
>
> **71** . An ideal diatomic gas at 80 K is slowly compressed adiabatically and reversibly to half its volume. What is its final temperature?
>
> ![[c91-103.webp|45]]
>
> #### Additional Problems
>
> **79** . Consider the process shown below. During steps AB and BC, 3600 J and 2400 J of heat, respectively, are added to the system. (a) Find the work done in each of the processes AB, BC, AD, and DC. (b) Find the internal energy change in processes AB and BC. (c) Find the internal energy difference between states C and A. (d) Find the total heat added in the ADC process. (e) From the information given, can you find the heat added in process AD? Why or why not?
>
> neglecting friction and gravitational force?
>
> **84** . Calculate the net work output of a heat engine following path ABCDA as shown below.
>
> ![[c91-104.webp|251]]
>
> ![[c91-105.webp|235]]
>
> **85** . What is the net work output of a heat engine that follows path ABDA in the preceding problem with a straight line from B to D? Why is the work output less than for path ABCDA?
>
> **86** . Five moles of a monatomic ideal gas in a cylinder at is expanded isothermally from a volume of 5 L to 10 L. (a) What is the change in internal energy? (b) How much work was done on the gas in the process? (c) How much heat was transferred to the gas?
>
> ![[c91-106.webp|133]]
>
> **80** . A car tire contains of air at a pressure of (about 32 psi). How much more internal energy does this gas have than the same volume has at zero gauge pressure (which is equivalent to normal atmospheric pressure)?
>
> **87** . Four moles of a monatomic ideal gas in a cylinder at is expanded at constant pressure equal to 1 atm until its volume doubles. (a) What is the change in internal energy? (b) How much work was done by the gas in the process? (c) How much heat was transferred to the gas?
>
> **81** . A helium-filled rigid, sealed container has a gauge pressure of 0.200 atm and a volume of 10.0 L. How much greater is the internal energy of the helium in the container than it would be at zero gauge pressure? Assume the volume doesn't change and no gas leaks in or out.
>
> **88** . Helium gas is cooled from to by expanding from 40 atm to 1 atm. If there is 1.4 mol of helium, (a) What is the final volume of helium? (b) What is the change in internal energy?
>
> **82** . Steam to drive an old-fashioned steam locomotive is supplied at a constant gauge pressure of (about 250 psi) to a piston with a 0.200-m radius. (a) By calculating , find the work done by the steam when the piston moves 0.800 m. Note that this is the net work output, since gauge pressure is used. (b) Now find the amount of work by calculating the force exerted times the distance traveled. Is the answer the same as in part (a)?
>
> **89** . In an adiabatic process, oxygen gas in a container is compressed along a path that can be described by the following pressure in atm as a function of volume V, with : . The initial and final volumes during the process were 2 L and 1.5 L, respectively. Find the amount of work done on the gas.
>
> **83** . A hand-driven tire pump has a piston with a 2.50-cm diameter and a maximum stroke of 30.0 cm. (a) How much work do you do in one stroke if the average gauge pressure is
>
> **90** . A cylinder containing three moles of a monatomic ideal gas is heated at a constant pressure of 2 atm. The temperature of the gas changes from 300 K to 350 K as a result of the
>
> (about 35 psi)? (b) What average force do you exert on the piston, expansion. Find work done (a) on the gas; and (b) by the gas.
>
> ![[c91-107.webp|45]]
>
> temperature of the initial state. (c) Find work done by the gas in the process. (d) Find the change in internal energy in the process. Assume and for the diatomic ideal gas in the conditions given.
>
> **91** . A cylinder containing three moles of nitrogen gas is heated at a constant pressure of 2 atm. The temperature of the gas changes from 300 K to 350 K as a result of the expansion. Find work done (a) on the gas, and (b) by the gas by using van der Waals equation of state instead of ideal gas law.
>
> **93** . An insulated vessel contains 1.5 moles of argon at 2 atm. The gas initially occupies a volume of 5 L. As a result of the adiabatic expansion the pressure of the gas is reduced to 1 atm. (a) Find the volume and temperature of the final state. (b) Find the temperature of the gas in the initial state. (c) Find the work done by the gas in the process. (d) Find the change in the internal energy of the gas in the process.
>
> **92** . Two moles of a monatomic ideal gas such as helium is compressed adiabatically and reversibly from a state (3 atm, 5 L) to a state with a pressure of 4 atm. (a) Find the volume and temperature of the final state. (b) Find the
>
> #### Challenge Problems
>
> **94** . One mole of an ideal monatomic gas occupies a volume of at a pressure of (a) What is the temperature of the gas? (b) The gas undergoes a quasi-static adiabatic compression until its volume is decreased to What is the new gas temperature? (c) How much work is done on the gas during the compression? (d) What is the change in the internal energy of the gas?
>
> divides the chamber into two compartments containing gases A and B. Originally, each compartment has a volume of and contains a monatomic ideal gas at a temperature of and a pressure of 1.0 atm. (a) How many moles of gas are in each compartment? (b) Heat Q is slowly added to A so that it expands and B is compressed until the pressure of both gases is 3.0 atm. Use the fact that the compression of B is adiabatic to determine the final volume of both gases. (c) What are their final temperatures? (d) What is the value of Q?
>
> ![[c91-108.webp|131]]
>
> **95** . One mole of an ideal gas is initially in a chamber of volume and at a temperature of . (a) How much heat is absorbed by the gas when it slowly expands isothermally to twice its initial volume? (b) Suppose the gas is slowly transformed to the same final state by first decreasing the pressure at constant volume and then expanding it isobarically. What is the heat transferred for this case? (c) Calculate the heat transferred when the gas is transformed quasistatically to the same final state by expanding it isobarically, then decreasing its pressure at constant volume.
>
> ![[c91-109.webp|119]]
>
> ![[c91-110.webp|251]]
>
> **98** . In a diesel engine, the fuel is ignited without a spark plug. Instead, air in a cylinder is compressed adiabatically to a temperature above the ignition temperature of the fuel; at the point of maximum compression, the fuel is injected into the cylinder. Suppose that air at
>
> **96** . A bullet of mass 10 g is traveling horizontally at 200 m/s when it strikes and embeds in a pendulum bob of mass 2.0 kg. (a) How much mechanical energy is dissipated in the collision? (b) Assuming that for the bob plus bullet is 3R, calculate the temperature increase of the system due to the collision. Take the molecular mass of the system to be 200 g/mol.
>
> is taken into the cylinder at a volume and then compressed adiabatically and quasistatically to a temperature of and a volume If what is the ratio (Note: In an operating diesel engine, the compression is not quasi-static.)
>
> **97** . The insulated cylinder shown below is closed at both ends and contains an insulating piston that is free to move on frictionless bearings. The piston

> [!pagefoot]
> [[91 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
