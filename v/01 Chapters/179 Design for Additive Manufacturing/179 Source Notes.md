---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 179
page: "source"
field: "mfg"
title: "179 Design for Additive Manufacturing"
pdf_pages: [75, 100]
tags: ["oc/ch179", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 179"]]})
```

> [!tabs]
> **Source** [[179 Simple Notes|Simple]] [[179 Trainers|Trainers]] [[179 Derivations|Derivs]] [[179 Flashcards|Flashcards]] [[179 Practice Questions|Questions]] [[179 Exam Paper|Paper]] [[179 Definitions|Defs]] [[179 Equations|Eqns]] [[178 Source Notes|◀ 178]] [[180 Source Notes|180 ▶]]

# 179 · Design for Additive Manufacturing

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 179, "strip": true})
```

> [!hero] Chapter 179 · Source Notes
> Verbatim text of OpenStax, *Additive Manufacturing Essentials*. CC BY 4.0. Access for free at openstax.org. Book pages 75–100 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 179, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 179})
```

> [!toc]- Contents · 3 sections
> [[#Introduction|Introduction]] [[#Chapter Outline|Chapter Outline]] [[#Summary|Summary]]

## Introduction

> [!sec]- Read Introduction
> ![[c179-001.webp|720]]

## Chapter Outline

> [!sec]- Read Chapter Outline
> 4.1 Design Approach 4.2 Design Optimization: Implementation while Considering Build Constraints 4.3 AM Industry Design Challenges & Strategic Solutions
>
> ![[c179-002.webp|153]]
>
> Design for Additive Manufacturing (DfAM) fundamentally challenges the design engineer’s way of thinking. It takes all the design rules and best practices learned over a century of the industrial age and turns the majority of them upside down. No longer is design freedom constrained by the traditionally held rules of fabrication processes like machining and casting. In fact, there are almost no fabrication penalties for complicated designs in AM given the flexible toolpath and layer-by-layer nature of the build process.
>
> AM machines often use a laser, extruder, or other tool to selectively fuse or deposit material. The “toolpath” – as in the laser or extruder nozzle path – in an AM machine is not inhibited by the complexity of the part being designed. The AM toolpath is only constrained to that of the robotics of the machine rather than the shapes of conventional tools as in the case of traditional subtractive processes like machining, which remove material away versus add it layer-by-layer. A complex geometry, or in the machine’s language, a tool path, has little to no bearing on how “hard” the machine works. Combined with the layering technique, the part in fabrication is never in the way of itself or the toolpath, yielding nearinfinite geometrical possibilities.
>
> However, despite the seemingly endless design possibilities with DfAM, there are considerations on how to approach the process the correct way in order to avoid expensive post-processing and support removal, for instance. This chapter details an approach for designing parts to be viably fabricated with additive manufacturing, acknowledging both the exciting potential and technical nuances to AM processes. Within this chapter, design content will cover metal powder bed fusion, directed energy deposition, polymer selective laser sintering, and polymer material extrusion. 4.1 Design Approach Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Differentiate key AM design terminology.
>
> - Identify the AM Design Workflow process steps.
>
> - Modify parts for AM design (MfAM).
>
> - Understand how to approach conceptualizing AM designs from scratch (DfAM).
>
> #### AM Design Workflow Process Steps
>
> There are a number of steps required to move from having an idea to printing an AM part and readying it for use. The detailing of these processing steps is what is known as the AM Design Workflow, and the eight steps that are most frequently encountered are shown in Table 4.1
>
> ![[c179-003.webp|455]]
>
> Regardless of the specific printing process, most AM parts follow these 8 basic steps, although each step may vary. For example, a plastic part does not need to be heat treated in Step 7, but surface treatments could exist to smooth out rough edges or make a part watertight.
>
> The content of this chapter focuses primarily on Step 1, but it is important to realize that if parts are designed to take advantage of AM’s ability to create complex designs, the added complexity can negatively affect subsequent steps if not properly accounted for during design in Step 1. For instance, Steps 2, 5, and 7 can be adversely affected from a cost standpoint.
>
> In Step 1 of the AM Design Workflow, a 3D model must be created. This step, much like conventional manufacturing, is the foundation of creating an AM part. Within this step, 3D solid models can be generated in any CAD software package. Generation of the 3D model can come from: (1) creating the original design in CAD as shown in Figure 4.2 (2) scanning an existing part to create a 3D model, (3) converting a 2D drawing like that in Figure 4.3 to a 3D model, or (4) downloading a model from an online design repository.
>
> Depending on which of these four methods is selected, different levels of design requirements may be necessary. For example, if one were to create an original 3D design in CAD, the design requirements may come from the designer’s own thoughts, or perhaps the design requirements are being received from a customer. When 3D scanning an existing part, converting an existing 2D drawing or downloading an existing design, the design requirements could have been established many years ago. As such, those antiquated designs may not be the optimal for AM.
>
> ![[c179-004.webp|450]]
>
> ![[c179-005.webp|449]]
>
> *Figure 4.3 2D drawings must be converted into 3D solid models for AM (credit: Spencer Wright on pencerw.com, CC-BY 4.0 license)*
>
> There are many commercial software choices capable of creating 3D models. Many industrial companies and universities own specific software licenses, each having unique characteristics of functional performance. A list of major 3D CAD companies at the time of writing is found in Table 4.2. Note that product names and companies change often, and new or application-specific versions may be more appropriate for your needs.
>
> ![[c179-006.webp|283]]
>
> The Sculpteo Blog (https://openstax.org/l/AMSculpteo) maintains a relatively up to date list of open source CAD software that you can use, as well.
>
> Since each software outputs its own coding structure, AM’s primary working solution has been to use a common file language that AM machines can understand. To achieve this, 3D solid models are typically converted into a neutral .STL file that any AM build software can read and interpret. A .STL file is a faceted representation of the part that is created by tessellation, a process that approximates the boundary of an object with many triangles. Tessellation is an arrangement of polygons closely fitted together in a repeated pattern without gaps or overlapping, in this case triangles.
>
> ![[c179-007.webp|585]]
>
> The number of triangles of a .STL file depends on the user-defined output resolution from the CAD system. The more triangles created, the more accurate the tessellation, but the larger the .STL file size. Conversely, fewer triangles results in a smaller file size but a coarser approximation.
>
> It is helpful for a designer to recognize what types of individual features the AM part will have and how .STL file resolution may impact the design. Without modification, the AM machine will print whatever the .STL surface is defined as. As such, coarse surfaces will look highly faceted after being printed. If the design involves many rounded features, then it may be worthwhile to define a higher resolution .STL output within your 3D CAD system prior to exporting to a .STL file. The higher resolution output settings can be accomplished differently depending on the CAD system. Some CAD systems require a triangulation factor value input prior to .STL file export. Other CAD systems simply output a .STL file based on the visualization settings. Explore each CAD system .STL file export settings carefully prior to .STL file creation.
>
> While .STL is often still the primary solution for converting CAD into machine language for a specific AM system, other solutions are in development. Their main objective is to eliminate the .STL step and allow users to go straight from CAD to the AM machine.
>
> Historically, the .STL file was the first type of digital format developed for the rapid prototyping technology, Stereolithography. This was first developed in the 1980’s and the file protocol hasn’t changed since.
>
> ![[c179-008.webp|584]]
>
> Balancing .STL file size and accuracy is a challenge for complex 3D CAD models, especially, if the models have cellular features incorporated in them.
>
> When exporting .STL files there can be a number of errors.
>
> - Export Issues ◦ Resolution tolerance too low, leads to low quality surface curvature ◦ Multiple bodies/faces present during export – multiple shells, overlapping faces
>
> - Conversion issues ◦ Inverted normals ◦ Bad contours, mesh holes ◦ Overlapping/intersecting triangles
>
> Though not all AM machines use them, the good news is that there are alternative formats to the .STL file that have been developed recently. One alternative format is the Additive Manufacturing File (AMF). This file format is an XML-based format that includes information beyond the .STL file. Specifically, the AMF includes 1) units and object metadata 2) color and texture 3) multiple materials/gradients 4) optional curved triangles.
>
> Another alternative is the 3D Manufacturing Format (3MF) file format. It is also an XML-based format that includes 1) units and object metadata 2) color and texture 3) multiple materials/gradients 4) beam lattice elements 5) support structure information. Persuading AM machine equipment manufacturers to adopt these alternative types of formats can be difficult. Some machine manufacturers do and others do not.
>
> Many of the large 3D CAD software companies are directly working with the AM machine manufacturers to export the native 3D CAD solid model directly to the machine code, thereby skipping the intermediate step of the .STL, AMF or 3MF formatting altogether. Though an incredibly promising advancement, only specific software companies have partnership agreements with specific machine manufacturers. This results in an unclear definition of which file format from which specific 3D CAD software is compatible with which AM machine type. Though incredibly inefficient and antiquated, the .STL file is the common language ubiquitous to software and machine manufacturers until further development.
>
> **Topology Optimization/Generative Design** Powder bed fusion allows for incredibly complex metallic structures to be created. This creativity unlocks design potential that is virtually impossible to fabricate using traditional manufacturing methods. There are two basic approaches to create organic structures for AM:
>
> **Topology optimization** is a mathematical output from FEA (Finite Element Analysis). The FEA drives where material is placed such that the material layout is optimized within a design space, for a given set of loads, boundary conditions and constraints with the goal of maximizing the performance of the system for the given application. While accurate, topology optimization output can pose issues in terms of file format and detail resolution which limits viability, especially for very complex designs.
>
> **Generative design** also encompasses the FEA behind topology optimization acknowledging the same criteria to optimize material, which it then utilizes to generate a viable design via an algorithm. It is often used as a design exploration strategy in which designers input multiple design goals in the form of parameters such as performance or spatial requirements, materials, manufacturing methods, and cost constraints. Historically, exploring a series of viable designs would require many hours from engineers to build them manually in CAD, but generative software uses machine learning to explore all of the possible permutations of a solution and quickly generates a number of design alternatives. The software tests and learns from each iteration based on what works and what does not.
>
> Most of the software found in Table 4.3 offers either topology optimization or generative design as an approach to reduce weight, increasing functionality during 3D CAD model development in Step 1. Either approach is effective in creating structure that solves the objective function of design with the least amount of material necessary. Details of topology optimization and generative design can be found below.
>
> **Analysis** After a part concept has been generated using topology optimization or generative design, it is then critically important to validate that the design is structurally robust using finite element analysis (FEA) software. This software is a computerized method for predicting how a product reacts to real-world forces, vibration, heat, fluid flow, and other physical effects. Finite element analysis shows whether a product will break, wear out, or work the way it was designed. It is called analysis, but in the product development process, it is used to predict what is going to happen when the product is used.
>
> Note that generative design software often uses artificial intelligence to perform multiple iterations of a design so that it is inherently performing FEA while the part is being generated. However, it is worthwhile to check structural robustness relative to the design intent using a different FEA software that would offer a non-biased perspective.
>
> ![[c179-009.webp|451]]
>
> When the design is validated using FEA software, the software identifies areas in the structure that need to be changed to ensure safe structural integrity to the overall part. This input is then fed back to the 3D CAD systems, and another topological optimization simulation is started. This iterative approach allows for a part to maintain a minimal amount of weight while concurrently being structurally validated, although iterating is sometimes easier said than done, and the workflow is ever-evolving. Certain topology optimization and generative software programs have issues resolving models and smoothing the 3D bodies for export to analyze, especially when the export output is .STL, since most analysis tools prefer CAD or .STEP type files. STEP, which stands for STandard for the Exchange of Product Data file, is a text file that contains three-dimensional model data in a standard format.
>
> Fortunately, optimization programs such as ParaMatters and MSC Apex run the FEA simulation as a part of the generative design process and then automatically apply smoothing for better model resolution. MSC Apex, for example, has aimed to rebuild the optimization platform in such a way that it intelligently smooths surfaces within a CAD environment to yield high-fidelity export options. Once the designer and structural engineer have agreed on the design concept, and the optimized model quality is acceptable, the part must be prepared for fabrication. A .STL file (or compatible build set up file such as .STEP or .3MF) is created and imported into build
>
> **Build Preparation** Step 2 of the AM Design Workflow is a digital build plan that prepares the part for fabrication in the AM machine. A build plan specifies the orientation and layout of the part(s) on the build platform, including layer thickness, support structures (if needed), and the toolpath for each layer. See Figure 4.5 for examples of build plans.
>
> Often the build plan is fulfilled by a manufacturing engineer, but it is important for design engineers to be aware of the implications of the build plan on the AM part being produced. Build orientation and layout decisions will impact:
>
> - Build time and material utilization
>
> - Build height and number of layers
>
> - Surface roughness, including staircasing, which is a regular interruption in the part surface that looks like a staircase.
>
> - Thermal cycling and residual stresses
>
> - Microstructure and mechanical properties
>
> - Post-processing (e.g., support removal)
>
> AM build plan software is in development with most of the large commercial 3D CAD companies.
>
> ![[c179-010.webp|571]]
>
> **Build Orientation and Nesting** In the build plan, it is critically important to understand how AM part orientation and nesting can influence part cost. In general, the more parts one can nest in the build volume, the less costly the parts become. In a similar fashion, the shorter the build height and the less sacrificial support material required, the less costly parts become. The less time the laser/extruder is active during the build process and more minimal support structures thus post-processing steps are, the less costly parts become.
>
> With the above general cost considerations in mind, there are also a number of process specific build preparation rules of thumb.
>
> The table below highlights the differences in how build preparation can be different relative to the type of AM process. Note that these are general guidelines and that each type of AM machine and material combination can have special requirements that limit or enhance design freedom.
>
> ![[c179-011.webp|585]]
>
> ![[c179-012.webp|585]]
>
> **Process Simulation** Once a build plan is established and the part build orientation and support generation strategy are defined, designers need to understand if the actual fabrication process could produce issues due to common failures or issues specific to the machine, material, or process. Even if everything is planned correctly, an issue in fabrication will not only waste time and material, but could actually damage the machinery.
>
> For example, with AM metallic processes, internal residual stress accumulates with quick heating of feedstock to melting and cooling back to solid metal during AM fabrication. As a result, parts will tend to distort during and after printing and after thermal post-processing. In addition, improperly designed support structures can delaminate from the build platform during fabrication if too much residual stress accumulates. This is especially true with large titanium structures, which have been known to distort and even crack during the build. If this happens during the powder bed laser process, there is a significant risk of the powder recoater feature in the AM machine to collide with parts that have distorted and separated from their respective support structure while printing, causing build failure. Therefore, AM Process Simulation is used to help understand the effects of the AM process on the part geometry and its fabrication.
>
> **AM Process Simulation** is the analysis of the complex AM machine and material interaction using 3D CAD software specially designed to predict part distortion to parts during AM fabrication. Figure 4.6 highlights a process simulation that allows precise control over which aspect of the build is being considered, including its relationship to other parts. The simulator used here – by Siemens – accounts for collision avoidance with the laser deposition head.
>
> ![[c179-013.webp|573]]
>
> The distortion of features during an AM build depends on many factors such as the feature orientation, thick to thin transition zones, thin walled structures, material type, layer thickness, process parameter settings, heat treatment selected, etc. As such, software is used to simulate the amount of residual stress inherent to the AM build and digitally pre-compensate the geometry so that after printing and heat treatment, the parts will be closer to original design intent in the 3D CAD model. Table 4.5 lists several process simulation software packages that are now readily available.
>
> ![[c179-014.webp|362]]
>
> Table 4.5 Examples of AM Process Simulation commercial software.
>
> **Inspection** After AM parts are fabricated, they must be inspected for dimensional compliance and mechanical integrity (step 6 of the AM Design Workflow). In addition, mechanical and metallurgical samples that were constructed concurrently with the part are collected and tested as a witness to the AM process. AM parts can be difficult to inspect with conventional coordinate measuring machines (CMM) due to part complexity and presence of internal features. AM parts are often inspected using light inspection techniques, or Computed tomography (CT) using x-rays, for instance (See Radiographic Inspection section in 5.2 Nondestructive Testing (NDT)).
>
> There are many aspects to part inspection, and a sample list of common inspection techniques used for AM follows.
>
> - Surface Roughness ◦ Profilometry, which is the measurement of surface roughness at a fine scale – affordable and fast, but limited effectiveness at higher surface roughness values ◦ 3D laser scanning microscope – expensive and slow, but highly accurate
>
> - Dimensional Inspection and Metrology ◦ Contact methods (e.g., CMM with touch probe) ◦ Non-contact methods (e.g., 3D scanner with laser, structured light)
>
> - Fluorescent Penetrant Inspection (FPI) ◦ Uses fluorescent die to highlight surface irregularities – AM surface finish makes inspection difficult
>
> - Radiographic Inspection ◦ Used to find internal cracks, voids, or trapped powder – Limited use with dense parts
>
> - Computed Tomography (CT) Scanning ◦ Able to see in high-density materials ◦ High-resolution digital data set for interpretation or measurement
>
> From a design engineering perspective, it is important to understand that using extreme design complexity that AM affords may require more expensive inspection techniques.
>
> #### AM Design Terminology Differentiation
>
> As AM becomes more prevalent in industry, a common vernacular should be established within the company regarding the process and expectations for Design for Additive Manufacturing (DfAM). The views on DfAM vary widely on social media posts, company promotional materials, academic publications, and industry-led groups and professional organizations. It is important to resolve these differences within your own organization to describe the specific design actions taken when developing concepts and preparing AM parts for fabrication. This way, everyone in the organization speaks the same technical language, even when simply reproducing a part of an existing design with AM.
>
> In this chapter, we define three distinct categorizations of design as it relates to AM:
>
> - Direct Part Conversion
>
> - Modified for Additive Manufacturing (MfAM)
>
> - Design for Additive Manufacturing (DfAM)
>
> **Direct Part Conversion** is defined as the exact AM reproduction of an existing design. No modifications are made to the part design as the goal is to reproduce a part that is traditionally made with existing fabrication methods. This technique is common with parts that have quick fabrication needs, parts that are 3D scanned to be reverse engineered, or legacy parts that cannot be sourced or redesigned without significant re-certification challenges.
>
> **Modified for Additive Manufacturing (MfAM)** entails slightly modifying features of an existing design so that the part may be fabricated more easily and/or cost effectively with an AM process, without significantly altering the design intent. This approach often targets features that require support structures to reduce post-processing of the AM part or features that may lead to build failure (e.g., thin walls).
>
> **Design for Additive Manufacturing (DfAM)** involves the complete re-architecting of design intent to create a new product from scratch that can only be manufactured using AM. This type of approach often leads to subsystem redesign as opposed to component (re)design occurring in MfAM or Direct Part Conversion. It is important to note that when DfAM is correctly applied, a designer would also include aspects of MfAM in the design.
>
> It is incredibly important to distinguish between these types of definitions as each requires significantly different levels of a) certification requirements b) non-reoccurring labor expense for design c) design cycle times d) mechanical testing costs e) software investments.
>
> #### Modifying Parts for AM Design (MfAM)
>
> As direct part conversion does not permit any design changes, let us first examine MfAM. It is a common and natural inclination of many companies that are transitioning a part’s manufacture from conventional to AM, to dip a toe in the water by the way of MfAM. As opposed to completely overhauling a part design, Parts are transitioned from a traditionally manufactured component to AM. Modifications are made to a part so that it can be fabricated with an AM process successfully and most cost effectively while concurrently matching original design intent.
>
> AM processes can individually be quite different and the MfAM approach may also be different. As such, let us consider four different AM processes when applying MfAM. These AM processes are:
>
> - Metallic Laser Powder Bed Fusion (PBF)
>
> - Metallic Direct Energy Deposition (DED)
>
> - Polymer Material Extrusion Additive Manufacturing (MEAM)
>
> - Polymer Selective Laser Sintering (SLS)
>
> **AM Features** AM feature modifications are unique depending on the specific AM process used. Table 4.6, highlights rules of thumb for AM feature modifications needed to fabricate AM parts successfully.
>
> ![[c179-015.webp|585]]
>
> ![[c179-016.webp|585]]
>
> #### Design for AM (DfAM)
>
> As defined earlier, DfAM is the complete re-architecting of design intent to create a new product from scratch that can only be manufactured using AM. That product can be a part, assembly, sub-system, or whole system. DfAM pushes the design envelope with the freedom that is made possible by AM build processes. It encourages designs to encompass multiple parts and assemblies that make up a system to reduce part count and touch time, while possibly also improving performance. That level of freedom reaches beyond what most conventional fabrication technologies can process. The highest levels of design freedom are most enabled by powder bed AM build processes such as metal and polymer PBF and Binder Jet. Design freedom is more limited in blown powder DED systems and largely absent from wire fed DED systems.
>
> Often, people are aware that AM can produce very novel and organic looking structures, but they are not quite sure where to start in the process when designing from scratch. This is especially true for more seasoned design engineers that have had Design for Manufacturing and Assembly (DfMA) principles engrained in their design approach for many years. These techniques involve a lot of part substitution and reuse to lower costs. As such, it can be challenging and uncomfortable to break away to a level of design freedom not experienced before.
>
> **Concept Ideation** The first step to beginning re-architecture of a design for AM is to understand clearly the product requirements. A good way to begin understanding these requirements is to develop a morphological analysis, a method for exploring all possible solutions to a multi-dimensional, non-quantified problem. “A Morphological Analysis defines a process for generating solutions to problems by first breaking down a problem into its parts (or subcomponents or subfunctions), generating ideas for each part, and then exploring combinations of the resulting ideas to develop a solution or concept”
>
> (Daley et. al, 2016) This approach works well for system-level design for DfAM. To create a morphological chart, you begin by listing the identified subfunctions that satisfy customer requirements. Next, you develop solutions for each subfunction.
>
> To efficiently generate ideas for new concepts, it is helpful to conduct the exercise in a team brainstorming session to create a list of subfunctions to build the morphological chart. Ideally, the skillset required within the team should include AM design, conventional product design, AM process manufacturing, and customer representation. As DfAM structures can often become organic in nature, the AM designer shall also be well versed in the skills of biomimicry.
>
> ![[c179-017.webp|585]]
>
> According to the Biomimicry Institute, biomimicry can be defined as “an approach to innovation that seeks sustainable solutions to human challenges by emulating nature’s time-tested patterns and strategies. The goal is to create products, processes, and policies—new ways of living—that are well-adapted to life on earth over the long haul.” By integrating biomimicry principles that emulate nature’s structures into concept ideation, products will inherently become more structurally efficient.
>
> DfAM of the same part shown in the MfAM section, except now the design has been completely overhauled and optimized via light-weighting that utilized biomimicry in the upper web-like structures. The ratio at which the branches grow uses the same strength ratios seen in the natural log of a tree.
>
> *Figure 4.7 Biomimicry is exemplified in the creation of artificial feathers, initially at a much larger scale than actual feathers. This design includes most aspects of the feathers, including the hooks at the ends of the barbules, which in natural feathers are invisible without magnification. (credit: Modification of “20180322-MeyersLab- Feathers-3492-export-8MP” by UC San Diego School of Engineering/Flickr, CC BY 2.0)*
>
> Functional requirements communicated directly from the customer are known as the Voice of the Customer (VOC). Based on this input from the brainstorming meetings where customer feedback is directly communicated, concept ideas are refined and modified to reflect true requirements. These requirements can be weighted within the Pugh Concept Selection Matrix, or Pugh Matrix for short, based on VOC rankings. The Pugh Matrix is a rating analysis tool that results in ranking of ideas to generate an optimal concept or selection.
>
> Once ideas are generated, the concepts should be evaluated relative to the customer-defined requirements. Using a
>
> Pugh matrix, each idea is compared to a baseline design for each requirement as shown in Table 4.7. Ideas are then scored as better (+1), similar (0), or worse (-1) than the baseline design for each requirement. The scores are then weighted and summed, and the best concept has the highest consolidated score. With this approach, the team not only selects the best concept but also keeps track of their decision-making process should questions arise later.
>
> ![[c179-018.webp|585]]
>
> In the example provided in Table 4.7, concept ideas generated in the morphological analysis brainstorming sessions are listed at concept A, B, C and D. The VOC requirements are shown on the left. Also, note the VOC relative weighting of each of the requirements on a scale of 1-5 with 5 being the most important. An existing baseline product (either a competitor’s or an older design) is listed with a baseline of 0 for all requirements. Under each concept idea the team provides an assessment score for each concept as being worse than the baseline (-1) or better than the baseline (1) or the same (0).
>
> Next, each assessment score is simply multiplied by the VOC weights to create a sum of weighted scores as shown below.
>
> ![[c179-019.webp|585]]
>
> In this case, concept idea A is far worse than the baseline design, with concept design B being better. Concepts C and D are slightly worse and better than the baseline, respectively.
>
> **Topology Optimization and Generative Design** Now that VOC requirements are understood, ideas are generated, and concepts are sorted using the Pugh Matrix, generative design or topology optimization tools can be used to embody the concept. Alternatively, biomimicry or other approaches could be used to generate different embodiments for each concept. Keep in mind that just because one can produce complex structures with AM, does not mean one should do so unless it helps satisfy the VOCs.
>
> Concept B appears to have an edge over the baseline design on paper, how long will it take to optimize for topology or use generative design? On occasion the objective requirements provided by the VOC might be satisfied solely with traditional fabrication methods. However, if they cannot be satisfied with traditional fabrication, then one must turn to additive manufacturing.
>
> Below is the process flow that takes digital definition from VOC 3D CAD definition all the way to inspection. Many types of software exist at each of the steps of the digital chain.
>
> The existing CAD will be assessed, FEA analysis run (within the optimization software), optimization applied, and then additional analysis run on the optimization. The optimized design will be prepared for build. The build plan will be simulated for build feasibility. The part will be built, and later inspection will provide empirical data to help the designer understand how accurate their digital tools are, and design improvements that can be made in the future. What is most important from a DfAM standpoint though, is the transition from CAD Definition to Topology Optimization (or Generative Design).
>
> Another DfAM nuance is applying systems-level thinking when using generative design tools. Designer’s concepts can be used for part consolidation as well as making a structure lighter.
>
> ![[c179-020.webp|560]]
>
> Generative design offers a glimpse into the future direction of hardware design. Using AI inspired software to derive a large number of design permutations will lead to faster product design cycles that are more optimized for the hardware requirements.
>
> The basic generative design or topology optimization workflow is:
>
> 1. Define retained bodies – in other words, volumes on the part that should not be optimized 2. Assign material type – this loads the property inputs for the optimization algorithms 3. Set load cases and boundary conditions – these are the forces or loads the part will see, and surrounding boundaries that contain the part to a certain location in space 4. Set the objective – usually mass reduction 5. Set constraints such as volume fraction, model resolution, design speed, and manufacturing overhang angle 6. Optimize! Sometimes this can take hours or days depending on complexity and computing power
>
> The digital chain is completed when the chosen design is input into build preparation software to create a build plan, which is then run through a process simulation tool to assess buildability. Once deemed feasible to build, the part can be sent to the machine to be built. After building, empirical results from inspection are then compared to simulated process
>
> ![[c179-021.webp|559]]
>
> By the end of this section, students will be able to:
>
> - Understand design nuances of powder bed fusion AM processes.
>
> - Learn a number of different types of AM features used to lighten designs and add more functional efficiency.
>
> - Describe the nuances of directed energy deposition AM processes.
>
> AM provides a vast amount of design and manufacturing opportunities, and there is an abundance of tools and programs to help. But there is much development yet to take place in the industry, which creates unique challenges for optimizing the performance of AM parts. This section provides additional guidelines and strategies for overcoming specific build process constraints and achieving the most optimal designs. It demonstrates how to leverage both MfAM and DfAM skills at the same time for greater success.
>
> #### Internal Passageways
>
> When designing for AM processes such as PBF, binder jet, or polymer SLS, one of the major benefits of AM is the ability to create internal passageways, or open cavities that pass through the inside of the part. However, there are some nuances when designing these types of features. For example, AM PBF creates walls that are inherently rough. If the internal passageway needs to be smooth, expect to add cost with a post-processing step to smooth out the passageways. And even with the extra post-processing costs, don’t expect mirror finish smooth surfaces like those of machined parts.
>
> Also for processes that require support material, the profile of an internal circular channel will most likely need to be MfAM’d so that it is self-supporting during the fabrication process. If support structures are left in the passageways, they may be difficult (or impossible) to remove and will impede the flow through the internal passageway. Note that redesigning internal passageways is not as much of an issue with polymer SLS and binder jet, where the powder alone is supportive enough without excessive solid support structures.
>
> #### Complex Sweeps and Surfaces
>
> With AM, geometries don’t need to be made using simple extrude, sweep, and revolve commands found in traditional 3D CAD software methods. Complex curves and surfaces can be used to generate unique geometries and organic shapes; provided designers know how to use the tools to create these structures.
>
> It is important to maintain the orientation of the internal passageway, which is a diamond shape, so that it remains selfsupporting as discussed in the previous section. Otherwise, the interior may need support structures which will be impossible to remove.
>
> A Cellular feature, or type of mechanical structure that repeats a specific structural pattern, in order to offer a lightweight design solution. These repeating patterns encompass 3D or 2D space and are adjusted to accommodate different loading conditions. Of cellular features, two of the most common found in DfAM are honeycomb structures and lattice structures.
>
> **Honeycomb structures** follow a form of biomimicry which draws inspiration from bee honeycombs. These types of structures are typically used in the aerospace industry made from metal or composite to form a core.
>
> “Lattice structures are topologically ordered, three-dimensional open-celled structures composed of one or more repeating unit cells. These cells are defined by the dimensions and connectivity of their constituent strut elements, which are connected at specific nodes”. (L. Hao, et al., 2011). These types of structures fulfill specific stiffness requirements, and simultaneously achieve weight reduction relative to bulk structure. An AM example is shown in Figure 4.9.
>
> Creating honeycomb or lattice is becoming a very popular AM design engineer’s tool in the toolbox as these types of features can be created in polymer SLS or Material Extrusion (FDM), as well as metal PBF and BJP technologies. However, there remains some challenges in using these structures in a part that exhibits high loading requirements or stringent inspection criteria.
>
> ![[c179-022.webp|580]]
>
> First, these features are difficult to produce with traditional 3D CAD software. On the other hand, they can be produced, but should they be? Honeycombs, lattices, and other lightweight features are great for additive, but they can be difficult to create and analyze in current tools. Software such as nTopology makes the process of creating cellular features easier as they have approaches that generate the geometry in more efficient ways. The program easily computes and displays complex lattices and organic structures.
>
> The second challenge is structural evaluation. Just as creating these structures is difficult in 3D CAD, they are even harder to mesh in FEA software. Simply exporting these types of structures into FEA software is a challenge. At a higher level, structural analysts see every surface profile as ‘defect’ potential for a stress fracture. The rougher the surface, the higher risk of failure, especially with high and low cycle fatigue conditions. With honeycomb, lattice or cellular features, the designer exponentially increases the potential of premature failure if any significant load is passed through these types of rough surface structures. On the other hand, as a way to increase heat transfer efficiency, that same increase in surface roughness might be a desirable feature for complex heat exchangers composed of lattice.
>
> The third challenge is inspection. If a part consists of many cellular or lattice features, how will it be inspected for conformance to design intent in a cost-effective way? With the current state of inspection technology available, it would be difficult to find an inspection method that could be used on these types of structures in a serialized production environment.
>
> From a design standpoint, if a designer were to use honeycomb, lattice or cellular features, the best approach would be to place them in non-load bearing areas of structures to avoid the critical evaluation and software challenges described above.
>
> #### Isogrids
>
> **Isogrid** features are stiffening ribs, typically triangular in shape, protruding from a surface at a defined distance from the surface. These features have been used for several years in industry as a light weighting practice for CNC machining and composite fabrication industries.
>
> ![[c179-023.webp|540]]
>
> Whereas lattice and cellular features are linked to PBF processes, isogriding offers flexibility across AM process types. This type of feature offers structural stiffness with reduced weight. It is also noteworthy that since applying isogrid features has been used in industry for a number of years, structural analysts will have greater ease analyzing this type of structure relative to cellular or lattice features. As a result, this type of design sees less certification scrutiny and analysis.
>
> The discussed design features optimize AM shapes and performance, not without certain challenges. With those challenges and tips for overcoming them in mind, there is still more to master in design optimization as it pertains to the different AM fabrication processes. The remaining sections of this subject will outline basic design allowables according to each AM process as they exist today. Note that process development could always expand these guidelines in the future.
>
> #### PBF Machine Process Constraints
>
> When designing AM parts for PBF processes, there should be a focus on how the process may be constraining. This first obvious constraint is the overall build platform volume. This limits the size of AM part one can build in the process. Each year, equipment manufacturers develop machines with larger build volume sizes than the previous year. There can be large scaling differences for some AM processes. For example, an FDM type machine can exist in the range of 8.6 inches x 8.6 inches x 9.5 inches on the small end consumer printer to 240 inches x 90 inches x 72 inches for the large Cincinnati BAAM system. For PBF metals, one is the larger GE Concept Laser Xline with a build volume of 31.5 inches x 15.75 inches x 19.68 inches. As mentioned, these machine sizes will likely be surpassed by new models or newer processes each year. Most all AM equipment manufacturers will post the build volume sizes on their websites, so be sure to check the AM companies’ website on how large of an AM component can fit inside the machine to establish scale constraints.
>
> #### DED Machine Process Constraints
>
> Depending on the type of DED process, the scale of the machines may vary. Blown powder deposition machine sizes can beas large as 5 feet x 5 feet x 7 feet with wire fed machines as large as 19 feet in length, 4 feet wide, 4 feet high, and 8 feet in diameter for some machines. However, similar to the PBF, manufacturers are constantly increasing the physical size of the build volumes. AM equipment manufacturers will post the build volume sizes on their websites, so be sure to check the AM machine companies’ website on how large of an AM component can fit inside the DED machine to establish scale constraints for parts fabricated from AM DED.
>
> #### Hybrid vs Conventional
>
> Hybrid DED machines integrate a milling step during the layered process of fabricating parts and as a result, offer superior surface finished parts than conventional DED machines. This process approach allows for the AM part to exhibit machined finish across all surfaces of the part if desired. Traditional DED machines require a part to be milled after a part is produced and removed from the chamber.
>
> The upside to using a hybrid DED process is the absence of a post-process milling operation and the avoidance of tooling setups for secondary milling operations. This allows for faster throughput of the overall AM fabrication cycle. However, the downside to this approach is the added complexity of programming requirements for a hybrid DED process and hybrid DED machines are typically smaller in build envelope compared to conventional DED machines due to the added complexities of the hybrid machine. The catch-all nature of the process also precludes the part from going through a stress relief cycle or heat treatment before machining, which can be problematic for final dimensions staying in tolerance.
>
> Also, both hybrid and conventional blown powder DED machines offer the capability of a tilt table for the base plate, thereby allowing 5 axis manipulation of the baseplate. This is a significant advantage from a design standpoint. Recall that all DED machines produce geometry without support material. By fabricating a DED part on a machine with a tilt table, this allows for part features to be designed parallel to the baseplate thereby allowing the part to shift planes during fabrication. With this approach, designers will inherently have more design freedom and not have to design wasteful sacrificial support structure to stabilize part features during printing.
>
> #### Wire Fed vs Blown Powder DED
>
> DED systems have different deposition rates and use different material feedstocks (wire vs. powder), which have implications on design and post-processing. This allows for flexibility if a part need be constructed in freeform or have features added in a repair or modification scenario.
>
> Typically, large scale systems deposit a thick melt puddle in scale and are wire fed. From a design perspective, if a part needs to have features less than .39 inches (10mm) thick, then recognize that these features would be difficult to produce using large scale wire DED systems without post-process milling operations. In addition, due to the relative thickness of the melt puddle, note that sharp transitioning, overhanging features are problematic to produce with wire fed DED systems.
>
> However, there is an upside to large scale AM DED wire fed systems. For these larger metal components, DED may be the only answer. In Figure 4.11, nearly 400 lbs of material was deposited to make the 7-foot boom on this mini excavator. The boom was built vertically; so, the substrate was not integral to the structure. Holes were designed to be self-supporting, and the geometry was hollowed out and symmetric to mitigate warping during the build. After deposition, only the mating interfaces had to be machined at the connection points. “The 7-foot-long, 400 lbs. ‘stick’ was printed entirely of low-cost steel on the Wolf Robotics Wolf Pack printer in only 5 days.”
>
> Features of this build included:
>
> - “Throw Away” build substrate
>
> - Hollow symmetrical structure mitigated distortion
>
> - Holes designed with “tear drop” shape to accommodate self-supporting angle of DED process
>
> - Minimal machining (i.e., mating surfaces)
>
> ![[c179-024.webp|565]]
>
> For large scale wire fed DED design, it is very important to consider the build plate substrate as a sacrificial element to the design. This is why it is helpful to pick AM candidates that are symmetric about a build plate as the build plate becomes the part during the fabrication process.
>
> Medium scale systems typically require blown powder feedstock and can be hybrid or utilize conventional DED processing. From a design approach, these blown powder DED machines allow for easy buildup and repair of conventionally manufactured parts. Compared to conventional repair technologies such as welding, blown powder DED yields exceptional metallurgical bonding, less warping and distortion, lower dilution rates, is capable of automation, and lower heat input due to a smaller heat affected zone.
>
> However, the most fascinating aspect of blown powder DED systems is the ability to have multiple powder feedstock input streams. This allows for multiple materials to feed the laser deposition concurrently. In a practical sense, this allows designers to customize materials within a single part. Being able to gradually blend different composition of materials throughout a part produces what is known as Functionally Gradient Materials (FGM). From a design perspective imagine if a part had features that were 99% Tungsten to withstand abrasion or thermal loads, while on a different area of the same part could be comprised of 99% Titanium for its lightweight nature. Between the two areas of the part would be a gradual blend between Tungsten and Titanium. If these two materials were able to be functionally graded without adverse cracking effects, perhaps this could be possible. There exists an entire field of materials research looking into alloy and material compatibility for FGM. It is remarkable that a technology such as blown powder DED could enable the application of FGM into physical hardware.
>
> The small-scale blown powder systems offer a finer deposition melt puddle width achieved through a blown powder, but are typically reserved for smaller laboratory scale research. These smaller systems offer most of the functional capability of the medium scale systems, however, in a smaller format machine size.
>
> At the time of writing the below offers a snapshot of the manufacturers offering each type of system.
>
> Manufacturers of wire fed large scale DED systems include:
>
> - Sciaky
>
> - Norsk Titanium
>
> - WAAM
>
> - Lincoln Electric
>
> - EVOBEAM
>
> - Prodways
>
> - Gefertec
>
> Manufacturers of blown powder large scale DED systems include:
>
> - DMG Mori (hybrid)
>
> - BeAM
>
> - RPM Innovations
>
> - Formalloy
>
> - MAZAK (hybrid)
>
> Manufacturers of blown powder small scale DED systems include:
>
> - Optomec
>
> - RPM Innovations
>
> - Formalloy
>
> #### Material Extrusion
>
> Material Extrusion, commonly known as FDM, operates under very similar constraints as the other AM processes. While the general golden rule to build at 45 degrees or steeper still applies, design for this process can be more lenient as the support structures can be made to breakaway easily or in some cases, are liquid soluble. Much like other nozzle-driven processes, the smallest feature size is constrained to the nozzle diameter. No feature can be made smaller than the width of material laid. This makes complexity of the design, nozzle diameter dependent. This is important to keep in mind when designing for a specific machine. Another important acknowledgement of nozzle diameter is how it will affect the surface roughness. When building relatively small-scale parts, as Material Extrusion is often utilized for, the nozzle diameter can impact surface roughness greatly. If a rough surface is problematic to the application, it should be compensated for by inflating or adding stock to surfaces to have material removed later. Post-process material removal can be done in a variety of ways such as a chemical bath for uniform smoothing, CNC machining of specific surfaces, abrasive flow for passages, and so on. The exact process used to achieve surface smoothing goals should be planned for specifically. Much like it should be in any AM processes. 4.3 AM Industry Design Challenges & Strategic Solutions Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Comprehend design challenges around software.
>
> - Learn about alternative file formats to the .STL file.
>
> - Acquire knowledge about adopting AM within industry.
>
> - Understand the design maturity phases according to a maturity model.
>
> As stated previously, a new technology does not come without its caveats. Successful designs in AM acknowledge and address both technical and non-technical risks to implementation. This section discusses risks to design software users, and development on the horizon to mitigate them. Also discussed is the cultural resistance to AM that impedes adoption, and how to strategically address those. Phases of AM design maturity are defined and matched to a specific design optimization technique.
>
> #### Software Interoperability
>
> From a design perspective, perhaps the largest challenge in industrializing AM revolves around the overall difficulty of moving from a CAD concept to a software code that an AM machine can interpret. The software interoperability is defined as the functionality of different programs to exchange information, share files and use the same protocols. Within AM, this process flow path is what is known as the AM digital value chain. This digital value chain difficulty is typically more problematic with metal PBF and DED processes as these processes can incur more thermal distortion, require additional post-processing steps and cost more to fabricate. Therefore, the software landscape necessary to perform all of these functions is convoluted.
>
> The landscape of disparate software programs that don’t communicate well with each other is the result of many things, from developers rushing products to the market, to lack of investment by private investors to evolve or maintain products. This results in working with an assortment of Minimal Viable Product(s) (MVP). MVPs can leave consumers at risk.
>
> Furthermore, because the AM industry developed so rapidly, individual software startup companies focused on single basic functions. For example, startup software ‘X’ focused on build planning while software company ‘Y’ focused on build process simulation, while software company ‘Z’ focused on cloud-based systems that focuses on digital encryption of AM data.
>
> Given such a market, the AM software landscape is an assortment of large and startup software companies attempting to meet consumer needs, while larger well-established companies continue to acquire startups. However, after acquisition, true integration is a major time investment, so, often, modules of software or simply the MVP of the startup is repackaged with a large company’s branding. This results in the AM designer being flooded with software solutions from companies both large and small for various steps of the process, with varying degrees of overlap from product to product. The designer is left with questions such as: Which software has more functionality? Which software is more reliable? Which software is the least expensive? Can’t I simply have one software to represent the digital value chain from concept generation to part fabrication?
>
> Recall from earlier in this chapter the tables that showcase the different software companies that offer AM toolsets. You can see that a single designer could utilize up to 6 different types of software to get from DfAM concept through hardware inspection! This is a significant challenge for interoperability of digital files transfer and huge annual software maintenance costs to maintain.
>
> From an interoperability standpoint, imagine that you are a designer and you create a metallic AM Laser Powder Bed concept where you want topological optimization, cellular features, and smooth surfaces in your 3D CAD program of choice. After realizing that your 3D CAD software doesn’t create these feature types easily, you need to export to a standalone software to create these features so you import the 3D CAD definition into the standalone software to create these features separate from their native format. It is important to acknowledge that at each step there are risks of unintentionally altering the part model when entering a new software different than the native 3D CAD program. Fortunately, leading developers are working on answers to these problems, mainly by providing platforms that allow users to remain in native 3D CAD throughout the digital chain. The table below outlines the existing risks to users, and acknowledges the solutions being developed today.
>
> ![[c179-025.webp|585]]
>
> ![[c179-026.webp|585]]
>
> After following the digital workflow, the loop must be closed with feedback or empirical data from physical part inspection. The inspection process is a light scanning machine that uses a different software to analyze the dimensional conformance to the original 3D CAD definition. If fortunate, the part will pass dimensional inspection and you will not need to further refine the part. If it is the first time attempting to fabricate your part, chances are that you will need to modify it somewhere in the aforementioned digital chain.
>
> #### Adoption of AM
>
> Since DfAM is such a disruptive way of design thinking, it is often difficult for companies to change best practices and standards that have been set in stone for many years. Similar to Lean Manufacturing Systems and Six Sigma practices that require cultural changes to occur before becoming effective, DfAM behaves in a similar fashion. The availability of designers that have the DfAM way of thinking is a challenge and it takes time to acquire the appropriate software, train employees, set up capital investments, and conform to regulations and standards. Since re-architecting a product from scratch is the essence of DfAM, each DfAM project can take many months to accomplish with many stakeholders involved in meetings to discuss concepts. Often this additional labor cost and time is overlooked by executive leadership seeking to cash in quickly on sensationalized organic designs that impress customers. So, it is essential to have knowledgeable executive sponsorship when undergoing such projects.
>
> In addition, it is helpful to broadly educate the benefits of DfAM within companies so that everyone can share the vision of enabling new product designs. And because there is change, there will be skeptics. After all, the designs don’t look anything like what has been sold in the past, there is limited information for servicing complex, organic designs, and more data is needed to prove such processes as DED hold up against traditional weld repair. Doubts will persist, but agents to change will continue to conduct tests and draw data-driven conclusions to overcome such concerns. Recognize that you aren’t alone in your journey to DfAM implementation and that the best approach is to prove your designs through testing and simulation.
>
> Aside from the change management aspect, one of the biggest challenges remains in the lack of awareness of AM designing within companies.
>
> Additive manufacturing is a relatively new fabrication process on the historical timeline of fabrication processes. Sand casting and investment casting has been on the earth for thousands of years. Machining has been around for a few hundred years. Additive manufacturing has been around for merely a few decades. As such, one must appreciate the large amount of legacy knowledge existing in traditional fabrication methods and the relative lack of knowledge with AM.
>
> Because of a relative gap in knowledge in AM processes in industry, let alone how to design for it, many industrialized companies are in different phases of their AM design journey, which are characterized using a maturity model. A design maturity model helps engineers and executives alike effectively strategize and streamline their AM efforts.
>
> For example, the Powder Bed Fusion Maturity Model progresses in five phases, increasing the value of AM contribution with each successive phase.
>
> - Phase 0: Rapid prototyping and tooling
>
> - Phase 1: Direct part conversion
>
> - Phase 2: Part design integration
>
> - Phase 3: Structural (topology) optimization
>
> - Phase 4: Full system optimization
>
> In Phase 0, most companies see the benefit of using AM for rapid prototypes and tooling in the form of polymer tooling and design aids meant to showcase design intent. Limited value is gained by a company focusing solely on the fringe.
>
> Next, in Phase 1, companies eventually try to run case scenarios where they attempt to build existing products the company already makes with AM. There are situations where value can be gained from this approach. Specifically, this benefit would include difficult to source parts and/or quick response part fabrication. However, often this approach doesn’t favor AM from a business case standpoint as AM machines can be quite expensive to operate and the cost of an AM part can be pricey compared to the exact same part made from a conventional manufacturing process. In recognizing more inherent value in merging the design of conventional parts/features together in a single AM part, the company begins to understand more of what AM’s design capabilities are and moves to the strategy of Phase 2 – part design integration.
>
> Realizing that the parts that were merged in Phase 2 are now quite heavy, perhaps they could be lightened using advanced topology optimization software to produce an organic-looking structure that is both structurally sound and lightweight. This leads to the epiphany of Phase 3, topology optimization. After a company becomes proficient using advanced topology optimization or generative techniques, then they begin to realize that new products should be designed from scratch using the design freedom AM affords to enable products that offer full product differentiation from any conventional designs used in the past.
>
> This brings us to Phase 4, full system optimization. From this point, new products are architected keeping AM as the primary fabrication method using system level requirements to drive optimized product design to a new potential.
>
> The maturity model phases are useful in navigating the adoption of AM, as well as defining a company’s or design engineer’s strategy for using AM. It should be considered a helpful tool for all levels of an organization, especially when trying to encourage adoption of the technology.
>
> Acknowledging the industry current and future states, especially in terms of software tools is critical to success with AM. Maintain awareness of risks and development on the horizon as the technology swiftly evolves, so as not waste time on dated workflows. This practice in conjunction with AM design maturity phase analysis will help ensure adoption and success with AM technology in a lasting way.
>
> ![[c179-027.webp|46]]

## Summary

> [!sec]- Read Summary
> In summary, it is important to note AM design terminology and how they apply to product benefits.
>
> - Direct Part Conversion – Reproducing a conventionally manufactured product using AM.
>
> - MfAM – Modifying a conventionally manufactured product to be successfully fabricated with AM.
>
> - DfAM – Re-architecting a product form to take advantage of AM design flexibility.
>
> As a company shifts from a strategy of direct part conversion to DfAM, more value is driven into the product in terms of performance, part count reduction, assembly labor reduction and lighter weight.
>
> MfAM of parts is a common transition when a company is working to leverage all the benefits of AM. Mainly this includes MfAM of features to ensure that an AM part is able to be fabricated successfully, in which the main drivers are cost and time savings. Though there are similarities when using MfAM for various AM processes, there are also many process specific rules of thumb to keep in mind when modifying parts for AM.
>
> DfAM could be considered a more mature state in the transition to leverage all of AM’s benefits. It is a systems level rethinking of a product that starts with concept ideation with the VOC. Ideas are developed by a multi-skilled team to perform a morphological analysis that decomposes system level functions to ideate new concepts. These concepts are sorted using the VOC on a Pugh Concept Selection Matrix. Concept solutions are then evaluated for what software is needed to construct the concept, following generally along the same digital chain. Generative design and/or topology optimization are used to guide AM hardware concepts that are later refined in analysis to be printed, and later inspected for iterative improvement.
>
> Exciting design tools are available in the world of AM to increase performance, reduce weight and provide thermal solutions currently not manufacturable with conventional fabrication technologies. From cellular features found in metallic PBF to Functionally Gradient Materials found in DED blown powder systems, to support-free designs in polymeric SLS and material extrusion. incredible options exist to use AM as a way to enhance product offerings.
>
> However, there are some caveats to heed. These would include modifying existing internal passageways, being mindful of inspection and certification of cellular features, and the machine sizing considerations for each process.
>
> Design for Additive Manufacturing (DfAM) fundamentally challenges engineers’ and companies’ ways of thinking when it comes to advancing their products. Unconventional build processes permit unconventional shapes that improve designs, product or system performance, lead time, and part counts. Specifically this is achieved through a flexible toolpath and layer-by-layer nature of the build process.
>
> This chapter discussed the general approach to DfAM, the tools available to aid the process, intermediate steps such as MfAM when working towards fully advantageous DfAM designs, tools and techniques based on build process and software constraints, and strategies for overcoming developmental challenges that the present industry is faced with.
>
> Mastery of these methods and understanding the progressive design maturity phases of AM enables companies and designers to viably fabricate with additive manufacturing to fully leverage the many benefits and opportunities the technology has to offer today.
>
> References
>
> Daley et al, Journal of Mechanical Design, October 2016, Vol 138 http://www-personal.umich.edu/~gonzo/papers/dalycomparing-ideation.pdf
>
> L. Hao, et al., "Design and additive manufacturing of cellular lattice structures." The International Conference on Advanced Research in Virtual and Rapid Prototyping (VRAP), Taylor & Francis Group, Leiria (2011) Review Questions
>
> **1** . Describe the differences between Direct Part Conversion, MfAM, and DfAM.
>
> **2** . What is a build plan and why is build orientation and nesting important in AM design?
>
> **3** . Walk through a DfAM exercise to develop a new product. List the individual steps required to get from concept to hardware.
>
> **4** . What type of specific AM systems align with DfAM, why not other systems?
>
> **5** . What are three design tools a design engineer can use to increase performance or make an AM part lighter?
>
> **6** . What are some techniques used to avoid placing support material in internal passageways?
>
> ![[c179-028.webp|46]]
>
> **7** . In your own words, list pros and cons of using DED systems in AM design.
>
> **8** . List the challenges associated with the .STL file. =
>
> **9** . Describe the challenge with software intoperability in the AM industry. How can it be changed?
>
> **10** . Why do companies resist new approaches such as DfAM? Discussion Questions
>
> **11** . Why is it important to distinguish between Direct Part Conversion, MfAM, and DfAM?
>
> **12** . Why would MfAM of metallic DED be different than polymer SLS?
>
> **13** . Why is VOC so important when considering new designs?
>
> **14** . From a design standpoint, describe a situation where you may want to use a hybrid DED blown powder system with a tilt table.
>
> **15** . Rationalize an application where FGM may be useful in product design.
>
> **16** . Think about the digital value chain in its current state and come up with different approaches to streamline the value chain beyond what is stated in the chapter.
>
> **17** . Do you think the company investment to move up in value in the design maturity model increases or decreases? Why? Case Questions
>
> **18** . Disassemble a simple consumer product (i.e. computer mouse, bicycle air pump, etc.) and evaluate how you would orient and nest each component within a specific AM process. What MfAM adjustments would you have to make to ensure quality fabrication?
>
> **19** . From the previous question, perform a morphological analysis and sketch a few concepts. Set up the concepts in a Pugh Concept Selection matrix and score them relative to the simple consumer product you originally chose as a baseline.
>
> **20** . Explore www.Thingiverse.com and search ‘lattice’ on their website. Pick 10 different designs and label each lattice design as ‘functional’ or ‘aesthetic’. What does this exercise tell you about lattice systems used in product design?
>
> **21** . Many companies are applying cellular features to heat exchanger design with published documents available from NASA, Lockheed Martin and others. Explain the benefits and the shortcomings when using cellular features to generate these structures.
>
> **22** . Are you familiar with a company using 3D printing or additive manufacturing? Share your thoughts on what particular Phase that specific company is on the AM maturation model.
>
> **23** . From the case company identified in the previous question, what steps would the necessary for that company to move up to higher Phases to enjoy more value out of AM design? Key Terms
>
> #### 4.1 Design Approach
>
> 3MF, AMF, AM Process Simulation , Biomimicry, Build Plan, DfAm, Direct Part Conversion, Finite element analysis (FEA), Generative Design, MfAM, Morphological Analysis, Profilometry, Pugh concept selection matrix, Staircasing, .STL file, Tessellation, Topology Optimization
>
> #### 4.2 Design Optimization: Implementation while Considering Build Constraints
>
> Cellular feature, Functionally Gradient Materials (FGM), Honeycomb structures, Internal Passageways, Isogrid, Lattice structures
>
> #### 4.3 AM Industry Design Challenges & Strategic Solutions
>
> Software Interoperability

> [!pagefoot]
> [[179 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
