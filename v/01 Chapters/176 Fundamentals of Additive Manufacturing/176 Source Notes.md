---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 176
page: "source"
field: "mfg"
title: "176 Fundamentals of Additive Manufacturing"
pdf_pages: [11, 24]
tags: ["oc/ch176", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 176"]]})
```

> [!tabs]
> **Source** [[176 Simple Notes|Simple]] [[176 Trainers|Trainers]] [[176 Derivations|Derivs]] [[176 Flashcards|Flashcards]] [[176 Practice Questions|Questions]] [[176 Exam Paper|Paper]] [[176 Definitions|Defs]] [[176 Equations|Eqns]] [[175 Source Notes|◀ 175]] [[177 Source Notes|177 ▶]]

# 176 · Fundamentals of Additive Manufacturing

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 176, "strip": true})
```

> [!hero] Chapter 176 · Source Notes
> Verbatim text of OpenStax, *Additive Manufacturing Essentials*. CC BY 4.0. Access for free at openstax.org. Book pages 11–24 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 176, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 176})
```

> [!toc]- Contents · 6 sections
> [[#Introduction|Introduction]] [[#Chapter Outline|Chapter Outline]] [[#1.1 The Components and Processes of of Additive Manufacturing|1.1]] [[#1.2 Additive Manufacturing Processes|1.2]] [[#Summary|Summary]] [[#Discussion Questions|Discussion Questions]]

## Introduction

> [!sec]- Read Introduction
> ![[c176-001.webp|720]]

## Chapter Outline

> [!sec]- Read Chapter Outline
> 1.1 The Components and Processes of of Additive Manufacturing 1.2 Additive Manufacturing Processes 1.3 The TBGA AM Maturity Model 1.4 Reasons for Using AM
>
> ![[c176-002.webp|153]]
>
> Humans are quite good at subtractive manufacturing. For millennia, we have been removing material to make things, such shaping tools by striking stones together or carving pieces of wood to form a useful or artistic object. We developed these techniques through trial and error, and passed knowledge first from generation to generation and eventually across cultures. Later, humans learned how to isolate metal from rock, how to form it and combine it into alloys to meet increasingly advanced needs. As you likely know, the history of humanity is often described in terms of these materials and knowledge – the Stone Age, the Bronze Age, the Iron Age. Most of the items you see and use every day – from pens to keyboards to cooking pots to contact lenses – are created based on techniques that, even if highly complex, are considered to be “legacy” manufacturing. As humans have many times in our history, we have developed a new series of techniques, known as advanced manufacturing. Additive Manufacturing is one of those forms of advanced manufacturing, distinguished by the process of building an object one layer at a time.

## 1.1 The Components and Processes of of Additive Manufacturing

> [!sec]- Read 1.1
> By the end of this section, students will be able to:
>
> - Define commonly used terms.
>
> - Understand the building blocks of additive manufacturing.
>
> - Understand the digital workflow required for 3d printing a part.
>
> - Describe the STL file format
>
> Additive manufacturing is often referred to as “3D printing,” which is an important component of the domain, but does not describe the entire process. 3D Printing is the act of making a 3-dimensional shape via a “printer,” while additive manufacturing is everything needed to make that shape into a “part.” Parts have requirements where form, fit and function are critical.
>
> To make a shape, the 3D printer adds the material where it is needed, most likely in a thin, essentially 2-dimensional layer. The printer only concerns itself with a 2D layer at any point in time. It creates a stack of these layers, incorporating spaces and other details to build a 3-dimensional shape that can have complexity, internal details, and doesn’t typically require additional tooling to be considered complete. 3D printing is that additive approach, which is a major shift in innovation from legacy manufacturing. But as the box below demonstrates, 3D printing is only one aspect of additive manufacturing.
>
> ![[c176-003.webp|585]]
>
> **Machines** are the easiest to focus on, specifically the 3D printers, but our definition expands beyond the printers to include the machinery required to meet the part requirements.
>
> **Materials** The building block of materials includes material science, metallurgy, polymers, ceramics, welding, powder, wire manufacture, finishing steps, and possibly heat treatment. How we manufacture the materials and the changes they will undergo both as a feedstock and subsequently as a printed object are very important.
>
> **People** The management and organization of people is an essential skill to be successful in AM due to the multidisciplinary and complex nature of AM. Skilling to include AM thinking alongside traditional design for manufacture has to be
>
> Additive manufacturing has diverse process technologies. This diversity creates unique design spaces for shapes, sizes, materials, mechanical performance, etc. When we couple the mechanical operations with design, business, and qualification guidance, we need to seek a more overall comprehensive appreciation. For example, for a part to be qualified, we must first understand the requirements for that part. These requirements likely include both technical and commercial considerations. These requirements will eliminate some of the manufacturing processes as candidates. We then may need to consider what material is appropriate and the properties of that material in the manufacturing process. Now we get into the design of the part and the design of the build which will critically determine the cost of the part as well as the strength. And while design for manufacturing (DFM) is not a new topic, designing for additive manufacturing can be quite counterintuitive to those versed in legacy manufacturing. In this book, we weave together important topics to gain a strong, holistic understanding of additive manufacturing – which we’ll often abbreviate as AM – including how it is done and where it can be used.
>
> #### Process Steps: Concept to Part
>
> The best place to start thinking about using AM is at the concept stage. Often, this is not a luxury afforded to an engineer working on a part, because they need to replace a part that is already designed. However, the concept stage is the most fertile because we are still conceiving the product requirements and because AM enables complexity. The concept is the first opportunity to design to the requirements before we have a constraint of a specific manufacturing method.
>
> The AM journey requires a 3D file and follows a similar digital workflow regardless of the AM process employed. The source for the future 3D object can originate from Computer Aided Design (CAD) or from a 3D scanning source such as structured light, Magnetic Resonance Imaging (MRI), or Computed Tomography (CT). Once available in a 3D file, the source data will be turned into an STL file.
>
> The STL file format originally hails from stereolithography and can only describe the surface geometry of a threedimensional object. It does not relay any other information, including color, material, or texture. The STL file describes an unstructured, triangulated surface by unit, and vertices of the triangles use a three-dimensional Cartesian coordinate system. STL files contain no scale information and have arbitrary units. There are many efforts afoot to replace the STL file because, while simple, it contains little real information making the task of tracking and documenting changes difficult. One approach is to stay in the native CAD format which has the advantage that, if changes are made to the file for printing, they could be traced back to the design file.
>
> The build file is the next step in the workflow. The build file can be just a single part or part number but could also be multiple parts, part numbers, test coupons, etc. It is very important to remember that the original engineering design may or may not specify items like orientation during the build, but this a requirement for the build file. The build file is very important to ensure consistent results, expected results, economic results and compliance. The build file should be treated like a released engineering or manufacturing drawing. It is akin to a forging die that is employed to manufacture parts over and over.
>
> From here our build file will be sliced into finite 2D layers. Recall that the computers in 3D printing typically only concern themselves with a layer at a time, so each slice represents a build layer. Once sliced, a tool path is generated, and the shape can be printed.
>
> ![[c176-004.webp|581]]
>
> Post-processing is the name given to a host of manufacturing processes employed after the 3D printing step. These processes serve to finish an AM part by improving the appearance or material properties after it has been printed. These processes could be, but are not limited to, material removal, thermal processing, and surface treatments. The printed shape can be dimensionally measured to ensure consistency to the original drawing or source file.
>
> ![[c176-005.webp|585]]
>
> Similar to JPEG or GIF, the STL file name (or extension) is regularly used without much consideration to what it means. In the case of STL, this is helpful because there are several accepted terms associated with it. The abbreviation initially stood for stereolithography, a common additive manufacturing technique. But since STL files are used for other processes within additive manufacturing, it has been re-associated with two other terms. “Standard triangle language” refers to the surface of an object being broken into a series of triangles. And “standard tesselation language” refers to the surface being made up of a series of shapes (or tiles) that do not overlap. None of these perfectly describe all of the potential use cases of the STL file, so most people in the field simply use the abbreviation – just like other file extensions.

## 1.2 Additive Manufacturing Processes

> [!sec]- Read 1.2
> By the end of this section, students will be able to:
>
> - Define seven standard AM processes.
>
> - Describe the similarities and differences between the seven processes.
>
> Additive manufacturing has matured into a diverse set of technologies all of which share an adding, or layer by layer, approach. While AM can be segmented into seven broad categories, innovation is occurring so rapidly that hybrids and combinations of AM processes are frequently being brought to market.
>
> ![[c176-006.webp|585]]
>
> Any AM process can be described with just three questions: How is the layer created? How is the energy applied? How is the material applied? If you can describe the process with this simplified view of AM, you can easily move to the next layer of detail.
>
> With the simplified view in mind, the seven broad methods employed in AM are:
>
> **Binder Jetting** – A manufacturing process in which a liquid bonding agent is selectively deposited to join powder materials.
>
> Layer – The layer is made by spreading powder across a bed and stepwise lowering the bed defined by the slice thickness.
>
> Energy – Two forms of energy are used: print ejectant which is deployed through a print head and contains a polymer adhesive to bind the particles together. Thermal energy is used to cure the adhesive in subsequent steps. In metals, a sintering or infiltration step is required.
>
> Material – The materials used must be in powder form but may be metal, ceramic or polymer.
>
> **Directed Energy Deposition** – A family of processes in which focused energy is used to fuse materials as they are being deposited.
>
> Layer – The layer is made by depositing one or more beads onto a substrate, which could be an existing part, with new deposits building either beside or on top of the previous beads.
>
> Energy – Two forms of energy are used: Thermal energy is used to melt the material in a fusion DED process akin to traditional welding. In a solid state DED process, kinetic energy accelerates powder particles to a high velocity splatting them into the previous layer, creating a solid state metallurgical bond.
>
> Material – The materials used may be in powder or wire form and are predominantly metal.
>
> **Material Extrusion** – A process in which material is heated and delivered precisely through a nozzle or an orifice.
>
> Layer – The layer is made by layering new deposits over the previous.
>
> Energy – Two forms of energy can be used: Heat is applied to cause the material to flow through the nozzle. This is true for all materials. For metals, a sintering step is required for bound particles but not for friction-based processes.
>
> Material – The materials used can be polymer and/or metal where the polymer is a filament and the metal is a particulate bound in the filament. The metal may also be a wire or particulate in the friction-based version.
>
> **Material Jetting** – A process that selectively deposits droplets of build material through a print head.
>
> Layer – The layer is made by selectively and precisely depositing the material in a desired location in an X-Y manner and then stepping is defined by the slice thickness.
>
> Energy – Two forms of energy are used. Print ejectant is deployed through a print head and contains a fluid to deliver the target material. Thermal energy is used to cure the deposit. In metals, a sintering step is also required.
>
> Material – The materials used can be polymer, metal or ceramic in solution with a liquid delivery agent.
>
> **Powder Bed Fusion** – A process in which thermal energy selectively fuses regions of a bed or build area made of powder particles.
>
> Layer – The layer is made by spreading powder across a bed and stepwise lowering the bed as defined by the slice thickness.
>
> Energy – A beam of energy is used to fuse the particles together which could be a laser or an electron beam.
>
> Material – The materials used must be in powder form but may be metal, ceramic or polymer.
>
> **Sheet lamination** - An additive manufacturing process in which sheets of material are bonded to form an object
>
> Layer – The layer is created by joining sheets of a material.
>
> Energy – Flexible: ranges from a bonding agent to welding techniques like ultrasonics.
>
> Material – Sheets of polymer, metal, paper & fibers
>
> **Vat Photopolymerization** - An additive manufacturing process in which liquid photopolymer in a vat is selectively cured by light-activated polymerization
>
> Layer – The layer is created where the energy intersects the material to create the shape in a step wise fashion.
>
> Energy – Focused energy in the form of a laser or focused light.
>
> ![[c176-007.webp|348]]
>
> By the end of this section, students will be able to:
>
> - Describe a maturity model for AM adoption.
>
> - Understand the technological and people requirements for AM adoption.
>
> The AM Maturity Model, used throughout the book, is a way to approach marrying the product requirements to the skills and knowledge of AM. The Barnes Global Advisors (TBGA) pioneered the use of a maturity model to describe an approach to adopting AM throughout a product or design lifecycle. The scenarios on the Y axis describe increasing product or design complexity and therefore increasing product requirements. The X axis contemplates the necessary learning to be able to deploy, make, or manufacture a part to meet the requirements.
>
> It is normal for one to see the culmination of an organization’s efforts in AM and want to replicate that success. Often, this success was built on years of development and trial and error. Jumping straight into making complex parts (e.g. Level 4) requires the highest level of skill and training. This is analogous to running a marathon. A runner trains extensively to be prepared to finish a marathon race. Without training, you introduce a high risk which could include injury or worse.
>
> The AM Maturity Model contemplates both direct and indirect use of AM. At the lower levels, the indirect methods include prototypes (Level 0) and tooling (Level 1). In these efforts, AM is being deployed to support some other goal, but the AM part is not the part to be put in service. Prototyping and tooling are great places to begin an organization’s journey in AM because of the reduced requirements.
>
> In the direct use of AM, the part made by AM is intended to go into service. This begins with replacing a legacy part with a part made by AM (Level 2) and is typically very restrictive from a design flexibility standpoint. Progressing to Level 3, the ability for AM to integrate complexity comes into play as several parts are unitized into a single assembly or part. At Level 4, the organization’s design, materials, people, and equipment knowledge is so extensive they can make a part with unrivaled performance that is not only complex and unitized but also is multi-functional. Perhaps it is a structural part that carries a load but also serves to exchange heat or employ a sensor.
>
> #### Level 0
>
> Prototypes for product development or system testing describes parts made at this level. We may be interested in form, fit or function but not all three. Making pieces for product development assist us in visualizing how the product could be used, for example. In other scenarios, AM pieces are made as stand ins for limited duration testing. Level 0 is a great place to gain experience initially, because the requirements are often not as tough, the risk is lower, and the learning opportunity is greater. At this level, it is expected you will start to explore the types of AM equipment and materials but neither may be critical to success.
>
> #### Level 1
>
> As we continue the path of indirect parts, Level 1 use of AM is oriented at making tools or fixtures which are assistive in manufacturing or assembly of the final system. Making tooling has been a successful path for many organizations to reduce the cost of manufacturing for legacy processes that can have expensive or lengthy lead times for tooling, such as casting or reinforced polymer composites. The exploration of the machine type and mode narrows, and materials selection is more critical. In addition, traceability and/or configuration control increase in importance. You will also find that other entities like supply chain players become stakeholders in the outcome. Lastly, design thinking and AM thinking is starting to mature, as there is now more experience manufacturing components and using different types of machines.
>
> #### Level 2
>
> Now we begin the journey into direct application of AM, as these parts will enter service. At Level 2, the parts look very much like they did with legacy manufacturing methods. This could be due to many reasons such as AM being used to support spare parts, obsolescence or a very restrictive design space where the ability to make changes are minimal. There could be larger objectives to achieve, such as simply reducing risk by employing a new manufacturing method and seeing different materials performance. Whatever the reason, Level 2 presents a significant challenge, because the designer has little room to maneuver and the design was likely optimized for a different process. Later, we will describe the restrictive and opportunistic design space with modify for AM (MfAM) and design for AM (DfAM), but at Level 2, MfAM skills are more dominant than DfAM.
>
> The broader organization will become more involved in Level 2 as you will have to build a strategy for AM adoption and assess things like the supply chain as you are using a new technology, likely with new vendors, and/or new suppliers of materials or feedstock. Inspection, material specifications, process specifications and design allowables may also be important considerations to support manufacturing. The supply chain implications are discussed in more depth in Chapter 8 The Business of Additive Manufacturing.
>
> #### Level 3
>
> At this level, the AM skills are becoming more critical. As parts are being consolidated and joints or interfaces are being eliminated, likely a structural efficiency benefit is being sought. This efficiency will give rise to weight savings or better performance and endurance.
>
> Financially, the AM part will likely have fewer manufacturing steps and decreased assembly time, thus collapsing the Bill of Material (BOM), drawing count, vendors and touch labor to assemble.
>
> DfAM skills are now quite high, and you will understand that you may now have to start making design considerations for the additive manufacturing process. For example, if you redesign the part and make it too light, other considerations will come into play.
>
> The organization will continue to lean in to support the design and manufacture; computers and algorithms can mathematically design and optimize, but they have no consideration for practical aspects, such as a part’s surrounding environment. MfAM is still very relevant when it comes time to print the part successfully or meet the final part dimensional requirements by adding stock during printing, for example, to be able to machine to final tolerances.
>
> #### Level 4
>
> At this Level, a part can only be made economically through use of AM. There are less examples of Level 4 parts today due to the merging of the need for world class DfAM, supply chain support, marketing awareness and general management support to acknowledge the need to integrate organizational awareness. The Level 4 part will have unrivaled performance and will likely impact the system it sits within, thus driving the need for organization wide AM awareness. There will be a need to fully appreciate the system level tradeoffs in design for additive manufacturing. 1.4 Reasons for Using AM Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Enumerate common reasons for using additive manufacturing.
>
> - Describe the requirements for choosing an AM process.
>
> - Enumerate industries where AM is in common use.
>
> There are numerous reasons that people and organizations employ AM. Typically, we refer to the Project Management Triple Constraint of Schedule, Scope (or Performance) and Cost as the fundamental considerations. Digging further into the trinity, there are many sub-elements to consider.
>
> **Schedule** – Reducing production time or working inventory, compressing test or product development cycles, printing tools versus legacy means. Scope – Improving system and/or part performance through complexity or part count reduction, added functionality, improving durability, reducing CO2 emissions. Cost – Reducing cost of parts by improving assembly time and/or repeatability, reducing and/or expediting tooling time, design for AM improvements in part cost, reducing the number of parts that need to be produced, reducing the touch labor and processes in assembly, reducing cost to produce generally, and increasing revenue through enhanced performance.
>
> To expand the Triple Constraints further, let’s explore some additional characteristics of AM design:
>
> ![[c176-008.webp|585]]
>
> **Table 1.1 Why Use Additive Manufacturing?** Additive manufacturing fulfills many business, product, and project goals.
>
> **Speed** Additive manufacturing improves time to market. AM provides a fast track from concept to production where complex objects can be manufactured in a single process step. Innovations are designed, developed and tested more rapidly, eliminating the need for expensive and time-consuming prototype fabrication.
>
> **Cost** Inevitably, designers and engineers learn that taking weight out of a part leads to faster printing or faster build times. With traditional machining, more time on the mill often means lighter parts, but it costs more because of the time it takes to produce the part. With additive manufacturing, as we are adding material in a layer wise fashion, we think about weight and cost differently.
>
> **Complexity** This simply means that, with AM, parts can be designed with more complexity than before. As with all things, however, there are limitations. These parts can more closely follow a load path and, therefore, be lighter or more efficient in carrying load or stiffness.
>
> **Design** Sometimes this means adding design details in the form of functional features like cooling channels for tooling. Complex passages can be utilized, because there is no drilling required; therefore, you can manage the critical things like turbulent flow and pressure drops. This can lead to performance advantages when truly optimized. Other performance advantages allow the designer to include features that would otherwise have to be added in a secondary operation.
>
> **Durability** The durability of parts can be enhanced primarily through elimination of mating parts or surfaces. Elimination of weldments, brazes, fasteners, etc. create structural inefficiency. Unitization, or the combination of multiple parts via AM, is more efficient and therefore more durable. Increasing durability is also possible through local or bulk additions of new material. Repairing, locally supporting, or adding material has the benefit of making parts that may come in contact with other parts more durable. In some cases, the ability to add material to a specific location efficiently will improve the longevity of the part.
>
> **Light Weighting** The ability to make parts lighter than their legacy designs is one of the most exciting elements for engineers when first introduced to AM. Because we are adding material layer by layer, we can achieve lightweight structures. Conventional manufacturing is largely subtractive, meaning it continues to add cost the more we remove material. In AM, you don’t pay for material that you don’t add.
>
> **Social** AM has benefits to society and the environment. Using less material and fewer operations reduces energy consumption, transportation, and logistics costs which have a direct benefit on the environment primarily through the reduction of CO2 emissions.
>
> #### AM Process Selection
>
> How does an individual or an organization decide on which AM process or processes to use? It will always be a question of commercial and technical requirements. Commercially, we are interested in things like the annual demand or throughput of parts, cost versus the legacy manufacturing method, lead time, supply chain maturity and risk. Technically, the overall size of the part, the detail resolution, the material, part performance, inspection needs, and surface finish factor into which AM process is suitable.
>
> The combination of technical and commercial requirements creates a picture of what has to be true to deploy AM as a method. In one instance it may be as simple as we need a specific material and there are only one or two methods that use that material. In others, the overall size of the part will dictate the process selection. It could be that manufacturing speed and delivery of parts is a key driver as AM processes today still seem quite slow compared to their legacy manufacturing counterparts.
>
> ![[c176-009.webp|584]]
>
> #### AM is Interdisciplinary
>
> Just as AM process selection requires input from multiple groups within an organization, it is imperative that an AM project is also staffed with an appropriate skills mix. AM encompasses multiple fields of materials ranging from polymers to metals and ceramics. Manufacturing specialists will be interested in feedstock and process sensitivities. Design engineers have a newfound sense of freedom to design for complexity, but they need to consider which AM process is going to be used and the associated tradeoffs.
>
> The technical community needs to be engaged early and working with manufacturing, supply chain, and program management which ultimately calls on the leadership to create an environment where the organization can be successful with AM. If all the parties mentioned are not present at some point, the risk of the AM project becomes higher. In Chapter 8 The Business of Additive Manufacturing, we further reflect on the organizational knowledge required for successful AM adoption.
>
> #### AM in Use Today
>
> AM found early adopters in the Aerospace, Medical and Defense industries. These sectors are distinct as they have a high mix and low volume of parts, meaning they make a low number of a lot of different parts. Tooling is particularly uneconomical for this scenario because the tooling amortization becomes a significant component of the per part cost, but often hard to avoid.
>
> The luxury goods and jewelry sectors learned that personalization brought with it a price premium and so have taken AM into the mainstream. Similarly, dental applications are small and bespoke creating a natural fit. Energy sectors have been researching AM for years as they share some similar characteristics to aerospace and in some cases even similar materials. High value, low part quantities drive the Energy sector to avoid tooling solutions when possible.
>
> ![[c176-010.webp|540]]
>
> Most recently, automotive and heavy transportation have found successful uses. In automotive several factors are converging and driving intense interest in AM:
>
> 1. Material substitution has matured and further light weighting now relies on re-design versus simply changing to aluminum from steel, for example. 2. Electrification of cars needs lighter structures due to the mass of the batteries and electric motors. 3. Performance and customization have shown to be a profitable segment using AM to make specialized components for higher end cars, like Formula 1.
>
> All these industries are exploring the ability to create digital warehouses wherever possible to avoid keeping and paying for inventories of costly spare parts some of which may also be facing issues with obsolescence.
>
> ![[c176-011.webp|46]]

## Summary

> [!sec]- Read Summary
> AM is akin to a family of children where each child is a different age and they are not all maturing at the same rate but eventually, they will become strong contributors to society. It is important to keep this kinetic mindset as you progress through the different chapters of the book. Here are four Ds to remember to prepare you for all the new AM technologies and improvements.
>
> - Disruptive – AM doesn’t work like previous methods of manufacturing. It is additive by inception which requires different conceptual thinking and design rules.
>
> - Diverse – AM is a family of technologies but if you learn the Simplified View of AM: Layer, Energy and Material, you can likely describe any process.
>
> - Deployed – How an organization deploys AM is important. The TBGA AM Maturity Model provides a conceptual roadmap to build skills and grow the organizational knowledge to successfully adopt AM.
>
> - Developing – Along with the how you deploy AM, the 4 Building Blocks create a successful construct to reduce risk and friction within an organization as AM is inherently interdisciplinary. Review Questions
>
> **1** . The Four Building Blocks of AM are: a. Layer formation, Energy, Materials and Printers b. Machines, Materials, Digital, People c. Machines, Materials, DfAM, Innovation d. 3D printers, materials, design, people
>
> **2** . When referring to Machines within the Four Building Blocks, we refer to the 3D printers a. True b. False
>
> **3** . AM thinking is a key element of which Building Block? a. Machines b. Materials c. Digital d. People
>
> **4** . True or False, polymers have been used in AM longer than metals and are more mature a. True b. False
>
> **5** . Which statement is most correct? a. All of the AM processes that can be invented, have been b. AM is limited to non critical applications and consumer goods c. Management and the organization of people is essential to be successful in AM d. DfAM is another term for lattice structures and designs that cannot be made conventionally
>
> **6** . The best time to start thinking about using AM is a. At the concept stage b. To make spare parts c. When all other good options have been exhausted d. With a big budget
>
> **7** . The 3 dimensional data to make a 3D printed part comes from a. Computer Aided Design (CAD) files b. 3D scanner c. MRI or CT scans d. All of the above
>
> **8** . Which of these statements is most true about the STL file format? a. It can only describe the surface geometry of a 3 dimensional object b. It is in metric units c. It is used by the designer to designate features like color and material d. It is interchangeable with CAD
>
> ![[c176-012.webp|46]]
>
> **9** . Which of these statements is applicable to the build file? a. It can be a single part or multiple parts b. Controlling the build file is important to ensure consistent results c. It is similar to a manufacturing drawing d. All of these statements are applicable
>
> **10** . Which is not a component of the Digital Workflow? a. 3D model b. Copy/Paste of CAD for management briefings c. DfAM d. The Build file
>
> **11** . Which is the least commonality of all AM processes? a. A layer by layer approach b. Use of powders c. They can be described with describing the layer, energy and material d. Starting at the design concept phase
>
> **12** . Which is not a question used to define any AM process? a. How is the layer created? b. How is the energy applied?
>
> c. How is the DfAM applied? d. How is the material applied?
>
> **13** . The material in Binder Jetting is applied by which statement? a. As a glue via the print head b. As a powder in a bed c. As a wire or filament d. As a sheet
>
> **14** . The material in Directed Energy Deposition is applied by which statement? a. As a sheet b. As a powder in a bed c. As a wire or filament d. As a powder or filament
>
> **15** . This statement is true of which AM process? The layer is created by spreading a layer of powder in a bed. a. Powder Bed Fusion b. Binder Jetting c. Material Jetting d. A and B
>
> **16** . Which AM process is least compatible with metals? a. Vat Photopolymerization b. Material Extrusion c. Binder Jetting d. Material Jetting
>
> **17** . The AM Maturity Model describes an approach to match product requirements and the skills needed to meet them in what way?
>
> a. Go for the biggest return on investment b. Print any part, any time, anywhere c. A risk adjusted path to spend money d. A risk adjusted path for learning as product requirements get tougher
>
> ![[c176-013.webp|46]]
>
> **18** . In which of the following processes would you expect to find a high-energy laser? a. A Directed Energy Deposition system using 100% titanium wire b. A Binder Jet system with 98% steel powder and 2% plastic c. A Material Extrusion system with 60% steel powder and 40% plastic
>
> **19** . Which of the following is an example of a Level 2 design? a. A clip made via Material Extrusion to test a new design of a prosthetic leg b. Spare parts for a railroad car that are out of production c. A fully designed for AM hydraulic manifold that has a reduced part count d. A rocket nozzle that has internal passages to cool and reduced part count which improve performance
>
> **20** . Which statement is most true when considering the TBGA AM Maturity Model? a. Contemplating the use of both directly manufactured parts as well as tooling to make parts b. Mimicking a current part is a good example of a Level 4 design c. Level 4 is where the most value is and the where efforts should begin d. It is methodology for an organization to match its product requirements to its competitors
>
> **21** . The Project Management Triple Constraint is a. Schedule, Scope and Labor b. Cost, Scope and Value c. Schedule, Scope and Cost d. Performance, Schedule and Budget
>
> **22** . Which was not discussed as a use case for employing AM? a. Speed – AM improves time to market b. Complexity – Design freedoms allow for complex designs c. Durability – Consolidating parts eliminates joints d. Cost – Use AM to apply pressure on current vendors
>
> **23** . True or False: When choosing an AM process, only technical requirements are used. a. True b. False
>
> **24** . Which of the following is not a good example as an important consideration on how to choose an AM process? a. The surface finish attainable b. The part must be made from Ti 6Al4V c. The company owns a Powder Bed Fusion machine d. The annual demand is 865 parts a year
>
> **25** . Of the AM process types discussed, which of the following is the best list of those that use powder in any way as a feedstock?
>
> a. Powder Bed Fusion, Binder Jet Processing, Directed Energy Deposition, Material Extrusion, Material Jetting b. Powder Bed Fusion, Binder Jet Processing, Directed Energy Deposition, Material Extrusion, Vat
>
> Photopolymerization c. Powder Bed Fusion, Binder Jet Processing, Directed Energy Deposition d. Powder Bed Fusion, Binder Jet Processing, Directed Energy Deposition, Material Extrusion, Vat
>
> Photopolymerization, Material Jetting, Sheet Lamination
>
> **26** . Materials Engineers are important team players in AM because they can contribute to which of the following? a. Assessing the impact of property anisotropy, or if printed parts will exhibit different properties in the build or vertical direction b. Applying materials science as to whether a polymer material can be used in Material Extrusion c. Assessing the necessity of post build processing to meet requirements d. All of the above
>
> **27** . Design Engineers are an important AM team player as they contribute to which of the following? a. Cost through minimizing print time with efficient designs b. Cost by taking into account post processing up front c. Cost and performance by optimizing build file d. All of the above
>
> ![[c176-014.webp|46]]
>
> **28** . What differentiates Material Extrusion from the other AM processes? a. Can be plastic or metallic b. The material is deposited through layers in the X and Y direction c. The material is extruded through a nozzle, die, or orifice d. All of the above
>
> **29** . Which is a true statement? a. All AM processes are about the same level of maturity b. There is one AM process that will ultimately be chosen as the best c. AM is dynamic and growing rapidly d. AM will replace most of manufacturing in the next 20 years

## Discussion Questions

> [!sec]- Read Discussion Questions
> **30** . What is the primary distinction between 3D printing and Additive Manufacturing? Key Terms
>
> #### 1.1 The Components and Processes of of Additive Manufacturing
>
> #### 1.2 Additive Manufacturing Processes
>
> Binder Jetting, Material Extrusion, Directed Energy Deposition, Material Jetting, Powder Bed Fusion, Sheet Lamination, Vat Photopolymerization

> [!pagefoot]
> [[176 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
