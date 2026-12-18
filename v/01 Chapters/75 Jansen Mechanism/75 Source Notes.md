---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 75
page: "source"
field: "cad"
title: "75 Jansen Mechanism"
pdf_pages: [811, 862]
tags: ["oc/ch75", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 75"]]})
```

> [!tabs]
> **Source** [[75 Simple Notes|Simple]] [[75 Trainers|Trainers]] [[75 Derivations|Derivs]] [[75 Flashcards|Flashcards]] [[75 Practice Questions|Questions]] [[75 Exam Paper|Paper]] [[75 Definitions|Defs]] [[75 Equations|Eqns]] [[74 Source Notes|◀ 74]] [[76 Source Notes|76 ▶]]

# 75 · Jansen Mechanism

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 75, "strip": true})
```

> [!hero] Chapter 75 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 811–862 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 75, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 75})
```

> [!toc]- Contents · 1 sections
> [[#Introduction|Introduction]]

## Introduction

> [!sec]- Read Introduction
> ![[c75-001.webp|719]]
>
> ![[c75-002.webp|393]]
>
> ![[c75-003.webp|585]]
>
> Chapter Learning Objectives After completing this chapter, students will be able to: Assembly Modeling Fundamentals
>
> ● Create a new assembly document using appropriate drafting standards. ● Select a base component strategically (non-moving reference part). ● Insert and position components within an assembly environment. ● Understand fixed vs. floating components.
>
> Mate Strategy and Degrees of Freedom
>
> ● Apply Coincident mates between cylindrical edges. ● Control component motion through appropriate constraints. ● Interpret allowable degrees of freedom in partially constrained assemblies. ● Use mate suppression to define initial positions.
>
> ● Enable Physical Dynamics to simulate realistic component interaction. ● Drag components to test motion propagation. ● Identify potential interference during mechanism movement. ● Understand how motion constraints propagate through linkages.
>
> ● Differentiate between Animation and Motion Analysis study types. ● Configure motion study properties and solver options. ● Adjust frame rate for smoother simulation. ● Define simulation end time.
>
> ● Apply rotational motion, control speed, and direction. ● Understand how motor input drives the mechanism's motion. ● Evaluate kinematic behavior
>
> Results Visualization
>
> ● Generate trace paths for selected geometry. ● Interpret trace curves of moving link endpoints. ● Create displacement plots. ● Extract displacement data.
>
> Engineering Context
>
> ● Relate the Jansen mechanism to walking linkage systems. ● Understand the conversion of rotary motion to complex linkage motion. ● Relate to robotics and mechanical systems. ● Evaluate mechanism behavior through motion simulation.
>
> Download the zip file of the parts needed for assembly. The following six parts are used for the assembly.
>
> ![[c75-004.webp|585]]
>
> ![[c75-005.webp|585]]
>
> ![[c75-006.webp|119]]
>
> ![[c75-007.webp|426]]
>
> UPPPER COUPLER.sldprt
>
> This chapter introduces mechanism modeling and motion simulation, extending CAD beyond geometry into dynamic system behavior. The Jansen mechanism demonstrates how rotary motion can generate complex walking motion.
>
> ![[c75-008.webp|585]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode provides access to additional templates and tabs created in System options.
>
> ![[c75-009.webp|475]]
>
> Select Advanced mode.
>
> ![[c75-010.webp|514]]
>
> ![[c75-011.webp|585]]
>
> Select Assembly default template in the dialog box. Click
>
> ![[c75-012.webp|585]]
>
> ![[c75-013.webp|585]]
>
> ![[c75-014.webp|585]]
>
> ![[c75-015.webp|585]]
>
> By default, IPS is already selected and keep TWO decimal places for Length of Basic Units.
>
> ![[c75-016.webp|585]]
>
> ![[c75-017.webp|585]]
>
> Create a folder for your class and part such as ...:\ME-430\JANSEN MECHANISM\
>
> ![[c75-018.webp|585]]
>
> ![[c75-019.webp|585]]
>
> ![[c75-020.webp|585]]
>
> The base component or first component for Landing Gear assembly will be FRAME.SLDPRT. Note that in most cases, the base component should be one that is not likely to be removed and preferably a non-moving part in the design.
>
> ![[c75-021.webp|130]]
>
> ![[c75-022.webp|440]]
>
> ![[c75-023.webp|581]]
>
> **DO NOT CLICK GRAPHICS AREA** .
>
> Click to place the FRAME at the origin.
>
> The CRANK.sldprt will be retrieved as the second component of the assembly model.
>
> Click and pick Browse button in the Part/Assembly to Insert panel in the PropertyManager.
>
> Select CRANK.sldprt and click Open button to retrieve the part.
>
> ![[c75-024.webp|581]]
>
> ![[c75-025.webp|586]]
>
> Click the graphics area once to place the piston as shown above.
>
> ![[c75-026.webp|585]]
>
> **Mate coincident** the circular edges between the crank and frame as shown below – indicated by blue color.
>
> ![[c75-027.webp|581]]
>
> PHYSICAL DYNAMICS
>
> **Physical Dynamics** is an option in Collision Detection that allows you to see the motion of assembly components in a realistic way.
>
> With Physical Dynamics enabled, when you drag a component, the component applies a force to components that it touches. The effect is to move or rotate contacted components within their allowable degrees of freedom. The dragged component reacts to a collision by rotating within its allowable degrees of freedom or by sliding against a constrained or partially constrained component to allow the drag to continue.
>
> Physical Dynamics propagates throughout the assembly. The dragged component can push aside a component, which then moves into and pushes aside another component, and so on.
>
> ![[c75-028.webp|585]]
>
> ![[c75-029.webp|585]]
>
> Rotate the CRANK to see if there is interference or not. In this case, no interference has occurred.
>
> ![[c75-030.webp|581]]
>
> Click and pick Browse button in the Part/Assembly to Insert panel in the PropertyManager.
>
> ![[c75-031.webp|586]]
>
> Select UPPER TERNARY LINK.sldprt and click Open button to retrieve the part.
>
> Click the graphics area to place the UPPER TERNARY as shown below.
>
> ![[c75-032.webp|581]]
>
> Select Mate and mate coincident between circular edges of lower right hole of upper ternary link and left hole of frame.
>
> ![[c75-033.webp|581]]
>
> The completed mate will appear as shown below.
>
> ![[c75-034.webp|581]]
>
> Click and pick Browse button in the Part/Assembly to Insert panel in the PropertyManager.
>
> ![[c75-035.webp|588]]
>
> Select UPPER COUPLER.sldprt and click Open button to retrieve the part.
>
> Click the graphics area to place the UPPER COUPLER as shown below.
>
> ![[c75-036.webp|582]]
>
> **Mate** coincident between circular edges of the left hole of upper coupler and top hole of upper ternary link.
>
> ![[c75-037.webp|581]]
>
> **Mate** coincident between circular edges of the right hole of the upper coupler and top hole of the crank.
>
> ![[c75-038.webp|581]]
>
> Click .
>
> Click and pick Browse button in the Part/Assembly to Insert panel in the PropertyManager.
>
> Select LOWER TERNARY LINK.sldprt and click Open button to retrieve the part.
>
> ![[c75-039.webp|588]]
>
> Click the graphics area to place the LOWER TERNARY link as shown below.
>
> ![[c75-040.webp|580]]
>
> Click and pick Browse button in the Part/Assembly to Insert panel in the PropertyManager.
>
> Select SHORT LOWER COUPLER.sldprt and click Open button to retrieve the part.
>
> ![[c75-041.webp|581]]
>
> Click the graphics area to place the SHORT LOWER COUPLER as shown below.
>
> ![[c75-042.webp|586]]
>
> Use mate coincident to assemble short lower coupler to upper and lower ternary links as shown below.
>
> ![[c75-043.webp|581]]
>
> Click and pick Browse button in the Part/Assembly to Insert panel in the PropertyManager.
>
> Select SHORT LOWER COUPLER.sldprt and click Open button to retrieve the part.
>
> ![[c75-044.webp|588]]
>
> Click the graphics area to place the SHORT LOWER COUPLER as shown below.
>
> ![[c75-045.webp|588]]
>
> Use mate coincident to assemble short lower coupler to upper and lower ternary links as shown below.
>
> ![[c75-046.webp|582]]
>
> Click and pick Browse button in the Part/Assembly to Insert panel in the PropertyManager.
>
> Select LONG LOWER COUPLER.sldprt and click Open button to retrieve the part.
>
> Click the graphics area to place the LONG LOWER COUPLER as shown below.
>
> ![[c75-047.webp|588]]
>
> Use mate coincident to assemble LONG lower coupler to short lower coupler and upper coupler links as shown below.
>
> ![[c75-048.webp|584]]
>
> The left side assembly of Jansen mechanism is now completed.
>
> Repeat the same procedure to assemble the right side of the mechanism. Note that the right side of mechanism is located on the rear side of crank and frame.
>
> The process is shown below.
>
> ![[c75-049.webp|581]]
>
> ![[c75-050.webp|435]]
>
> ![[c75-051.webp|444]]
>
> ![[c75-052.webp|582]]
>
> The complete Jansen mechanism is shown below.
>
> ![[c75-053.webp|586]]
>
> **Drag and rotate** the crank to see how this mechanism is moved.
>
> ![[c75-054.webp|581]]
>
> ![[c75-055.webp|585]]
>
> Alternatively, if is not available, pick Tools pull-down menu and select Add-Ins.
>
> ![[c75-056.webp|444]]
>
> ![[c75-057.webp|585]]
>
> ![[c75-058.webp|585]]
>
> The Motion Study user interface is defined below.
>
> ![[c75-059.webp|585]]
>
> ![[c75-060.webp|585]]
>
> ![[c75-061.webp|585]]
>
> Select the Assembly tab and orient the view so that the mechanism is in front view display – see figure below.
>
> ![[c75-062.webp|575]]
>
> Select . Pick assembly Right Plane and Top Plane of the crank. Accept parallel constraint so that the crank is in upright position.
>
> ![[c75-063.webp|587]]
>
> Click twice to complete setting initial condition.
>
> This mate parallel constraint will prevent the rotation of the crank. Suppress the parallel constraint.
>
> ![[c75-064.webp|585]]
>
> ![[c75-065.webp|585]]
>
> Pick the front face of the crank as shown below. Be sure the direction arrow in the counterclockwise position.
>
> ![[c75-066.webp|544]]
>
> ![[c75-067.webp|585]]
>
> The Motion Analysis is created with end time at 5 seconds.
>
> ![[c75-068.webp|585]]
>
> ![[c75-069.webp|115]]
>
> ![[c75-070.webp|459]]
>
> ![[c75-071.webp|585]]
>
> By default, the end time for the analysis is 5 seconds.
>
> ![[c75-072.webp|581]]
>
> Pick and drag the simulation key to 10 seconds. Be sure that RotaryMotor1 = On at time = 0 second.
>
> ![[c75-073.webp|589]]
>
> Click to compute the analysis.
>
> ![[c75-074.webp|304]]
>
> The calculated motion study result is shown below.
>
> ![[c75-075.webp|584]]
>
> ![[c75-076.webp|585]]
>
> Pick Results and Plots tool .
>
> ![[c75-077.webp|585]]
>
> ![[c75-078.webp|585]]
>
> The resultant trace curve is shown below.
>
> ![[c75-079.webp|582]]
>
> Repeat the same procedure to plot trace curve on the lower hole of right lower ternary link.
>
> ![[c75-080.webp|582]]
>
> ![[c75-081.webp|585]]
>
> ![[c75-082.webp|585]]
>
> Pick Results and Plots tool .
>
> ![[c75-083.webp|585]]
>
> The X - component of the displacement plot appears. The motion study is now complete.
>
> ![[c75-084.webp|551]]
>
> Click to replay from start.
>
> ![[c75-085.webp|170]]
>
> ![[c75-086.webp|404]]
>
> ![[c75-087.webp|579]]
>
> ![[c75-088.webp|638]]

> [!pagefoot]
> [[75 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
