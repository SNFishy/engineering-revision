---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 180
page: "source"
field: "mfg"
title: "180 Certification"
pdf_pages: [101, 114]
tags: ["oc/ch180", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 180"]]})
```

> [!tabs]
> **Source** [[180 Simple Notes|Simple]] [[180 Trainers|Trainers]] [[180 Derivations|Derivs]] [[180 Flashcards|Flashcards]] [[180 Practice Questions|Questions]] [[180 Exam Paper|Paper]] [[180 Definitions|Defs]] [[180 Equations|Eqns]] [[179 Source Notes|◀ 179]] [[181 Source Notes|181 ▶]]

# 180 · Certification

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 180, "strip": true})
```

> [!hero] Chapter 180 · Source Notes
> Verbatim text of OpenStax, *Additive Manufacturing Essentials*. CC BY 4.0. Access for free at openstax.org. Book pages 101–114 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 180, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 180})
```

> [!toc]- Contents · 4 sections
> [[#Introduction|Introduction]] [[#Chapter Outline|Chapter Outline]] [[#Summary|Summary]] [[#Key Terms|Key Terms]]

## Introduction

> [!sec]- Read Introduction
> ![[c180-001.webp|720]]

## Chapter Outline

> [!sec]- Read Chapter Outline
> 5.1 Certification 5.2 Nondestructive Testing (NDT)
>
> ![[c180-002.webp|153]]
>
> The topics of Certification and Qualification feature prominently in the future of Additive Manufacturing (AM). This is because AM is being developed in a wide range of industries to produce products with superior performance (weight, efficiency, cost, etc.), with the same reliability that conventional manufacturing has delivered for their customers. While the many regulatory bodies and certifying agencies have very detailed definitions unique to their field, in their simplest form the two terms are:
>
> - Certification – component meets design intent and is fit for service in a system
>
> - Qualification – the entire manufacturing process meets design intent, including the supplier, machine, and processing
>
> Certification and qualification are not unique to highly regulated industries such as aerospace and medical. Because of the severe consequences of unanticipated failure, these industries have some of the most codified requirements. At the same time, not every industry, production process, or development team may refer to the terms separately or require every step in the processes. For example, if a part is being made as a model only, or is being developed as a proof of concept, it may require very specific (or limited) certification and qualification. In this chapter, we will discuss certification in terms of AM, and how it applies over the full range of applications from both safety-critical to those that are relatively mundane. Since part and system certification methods can be very industry-specific, it will be covered in general terms, along with common types of certifications (material, part, operator, etc.). We will cover qualification in the next chapter. 5.1 Certification Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Discuss the range of product certifications.
>
> - Apply how certification impacts on the design, manufacturing, and use of additively manufactured components.
>
> - Describe the importance of material, part, and operator certifications.
>
> - Differentiate between average material properties and design values.
>
> Certification is the act of saying (certifying) that a product meets the requirements it was produced against. Certification can cover a wide range of products in an industry, from something as complex as an airplane, to something as simple as the raw material used to produce a part in that airplane. In this section, we will discuss the full range of certifications that would be encountered in the production and delivery of an additively manufactured part.
>
> The typical certification process starts before manufacture, when the user/customer/regulator states the requirements that the system must meet. In the case of a military aircraft, the user, customer, and regulator are the same, that being a country’s air force. In the case of a civilian aircraft, they are different, where the user and customer are the same (airline) but the regulator is an airworthiness authority (FAA, EASA, etc.). In the case of a medical device, such as a hip implant, the user is the patient, the customer is the hospital, and the regulator is a medical agency (Food and Drug Administration, Public Health Division). In non-regulated industries, it can be even more complicated.
>
> Two more examples follow:
>
> - In the offshore oil and gas industry, the oil company is the user, an oilfield equipment company is the customer, and a third-party is the reviewer, such as Lloyd’s of London.
>
> - In the case of an automobile company, while various government agencies have regulations regarding emissions, safety, and other aspects that provide basic requirements, the customer is the person who buys the car, and the head of marketing for the auto company essentially sets the system requirements to be something they can sell at sufficient profit.
>
> It is typically the job of the chief engineer to integrate the different requirements into a successful design. In the case of civilian aircraft, it needs to be safe to meet the regulator’s requirements, while also being efficient, reliable, and comfortable, to meet the airline’s requirements. In the case of automotive, the car needs to be efficient, comfortable, safe, and reliable, especially when one considers the cost of recalling and repairing a million vehicles.
>
> Once the overall system requirements are defined, it is then necessary to determine the requirements for the subsystem, followed by the individual components. This includes criticality (impact if the part fails), envelope, and reliability. With requirements established, components are then designed and analyzed. This marks the end of product definition and is followed by construction (building of parts and assemblies). The final phase is testing to verify that the part/subsystem/system meets requirements. This begins with part qualification, followed by sub-system testing, and finally system certification. In the case of system certification for civilian aircraft, this can include hundreds of flight tests, full-scale static and fatigue testing of the airframe, stand testing of the engine, along with analyses and simulations.
>
> Another aspect of certification that is especially applicable to a new manufacturing technology such as AM is known as a building block approach. When introducing a new material, manufacturing process, or both for either a new or existing system, development and certification proceeds in a series of building blocks, starting at the bottom in the following order:
>
> 1. Selecting the material and process combinations that have the most promise to meet requirements 2. Developing those materials and/or processes to lock them down and stabilize them 3. Determining the design values 4. Performing structural tests starting with small elements and joints, and moving to subcomponents 5. Performing final component and system tests for qualification and certification
>
> ![[c180-003.webp|562]]
>
> #### System-level Certification
>
> As the highest level of certification, system certification is the farthest removed from the manufacture of an AM part. As mentioned above, a large part of certification has to do with system tests (flight tests in the case of an aircraft, crash tests for automobiles), full-scale structural tests, subsystem tests, simulations, and software testing. When the AM part is either carrying load or necessary to operate, a test of the system or subsystem is necessary for system level certification. However, many parts in a system may not be fully loaded in a certification test.
>
> Let’s use an example: A bracket that attaches the overhead bins in an aircraft. The brackets are required to not fail and drop luggage on the passengers if the aircraft undergoes a hard landing. Because of the difficulty and risk entailed to correctly perform a test that fully simulates a hard landing, that part of the certification is done by analysis. That is to say, the calculations related to the design, loads, and material properties are analyzed to show compliance with the requirements.
>
> In the case of an AM part used in the overhead bins, we are concerned with analyzing two aspects: 1) the design of the part itself and how it attaches to the surrounding structure, and 2) the strength of the AM material comprising the part. Because one of the benefits of AM is the ability to design parts of new, and more efficient geometries, additional structural analysis and verification may be necessary. This may require subsystem tests in a lab on the part of the overhead bin attachment hardware that includes the AM part. The part would be tested to a load greater than would be encountered in such a crash landing. The other way in which the use of AM is involved in certification is the determination of the strength of the actual material of which the AM part is made, and how consistent those properties are. This will be discussed in a later section.
>
> #### Part Certification
>
> Unlike system certification, that may only happen a few times in the lifecycle of a product family (airplane type in the example above), part certifications happen hundreds, or even thousands of times, in a single year for a product. This certification, which is common across many industries and manufacturing processes, entails the manufacturer of a part or a subsystem certifying that the part or subsystem being delivered meets its technical requirements. In the case of an AM part shipped from the part maker to the system builder, a document known as a Certificate of Conformance is either provided with the hardware or delivered electronically to the system builder. This Certificate of Conformance states that the manufacture is not only certifying that the part meets dimensional requirements, but that it was manufactured in accordance with the appropriate process, using the appropriate feedstock, and has passed all other inspections, such as metallurgical, mechanical property, nondestructive testing, hardness, and any other requirements.
>
> #### Operator Certification
>
> Another type of certification that takes place in AM is the certification of the operators of equipment. This is also not unique to AM, as many critical processes, such as welding, heat treatment, and composite part fabrication require certified operators. Operator certification usually requires a certain amount of classroom and on-the-job training, along with demonstrations of proficiency, such as written and practical (on-machine) examinations. Once an operator has demonstrated the necessary level of proficiency, they are then certified as operators, and allowed to produce production hardware on their own. These certifications are often tracked in a company’s manufacturing resource planning (MRP) systems, that will only allow a certified operator to either initiate or electronically sign off a manufacturing operation.
>
> #### Material Certification
>
> The final level of certification relevant to AM is Material Certification. This has to do with ensuring that the feedstocks used to make the parts (liquids, powders, wires, foils) conform to the relevant specifications. Like part certifications, the Certificate of Conformance, which is a document certified by a competent authority that the supplied good or service meets the specifications, may be provided with the feedstock or delivered electronically. In some cases, they may just list the specification or specifications the feedstock conforms to, and in other cases, contain the actual test values and comparison with the specification values. While material is often certified to a public specification, such as an ASTM, SAE Aerospace Material Specification (AMS), or Military Specification, in the case of AM, many Original Equipment Manufacturers (OEMs, e.g. General Electric, Airbus, Toyota, Wabtec, Stryker) have their own proprietary specifications. In this case, a single lot of material may be certified to multiple specifications
>
> #### Development of Design Values
>
> Key to certifying a system made from engineered materials is knowing the properties of those materials. If the stiffnesses of the materials are not known, then one cannot be confident of the load paths or the stresses in the parts. If the strength properties of the materials are not known, one cannot be confident that the parts will be able to withstand the loads or stresses they are subjected to. If the thermal properties of the materials are not known, one cannot be confident of the operating temperature of that part and the surrounding parts, and their ability to withstand the temperatures without static, fatigue, creep, or excessive oxidation failure. Thus, in order to certify a system, it is necessary to know with confidence the properties of the materials that the parts are made from.
>
> This knowledge of properties includes the following:
>
> 1. Knowing the strength that a significant amount of the population of a material will have 2. Knowing the physical properties of a material 3. Understanding the relationships between material composition, processing, and strength 4. Knowing the impact of environmental conditions on the material properties
>
> The first of these often requires the development of what might be called “minimum” properties. They are minimum properties because it is a statistical characterization describing what can be expected to be achieve a very high percentage of the time, so therefore the process should always be able to deliver higher properties ensuring the part’s success. One can imagine that if a design used median properties, it could be expected that as much as half of the parts used would have insufficient strength to meet service needs. In most industries, that would be considered a deficient design, and the system would not be certified. Therefore, many industries use minimum material properties in determining a design. Because knowing the true minimum properties of a material would require testing all of it, industries have developed methodologies for determining the minimum properties used for design.
>
> One of the most widely used methods is the aerospace industry standard known as Metallic Materials Properties Development and Standardization (MMPDS), currently in its 14th version. The methods used in this standard have been developed over several decades with participation by the global aerospace industry and its regulators. It contains a chapter of over 200 pages that lays out the methodology, requirements, and the means of presenting the data. The types of Design Mechanical and Physical properties published in this are listed below.
>
> - A-Basis Values – This is the value that 99% of the material will be stronger than with 95% confidence
>
> - B-Basis Values – This is the value that 90% of the material will be stronger than with 90% confidence
>
> - S-Basis Values – This is the minimum value that a specification will allow but does not have the statistical basis of A- Basis or B-Basis values
>
> The criticality of the part will often determine the need for A-Basis, B-Basis, or S-Basis values. Because there are no published design properties for AM metals in MMPDS, we will use examples from wrought metals to illustrate these properties. The figure below contains the table of properties for 2024-T351 aluminum alloy plate, made to the Society of Automotive Engineering (SAE) Aerospace Material Specification (AMS) 4050.
>
> ![[c180-004.webp|577]]
>
> The MMPDS table contains values for the following:
>
> - Tensile (Ftu)
>
> - Yield Tensile (Fty)
>
> - Compression Yield (Fcy)
>
> - Shear Ultimate (Fsu)
>
> - Bearing Ultimate (Fbu)
>
> - Bearing Yield (Fby)
>
> Note that the properties are different for different directions, illustrating that the specific material, like most engineered materials, is anisotropic. It also has S-basis values for elongation. Finally note that the physical properties (moduli, Poisson’s ratio, density, heat capacity, thermal conductivity, and thermal expansion) provided are not minimum properties, but averages. This is because unlike strength properties, where bigger is better, and having a statistically derived minimum value provides design confidence; higher or lower physical properties may not be any better, hence the use of average properties. Note that in some very specialized applications, it may be necessary to have statistically based physical properties.
>
> There are different sets of columns for different thicknesses. In the case of wrought aluminum alloy plate made to industry standards, there is an inverse relationship between strength and thickness. Additionally, these properties are achieved in material that has received this specific thermo-mechanical treatment (solution annealed, quenched, stretched, and overaged). In the case of a developing technology like AM, the understanding of these variables is a work in progress.
>
> While the over 200 pages in MMPDS lays out the methodology, requirements, and the means of presenting the data is well established for wrought materials, the methods for AM materials still being developed. One of the primary questions for AM is establishing the range of part geometries and processing parameters to include in a data set for determining the design values. Until such methods are standardized and validated, design authorities are independently developing methods. Depending on the circumstances, different approaches are being used, examples of which are below.
>
> - Part Specific Design Values – This entails building a large number of the same part, excising test coupons from them, and deriving the properties based on the test results and applying the proper statistics.
>
> - Part Family Design Values – This can be developed from the start or can be an extension of Part Specific Design Values, and entails building replicates of a number of parts that are closely related in terms of geometry and processing parameters, and deriving the properties based on the test results and statistics. If done as an extension of Part Specific Design Values, it would usually involve building and testing parts similar to the original one and verifying consistency of properties.
>
> - Feature Based Design Values – This is very much like those shown earlier for 2024-T351 plate (thickness). The key challenge in developing these for AM is determining if there is any good relationship with features exist, and how to demonstrate that. Would the appropriate ones be feature thickness, overall cross-sectional area, layer thickness, or some much more arcane definition? Additionally, the appropriate feature for one material or process may not be appropriate for another one.
>
> Recall the property list above. Item four, knowing the impact of environmental conditions on the material properties, means that it is also necessary to understand environmental effects on material properties. For example, temperature has an effect on materials, such as impacting the temperature on tensile strength. So, if an AM part is to be used in elevated temperature conditions, it will be necessary to have an understanding of these effects. MMPDS may also include data tables or graphs/curves pertaining to environmental impacts such as temperature.
>
> Depending on the application, it may also be necessary to understand the performance of a material under cyclic loading (fatigue) conditions. S-N curves show fatigue values, and can be applied to a variety of material applications, such as a notched or unnotched item. In the case of fatigue (sometimes referred to as durability), the wide scatter often makes it difficult or impossible to determine a statistically based minimum value. In that case, an average curve may be developed and used for analysis, but the certification requirements may require that the part be designed to last many (2 or more) lifetimes than predicted. Depending on the fatigue environment encountered, it may be necessary to develop a unique curve for that ratio.
>
> In some critical applications (safety-of-flight aircraft parts, pressure vessels, underwater oil valves), it is also necessary to know the damage tolerance of a material. This requires knowing how quickly a crack will grow, and how long it can be before catastrophic failure occurs. These are based on properties known as crack growth resistance and fracture toughness. These properties (usually a minimum for toughness, and average values for crack growth), along with the assumptions of an initial crack size, which is related to the NDT methods used and the service environment; need to be known with some confidence to certify a system that has damage tolerance requirements.
>
> While most of the properties of interest are mechanical and physical properties, in some cases, product-specific properties are required. Examples of these are:
>
> - Flame, smoke, and toxicity for materials used in aircraft cabins and passenger rail cars to prevent small fires from killing the passengers or preventing them from escaping.
>
> - Chemical-specific corrosion properties in chemical plants.
>
> - Ignition temperatures in automotive braking systems. 5.2 Nondestructive Testing (NDT) Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Describe basic nondestructive testing (NDT) technologies.
>
> - Describe process control, process monitoring, and in-situ NDT.
>
> - Understand how NDT methods relate to certification and qualification.
>
> - Understand nondestructive testing methods and how they relate to certification.
>
> Most of the parts and materials used in the world are made using robust, repeatable processes with minimal postfabrication inspections. In industries where the consequences of failure can be high (aerospace, turbomachinery, nuclear, medical, oil and gas, high-value costly to replace automotive), parts are often subjected to nondestructive testing, which is process of inspecting components or assemblies for discontinuities, or differences in characteristics without destroying the serviceability of the parts, to see if they contain any defects that would cause failure while in service. Thus, the use of NDT to ensure freedom from defects that could cause in-service failure is integral to the certification of many systems.
>
> While more detailed definitions exist, for the purposes of this book, a defect is a discontinuity that may compromise the ability of a part to meet design intent. While it can be expected that the above industries will continue to use NDT for AM parts, the lack of long-term service history may cause other industries, such as automotive, to consider the use of NDT until manufacturing and service history provides the data needed to eliminate it. One unique aspect of AM is that since the parts are built in layers, the opportunity presents itself to inspect the part as it is built, known as In-Situ AM. Related to this is the ability to gather and analyze significant amounts of data while a part is being built, which provides unprecedented ability to perform Process Monitoring or Process Control while the part is being built.
>
> Post-build NDT, often referred to as conventional NDT, is divided into volumetric and surface methods. Volumetric methods look for discontinuities in the interior of a part or material, while surface methods look for discontinuities on the surface of a part. Each of these methods have their own attributes, with surface methods generally considered more critical. Surface discontinuities tend to have a greater impact on performance than subsurface ones due to higher stress concentrations and the potential for crevice corrosion. It can be imagined one day, that in-situ NDT of AM may address both volumetric and surface inspections. In the following paragraphs, each of the inspection technologies will be briefly described with relation to AM, followed by an example.
>
> #### Radiographic Inspection
>
> This original method of NDT is almost exclusively used for volumetric inspections and dates back to the days of Roentgen. It can be used for the full range of AM materials, and works by passing X-rays (although some systems use Gamma rays or neutrons) through a part and onto a detector. Cracks and pores are found because they have less matter to absorb the X-rays so more hit the detector. Inclusions (undesirable foreign material) are found because they either absorb more X-rays (higher density) or fewer X-rays (lower density). General practice is that when more X-rays hit the detector, the image is darker, and when fewer hit the detector, the image is brighter. It can be inferred that for a discontinuity to be detected, it must be oriented so that it has some thickness in the direction of the X-ray beam. This means that planar discontinuities, such as cracks, may be difficult to detect, unless one knows their preferred orientation.
>
> While photographic film was the preferred detector until the 1980s, more and more industries are now using digital detectors to capture the image. These offer significant benefits in terms of time, sensitivity, and ability to analyze the image. The most sophisticated, and expensive, radiographic method is known as computed tomography (CT). In this method, the part is rotated while being continually exposed to the X-rays and the detector continually collects the data. The data is then processed to generate a 3D reconstruction of the part. In addition to being used to detect and characterize discontinuities, CT can also generate a solid model for comparison with the actual design. This extra capability can be quite useful in AM to determine if a complex part with internal passages meets dimensional requirements where conventional metrology would not be able to inspect.
>
> For the purposes of this discussion, we will say the discontinuities of interest are pores, inclusions, and cracks. Additionally, it is necessary to know whether internal passages are the correct distance from the surface of the part. A series of radiographic shots, as shown below, could be used to look for pores and cracks, with a typical sensitivity being 2% of material thickness (thus if the part is 50mm thick, pores above 1mm across could be detected), and to provide some information on the cooling channels. The use of CT, however, would provide the ability to determine the actual geometry of the cooling channels and allow a digital comparison with the original model the part was built to. One aspect of AM where complexity can be a hindrance is in performing radiographic inspections. Parts with a large number for small features can have lots of noise around the edges of the features, making it difficult to interpret the radiographic results.
>
> ![[c180-005.webp|586]]
>
> #### Ultrasonic Inspection
>
> One version of ultrasonic inspection, called surface wave inspection, is used as a surface or near-surface inspection. This entails introducing a surface wave (called a Raleigh wave) into a part and then listening for it to reflect back off of a discontinuity. Because surface wave inspection is relatively rare in industry, and would be so for AM, we will focus on the use of ultrasonic as a volumetric inspection method. Ultrasonic inspection is effective in materials that transmit sound, such as metals and composites. It is less effective in porous ceramics, neat polymers, or elastomers. Volumetric ultrasonic inspection works much like sonar on a ship. A pulse, generally between 1MHz and 20MHz, is sent out from a transducer.
>
> 1. In the most common mode, called pulse-echo, the transducer, then listens for the pulse. If it reflects off an internal discontinuity, the size and location can then be inferred by looking at the signal. 2. Another approach, called pitch-catch, uses a second transducer that listens for the signal reflecting off of the discontinuity. This can be a benefit over the first for some geometries. 3. A third approach, called through-transmission, uses a second transducer that records the volume (amplitude) of the signal transmitted through the part.
>
> While the first is used in metals and composites, and the second mainly in metals (especially welds), throughtransmission is most commonly used for the inspection of composites. Inspection of flat shapes will use general service probes, while more complicated shapes may use customized probes other devices (called shoes) to introduce the sound into the part. The most complicated shapes often require building custom phased array ultrasonic probes, which contain an array of transducers specifically designed for the inspected geometry. All of these methods are best for finding discontinuities that are oriented perpendicular to the direction of sound. Thus, radiography (good at finding discontinuities parallel to the beam direction) and ultrasonic inspection can be very complimentary, which is why they are often used together in the inspection of welds.
>
> ![[c180-006.webp|580]]
>
> The primary challenges in performing ultrasonic inspection of AM parts are due to geometric complexity and surface roughness. Because the sound needs to be introduced into and received out of the part, the geometry needs to be relatively simple to allow both access for the transducer and the ability to have some area of contact. Additionally, a predictable back surface is needed. Finally, the wave needs room to propagate, so thin or narrow features are difficult to inspect. In conventional manufacturing, most ultrasonic inspections are performed on simple shapes, such as rectangular plates or round bars. The rough or irregular surfaces of many AM parts also make inspection difficult, as a smooth, consistent surface is needed to introduce the sound into the part.
>
> #### Eddy-Current Inspection
>
> Eddy-current inspection is primarily a surface inspection method, although discontinuities within 1mm of the surface can be detected with the correct set-up. Eddy-current uses an electromagnetic coil (generally between 10Hz and 4Mhz, depending on material and application) to induce eddy-currents in the part. Thus, only conductive materials can be inspected. The presence of a physical discontinuity will disturb the eddy-currents, which is picked up the test equipment. Eddy-current testing requires a reasonably smooth surface, so the rough surfaces of AM parts can be a significant hinderance. It can also be very labor-intensive. As a result, it is often relegated to inspecting small areas, where a production discontinuity or fatigue crack is suspected.
>
> #### Magnetic Particle Inspection
>
> Like Eddy-current, magnetic particle inspection can detect surface and near-surface (also up to ~1mm deep) discontinuities. A prerequisite for this inspection method is that the material in question be reasonably ferromagnetic (alloy steels or PH stainless steels). Magnetic particle inspection works by inducing a magnetic field in the part and applying magnetic particulate matter to highlight areas where the magnetic field is disturbed. These are areas of potential cracks, laps, etc. Needless to say, the rough surfaces and undercuts in many AM parts would generate many false positive indications, so magnetic particle inspection would be limited to smooth surfaces.
>
> #### Penetrant Inspection
>
> Due to the ability to use a common inspection procedure, applicability to all nonporous materials, and quick examination time, penetrant inspection is the most common surface inspection method in industry. A discontinuity must be open to the surface in order for penetrant inspection to work, as the method entails using capillary action to draw the penetrant into the discontinuity, which then bleeds back out after the excess penetrant is removed and a developer is applied. Like magnetic particle and eddy-current inspection, linear discontinuities around 1.5mm and above are typically detected with high-sensitivity fluorescent penetrant materials. Also, like magnetic particle and eddy-current inspection, the ability to inspect is significantly compromised by rough surfaces. Additionally, surfaces must be free of grease and oils. Finally, for the high-sensitivity penetrants, machines parts with yield strengths under 1500MPa require a pre-penetrant etch to remove any smeared metal. The combination of these often means penetrant inspection requires cleaning and acid or alkaline etch tanks, which is why the inspection is often performed by specialist chemical processing contractors.
>
> ![[c180-007.webp|587]]
>
> #### Resonance Inspection
>
> This method treats each part like a tuning fork, although in many cases the sound is outside of the audible range. The part is loosely held and tapped in a controlled method. The sound coming off the part will have a characteristic resonance frequency that is detected with a specialized microphone and analyzed. Changes in the resonance frequency may be the result of either discontinuities or discrepant geometry. Because it is quick to perform, resonance inspection can be used as the primary inspection to screen parts as acceptable or questionable, with the questionable part inspected using another method for final disposition.
>
> #### Thermographic Inspection
>
> Thermographic inspection involves imaging an area with an infrared camera to look for differences in temperature. The inspection can be either passive (using background thermal energy to look for hot or cold spots) or active (applying heat via flash lamps or the like and looking for hot or cold spots). Outside of AM, thermographic inspection is often used to inspect areas where a coating may be bonded onto a surface to check for unbonded areas. This also takes advantage of one of its advantages, which is being noncontact and able to inspect large areas quickly. Within AM, it is being developed and implemented for process monitoring and in-situ NDT.
>
> #### Process Monitoring, Process Control, and In-Situ NDT
>
> Because of the difficulty of inspecting AM parts post-build, and the opportunity to inspect parts while they are being built, process monitoring, process control, and In-Situ NDT are being implemented and developed. We will start with defining the three terms:
>
> - Process Monitoring – Monitoring the inputs and responses of a process while it is being performed to see that it is operating within limits.
>
> - Process Control – Using data from process monitoring to change the inputs to a process to keep it within desired limits.
>
> - In-Situ NDT - Inspections performed while a part is being made using AM.
>
> Because AM is an inherently digital process, and because the machines produce large amounts of data, Process Monitoring is the most widely applied of the three. Ideally, Process Monitoring is performed while the process is active, although it can be applied post-built as part of an accept/evaluate/reject decision tree. A wide range of process parameters can be monitored. These include input parameters (laser input power, recoater voltage, arc current, gas flow rate, etc.) or output parameters (melt puddle size, bed surface temperature, laser energy, etc.). The key is reliably determining how the parameters correlate with either an acceptable part, a rejectable part, or a suspect part that requires further evaluation, which is made more challenging in that the definition may be geometry dependent. Making this determination is being helped by the use of a range of data analytics and machine learning tools that are now available.
>
> Process Control will often use the same sensors and data as Process Monitoring. The difference is that the AM machine uses the results of the sensing and analysis to determine if a process is going out of the desired limits and makes changes to the input parameters to keep it within its desired limits. Needless to say, this must be done while the process is active so the changes can be made as part of a closed loop. While not as widely used as Process Monitoring, Process Control is beginning to appear on newer-generation AM machines with increasingly sophisticated sensors and analysis methods.
>
> Making parts without discontinuities is always the goal. Depending on the industry and the part requirements such as, the criticality of the part and the level of confidence in the process, NDT may still be required. In AM, the best time to perform this may be while the part is being built, either to achieve desired level of sensitivity and reliability, minimize NDT cost, or to avoid continuing to add value to a part that is not acceptable. In-Situ NDT may look very much like Process Monitoring and use the same sensors and analysis methods. The difference, however, is that the output of the analysis is a determination that a region of a part contains or does not contain an unacceptable discontinuity and its approximate size.
>
> The decision to use Process Monitoring, Process Control, In-Situ NDT, or Post-Build NDT or some combination of the four, and the methods to be used requires the input of a combination of disciplines and needs to be integrated into the overall design and build of the system as part of the overall certification of that system.
>
> #### Integration of NDT with Design and Analysis
>
> Key to the effective use of NDT is knowing the size of discontinuities that can be detected. Ideally, the NDT methods used to inspect a part can detect discontinuities that are smaller than those that will cause a part to not meet design intent; that is, smaller than the applicable defect size. One measure of this is knowing the smallest possible discontinuity a method can detect on a part, often referred to as the minimum detectable defect size, Because of the complexities of part geometry, discontinuity geometry, operator skill, etc., however, having an absolute size for what can be detected in a part is rarely possible. Thus, the term Probability of Detection (PoD) is used to refer to the size of discontinuity that can be detected with a good chance of success. A typical definition of success is being able to find 90% of the discontinuities above a certain size with 95% confidence. Depending on the material, part geometry, type of discontinuity and NDT method, parts with either actual or simulated discontinuities in the locations of interest and of a range of sizes will undergo NDT multiple times to statistically determine that value.
>
> The final stage in integrating NDT with design and analysis is determining the effects of defects (EoD). That is, how do different discontinuities of different sizes impact the performance of a material. This type of testing is often done when a new material or process is introduced, or it is used for the first time in a new application, especially one that is loaded in fatigue or where damage tolerance is needed.
>
> EoD testing often requires the following:
>
> - Building test parts with intentional discontinuities
>
> - Performing NDT on the parts to see if the discontinuities are detectable and to characterize their apparent size
>
> - Testing the parts to failure to see the impact on either the static strength, fatigue life, or fracture stress
>
> - Correlating the size estimated by NDT, actual size, and impact on performance
>
> When this is completed successfully, the results are analyzed and the size of discontinuity that needs to be detected is determined. Ideally, this size is larger than the size that can be detected with confidence. If not, changes to the design and/or materials and processes need to be made. In the case of AM, many industries are just beginning studies to determine both the detectable sizes and the effects of defects.
>
> ![[c180-008.webp|46]]

## Summary

> [!sec]- Read Summary
> Certifying a system containing AM parts from engineering materials requires an understanding of the properties of the material as a function of composition, processing, and environmental effects on the part and the material it is made from. As we now begin to cover qualification, it is important to keep in mind that the primary goal of qualification is demonstrating that the production system (factory, personnel, AM machines, post-processing, feedstock, and quality assurance measures) is capable of repeatedly and reliably producing AM parts whose properties are consistent with those used to design the system.
>
> Certification ensures a component meets specified requirements, which are defined according to industry, material, regulatory agencies, and other factors. The process begins with defining system requirements by stakeholders (e.g., customers, users, and regulators) and proceeds through design, manufacturing, testing, and certification phases. Certification includes system, part, operator, and material certifications.
>
> System certification involves extensive testing (e.g., flight tests for aircraft) and analysis to validate performance. For parts like AM components, both material strength and design efficiency must be assessed. Part certification is more frequent, verifying compliance with technical and manufacturing standards through a Certificate of Conformance.
>
> Operator certification ensures skilled personnel produce quality parts, requiring training and proficiency evaluations. Material certification ensures feedstocks meet technical specifications, with standards varying from public to proprietary requirements.
>
> Certifying systems with engineered materials requires comprehensive property knowledge, including strength, reliability, and environmental effects. Methodologies like MMPDS provide statistical design values for materials, critical for safety and performance.
>
> Nondestructive testing (NDT), essential in high-stakes industries, includes methods like radiography, ultrasonics, and eddy-current inspection, identifying defects without damaging components. Emerging technologies like in-situ NDT integrate real-time monitoring during AM processes, enhancing defect detection and system reliability. Combining design, analysis, and NDT ensures robust certification practices, especially in evolving fields like AM. Review Questions
>
> **1** . Which of the following certifications would one expect to see performed the least? a. Material Certification b. Part Certification c. System Certification d. Operator Certification
>
> **2** . Which of the following would one expect to be the lowest for a given material? a. A-Basis Design Values b. B-Basis Design Values c. Average Properties
>
> **3** . Which of the following NDT methods is limited to discontinuities open to the surface? a. Radiographic b. Ultrasonic c. Magnetic Particle d. Penetrant e. Eddy-Current

## Key Terms

> [!sec]- Read Key Terms
> #### 5.1 Certification
>
> Certification, Certificate of Conformance, Criticality, Design Values, Qualification
>
> #### 5.2 Nondestructive Testing (NDT)
>
> Nondestructive Testing, Process Control, Process Monitoring, In-Situ NDT, Effects of Defects, Probability of Detection

> [!pagefoot]
> [[180 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
