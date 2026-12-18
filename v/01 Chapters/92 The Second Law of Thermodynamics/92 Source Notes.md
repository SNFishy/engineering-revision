---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 92
page: "source"
field: "thermo"
title: "92 The Second Law of Thermodynamics"
pdf_pages: [147, 180]
tags: ["oc/ch92", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 92"]]})
```

> [!tabs]
> **Source** [[92 Simple Notes|Simple]] [[92 Trainers|Trainers]] [[92 Derivations|Derivs]] [[92 Flashcards|Flashcards]] [[92 Practice Questions|Questions]] [[92 Exam Paper|Paper]] [[92 Definitions|Defs]] [[92 Equations|Eqns]] [[91 Source Notes|◀ 91]] [[93 Source Notes|93 ▶]]

# 92 · The Second Law of Thermodynamics

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 92, "strip": true})
```

> [!hero] Chapter 92 · Source Notes
> Verbatim text of OpenStax, *University Physics Volume 2* (Ling, Sanny and Moebs). CC BY 4.0. Access for free at openstax.org. Book pages 147–180 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 92, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 92})
```

> [!toc]- Contents · 9 sections
> [[#Introduction|Introduction]] [[#4.1 Reversible and Irreversible Processes|4.1]] [[#4.2 Heat Engines|4.2]] [[#4.3 Refrigerators and Heat Pumps|4.3]] [[#4.4 Statements of the Second Law of Thermodynamics|4.4]] [[#4.5 The Carnot Cycle|4.5]] [[#4.6 Entropy|4.6]] [[#4.7 Entropy on a Microscopic Scale|4.7]] [[#Chapter Review|Chapter Review]]

## Introduction

> [!sec]- Read Introduction
> ![[c92-001.webp|720]]
>
> *FIGURE 4.1 A xenon ion engine from the Jet Propulsion Laboratory shows the faint blue glow of charged atoms emitted from the engine. The ion propulsion engine is the first nonchemical propulsion to be used as the primary means of propelling a spacecraft. (credit: modification of work by NASA/JPL)*
>
> CHAPTER OUTLINE
>
> 4.1 Reversible and Irreversible Processes 4.2 Heat Engines 4.3 Refrigerators and Heat Pumps 4.4 Statements of the Second Law of Thermodynamics 4.5 The Carnot Cycle 4.6 Entropy 4.7 Entropy on a Microscopic Scale
>
> INTRODUCTION
>
> According to the first law of thermodynamics, the only processes that can occur are those that conserve energy. But this cannot be the only restriction imposed by nature, because many seemingly possible thermodynamic processes that would conserve energy do not occur. For example, when two bodies are in thermal contact, heat never flows from the colder body to the warmer one, even though this is not forbidden by the first law. So some other thermodynamic principles must be controlling the behavior of physical systems.
>
> One such principle is the second law of thermodynamics, which limits the use of energy within a source. Energy cannot arbitrarily pass from one object to another, just as we cannot transfer heat from a cold object to a hot one without doing any work. We cannot unmix cream from coffee without a chemical process that changes the physical characteristics of the system or its environment. We cannot use internal energy stored in the air to propel a car, or use the energy of the ocean to run a ship, without disturbing something around that object.
>
> In the chapter covering the first law of thermodynamics, we started our discussion with a joke by C. P. Snow stating that the first law means “you can’t win.” He paraphrased the second law as “you can’t break even, except on a very cold day.” Unless you are at zero kelvin, you cannot convert 100% of thermal energy into work. We start by discussing spontaneous processes and explain why some processes require work to occur even if energy would have been conserved.

## 4.1 Reversible and Irreversible Processes

> [!sec]- Read 4.1
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Define reversible and irreversible processes
>
> - State the second law of thermodynamics via an irreversible process
>
> Consider an ideal gas that is held in half of a thermally insulated container by a wall in the middle of the container. The other half of the container is under vacuum with no molecules inside. Now, if we remove the wall in the middle quickly, the gas expands and fills up the entire container immediately, as shown in Figure 4.2.
>
> ![[c92-002.webp|580]]
>
> Because half of the container is under vacuum before the gas expands there, we do not expect any work to be done by the system—that is, —because no force from the vacuum is exerted on the gas during the expansion. If the container is thermally insulated from the rest of the environment, we do not expect any heat transfer to the system either, so . Then the first law of thermodynamics leads to the change of the internal energy of the system,
>
> For an ideal gas, if the internal energy doesn’t change, then the temperature stays the same. Thus, the equation of state of the ideal gas gives us the final pressure of the gas, where is the pressure of the gas before the expansion. The volume is doubled and the pressure is halved, but nothing else seems to have changed during the expansion.
>
> All of this discussion is based on what we have learned so far and makes sense. Here is what puzzles us: Can all the molecules go backward to the original half of the container in some future time? Our intuition tells us that this is going to be very unlikely, even though nothing we have learned so far prevents such an event from happening, regardless of how small the probability is. What we are really asking is whether the expansion into the vacuum half of the container is reversible.
>
> A reversible process is a process in which the system and environment can be restored to exactly the same initial states that they were in before the process occurred, if we go backward along the path of the process. The necessary condition for a reversible process is therefore the quasi-static requirement. Note that it is quite easy to restore a system to its original state; the hard part is to have its environment restored to its original state at the same time. For example, in the example of an ideal gas expanding into vacuum to twice its original volume, we can easily push it back with a piston and restore its temperature and pressure by removing some heat from the gas. The problem is that we cannot do it without changing something in its surroundings, such as dumping some heat there.
>
> A reversible process is truly an ideal process that rarely happens. We can make certain processes close to reversible and therefore use the consequences of the corresponding reversible processes as a starting point or reference. In reality, almost all processes are irreversible, and some properties of the environment are altered when the properties of the system are restored. The expansion of an ideal gas, as we have just outlined, is irreversible because the process is not even quasi-static, that is, not in an equilibrium state at any moment of the expansion.
>
> From the microscopic point of view, a particle described by Newton’s second law can go backward if we flip the direction of time. But this is not the case, in practical terms, in a macroscopic system with more than particles or molecules, where numerous collisions between these molecules tend to erase any trace of memory of the initial trajectory of each of the particles. For example, we can actually estimate the chance for all the particles in the expanded gas to go back to the original half of the container, but the current age of the universe is still not long enough for it to happen even once.
>
> An irreversible process is what we encounter in reality almost all the time. The system and its environment cannot be restored to their original states at the same time. Because this is what happens in nature, it is also called a natural process. The sign of an irreversible process comes from the finite gradient between the states occurring in the actual process. For example, when heat flows from one object to another, there is a finite temperature difference (gradient) between the two objects. More importantly, at any given moment of the process, the system most likely is not at equilibrium or in a well-defined state. This phenomenon is called irreversibility.
>
> Let us see another example of irreversibility in thermal processes. Consider two objects in thermal contact: one at temperature and the other at temperature , as shown in Figure 4.3.
>
> ![[c92-003.webp|223]]
>
> *FIGURE 4.3 Spontaneous heat flow from an object at higher temperature to another at lower temperature*
>
> We know from common personal experience that heat flows from a hotter object to a colder one. For example, when we hold a few pieces of ice in our hands, we feel cold because heat has left our hands into the ice. The opposite is true when we hold one end of a metal rod while keeping the other end over a fire. Based on all of the experiments that have been done on spontaneous heat transfer, the following statement summarizes the governing principle:
>
> ![[c92-004.webp|585]]
>
> #### SECOND LAW OF THERMODYNAMICS (CLAUSIUS STATEMENT)
>
> This statement turns out to be one of several different ways of stating the second law of thermodynamics. The form of this statement is credited to German physicist Rudolf Clausius (1822−1888) and is referred to as the Clausius statement of the second law of thermodynamics. The word “spontaneously” here means no other effort has been made by a third party, or one that is neither the hotter nor colder object. We will introduce some other major statements of the second law and show that they imply each other. In fact, all the different statements of the second law of thermodynamics can be shown to be equivalent, and all lead to the irreversibility of spontaneous heat flow between macroscopic objects of a very large number of molecules or particles.
>
> Both isothermal and adiabatic processes sketched on a pV graph (discussed in The First Law of Thermodynamics) are reversible in principle because the system is always at an equilibrium state at any point of the processes and can go forward or backward along the given curves. Other idealized processes can be represented by pV curves; Table 4.1 summarizes the most common reversible processes.
>
> Process Constant Quantity and Resulting Fact
>
> ![[c92-005.webp|289]]
>
> Process Constant Quantity and Resulting Fact
>
> ![[c92-006.webp|289]]

## 4.2 Heat Engines

> [!sec]- Read 4.2
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Describe the function and components of a heat engine
>
> - Explain the efficiency of an engine
>
> - Calculate the efficiency of an engine for a given cycle of an ideal gas
>
> A heat engine is a device used to extract heat from a source and then convert it into mechanical work that is used for all sorts of applications. For example, a steam engine on an old-style train can produce the work needed for driving the train. Several questions emerge from the construction and application of heat engines. For example, what is the maximum percentage of the heat extracted that can be used to do work? This turns out to be a question that can only be answered through the second law of thermodynamics.
>
> The second law of thermodynamics can be formally stated in several ways. One statement presented so far is about the direction of spontaneous heat flow, known as the Clausius statement. A couple of other statements are based on heat engines. Whenever we consider heat engines and associated devices such as refrigerators and heat pumps, we do not use the normal sign convention for heat and work. For convenience, we assume that the symbols and W represent only the amounts of heat transferred and work delivered, regardless what the givers or receivers are. Whether heat is entering or leaving a system and work is done to or by a system are indicated by proper signs in front of the symbols and by the directions of arrows in diagrams.
>
> It turns out that we need more than one heat source/sink to construct a heat engine. We will come back to this point later in the chapter, when we compare different statements of the second law of thermodynamics. For the moment, we assume that a heat engine is constructed between a heat source (high-temperature reservoir or hot reservoir) and a heat sink (low-temperature reservoir or cold reservoir), represented schematically in Figure 4.4. The engine absorbs heat from a heat source (hot reservoir) of Kelvin temperature uses some of that energy to produce useful work W, and then discards the remaining energy as heat into a heat sink (cold reservoir) of Kelvin temperature Power plants and internal combustion engines are examples of heat engines. Power plants use steam produced at high temperature to drive electric generators, while exhausting heat to the atmosphere or a nearby body of water in the role of the heat sink. In an internal combustion engine, a hot gas-air mixture is used to push a piston, and heat is exhausted to the nearby atmosphere in a similar manner.
>
> ![[c92-007.webp|553]]
>
> Actual heat engines have many different designs. Examples include internal combustion engines, such as those used in most cars today, and external combustion engines, such as the steam engines used in old steam-engine trains. Figure 4.5 shows a photo of a nuclear power plant in operation. The atmosphere around the reactors acts as the cold reservoir, and the heat generated from the nuclear reaction provides the heat from the hot reservoir.
>
> ![[c92-008.webp|541]]
>
> Heat engines operate by carrying a working substance through a cycle. In a steam power plant, the working substance is water, which starts as a liquid, becomes vaporized, is then used to drive a turbine, and is finally condensed back into the liquid state. As is the case for all working substances in cyclic processes, once the water returns to its initial state, it repeats the same sequence.
>
> For now, we assume that the cycles of heat engines are reversible, so there is no energy loss to friction or other irreversible effects. Suppose that the engine of Figure 4.4 goes through one complete cycle and that and W represent the heats exchanged and the work done for that cycle. Since the initial and final states of the system are the same, for the cycle. We therefore have from the first law of thermodynamics,
>
> ![[c92-009.webp|585]]
>
> The most important measure of a heat engine is its efficiency (e), which is simply “what we get out” divided by “what we put in” during each cycle, as defined by
>
> With a heat engine working between two heat reservoirs, we get out W and put in so the efficiency of the engine is
>
> ![[c92-010.webp|585]]
>
> ![[c92-011.webp|585]]
>
> #### EXAMPLE 4.1
>
> A lawn mower is rated to have an efficiency of and an average power of 3.00 kW. What are (a) the average work and (b) the minimum heat discharge into the air by the lawn mower in one minute of use?
>
> From the average power—that is, the rate of work production—we can figure out the work done in the given elapsed time. Then, from the efficiency given, we can figure out the minimum heat discharge with a. The average work delivered by the lawn mower is b. The minimum heat discharged into the air is given by which leads to
>
> ![[c92-012.webp|80]]
>
> Significance
>
> As the efficiency rises, the minimum heat discharged falls. This helps our environment and atmosphere by not having as much waste heat expelled.

## 4.3 Refrigerators and Heat Pumps

> [!sec]- Read 4.3
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Describe a refrigerator and a heat pump and list their differences
>
> - Calculate the performance coefficients of simple refrigerators and heat pumps
>
> The cycles we used to describe the engine in the preceding section are all reversible, so each sequence of steps can just as easily be performed in the opposite direction. In this case, the engine is known as a refrigerator or a heat pump, depending on what is the focus: the heat removed from the cold reservoir or the heat dumped to the hot reservoir. Either a refrigerator or a heat pump is an engine running in reverse. For a refrigerator, the focus is on removing heat from a specific area. For a heat pump, the focus is on dumping heat to a specific area.
>
> We first consider a refrigerator (Figure 4.6). The purpose of this engine is to remove heat from the cold reservoir, which is the space inside the refrigerator for an actual household refrigerator or the space inside a building for an air-conditioning unit.
>
> ![[c92-013.webp|567]]
>
> A refrigerator (or heat pump) absorbs heat from the cold reservoir at Kelvin temperature and discards heat to the hot reservoir at Kelvin temperature while work W is done on the engine’s working substance, as shown by the arrow pointing toward the system in the figure. A household refrigerator removes heat from the food within it while exhausting heat to the surrounding air. The required work, for which we pay in our electricity bill, is performed by the motor that moves a coolant through the coils. A schematic sketch of a household refrigerator is given in Figure 4.7.
>
> ![[c92-014.webp|583]]
>
> The effectiveness or coefficient of performance of a refrigerator is measured by the heat removed from the cold reservoir divided by the work done by the working substance cycle by cycle:
>
> ![[c92-015.webp|585]]
>
> The effectiveness or coefficient of performance of a heat pump is measured by the heat dumped to the hot reservoir divided by the work done to the engine on the working substance cycle by cycle:
>
> ![[c92-016.webp|585]]

## 4.4 Statements of the Second Law of Thermodynamics

> [!sec]- Read 4.4
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Contrast the second law of thermodynamics statements according to Kelvin and Clausius formulations
>
> - Interpret the second of thermodynamics via irreversibility
>
> Earlier in this chapter, we introduced the Clausius statement of the second law of thermodynamics, which is based on the irreversibility of spontaneous heat flow. As we remarked then, the second law of thermodynamics can be stated in several different ways, and all of them can be shown to imply the others. In terms of heat engines, the second law of thermodynamics may be stated as follows:
>
> ![[c92-017.webp|585]]
>
> #### SECOND LAW OF THERMODYNAMICS (KELVIN STATEMENT)
>
> This is known as the Kelvin statement of the second law of thermodynamics. This statement describes an unattainable “perfect engine,” as represented schematically in Figure 4.8(a). Note that “without any other effect” is a very strong restriction. For example, an engine can absorb heat and turn it all into work, but not if it completes a cycle. Without completing a cycle, the substance in the engine is not in its original state and therefore an “other effect” has occurred. Another example is a chamber of gas that can absorb heat from a heat reservoir and do work isothermally against a piston as it expands. However, if the gas were returned to its initial state (that is, made to complete a cycle), it would have to be compressed and heat would have to be extracted from it.
>
> The Kelvin statement is a manifestation of a well-known engineering problem. Despite advancing technology, we are not able to build a heat engine that is efficient. The first law does not exclude the possibility of constructing a perfect engine, but the second law forbids it.
>
> ![[c92-018.webp|586]]
>
> We can show that the Kelvin statement is equivalent to the Clausius statement if we view the two objects in the Clausius statement as a cold reservoir and a hot reservoir. Thus, the Clausius statement becomes: It is impossible to construct a refrigerator that transfers heat from a cold reservoir to a hot reservoir without aid from an external source. The Clausius statement is related to the everyday observation that heat never flows spontaneously from a cold object to a hot object. Heat transfer in the direction of increasing temperature always requires some energy input. A “perfect refrigerator,” shown in Figure 4.8(b), which works without such external aid, is impossible to construct.
>
> To prove the equivalence of the Kelvin and Clausius statements, we show that if one statement is false, it necessarily follows that the other statement is also false. Let us first assume that the Clausius statement is false, so that the perfect refrigerator of Figure 4.8(b) does exist. The refrigerator removes heat Q from a cold reservoir at a temperature and transfers all of it to a hot reservoir at a temperature Now consider a real heat engine working in the same temperature range. It extracts heat from the hot reservoir, does work W, and discards heat Q to the cold reservoir. From the first law, these quantities are related by .
>
> Suppose these two devices are combined as shown in Figure 4.9. The net heat removed from the hot reservoir is
>
> , no net heat transfer occurs to or from the cold reservoir, and work W is done on some external body. Since
>
> , the combination of a perfect refrigerator and a real heat engine is itself a perfect heat engine, thereby contradicting the Kelvin statement. Thus, if the Clausius statement is false, the Kelvin statement must also be false.
>
> ![[c92-019.webp|439]]
>
> Using the second law of thermodynamics, we now prove two important properties of heat engines operating between two heat reservoirs. The first property is that any reversible engine operating between two reservoirs has a greater efficiency than any irreversible engine operating between the same two reservoirs.
>
> The second property to be demonstrated is that all reversible engines operating between the same two reservoirs have the same efficiency. To show this, we start with the two engines D and E of Figure 4.10(a), which are operating between two common heat reservoirs at temperatures First, we assume that D is a reversible engine and that E is a hypothetical irreversible engine that has a higher efficiency than D. If both engines perform the same amount of work per cycle, it follows from Equation 4.2 that . It then follows from the first law that
>
> ![[c92-020.webp|585]]
>
> Suppose the cycle of D is reversed so that it operates as a refrigerator, and the two engines are coupled such that the work output of E is used to drive D, as shown in Figure 4.10(b). Since and the net result of each cycle is equivalent to a spontaneous transfer of heat from the cold reservoir to the hot reservoir, a process the second law does not allow. The original assumption must therefore be wrong, and it is impossible to construct an irreversible engine such that E is more efficient than the reversible engine D.
>
> Now it is quite easy to demonstrate that the efficiencies of all reversible engines operating between the same reservoirs are equal. Suppose that D and E are both reversible engines. If they are coupled as shown in Figure 4.10(b), the efficiency of E cannot be greater than the efficiency of D, or the second law would be violated. If both engines are then reversed, the same reasoning implies that the efficiency of D cannot be greater than the efficiency of E. Combining these results leads to the conclusion that all reversible engines working between the same two reservoirs have the same efficiency.
>
> #### CHECK YOUR UNDERSTANDING 4.1
>
> What is the efficiency of a perfect heat engine? What is the coefficient of performance of a perfect refrigerator?
>
> #### CHECK YOUR UNDERSTANDING 4.2
>
> Show that for the hypothetical engine of Figure 4.10(b).

## 4.5 The Carnot Cycle

> [!sec]- Read 4.5
> LEARNING OBJECTIVES
>
> - Describe the Carnot cycle with the roles of all four processes involved
>
> - Outline the Carnot principle and its implications
>
> - Demonstrate the equivalence of the Carnot principle and the second law of thermodynamics
>
> In the early 1820s, Sadi Carnot (1786−1832), a French engineer, became interested in improving the efficiencies of practical heat engines. In 1824, his studies led him to propose a hypothetical working cycle with the highest possible efficiency between the same two reservoirs, known now as the Carnot cycle. An engine operating in this cycle is called a Carnot engine. The Carnot cycle is of special importance for a variety of reasons. At a practical level, this cycle represents a reversible model for the steam power plant and the refrigerator or heat pump. Yet, it is also very important theoretically, for it plays a major role in the development of another important statement of the second law of thermodynamics. Finally, because only two reservoirs are involved in its operation, it can be used along with the second law of thermodynamics to define an absolute temperature scale that is truly independent of any substance used for temperature measurement.
>
> With an ideal gas as the working substance, the steps of the Carnot cycle, as represented by Figure 4.11, are as follows.
>
> 1. Isothermal expansion. The gas is placed in thermal contact with a heat reservoir at a temperature The gas absorbs heat from the heat reservoir and is allowed to expand isothermally, doing work Because the internal energy of an ideal gas is a function of the temperature only, the change of the internal energy is zero, that is, during this isothermal expansion. With the first law of thermodynamics, we find that the heat absorbed by the gas is
>
> ![[c92-021.webp|545]]
>
> ![[c92-022.webp|527]]
>
> 2. Adiabatic expansion. The gas is thermally isolated and allowed to expand further, doing work Because this expansion is adiabatic, the temperature of the gas falls—in this case, from From and the equation of state for an ideal gas, , we have
>
> ![[c92-023.webp|131]]
>
> 3. Isothermal compression. The gas is placed in thermal contact with a cold reservoir at temperature and compressed isothermally. During this process, work is done on the gas and it gives up heat to the cold reservoir. The reasoning used in step 1 now yields where is the heat dumped to the cold reservoir by the gas. 4. Adiabatic compression. The gas is thermally isolated and returned to its initial state by compression. In this process, work is done on the gas. Because the compression is adiabatic, the temperature of the gas rises—from in this particular case. The reasoning of step 2 now gives
>
> ![[c92-024.webp|97]]
>
> The total work done by the gas in the Carnot cycle is given by
>
> This work is equal to the area enclosed by the loop shown in the pV diagram of Figure 4.12. Because the initial and final states of the system are the same, the change of the internal energy of the gas in the cycle must be zero, that is,
>
> . The first law of thermodynamics then gives
>
> ![[c92-025.webp|116]]
>
> To find the efficiency of this engine, we first divide
>
> When the adiabatic constant from step 2 is divided by that of step 4, we find
>
> ![[c92-026.webp|62]]
>
> Substituting this into the equation for we obtain
>
> ![[c92-027.webp|56]]
>
> Finally, with Equation 4.2, we find that the efficiency of this ideal gas Carnot engine is given by
>
> ![[c92-028.webp|585]]
>
> An engine does not necessarily have to follow a Carnot engine cycle. All engines, however, have the same net effect, namely the absorption of heat from a hot reservoir, the production of work, and the discarding of heat to a cold reservoir. This leads us to ask: Do all reversible cycles operating between the same two reservoirs have the same efficiency? The answer to this question comes from the second law of thermodynamics discussed earlier: All reversible engine cycles produce exactly the same efficiency. Also, as you might expect, all real engines operating between two reservoirs are less efficient than reversible engines operating between the same two reservoirs. This too is a consequence of the second law of thermodynamics shown earlier.
>
> The cycle of an ideal gas Carnot refrigerator is represented by the pV diagram of Figure 4.13. It is a Carnot engine operating in reverse. The refrigerator extracts heat from a cold-temperature reservoir at when the ideal gas expands isothermally. The gas is then compressed adiabatically until its temperature reaches after which an isothermal compression of the gas results in heat being discarded to a high-temperature reservoir at Finally, the cycle is completed by an adiabatic expansion of the gas, causing its temperature to drop to
>
> ![[c92-029.webp|585]]
>
> The work done on the ideal gas is equal to the area enclosed by the path of the pV diagram. From the first law, this work is given by
>
> An analysis just like the analysis done for the Carnot engine gives
>
> ![[c92-030.webp|59]]
>
> When combined with Equation 4.3, this yields for the coefficient of performance of the ideal-gas Carnot refrigerator. Similarly, we can work out the coefficient of performance for a Carnot heat pump as
>
> ![[c92-031.webp|585]]
>
> ![[c92-032.webp|585]]
>
> We have just found equations representing the efficiency of a Carnot engine and the coefficient of performance of a Carnot refrigerator or a Carnot heat pump, assuming an ideal gas for the working substance in both devices. However, these equations are more general than their derivations imply. We will soon show that they are both valid no matter what the working substance is.
>
> Carnot summarized his study of the Carnot engine and Carnot cycle into what is now known as Carnot’s principle:
>
> ![[c92-033.webp|585]]
>
> #### CARNOT’S PRINCIPLE
>
> This principle can be viewed as another statement of the second law of thermodynamics and can be shown to be equivalent to the Kelvin statement and the Clausius statement.
>
> ![[c92-034.webp|585]]
>
> #### EXAMPLE 4.2
>
> A Carnot engine has an efficiency of 0.60 and the temperature of its cold reservoir is 300 K. (a) What is the temperature of the hot reservoir? (b) If the engine does 300 J of work per cycle, how much heat is removed from the high-temperature reservoir per cycle? (c) How much heat is exhausted to the low-temperature reservoir per cycle?
>
> From the temperature dependence of the thermal efficiency of the Carnot engine, we can find the temperature of the hot reservoir. Then, from the definition of the efficiency, we can find the heat removed when the work done by the engine is given. Finally, energy conservation will lead to how much heat must be dumped to the cold reservoir.
>
> a. From we have so that the temperature of the hot reservoir is
>
> ![[c92-035.webp|98]]
>
> ![[c92-036.webp|128]]
>
> b. By definition, the efficiency of the engine is , so that the heat removed from the high-temperature reservoir per cycle is c. From the first law, the heat exhausted to the low-temperature reservoir per cycle by the engine is
>
> ![[c92-037.webp|145]]
>
> Significance
>
> A Carnot engine has the maximum possible efficiency of converting heat into work between two reservoirs, but this does not necessarily mean it is efficient. As the difference in temperatures of the hot and cold reservoir increases, the efficiency of a Carnot engine increases.
>
> ![[c92-038.webp|585]]
>
> #### EXAMPLE 4.3
>
> Imagine a Carnot heat pump operates between an outside temperature of and an inside temperature of . What is the work needed if the heat delivered to the inside of the house is 30.0 kJ?
>
> Because the heat pump is assumed to be a Carnot pump, its performance coefficient is given by
>
> Thus, we can find the work W from the heat delivered
>
> ![[c92-039.webp|154]]
>
> The work needed is obtained from
>
> Significance
>
> We note that this work depends not only on the heat delivered to the house but also on the temperatures outside and inside. The dependence on the temperature outside makes them impractical to use in areas where the temperature is much colder outside than room temperature.
>
> In terms of energy costs, the heat pump is a very economical means for heating buildings (Figure 4.14). Contrast this method with turning electrical energy directly into heat with resistive heating elements. In this case, one unit of electrical energy furnishes at most only one unit of heat. Unfortunately, heat pumps have problems that do limit their usefulness. They are quite expensive to purchase compared to resistive heating elements, and, as the performance coefficient for a Carnot heat pump shows, they become less effective as the outside temperature decreases. In fact, below about , the heat they furnish is less than the energy used to operate them.
>
> ![[c92-040.webp|585]]
>
> #### CHECK YOUR UNDERSTANDING 4.3
>
> A Carnot engine operates between reservoirs at and . (a) What is the efficiency of the engine? (b) If the engine does 5.0 J of work per cycle, how much heat per cycle does it absorb from the high-temperature reservoir? (c) How much heat per cycle does it exhaust to the cold-temperature reservoir? (d) What temperatures at the cold reservoir would give the minimum and maximum efficiency?
>
> #### CHECK YOUR UNDERSTANDING 4.4
>
> A Carnot refrigerator operates between two heat reservoirs whose temperatures are and . (a) What is the coefficient of performance of the refrigerator? (b) If 200 J of work are done on the working substance per cycle, how much heat per cycle is extracted from the cold reservoir? (c) How much heat per cycle is discarded to the hot reservoir?

## 4.6 Entropy

> [!sec]- Read 4.6
> **LEARNING OBJECTIVES** By the end of this section you will be able to:
>
> - Describe the meaning of entropy
>
> - Calculate the change of entropy for some simple processes
>
> The second law of thermodynamics is best expressed in terms of a change in the thermodynamic variable known as entropy, which is represented by the symbol S. Entropy, like internal energy, is a state function. This means that when a system makes a transition from one state into another, the change in entropy is independent of path and depends only on the thermodynamic variables of the two states.
>
> We first consider for a system undergoing a reversible process at a constant temperature. In this case, the change in entropy of the system is given by where Q is the heat exchanged by the system kept at a temperature T (in kelvin). If the system absorbs heat—that is, with —the entropy of the system increases. As an example, suppose a gas is kept at a constant temperature of 300 K while it absorbs 10 J of heat in a reversible process. Then from Equation 4.8, the entropy change of the gas is
>
> ![[c92-041.webp|585]]
>
> ![[c92-042.webp|138]]
>
> Similarly, if the gas loses 5.0 J of heat; that is, , at temperature , we have the entropy change of the system given by
>
> ![[c92-043.webp|148]]
>
> ![[c92-044.webp|585]]
>
> #### EXAMPLE 4.4
>
> Heat is slowly added to a 50-g chunk of ice at until it completely melts into water at the same temperature. What is the entropy change of the ice?
>
> Because the process is slow, we can approximate it as a reversible process. The temperature is a constant, and we can therefore use Equation 4.8 in the calculation.
>
> The ice is melted by the addition of heat:
>
> ![[c92-045.webp|222]]
>
> In this reversible process, the temperature of the ice-water mixture is fixed at or 273.15 K. Now from , the entropy change of the ice is when it melts to water at .
>
> ![[c92-046.webp|135]]
>
> Significance
>
> During a phase change, the temperature is constant, allowing us to use Equation 4.8 to solve this problem. The same equation could also be used if we changed from a liquid to a gas phase, since the temperature does not change during that process either.
>
> The change in entropy of a system for an arbitrary, reversible transition for which the temperature is not necessarily constant is defined by modifying . Imagine a system making a transition from state A to B in small, discrete steps. The temperatures associated with these states are and respectively. During each step of the transition, the system exchanges heat reversibly at a temperature This can be accomplished experimentally by placing the system in thermal contact with a large number of heat reservoirs of varying temperatures , as illustrated in Figure 4.15. The change in entropy for each step is The net change in entropy of the system for the transition is
>
> ![[c92-047.webp|58]]
>
> ![[c92-048.webp|212]]
>
> We now take the limit as , and the number of steps approaches infinity. Then, replacing the summation by an integral, we obtain where the integral is taken between the initial state A and the final state B. This equation is valid only if the transition from A to B is reversible.
>
> ![[c92-049.webp|585]]
>
> ![[c92-050.webp|555]]
>
> As an example, let us determine the net entropy change of a reversible engine while it undergoes a single Carnot cycle. In the adiabatic steps 2 and 4 of the cycle shown in Figure 4.11, no heat exchange takes place, so
>
> ![[c92-051.webp|153]]
>
> In step 1, the engine absorbs heat at a temperature so its entropy change is
>
> Similarly, in step 3, The net entropy change of the engine in one cycle of operation is then
>
> ![[c92-052.webp|260]]
>
> However, we know that for a Carnot engine,
>
> ![[c92-053.webp|59]]
>
> There is no net change in the entropy of the Carnot engine over a complete cycle. Although this result was obtained for a particular case, its validity can be shown to be far more general: There is no net change in the entropy of a system undergoing any complete reversible cyclic process. Mathematically, we write this statement as
>
> ![[c92-054.webp|585]]
>
> We can use Equation 4.11 to show that the entropy change of a system undergoing a reversible process between two given states is path independent. An arbitrary, closed path for a reversible cycle that passes through the states
>
> ![[c92-055.webp|53]]
>
> A and B is shown in Figure 4.16. From Equation 4.11, for this closed path. We may split this integral into two segments, one along I, which leads from A to B, the other along II, which leads from B to A. Then
>
> ![[c92-056.webp|160]]
>
> Since the process is reversible,
>
> ![[c92-057.webp|383]]
>
> Hence, the entropy change in going from A to B is the same for paths I and II. Since paths I and II are arbitrary, reversible paths, the entropy change in a transition between two equilibrium states is the same for all the reversible processes joining these states. Entropy, like internal energy, is therefore a state function.
>
> What happens if the process is irreversible? When the process is irreversible, we expect the entropy of a closed system, or the system and its environment (the universe), to increase. Therefore we can rewrite this expression as where S is the total entropy of the closed system or the entire universe, and the equal sign is for a reversible process. The fact is the entropy statement of the second law of thermodynamics:
>
> ![[c92-058.webp|585]]
>
> ![[c92-059.webp|585]]
>
> #### SECOND LAW OF THERMODYNAMICS (ENTROPY STATEMENT)
>
> We can show that this statement is consistent with the Kelvin statement, the Clausius statement, and the Carnot principle.
>
> ![[c92-060.webp|585]]
>
> #### EXAMPLE 4.5
>
> Determine the entropy change of an object of mass m and specific heat c that is cooled rapidly (and irreversibly) at constant pressure from to
>
> The process is clearly stated as an irreversible process; therefore, we cannot simply calculate the entropy change from the actual process. However, because entropy of a system is a function of state, we can imagine a reversible process that starts from the same initial state and ends at the given final state. Then, the entropy change of the system is given by Equation 4.10,
>
> ![[c92-061.webp|91]]
>
> To replace this rapid cooling with a process that proceeds reversibly, we imagine that the hot object is put into thermal contact with successively cooler heat reservoirs whose temperatures range from to Throughout the substitute transition, the object loses infinitesimal amounts of heat dQ, so we have
>
> ![[c92-062.webp|88]]
>
> From the definition of heat capacity, an infinitesimal exchange dQ for the object is related to its temperature change dT by
>
> ![[c92-063.webp|255]]
>
> Substituting this dQ into the expression for , we obtain the entropy change of the object as it is cooled at constant pressure from
>
> Note that here because In other words, the object has lost some entropy. But if we count whatever is used to remove the heat from the object, we would still end up with because the process is irreversible.
>
> Significance
>
> If the temperature changes during the heat flow, you must keep it inside the integral to solve for the change in entropy. If, however, the temperature is constant, you can simply calculate the entropy change as the heat flow divided by the temperature.
>
> ![[c92-064.webp|585]]
>
> #### EXAMPLE 4.6
>
> The steps of a Stirling engine are as follows. For this problem, we will use 0.0010 mol of a monatomic gas that starts at a temperature of and a volume of , which will be called point A. Then it goes through the following steps:
>
> 1. Step AB: isothermal expansion at from to 2. Step BC: isochoric cooling to 3. Step CD: isothermal compression at from to 4. Step DA: isochoric heating back to and
>
> ![[c92-065.webp|65]]
>
> (a) Draw the pV diagram for the Stirling engine with proper labels.
>
> (b) Fill in the following table.
>
> ![[c92-066.webp|237]]
>
> (c) How does the efficiency of the Stirling engine compare to the Carnot engine working within the same two heat reservoirs?
>
> Using the ideal gas law, calculate the pressure at each point so that they can be labeled on the pV diagram.
>
> ![[c92-067.webp|161]]
>
> Isothermal work is calculated using and an isochoric process has no work done. The heat flow is calculated from the first law of thermodynamics, where for monatomic gasses. Isothermal steps have a change in entropy of Q/T, whereas isochoric steps have The efficiency of a heat engine is calculated by using a. The graph is shown below.
>
> ![[c92-068.webp|174]]
>
> ![[c92-069.webp|287]]
>
> b. The completed table is shown below.
>
> ![[c92-070.webp|249]]
>
> ![[c92-071.webp|249]]
>
> c. The efficiency of the Stirling heat engine is
>
> If this were a Carnot engine operating between the same heat reservoirs, its efficiency would be
>
> ![[c92-072.webp|138]]
>
> Therefore, the Carnot engine would have a greater efficiency than the Stirling engine.
>
> Significance
>
> We have noted that all reversible engines operating between the same two reservoirs have the same efficiency. Since we found that the Stirling engine has a lower efficiency than the Carnot cycle, it must not be a reversible engine, and this is indeed the case. The isochoric steps are not reversible unless a regenerator is used to capture and reclaim the heat during these steps. With a perfect regenerator, the efficiency of the ideal Stirling engine would be the same as that of the Carnot engine.
>
> In the early days of steam engines, accidents would occur due to the high pressure of the steam in the boiler. Robert Stirling developed an engine in 1816 that did not use steam and therefore was safer. The Stirling engine was commonly used in the nineteenth century, but developments in steam and internal combustion engines have made it difficult to broaden the use of the Stirling engine.
>
> The Stirling engine uses compressed air as the working substance, which passes back and forth between two chambers with a porous plug, called the regenerator, which is made of material that does not conduct heat as well. In two of the steps, pistons in the two chambers move in phase.

## 4.7 Entropy on a Microscopic Scale

> [!sec]- Read 4.7
> **LEARNING OBJECTIVES** By the end of this section, you will be able to:
>
> - Interpret the meaning of entropy at a microscopic scale
>
> - Calculate a change in entropy for an irreversible process of a system and contrast with the change in entropy of the universe
>
> - Explain the third law of thermodynamics
>
> We have seen how entropy is related to heat exchange at a particular temperature. In this section, we consider entropy from a statistical viewpoint. Although the details of the argument are beyond the scope of this textbook, it turns out that entropy can be related to how disordered or randomized a system is—the more it is disordered, the higher is its entropy. For example, a new deck of cards is very ordered, as the cards are arranged numerically by suit. In shuffling this new deck, we randomize the arrangement of the cards and therefore increase its entropy (Figure 4.17). Thus, by picking one card off the top of the deck, there would be no indication of what the next selected card will be.
>
> ![[c92-073.webp|506]]
>
> The second law of thermodynamics requires that the entropy of the universe increase in any irreversible process. Thus, in terms of order, the second law may be stated as follows:
>
> In any irreversible process, the universe becomes more disordered. For example, the irreversible free expansion of an ideal gas, shown in Figure 4.2, results in a larger volume for the gas molecules to occupy. A larger volume means more possible arrangements for the same number of atoms, so disorder is also increased. As a result, the entropy of the gas has gone up. The gas in this case is a closed system, and the process is irreversible. Changes in phase also illustrate the connection between entropy and disorder.
>
> ![[c92-074.webp|585]]
>
> #### EXAMPLE 4.7
>
> Suppose we place 50 g of ice at in contact with a heat reservoir at . Heat spontaneously flows from the reservoir to the ice, which melts and eventually reaches a temperature of . Find the change in entropy of (a) the ice and (b) the universe.
>
> Because the entropy of a system is a function of its state, we can imagine two reversible processes for the ice: (1) ice is melted at and (2) melted ice (water) is warmed up from to under constant pressure. Then, we add the change in entropy of the reservoir when we calculate the change in entropy of the universe.
>
> a. From Equation 4.10, the increase in entropy of the ice is b. During this transition, the reservoir gives the ice an amount of heat equal to
>
> ![[c92-075.webp|210]]
>
> ![[c92-076.webp|170]]
>
> This leads to a change (decrease) in entropy of the reservoir:
>
> ![[c92-077.webp|166]]
>
> The increase in entropy of the universe is therefore
>
> Significance
>
> The entropy of the universe therefore is greater than zero since the ice gains more entropy than the reservoir loses. If we considered only the phase change of the ice into water and not the temperature increase, the entropy change of the ice and reservoir would be the same, resulting in the universe gaining no entropy.
>
> This process also results in a more disordered universe. The ice changes from a solid with molecules located at specific sites to a liquid whose molecules are much freer to move. The molecular arrangement has therefore become more randomized. Although the change in average kinetic energy of the molecules of the heat reservoir is negligible, there is nevertheless a significant decrease in the entropy of the reservoir because it has many more molecules than the melted ice cube. However, the reservoir’s decrease in entropy is still not as large as the increase in entropy of the ice. The increased disorder of the ice more than compensates for the increased order of the reservoir, and the entropy of the universe increases by 4.6 J/K.
>
> You might suspect that the growth of different forms of life might be a net ordering process and therefore a violation of the second law. After all, a single cell gathers molecules and eventually becomes a highly structured organism, such as a human being. However, this ordering process is more than compensated for by the disordering of the rest of the universe. The net result is an increase in entropy and an increase in the disorder of the universe.
>
> #### CHECK YOUR UNDERSTANDING 4.5
>
> In Example 4.7, the spontaneous flow of heat from a hot object to a cold object results in a net increase in entropy of the universe. Discuss how this result can be related to an increase in disorder of the system.
>
> The second law of thermodynamics makes clear that the entropy of the universe never decreases during any thermodynamic process. For any other thermodynamic system, when the process is reversible, the change of the entropy is given by . But what happens if the temperature goes to zero, ? It turns out this is not a question that can be answered by the second law.
>
> A fundamental issue still remains: Is it possible to cool a system all the way down to zero kelvin? We understand that the system must be at its lowest energy state because lowering temperature reduces the kinetic energy of the constituents in the system. What happens to the entropy of a system at the absolute zero temperature? It turns out the absolute zero temperature is not reachable—at least, not though a finite number of cooling steps. This is a statement of the third law of thermodynamics, whose proof requires quantum mechanics that we do not present here. In actual experiments, physicists have continuously pushed that limit downward, with the lowest temperature achieved at about in a low-temperature lab at the Helsinki University of Technology in 2008.
>
> Like the second law of thermodynamics, the third law of thermodynamics can be stated in different ways. One of the common statements of the third law of thermodynamics is: The absolute zero temperature cannot be reached through any finite number of cooling steps.
>
> In other words, the temperature of any given physical system must be finite, that is, . This produces a very interesting question in physics: Do we know how a system would behave if it were at the absolute zero temperature?
>
> The reason a system is unable to reach 0 K is fundamental and requires quantum mechanics to fully understand its origin. But we can certainly ask what happens to the entropy of a system when we try to cool it down to 0 K. Because the amount of heat that can be removed from the system becomes vanishingly small, we expect that the change in entropy of the system along an isotherm approaches zero, that is,
>
> ![[c92-078.webp|585]]
>
> This can be viewed as another statement of the third law, with all the isotherms becoming isentropic, or into a reversible ideal adiabat. We can put this expression in words: A system becomes perfectly ordered when its temperature approaches absolute zero and its entropy approaches its absolute minimum.
>
> The third law of thermodynamics puts another limit on what can be done when we look for energy resources. If there could be a reservoir at the absolute zero temperature, we could have engines with efficiency of , which would, of course, violate the second law of thermodynamics.
>
> ![[c92-079.webp|585]]
>
> #### EXAMPLE 4.8
>
> An ideal gas occupies a partitioned volume inside a box whose walls are thermally insulating, as shown in Figure 4.18(a). When the partition is removed, the gas expands and fills the entire volume of the box, as shown in part (b). What is the entropy change of the universe (the system plus its environment)?
>
> ![[c92-080.webp|563]]
>
> *FIGURE 4.18 The adiabatic free expansion of an ideal gas from volume to volume .*
>
> The adiabatic free expansion of an ideal gas is an irreversible process. There is no change in the internal energy (and hence temperature) of the gas in such an expansion because no work or heat transfer has happened. Since the entropy of the system is a state variable, the entropy change of the system during the irreversible process is the same as for any other path. A convenient alternative reversible path connecting the same two equilibrium states for which we can calculate the change in entropy is a slow (quasistatic), isothermal expansion from to . In this process, the gas could be expanding against a piston while in thermal contact with a heat reservoir, as in step 1 of the Carnot cycle.
>
> Since the temperature is constant, the entropy change is given by where because Now, with the help of the ideal gas law, we have
>
> ![[c92-081.webp|153]]
>
> ![[c92-082.webp|180]]
>
> so the change in entropy of the gas is
>
> ![[c92-083.webp|115]]
>
> Because , is positive, and the entropy of the gas has gone up during the free expansion.
>
> Significance
>
> What about the environment? The walls of the container are thermally insulating, so no heat exchange takes place between the gas and its surroundings. The entropy of the environment is therefore constant during the expansion. The net entropy change of the universe is then simply the entropy change of the gas. Since this is positive, the entropy of the universe increases in the free expansion of the gas.
>
> ![[c92-084.webp|585]]
>
> #### EXAMPLE 4.9
>
> Heat flows from a steel object of mass 4.00 kg whose temperature is 400 K to an identical object at 300 K. Assuming that the objects are thermally isolated from the environment, what is the net entropy change of the universe after thermal equilibrium has been reached?
>
> Since the objects are identical, their common temperature at equilibrium is 350 K. To calculate the entropy changes associated with their transitions, we substitute the irreversible process of the heat transfer by two isobaric, reversible processes, one for each of the two objects. The entropy change for each object is then given by
>
> ![[c92-085.webp|114]]
>
> Using , the specific heat of steel, we have for the hotter object
>
> ![[c92-086.webp|238]]
>
> Similarly, the entropy change of the cooler object is
>
> ![[c92-087.webp|265]]
>
> The net entropy change of the two objects during the heat transfer is then
>
> Significance
>
> The objects are thermally isolated from the environment, so its entropy must remain constant. Thus, the entropy of the universe also increases by 37 J/K.
>
> #### CHECK YOUR UNDERSTANDING 4.6
>
> A quantity of heat Q is absorbed from a reservoir at a temperature by a cooler reservoir at a temperature What is the entropy change of the hot reservoir, the cold reservoir, and the universe?
>
> #### CHECK YOUR UNDERSTANDING 4.7
>
> A 50-g copper piece at a temperature of is placed into a large insulated vat of water at . (a) What is the entropy change of the copper piece when it reaches thermal equilibrium with the water? (b) What is the entropy change of the water? (c) What is the entropy change of the universe?
>
> #### INTERACTIVE
>
> View this site (https://openstax.org/l/21reversereact) to learn about entropy and microstates. Start with a large barrier in the middle and 1000 molecules in only the left chamber. What is the total entropy of the system? Now remove the barrier and let the molecules travel from the left to the right hand side? What is the total entropy of the system now? Lastly, add heat and note what happens to the temperature. Did this increase entropy of the system?
>
> ![[c92-088.webp|45]]

## Chapter Review

> [!sec]- Read Chapter Review
> #### Key Terms
>
> **Carnot cycle** cycle that consists of two isotherms at
>
> **heat engine** device that converts heat into work heat pump device that delivers heat to a hot reservoir hot reservoir source of heat used by a heat engine irreversibility phenomenon associated with a natural the temperatures of two reservoirs and two adiabatic processes connecting the isotherms Carnot engine Carnot heat engine, refrigerator, or heat pump that operates on a Carnot cycle Carnot principle principle governing the efficiency or process irreversible process process in which neither the performance of a heat device operating on a Carnot cycle: any reversible heat device working between two reservoirs must have the same efficiency or performance coefficient, greater than that of an irreversible heat device operating between the same two reservoirs Clausius statement of the second law of system nor its environment can be restored to their original states at the same time isentropic reversible adiabatic process where the process is frictionless and no heat is transferred Kelvin statement of the second law of
>
> **thermodynamics** it is impossible to convert the heat from a single source into work without any other effect perfect engine engine that can convert heat into
>
> **thermodynamics** heat never flows spontaneously from a colder object to a hotter object coefficient of performance measure of effectiveness work with efficiency perfect refrigerator (heat pump) refrigerator (heat of a refrigerator or heat pump cold reservoir sink of heat used by a heat engine disorder measure of order in a system; the greater pump) that can remove (dump) heat without any input of work refrigerator device that removes heat from a cold the disorder is, the higher the entropy efficiency (e) output work from the engine over the reservoir reversible process process in which both the system input heat to the engine from the hot reservoir entropy state function of the system that changes and the external environment theoretically can be returned to their original states third law of thermodynamics absolute zero when heat is transferred between the system and the environment entropy statement of the second law of temperature cannot be reached through any finite number of cooling steps
>
> **thermodynamics** entropy of a closed system or the entire universe never decreases
>
> #### Key Equations
>
> Result of energy conservation
>
> ![[c92-089.webp|107]]
>
> Efficiency of a heat engine
>
> Coefficient of performance of a refrigerator
>
> Coefficient of performance of a heat pump
>
> Resulting efficiency of a Carnot cycle
>
> Performance coefficient of a reversible refrigerator
>
> Performance coefficient of a reversible heat pump
>
> Entropy of a system undergoing a reversible process at a constant temperature
>
> Change of entropy of a system under a reversible process
>
> ![[c92-090.webp|154]]
>
> Entropy of a system undergoing any complete reversible cyclic process
>
> ![[c92-091.webp|45]]
>
> Change of entropy of a closed system under an irreversible process
>
> ![[c92-092.webp|79]]
>
> Change in entropy of the system along an isotherm
>
> #### Summary
>
> thermodynamics: It is impossible to convert the heat from a single source into work without any other effect.
>
> - The Kelvin statement and Clausius statement of the second law of thermodynamics are equivalent.
>
> 4.1 Reversible and Irreversible Processes
>
> - A reversible process is one in which both the system and its environment can return to exactly the states they were in by following the reverse path.
>
> - An irreversible process is one in which the system and its environment cannot return together to exactly the states that they were in.
>
> - The irreversibility of any natural process results from the second law of thermodynamics.
>
> 4.5 The Carnot Cycle
>
> - The Carnot cycle is the most efficient engine for a reversible cycle designed between two reservoirs.
>
> - The Carnot principle is another way of stating the second law of thermodynamics.
>
> 4.2 Heat Engines
>
> - The work done by a heat engine is the difference between the heat absorbed from the hot reservoir and the heat discharged to the cold reservoir, that is,
>
> - The ratio of the work done by the engine and the heat absorbed from the hot reservoir provides the efficiency of the engine, that is,
>
> 4.6 Entropy
>
> - The change in entropy for a reversible process at constant temperature is equal to the heat divided by the temperature. The entropy change of a system under a reversible process is given by
>
> ![[c92-093.webp|95]]
>
> 4.3 Refrigerators and Heat Pumps
>
> - A system’s change in entropy between two states is independent of the reversible thermodynamic path taken by the system when it makes a transition between the states.
>
> - A refrigerator or a heat pump is a heat engine run in reverse.
>
> - The focus of a refrigerator is on removing heat from the cold reservoir with a coefficient of performance
>
> - The focus of a heat pump is on dumping heat to the hot reservoir with a coefficient of performance
>
> 4.7 Entropy on a Microscopic Scale
>
> - Entropy can be related to how disordered a system is—the more it is disordered, the higher is its entropy. In any irreversible process, the universe becomes more disordered.
>
> - According to the third law of thermodynamics, absolute zero temperature is unreachable.
>
> 4.4 Statements of the Second Law of Thermodynamics
>
> - The Kelvin statement of the second law of
>
> #### Conceptual Questions
>
> **4** . Is it possible for the efficiency of a reversible engine to be greater than 1.0? Is it possible for the coefficient of performance of a reversible refrigerator to be less than 1.0?
>
> 4.1 Reversible and Irreversible Processes
>
> **1** . State an example of a process that occurs in nature that is as close to reversible as it can be.
>
> 4.2 Heat Engines
>
> 4.4 Statements of the Second Law of Thermodynamics
>
> **2** . Explain in practical terms why efficiency is defined as
>
> **5** . In the text, we showed that if the Clausius statement is false, the Kelvin statement must also be false. Now show the reverse, such that if the Kelvin statement is false, it follows that the
>
> 4.3 Refrigerators and Heat Pumps
>
> **3** . If the refrigerator door is left open, what happens to the temperature of the kitchen?
>
> ![[c92-094.webp|45]]
>
> Clausius statement is false.
>
> **12** . How could you design a Carnot engine with efficiency?
>
> **6** . Why don’t we operate ocean liners by extracting heat from the ocean or operate airplanes by extracting heat from the atmosphere?
>
> **13** . What type of processes occur in a Carnot cycle?
>
> 4.6 Entropy
>
> **7** . Discuss the practical advantages and disadvantages of heat pumps and electric heating.
>
> **14** . Does the entropy increase for a Carnot engine for each cycle?
>
> **15** . Is it possible for a system to have an entropy change if it neither absorbs nor emits heat during a reversible transition? What happens if the process is irreversible?
>
> **8** . The energy output of a heat pump is greater than the energy used to operate the pump. Why doesn’t this statement violate the first law of thermodynamics?
>
> 4.7 Entropy on a Microscopic Scale
>
> **9** . Speculate as to why nuclear power plants are less efficient than fossil-fuel plants based on temperature arguments.
>
> **16** . Are the entropy changes of the systems in the following processes positive or negative? (a) water vapor that condenses on a cold surface; (b) gas in a container that leaks into the surrounding atmosphere; (c) an ice cube that melts in a glass of lukewarm water; (d) the lukewarm water of part (c); (e) a real heat engine performing a cycle; (f) food cooled in a refrigerator.
>
> **10** . An ideal gas goes from state to state when it is allowed to expand freely. Is it possible to represent the actual process on a pV diagram? Explain.
>
> 4.5 The Carnot Cycle
>
> **11** . To increase the efficiency of a Carnot engine, should the temperature of the hot reservoir be raised or lowered? What about the cold reservoir?
>
> **17** . Discuss the entropy changes in the systems of Exercise 4.16 in terms of disorder.
>
> #### Problems
>
> cooled down to its original temperature. What is the minimum heat removed from the gas in the final step to restoring its state?
>
> 4.1 Reversible and Irreversible Processes
>
> **18** . A tank contains 111.0 g chlorine gas which is at temperature and absolute pressure The temperature of the air outside the tank is . The molar mass of is 70.9 g/mol. (a) What is the volume of the tank? (b) What is the internal energy of the gas? (c) What is the work done by the gas if the temperature and pressure inside the tank drop to and , respectively, due to a leak?
>
> ![[c92-095.webp|126]]
>
> 4.2 Heat Engines
>
> **22** . An engine is found to have an efficiency of 0.40. If it does 200 J of work per cycle, what are the corresponding quantities of heat absorbed and discharged?
>
> **23** . In performing 100.0 J of work, an engine discharges 50.0 J of heat. What is the efficiency of the engine?
>
> **19** . A mole of ideal monatomic gas at and 1.00 atm is warmed up to expand isobarically to triple its volume. How much heat is transferred during the process?
>
> **24** . An engine with an efficiency of 0.30 absorbs 500 J of heat per cycle. (a) How much work does it perform per cycle? (b) How much heat does it discharge per cycle?
>
> **20** . A mole of an ideal gas at pressure 4.00 atm and temperature 298 K expands isothermally to double its volume. What is the work done by the gas?
>
> **25** . It is found that an engine discharges 100.0 J while absorbing 125.0 J each cycle of operation. (a) What is the efficiency of the engine? (b) How much work does it perform per cycle?
>
> **21** . After a free expansion to quadruple its volume, a mole of ideal diatomic gas is compressed back to its original volume adiabatically and then
>
> **26** . The temperature of the cold reservoir of the engine is 300 K. It has an efficiency of 0.30 and absorbs 500 J of heat per cycle. (a) How much work does it perform per cycle? (b) How much heat does it discharge per cycle?
>
> ![[c92-096.webp|45]]
>
> **36** . A 500-W motor operates a Carnot refrigerator between and . (a) What is the amount of heat per second extracted from the inside of the refrigerator? (b) How much heat is exhausted to the outside air per second?
>
> **27** . An engine absorbs three times as much heat as it discharges. The work done by the engine per cycle is 50 J. Calculate (a) the efficiency of the engine, (b) the heat absorbed per cycle, and (c) the heat discharged per cycle.
>
> **37** . Sketch a Carnot cycle on a temperature-volume diagram.
>
> **28** . A coal power plant consumes 100,000 kg of coal per hour and produces 500 MW of power. If the heat of combustion of coal is 30 MJ/kg, what is the efficiency of the power plant?
>
> **38** . A Carnot heat pump operates between and . How much heat is exhausted into the interior of a house for every 1.0 J of work done by the pump?
>
> **39** . An engine operating between heat reservoirs at and extracts 1000 J per cycle from the hot reservoir. (a) What is the maximum possible work that engine can do per cycle? (b) For this maximum work, how much heat is exhausted to the cold reservoir per cycle?
>
> 4.3 Refrigerators and Heat Pumps
>
> **29** . A refrigerator has a coefficient of performance of 3.0. (a) If it requires 200 J of work per cycle, how much heat per cycle does it remove the cold reservoir? (b) How much heat per cycle is discarded to the hot reservoir?
>
> **40** . Suppose a Carnot engine can be operated between two reservoirs as either a heat engine or a refrigerator. How is the coefficient of performance of the refrigerator related to the efficiency of the heat engine?
>
> **30** . During one cycle, a refrigerator removes 500 J from a cold reservoir and discharges 800 J to its hot reservoir. (a) What is its coefficient of performance? (b) How much work per cycle does it require to operate?
>
> **41** . A Carnot engine is used to measure the temperature of a heat reservoir. The engine operates between the heat reservoir and a reservoir consisting of water at its triple point. (a) If 400 J per cycle are removed from the heat reservoir while 200 J per cycle are deposited in the triple-point reservoir, what is the temperature of the heat reservoir? (b) If 400 J per cycle are removed from the triple-point reservoir while 200 J per cycle are deposited in the heat reservoir, what is the temperature of the heat reservoir?
>
> **31** . If a refrigerator discards 80 J of heat per cycle and its coefficient of performance is 6.0, what are (a) the quantity off heat it removes per cycle from a cold reservoir and (b) the amount of work per cycle required for its operation?
>
> **32** . A refrigerator has a coefficient of performance of 3.0. (a) If it requires 200 J of work per cycle, how much heat per cycle does it remove the cold reservoir? (b) How much heat per cycle is discarded to the hot reservoir?
>
> 4.5 The Carnot Cycle
>
> **42** . What is the minimum work required of a refrigerator if it is to extract 50 J per cycle from the inside of a freezer at and exhaust heat to the air at ?
>
> **33** . The temperature of the cold and hot reservoirs between which a Carnot heat pump operates are and , respectively. Which is its coefficient of performance?
>
> ![[c92-097.webp|76]]
>
> 4.6 Entropy
>
> **34** . Suppose a Carnot refrigerator operates between Calculate the amount of work required to extract 1.0 J of heat from the cold reservoir if (a) , ; (b) , (c) , ; and (d) , .
>
> **43** . Two hundred joules of heat are removed from a heat reservoir at a temperature of 200 K. What is the entropy change of the reservoir?
>
> ![[c92-098.webp|228]]
>
> **44** . In an isothermal reversible expansion at , an ideal gas does 20 J of work. What is the entropy change of the gas?
>
> **35** . A Carnot engine operates between reservoirs at 600 and 300 K. If the engine absorbs 100 J per cycle at the hot reservoir, what is its work output per cycle?
>
> **45** . An ideal gas at 300 K is compressed isothermally to one-fifth its original volume. Determine the entropy change per mole of the of the water in this process?
>
> ![[c92-099.webp|45]]
>
> **46** . What is the entropy change of 10 g of steam at when it condenses to water at the same temperature?
>
> **56** . In an isochoric process, heat is added to 10 mol of monoatomic ideal gas whose temperature increases from 273 to 373 K. What is the entropy change of the gas?
>
> **47** . A metal rod is used to conduct heat between two reservoirs at temperatures respectively. When an amount of heat Q flows through the rod from the hot to the cold reservoir, what is the net entropy change of the rod, the hot reservoir, the cold reservoir, and the universe?
>
> **57** . Two hundred grams of water at is brought into contact with a heat reservoir at . After thermal equilibrium is reached, what is the temperature of the water? Of the reservoir? How much heat has been transferred in the process? What is the entropy change of the water? Of the reservoir? What is the entropy change of the universe?
>
> ![[c92-100.webp|50]]
>
> **48** . For the Carnot cycle of Figure 4.12, what is the entropy change of the hot reservoir, the cold reservoir, and the universe?
>
> **58** . Suppose that the temperature of the water in the previous problem is raised by first bringing it to thermal equilibrium with a reservoir at a temperature of and then with a reservoir at . Calculate the entropy changes of (a) each reservoir, (b) of the water, and (c) of the universe.
>
> **49** . A 5.0-kg piece of lead at a temperature of is placed in a lake whose temperature is . Determine the entropy change of (a) the lead piece, (b) the lake, and (c) the universe.
>
> **50** . One mole of an ideal gas doubles its volume in a reversible isothermal expansion. (a) What is the change in entropy of the gas? (b) If 1500 J of heat are added in this process, what is the temperature of the gas?
>
> **59** . Two hundred grams of water at is brought into contact into thermal equilibrium successively with reservoirs at , , , and . (a) What is the entropy change of the water? (b) Of the reservoir? (c) What is the entropy change of the universe?
>
> **51** . An ideal monatomic gas is confined to a rigid container. When heat is added reversibly to the gas, its temperature changes from (a) How much heat is added? (b) What is the change in entropy of the gas?
>
> **60** . (a) Ten grams of starts as ice at . The ice absorbs heat from the air (just above ) until all of it melts. Calculate the entropy change of the , of the air, and of the universe. (b) Suppose that the air in part (a) is at rather than and that the ice absorbs heat until it becomes water at . Calculate the entropy change of the , of the air, and of the universe. (c) Is either of these processes reversible?
>
> **52** . (a) A 5.0-kg rock at a temperature of is dropped into a shallow lake also at from a height of . What is the resulting change in entropy of the universe? (b) If the temperature of the rock is when it is dropped, what is the change of entropy of the universe? Assume that air friction is negligible (not a good assumption) and that
>
> ![[c92-101.webp|50]]
>
> **61** . The Carnot cycle is represented by the temperature-entropy diagram shown below. (a) How much heat is absorbed per cycle at the high-temperature reservoir? (b) How much heat is exhausted per cycle at the low-temperature reservoir? (c) How much work is done per cycle by the engine? (d) What is the efficiency of the engine?
>
> is the specific heat of the rock.
>
> 4.7 Entropy on a Microscopic Scale
>
> **53** . A copper rod of cross-sectional area and length 5.0 m conducts heat from a heat reservoir at 373 K to one at 273 K. What is the time rate of change of the universe’s entropy for this process?
>
> **54** . Fifty grams of water at is heated until it becomes vapor at . Calculate the change in entropy of the water in this process.
>
> ![[c92-102.webp|50]]
>
> **55** . Fifty grams of water at are changed into vapor at . What is the change in entropy
>
> ![[c92-103.webp|45]]
>
> ![[c92-104.webp|202]]
>
> ![[c92-105.webp|207]]
>
> **62** . A Carnot engine operating between heat reservoirs at 500 and 300 K absorbs 1500 J per cycle at the high-temperature reservoir. (a) Represent the engine’s cycle on a temperatureentropy diagram. (b) How much work per cycle is done by the engine?
>
> **64** . A Carnot engine has an efficiency of 0.60. When the temperature of its cold reservoir changes, the efficiency drops to 0.55. If initially
>
> , determine (a) the constant value of and (b) the final value of .
>
> ![[c92-106.webp|58]]
>
> **65** . A Carnot engine performs 100 J of work while discharging 200 J of heat each cycle. After the temperature of the hot reservoir only is adjusted, it is found that the engine now does 130 J of work while discarding the same quantity of heat. (a) What are the initial and final efficiencies of the engine? (b) What is the fractional change in the temperature of the hot reservoir?
>
> **63** . A monoatomic ideal gas (n moles) goes through a cyclic process shown below. Find the change in entropy of the gas in each step and the total entropy change over the entire cycle.
>
> **66** . A Carnot refrigerator exhausts heat to the air, which is at a temperature of . How much power is used by the refrigerator if it freezes 1.5 g of water per second? Assume the water is at
>
> #### Additional Problems
>
> m3, respectively. The engine operates between two thermal baths of temperature 500 K and 300 K. (a) Find the values of volume at B and D. (b) How much heat is absorbed by the gas in the AB isothermal expansion? (c) How much work is done by the gas in the AB isothermal expansion? (d) How much heat is given up by the gas in the CD isothermal compression? (e) How much work is done by the gas in the CD isothermal compression? (f) How much work is done by the gas in the BC adiabatic expansion? (g) How much work is done by the gas in the DA adiabatic compression? (h) Find the value of efficiency of the engine based on the net work and heat input. Compare this value to the efficiency of a Carnot engine based on the temperatures of the two baths.
>
> **67** . A 300-W heat pump operates between the ground, whose temperature is , and the interior of a house at . What is the maximum amount of heat per hour that the heat pump can supply to the house?
>
> **68** . An engineer must design a refrigerator that does 300 J of work per cycle to extract 2100 J of heat per cycle from a freezer whose temperature is
>
> . What is the maximum air temperature for which this condition can be met? Is this a reasonable condition to impose on the design?
>
> **69** . A Carnot engine employs 1.5 mol of nitrogen gas as a working substance, which is considered as an ideal diatomic gas with at the working temperatures of the engine. The Carnot cycle goes in the cycle ABCDA with AB being an isothermal expansion. The volume at points A and C of the cycle are and 0.15
>
> **70** . A 5.0-kg wood block starts with an initial speed of 8.0 m/s and slides across the floor until friction stops it. Estimate the resulting change in entropy of the universe. Assume that everything stays at a room temperature of .
>
> ![[c92-107.webp|45]]
>
> change of the system?
>
> **76** . Suppose 20 g of ice at is added to 300 g of water at . What is the total change in entropy of the mixture after it reaches thermal equilibrium?
>
> **71** . A system consisting of 20.0 mol of a monoatomic ideal gas is cooled at constant pressure from a volume of 50.0 L to 10.0 L. The initial temperature was 300 K. What is the change in entropy of the gas?
>
> **77** . A heat engine operates between two temperatures such that the working substance of the engine absorbs 5000 J of heat from the high-temperature bath and discharges 3000 J to the low-temperature bath. The rest of the energy is converted into mechanical energy of the turbine. Find (a) the amount of work produced by the engine and (b) the efficiency of the engine.
>
> **72** . A glass beaker of mass 400 g contains 500 g of water at . The beaker is heated reversibly so that the temperature of the beaker and water rise gradually to . Find the change in entropy of the beaker and water together.
>
> **73** . A Carnot engine operates between and baths and produces 300 kJ of energy in each cycle. Find the change in entropy of the (a) hot bath and (b) cold bath, in each Carnot cycle?
>
> **78** . A thermal engine produces 4 MJ of electrical energy while operating between two thermal baths of different temperatures. The working substance of the engine discharges 5 MJ of heat to the cold temperature bath. What is the efficiency of the engine?
>
> **74** . An ideal gas at temperature T is stored in the left half of an insulating container of volume V using a partition of negligible volume (see below). What is the entropy change per mole of the gas in each of the following cases? (a) The partition is suddenly removed and the gas quickly fills the entire container. (b) A tiny hole is punctured in the partition and after a long period, the gas reaches an equilibrium state such that there is no net flow through the hole. (c) The partition is moved very slowly and adiabatically all the way to the right wall so that the gas finally fills the entire container.
>
> **79** . A coal power plant consumes 100,000 kg of coal per hour and produces 500 MW of power. If the heat of combustion of coal is 30 MJ/kg, what is the efficiency of the power plant?
>
> **80** . A Carnot engine operates in a Carnot cycle between a heat source at and a heat sink at Find the efficiency of the Carnot engine.
>
> **81** . A Carnot engine working between two heat baths of temperatures 600 K and 273 K completes each cycle in 5 sec. In each cycle, the engine absorbs 10 kJ of heat. Find the power of the engine.
>
> ![[c92-108.webp|251]]
>
> **82** . A Carnot cycle working between and is used to drive a refrigerator between and How much energy must the Carnot engine produce per second so that the refrigerator is able to discard 10 J of energy per second?
>
> **75** . A 0.50-kg piece of aluminum at is dropped into 1.0 kg of water at . After equilibrium is reached, what is the net entropy
>
> #### Challenge Problems
>
> **83** . (a) An infinitesimal amount of heat is added reversibly to a system. By combining the first and second laws, show that . (b) When heat is added to an ideal gas, its temperature and volume change from
>
> ![[c92-109.webp|151]]
>
> **84** . Using the result of the preceding problem, show that for an ideal gas undergoing an adiabatic process, is constant.
>
> . Show that the entropy change of n moles of the gas is given by
>
> **85** . With the help of the two preceding problems, show that between states 1 and 2 of n moles an ideal gas is given by combustion products escape. There is almost no movement of the piston during this part of the cycle, so the volume remains constant at . Most of the available energy is lost here, as represented by the heat exhaust . vi. Isobaric compression (AO). The exhaust
>
> ![[c92-110.webp|45]]
>
> ![[c92-111.webp|150]]
>
> **86** . A cylinder contains 500 g of helium at 120 atm and . The valve is leaky, and all the gas slowly escapes isothermally into the atmosphere. Use the results of the preceding problem to determine the resulting change in entropy of the universe.
>
> valve remains open, and the compression from to zero drives out the remaining combustion products.
>
> **87** . A diatomic ideal gas is brought from an initial equilibrium state at and to a final stage with and Use the results of the previous problem to determine the entropy change per mole of the gas.
>
> ![[c92-112.webp|215]]
>
> ![[c92-113.webp|138]]
>
> ![[c92-114.webp|85]]
>
> (b) Use the fact that steps (ii) and (iv) are adiabatic to show that
>
> **88** . The gasoline internal combustion engine operates in a cycle consisting of six parts. Four of these parts involve, among other things, friction, heat exchange through finite temperature differences, and accelerations of the piston; it is irreversible. Nevertheless, it is represented by the ideal reversible Otto cycle, which is illustrated below. The working substance of the cycle is assumed to be air. The six steps of the Otto cycle are as follows:
>
> ![[c92-115.webp|89]]
>
> where . The quantity r is called the compression ratio of the engine. (c) In practice, r is kept less than around 7. For larger values, the gasoline-air mixture is compressed to temperatures so high that it explodes before the finely timed spark is delivered. This preignition causes engine knock and loss of power. Show that for and (the value for air), , or an efficiency of Because of the many irreversible processes, an actual internal combustion engine has an efficiency much less than this ideal value. A typical efficiency for a tuned engine is about .
>
> ![[c92-116.webp|57]]
>
> i. Isobaric intake stroke (OA). A mixture of gasoline and air is drawn into the combustion chamber at atmospheric pressure as the piston expands, increasing the volume of the cylinder from zero to . ii. Adiabatic compression stroke (AB). The temperature of the mixture rises as the piston compresses it adiabatically from a volume . iii. Ignition at constant volume (BC). The mixture is ignited by a spark. The combustion happens so fast that there is essentially no motion of the piston. During this process, the added heat causes the pressure to increase from at the constant volume . iv. Adiabatic expansion (CD). The heated
>
> ![[c92-117.webp|196]]
>
> ![[c92-118.webp|88]]
>
> mixture of gasoline and air expands against the piston, increasing the volume from . This is called the power stroke, as it is the part of the cycle that delivers most of the power to the crankshaft. v. Constant-volume exhaust (DA). When the
>
> **89** . An ideal diesel cycle is shown below. This cycle consists of five strokes. In this case, only air is drawn into the chamber during the intake stroke OA. The air is then compressed adiabatically from state A to state B, raising its temperature high enough so that when fuel is added during exhaust valve opens, some of the the power stroke BC, it ignites. After ignition ends at C, there is a further adiabatic power stroke CD. Finally, there is an exhaust at constant volume as the pressure drops from to , followed by a further exhaust when the piston compresses the chamber volume to zero. (a) Use , , and to show that
>
> ![[c92-119.webp|45]]
>
> ![[c92-120.webp|217]]
>
> ![[c92-121.webp|231]]
>
> (b) Use the fact that and are adiabatic to show that
>
> **91** . Derive a formula for the coefficient of performance of a refrigerator using an ideal gas as a working substance operating in the cycle shown below in terms of the properties of the three states labeled 1, 2, and 3.
>
> ![[c92-122.webp|155]]
>
> (c) Since there is no preignition (remember, the chamber does not contain any fuel during the compression), the compression ratio can be larger than that for a gasoline engine. Typically,
>
> ![[c92-123.webp|207]]
>
> ![[c92-124.webp|224]]
>
> ![[c92-125.webp|222]]
>
> **92** . Two moles of nitrogen gas, with for ideal diatomic gases, occupies a volume of in an insulated cylinder at temperature 300 K. The gas is adiabatically and reversibly compressed to a volume of 5 L. The piston of the cylinder is locked in its place, and the insulation around the cylinder is removed. The heat-conducting cylinder is then placed in a 300-K bath. Heat from the compressed gas leaves the gas, and the temperature of the gas becomes 300 K again. The gas is then slowly expanded at the fixed temperature 300 K until the volume of the gas becomes , thus making a complete cycle for the gas. For the entire cycle, calculate (a) the work done by the gas, (b) the heat into or out of the gas, (c) the change in the internal energy of the gas, and (d) the change in entropy of the gas.
>
> ![[c92-126.webp|69]]
>
> **90** . Consider an ideal gas Joule cycle, also called the Brayton cycle, shown below. Find the formula for efficiency of the engine using this cycle in terms of , , and .
>
> **93** . A Carnot refrigerator, working between and is used to cool a bucket of water containing of water at to in 2 hours. Find the total amount of work needed.

> [!pagefoot]
> [[92 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
