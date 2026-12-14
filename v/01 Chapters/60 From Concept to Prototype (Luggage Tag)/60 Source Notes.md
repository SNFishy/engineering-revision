---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 60
page: "source"
field: "cad"
title: "60 From Concept to Prototype (Luggage Tag)"
pdf_pages: [273, 315]
tags: ["oc/ch60", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 60"]]})
```

> [!tabs]
> **Source** [[60 Simple Notes|Simple]] [[60 Trainers|Trainers]] [[60 Derivations|Derivs]] [[60 Flashcards|Flashcards]] [[60 Practice Questions|Questions]] [[60 Exam Paper|Paper]] [[60 Definitions|Defs]] [[60 Equations|Eqns]] [[59 Source Notes|◀ 59]] [[61 Source Notes|61 ▶]]

# 60 · From Concept to Prototype (Luggage Tag)

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 60, "strip": true})
```

> [!hero] Chapter 60 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 273–315 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 60, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 60})
```

## Contents
[[#Introduction|Introduction]] · [[#From Concept to Prototype: Designing a Custom Luggage Tag|From Concept to Prototype: Designing a…]] · [[#Chapter Learning Objectives|Chapter Learning Objectives]] · [[#Design Context: A Client-Driven Problem|Design Context: A Client-Driven Problem]] · [[#Understanding the Design Problem|Understanding the Design Problem]] · [[#Translating Client Needs into Design Requirements|Translating Client Needs into Design R…]] · [[#Concept Development Through Sketching|Concept Development Through Sketching]] · [[#Design Intent & Parametric Thinking|Design Intent & Parametric Thinking]] · [[#Design for Additive Manufacturing (DFAM)|Design for Additive Manufacturing (DFA…]] · [[#Part Modeling|Part Modeling]] · [[#Common Design Mistakes|Common Design Mistakes]] · [[#Tutorial – CAD Modeling|Tutorial – CAD Modeling]] · [[#Set Overall Drafting Standard, Units System, and Precision|Set Overall Drafting Standard, Units S…]] · [[#Exporting the STL File to Slice for 3D Printing|Exporting the STL File to Slice for 3D…]]

## Introduction

> [!sec]- Read Introduction
> ![[c60-001.webp|644]]

## From Concept to Prototype: Designing a Custom Luggage Tag

> [!sec]- Read From Concept to Prototype: Designing a…
>

## Chapter Learning Objectives

> [!sec]- Read Chapter Learning Objectives
> After completing this chapter, you will be able to:
>
> Understanding the Engineering Design Process
>
> - Describe the stages of the design workflow: problem definition, concept development, CAD modeling, and prototyping.
>
> - Understand the role of CAD as one component within a broader engineering process.
>
> - Recognize how the client's needs influence engineering decisions.
>
> Translating Client Needs into Engineering Requirements
>
> - Convert informal client statements into measurable design requirements and engineering criteria.
>
> - Define functional, aesthetic, and manufacturing constraints for a product.
>
> - Establish clear design objectives before CAD modeling.
>
> Concept Development Through Sketching
>
> - Generate freehand concept sketches that explore multiple design alternatives.
>
> - Define functional, aesthetic, and manufacturing constraints.
>
> - Use sketching as a tool for communication and problem-solving.
>
> Parametric CAD Modeling
>
> - Create a parametric SolidWorks model based on defined requirements.
>
> - Apply best practices for sketches, feature order, and design intent.
>
> - Modify model dimensions to observe predictable design updates.
>
> Designing for Additive Manufacturing (DFAM)
>
> - Identify key additive manufacturing constraints such as minimum feature size, overhangs, and layer orientation.
>
> - Improve manufacturability and durability through design decisions.
>
> - Evaluate how manufacturing constraints influence design decisions.
>
> Preparing Files for 3D Printing
>
> - Export a model as an STL file with appropriate resolution settings.
>
> - Configure slicing software (e.g., PrusaSlicer) to prepare a model for printing.
>
> - Select appropriate print settings, orientation, and presets.
>
> - Generate and export G-code for fabrication.
>
> Evaluation and Iteration
>
> - Analyze a printed prototype for structural performance, usability, and readability.
>
> - Identify potential design improvements based on testing.
>
> - Propose modifications to improve functionality or manufacturability.
>
> In earlier chapters, you learned how to create CAD models using sketches, features, and dimensions. In real engineering practice, however, CAD is usually not the starting point; it is one step within a broader engineering design and manufacturing workflow.
>
> This chapter connects three critical stages of that workflow:
>
> 1. Design development (problem definition, requirements, and concept generation) 2. Parametric CAD modeling (design intent captured in SolidWorks) 3. Additive manufacturing (preparing, printing, and evaluating a physical prototype)
>
> Rather than modeling an abstract part, you will follow a client-driven design problem that reflects real-world engineering practice.

## Design Context: A Client-Driven Problem

> [!sec]- Read Design Context: A Client-Driven Problem
> In the design assignment, each student team identifies a client and designs a small consumer product tailored to that individual’s needs. In this chapter, we focus on a Custom luggage tag that serves as an identifier for luggage during travel.
>
> - It is functionally simple, but design-rich, and allows for a short design-to-manufacture cycle.
>
> - It naturally incorporates:
>
> o Attachment mechanisms o Personalization (text, logos, symbols) o Aesthetic and functional considerations
>
> - Supports rapid prototyping using FDM 3D printing
>
> - Enables iterative design within a short cycle

## Understanding the Design Problem

> [!sec]- Read Understanding the Design Problem
> Before modeling, engineers must define:
>
> - Functional requirements (attachment, readability, durability)
>
> - Constraints under which it must operate (In this case size, thickness, manufacturability)
>
> - User needs
>
> These requirements directly guide modeling decisions.
>
> For the luggage tag, the core functional requirements include:
>
> - Secure attachment to luggage (strap, loop, snap, or flexible connector)
>
> - Clear identification (name, initials, logo, or symbol)
>
> - No sharp edges or fragile features
>
> - Sufficient durability to withstand handling during travel
>
> - Appropriate size and thickness for portability and printability
>
> These requirements are not arbitrary; they emerge from client needs, use conditions, and manufacturing limitations.

## Translating Client Needs into Design Requirements

> [!sec]- Read Translating Client Needs into Design R…
> A key engineering skill is converting informal client feedback into clear, actionable design requirements.
>
> ![[c60-002.webp|491]]
>
> ![[c60-003.webp|552]]
>
> These translation steps directly inform CAD decisions later in the chapter.

## Concept Development Through Sketching

> [!sec]- Read Concept Development Through Sketching
> Before CAD modeling, engineers typically explore ideas using freehand sketches.
>
> - Explore multiple design concepts quickly
>
> - Think about function before geometry
>
> - Identify potential issues with attachment, readability, or strength
>
> - Communicate ideas clearly to a client or teammate
>
> At this stage, sketches should include:
>
> - Overall shape
>
> - Attachment concept
>
> - Location of text or symbols
>
> - Notes on thickness, curvature, or edges
>
> These sketches serve as a roadmap for developing the CAD model, not as artistic drawings, but as engineering tools.

## Design Intent & Parametric Thinking

> [!sec]- Read Design Intent & Parametric Thinking
> One of the most important ideas in CAD modeling is design intent.
>
> Design intent means that:
>
> - Dimensions and features are chosen deliberately
>
> - The model can be easily modified
>
> - Changes reflect real-world requirements (e.g., longer names, different straps)
>
> For a luggage tag, this may include:
>
> - Parametric text size
>
> - Adjustable tag thickness
>
> - Scalable attachment hole or slot
>
> - Fillet sizes that scale with overall geometry
>
> In the next section of this chapter, you will learn how to capture this intent directly in SolidWorks

## Design for Additive Manufacturing (DFAM)

> [!sec]- Read Design for Additive Manufacturing (DFA…
> Because the final product will be 3D-printed, design decisions must account for manufacturing constraints from the start.
>
> Key additive manufacturing considerations include:
>
> - Minimum feature size
>
> - Text readability after printing
>
> - Layer orientation and strength
>
> - Overhangs and support material
>
> - Print time and material usage
>
> A design that looks correct in CAD may fail in printing if these constraints are ignored.
>
> This chapter emphasizes designing with manufacturing in mind rather than treating printing as an afterthought.

## Part Modeling

> [!sec]- Read Part Modeling
> In the next section, you will:
>
> - Convert a selected concept into a fully parametric SolidWorks model
>
> - Apply best practices for sketches, features, and text
>
> - Prepare the part for 3D printing
>
> - Evaluate the printed prototype and propose improvements
>
> This mirrors the complete design-build-test cycle used in engineering practice.
>
> Example of concept development sketches based on design requirements.
>
> ![[c60-004.webp|536]]

## Common Design Mistakes

> [!sec]- Read Common Design Mistakes
> - Text too thin to print clearly
>
> - The slot is too small for the strap
>
> - Sharp corners left on the model, causing stress concentration
>
> - Design features have overhangs requiring excessive support for 3D printing

## Tutorial – CAD Modeling

> [!sec]- Read Tutorial – CAD Modeling
> Start SolidWorks.
>
> ![[c60-005.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c60-006.webp|443]]
>
> Select Advanced mode.
>
> ![[c60-007.webp|564]]
>
> Note that Part is selected under default templates in the dialog box.
>
> **Click** .
>
> Click Cancel Sketch button
>
> ![[c60-008.webp|515]]
>
> ![[c60-009.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c60-010.webp|564]]

## Set Overall Drafting Standard, Units System, and Precision

> [!sec]- Read Set Overall Drafting Standard, Units S…
> ![[c60-011.webp|564]]
>
> ![[c60-012.webp|564]]
>
> ![[c60-013.webp|564]]
>
> ![[c60-014.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c60-015.webp|564]]
>
> **Click** .
>
> ![[c60-016.webp|585]]
>
> ![[c60-017.webp|585]]
>
> ![[c60-018.webp|585]]
>
> Preselect the sketch and Select Extruded Boss.
>
> Create an extrusion of 0.1 in using the Mid Plane condition. Click the Check mark to complete the feature.
>
> (For more information regarding Extruded features, click this SolidWorks Help Link.)
>
> ![[c60-019.webp|585]]
>
> ![[c60-020.webp|584]]
>
> ![[c60-021.webp|585]]
>
> (For more information regarding Filleted features, click this SolidWorks Help Link.)
>
> ![[c60-022.webp|590]]
>
> The resulting fillets appear as shown below.
>
> ![[c60-023.webp|585]]
>
> ![[c60-024.webp|585]]
>
> ![[c60-025.webp|585]]
>
> (For more information regarding Slots, click this SolidWorks Help Link.)
>
> Hold the CTRL key and select the origin and the center of the slot. Create a Horizontal relation between them, so that the slot is aligned with the origin, as shown.
>
> ![[c60-026.webp|585]]
>
> Use the Smart dimension command to create the dimensions for the size and location of the slot as shown below.
>
> ![[c60-027.webp|585]]
>
> **Exit the sketch** to complete it .
>
> Preselect the sketch and Select Extruded Cut.
>
> Create a cut through the body, choose the Through-All end condition, as shown. Click the Check mark to complete the feature.
>
> ![[c60-028.webp|585]]
>
> ![[c60-029.webp|585]]
>
> ![[c60-030.webp|585]]
>
> ![[c60-031.webp|591]]
>
> ![[c60-032.webp|585]]
>
> Select the top face, and the profile will be offset. Click on Reverse Direction if required to offset the profile inward by 0.1 in.
>
> ![[c60-033.webp|585]]
>
> Click on the Check mark , to complete the Offset operation.
>
> ![[c60-034.webp|585]]
>
> ![[c60-035.webp|607]]
>
> ![[c60-036.webp|585]]
>
> Click on the Check mark , to complete the operation.
>
> The converted entities are shown below.
>
> ![[c60-037.webp|585]]
>
> **Exit the sketch** to complete it .
>
> Preselect the sketch and select the Extruded Boss command.
>
> ![[c60-038.webp|585]]
>
> Create an extrusion of 0.1 in using the Blind end condition as shown above.
>
> Click the Check mark to complete the feature.
>
> ![[c60-039.webp|585]]
>
> ![[c60-040.webp|585]]
>
> ![[c60-041.webp|585]]
>
> Type in the text in the Text box. Uncheck the Use Document Font option from the manager.
>
> ![[c60-042.webp|585]]
>
> Click on the Font command to access the Font properties.
>
> ![[c60-043.webp|476]]
>
> The Font, Font Style and Font size can be edited using this window.
>
> Choose appropriate options for font and font style.
>
> Select Units for the Height definition and set the font size in inches, as shown.
>
> The following options are used in this tutorial. You can experiment and choose as per your requirements.
>
> ![[c60-044.webp|476]]
>
> Click on the Check mark to finish the text definition.
>
> ![[c60-045.webp|585]]
>
> You can drag the point at the bottom corner of the text to reposition it appropriately.
>
> You can double click on the text to reopen the text property manager.
>
> ![[c60-046.webp|585]]
>
> **Exit the sketch** to complete it .
>
> Preselect the sketch and select the Extruded Boss command.
>
> ![[c60-047.webp|585]]
>
> Create an extrusion of 0.1 in using the Blind end condition as shown above.
>
> Click the Check mark to complete the feature.
>
> ![[c60-048.webp|585]]
>
> Based on how the features were built the design intent is built into the model.
>
> **Double-Click** on the model to see the dimensions as shown below.
>
> ![[c60-049.webp|585]]
>
> Double-click the 2-inch width dimension and set the value to 1.75 inches.
>
> ![[c60-050.webp|585]]
>
> ![[c60-051.webp|477]]
>
> Click on the Rebuild command to update the model.
>
> ![[c60-052.webp|584]]
>
> ![[c60-053.webp|585]]
>
> A similar model-creation process, as listed above, can be followed to create different designs as required.

## Exporting the STL File to Slice for 3D Printing

> [!sec]- Read Exporting the STL File to Slice for 3D…
> ![[c60-054.webp|585]]
>
> ![[c60-055.webp|585]]
>
> Move the Save as window so that the part model is visible clearly.
>
> ![[c60-056.webp|585]]
>
> Click on the Options command to show the System Options window.
>
> ![[c60-057.webp|400]]
>
> There are three Resolution options to choose from: Coarse, Fine, and Custom. These will control the resolution of the stl file generated.
>
> ![[c60-058.webp|585]]
>
> ![[c60-059.webp|585]]
>
> **Resolution -** Controls the tessellation of non-planar surfaces for Stereolithography (STL) output. A lower deviation setting produces a more finely tessellated STL file. Files generated with higher accuracy settings (higher tessellation) are larger and slower to generate.
>
> **Coarse or Fine** are Preset resolutions.
>
> Using the Custom option will provide the user access to the Deviation and Angle controls.
>
> Deviation adjustments & model element effects are shown below.
>
> ![[c60-060.webp|585]]
>
> ![[c60-061.webp|585]]
>
> ![[c60-062.webp|585]]
>
> - Move the Deviation slider to adjust the deviation Tolerance, which controls whole-part tessellation. Lower numbers generate files with greater whole-part accuracy.
>
> - Move the Angle slider to adjust the angle Tolerance, which controls small-detail tessellation. Lower numbers produce files with greater small-detail accuracy, but they take longer to generate.
>
> For a relatively simple geometry like this, the Fine resolution option should suffice.
>
> Click OK to finish the Systems options definition.
>
> Click Save to save the STL file as shown below.
>
> ![[c60-063.webp|585]]
>
> ![[c60-064.webp|523]]
>
> The STL file is now saved. This file can now be used with a slicing software for 3D print preparation.
>
> (For PrusaSlicer setup details please refer to: Basics of 3D print preparation using PrusaSlicer.)
>
> #### Finished 3D Prints
>
> ![[c60-065.webp|369]]
>
> ![[c60-066.webp|395]]
>
> #### Design Reflection
>
> - What happens if the name length increases?
>
> - What dimension most strongly affects durability?
>
> - What feature most strongly affects print time?
>
> #### Common Design Mistakes Demonstrated
>
> 1. Slot undersized → functional failure. Not enough material around the slot, making it weak under load and causing part failure.
>
> ![[c60-067.webp|438]]
>
> 2. Text too small → poor print quality. The text size is too small to be printed clearly and with the required strength. This causes the text features to break off under load.
>
> ![[c60-068.webp|438]]
>
> 3. Thin geometry → structural failure. The thickness is inadequate, reducing the part's strength. This causes the part to bend and break under expected loads.
>
> ![[c60-069.webp|438]]
>
> #### Chapter Summary
>
> This chapter demonstrated how the tools and techniques introduced earlier in the textbook can be integrated into a complete engineering design workflow. Beginning with an initial concept, the process proceeds through CAD modeling, design refinement, and physical prototyping. By incorporating design intent, manufacturing constraints, and iterative evaluation, you developed a functional product aligned with real-world engineering practice. The workflow highlights the iterative nature of engineering design and illustrates how digital models can be transformed into functional physical prototypes.

> [!pagefoot]
> [[60 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
