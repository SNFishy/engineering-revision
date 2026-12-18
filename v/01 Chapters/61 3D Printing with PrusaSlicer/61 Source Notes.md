---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 61
page: "source"
field: "cad"
title: "61 3D Printing with PrusaSlicer"
pdf_pages: [316, 335]
tags: ["oc/ch61", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 61"]]})
```

> [!tabs]
> **Source** [[61 Simple Notes|Simple]] [[61 Trainers|Trainers]] [[61 Derivations|Derivs]] [[61 Flashcards|Flashcards]] [[61 Practice Questions|Questions]] [[61 Exam Paper|Paper]] [[61 Definitions|Defs]] [[61 Equations|Eqns]] [[60 Source Notes|◀ 60]] [[62 Source Notes|62 ▶]]

# 61 · 3D Printing with PrusaSlicer

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 61, "strip": true})
```

> [!hero] Chapter 61 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 316–335 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 61, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 61})
```

> [!toc]- Contents · 9 sections
> [[#Introduction|Introduction]] [[#The Basics of 3D-Print Preparation using PrusaSlicer|The Basics of 3D-Print Preparation usi…]] [[#Chapter Learning Objectives|Chapter Learning Objectives]] [[#Installing PrusaSlicer|Installing PrusaSlicer]] [[#Using PrusaSlicer|Using PrusaSlicer]] [[#User Interface Overview|User Interface Overview]] [[#Preparing a Print|Preparing a Print]] [[#Exporting a Print|Exporting a Print]] [[#Saving a Print Project|Saving a Print Project]]

## Introduction

> [!sec]- Read Introduction
> ![[c61-001.webp|644]]

## The Basics of 3D-Print Preparation using PrusaSlicer

> [!sec]- Read The Basics of 3D-Print Preparation usi…
>

## Chapter Learning Objectives

> [!sec]- Read Chapter Learning Objectives
> - Import STL files into slicing software
>
> - Configure print settings (layer height, infill, supports)
>
> - Understand printer, material, and profile selection
>
> - Generate G-code for fabrication
>
> - Evaluate print preview and toolpaths

## Installing PrusaSlicer

> [!sec]- Read Installing PrusaSlicer
> If you are using a personal machine, install PrusaSlicer using this hyperlink to the Prusa website. Alternatively, look up “PrusaSlicer” via search engine.
>
> The following screen (or similar) should appear.
>
> ![[c61-002.webp|585]]
>
> Select the desired operating system and click “Download.” Follow the installer wizard instructions.

## Using PrusaSlicer

> [!sec]- Read Using PrusaSlicer
> ![[c61-003.webp|585]]
>
> Click on Next on the Configuration Wizard window.
>
> ![[c61-004.webp|514]]
>
> You can log in to your Prusa account if you have one or skip this optional step.
>
> ![[c61-005.webp|585]]
>
> For Prusa Fused Filament Fabrication (FFF) printers, check only on Prusa FFF as shown.
>
> ![[c61-006.webp|585]]
>
> Add the relevant printers. For this tutorial, we will be adding only the Prusa Core One with a 0.4 mm nozzle.
>
> ![[c61-007.webp|585]]
>
> You can update the choices for other configuration options if required.
>
> The Prusa Core One is now added to the slicer.
>
> ![[c61-008.webp|585]]
>
> **Click and drag** the STL file from the Windows folder and drop it on the printer bed in the Slicer as shown below.
>
> ![[c61-009.webp|585]]
>
> The part will automatically level on any flat face as shown below.
>
> ![[c61-010.webp|585]]

## User Interface Overview

> [!sec]- Read User Interface Overview
> ![[c61-011.webp|585]]
>
> 1. Add command loads models into PrusaSlicer 2. Delete and Delete All commands remove the models 3. Toolbar – Move, Scale, Rotate, Placement, and Cut commands 4. Print Settings selection 5. Filament Material Selection 6. Printer Selection 7. Slice command – Slice model and generate G-code 8. Switch between the 3D editor and layers (print) preview 9. Model preview 10. Switch between Simple / Advanced / Expert mode

## Preparing a Print

> [!sec]- Read Preparing a Print
> ![[c61-012.webp|585]]
>
> **Select the part** by clicking on it. The part will turn GREEN to indicate selection.
>
> ![[c61-013.webp|585]]
>
> Select the Place on Face command from the left toolbar.
>
> ![[c61-014.webp|585]]
>
> Select the bottom face of the model to place it on the printer bed. The model will orient as shown below.
>
> ![[c61-015.webp|585]]
>
> ![[c61-016.webp|585]]
>
> From the mode selection Drop-down menu select Normal mode.
>
> ![[c61-017.webp|585]]
>
> The reasoning behind the Simple mode is to lower the learning curve for beginners and declutter the user interface for casual users. Complex features like modifier meshes are hidden, and only a basic subset of parameters is shown to the user.
>
> In the Normal mode, more parameters are shown, and in the Expert mode, all the power features of PrusaSlicer are accessible.
>
> To make learning the parameters easier, the modes are color-coded as follows:
>
> - Green – safe to be tinkered with by a beginner
>
> - Yellow – advanced users may want to modify these parameters
>
> - Red – expert settings most of which should only be touched if you’re making a profile for a new printer
>
> The CORE One’s default preset support parameters are shown below:
>
> ![[c61-018.webp|475]]
>
> (Prusa Research, n.d.)
>
> From the Print settings drop-down menu select the 0.2 mm SPEED System preset print profile.
>
> ![[c61-019.webp|382]]
>
> Click the Slice now command to slice the model based on the print settings.
>
> ![[c61-020.webp|585]]
>
> The part is sliced and the print preview opens.
>
> You can toggle between the print preview and the model view by using the commands at the bottom left corner.
>
> ![[c61-021.webp|585]]
>
> The slider on the right side can be used to see the progression of the print layer by layer.
>
> ![[c61-022.webp|585]]
>
> The slider at the bottom will show the toolpath at a particular layer. Note the corresponding G-Code at the left side.
>
> ![[c61-023.webp|585]]

## Exporting a Print

> [!sec]- Read Exporting a Print
> Select the Export G-code command. Navigate to an appropriate folder of choice and save the G-code file.
>
> ![[c61-024.webp|585]]
>
> This G-code file can now be used for 3D printing the model.

## Saving a Print Project

> [!sec]- Read Saving a Print Project
> Select File – Save Project, navigate to appropriate folder and save the project file with extension .3mf. This file will contain all the information about the print setup.
>
> #### Chapter Summary
>
> This chapter introduced the process of preparing CAD models for additive manufacturing using PrusaSlicer. You learned how to export models from SolidWorks, import them into slicing software, and configure essential printing parameters such as layer height, infill, and support structures. Understanding these preparation steps is important for successfully converting digital models into physical parts using 3D printing technologies. By choosing suitable print settings and reviewing the toolpath preview, digital models can be consistently transformed into physical parts.
>
> Prusa Research. (n.d.). Simple, advanced, and expert modes. Prusa3D Help.

> [!pagefoot]
> [[61 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
