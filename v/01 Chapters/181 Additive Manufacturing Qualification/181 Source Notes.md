---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 181
page: "source"
field: "mfg"
title: "181 Additive Manufacturing Qualification"
pdf_pages: [115, 130]
tags: ["oc/ch181", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 181"]]})
```

> [!tabs]
> **Source** [[181 Simple Notes|Simple]] [[181 Trainers|Trainers]] [[181 Derivations|Derivs]] [[181 Flashcards|Flashcards]] [[181 Practice Questions|Questions]] [[181 Exam Paper|Paper]] [[181 Definitions|Defs]] [[181 Equations|Eqns]] [[180 Source Notes|◀ 180]] [[182 Source Notes|182 ▶]]

# 181 · Additive Manufacturing Qualification

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 181, "strip": true})
```

> [!hero] Chapter 181 · Source Notes
> Verbatim text of OpenStax, *Additive Manufacturing Essentials*. CC BY 4.0. Access for free at openstax.org. Book pages 115–130 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 181, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 181})
```

> [!toc]- Contents · 5 sections
> [[#Introduction|Introduction]] [[#Chapter Outline|Chapter Outline]] [[#6.2 Production Acceptance Testing|6.2]] [[#Summary|Summary]] [[#Key Terms|Key Terms]]

## Introduction

> [!sec]- Read Introduction
> ![[c181-001.webp|720]]

## Chapter Outline

> [!sec]- Read Chapter Outline
> 6.1 Qualification 6.2 Production Acceptance Testing 6.3 Fixed Designs and Processes, Change Management, and the Future of Certification and Qualification
>
> ![[c181-002.webp|153]]
>
> Like certification, qualification can apply to a wide variety of activities, ranging from a very high level (a factory is qualified to make AM hardware) to a very low level (a part is qualified for production). While each of these qualifications apply to different aspects of producing AM hardware, in the end, each of them points to the ability to repeatedly make hardware that meets the engineering requirements and will perform as expected in service. 6.1 Qualification Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Differentiate the levels of qualification (part, supplier, machine), how they apply to different industries, and how qualification can be achieved.
>
> - Apply qualification to its role in facilities and processes beyond the printer.
>
> - Conceptually connect qualification to certification and design.
>
> A simple example of the relationship between certification and qualification would be the design of a rope swing. Let’s say that the rope has to withstand a 10,000 N load. The engineer specifies a 10mm diameter nylon rope and hangs a 15,000 N weight from it (10,000 N x a safety factor of 1.5) from the rope as part of the certification process. Needing a reliable supply of rope, the rope swing company goes to a variety of rope manufacturers with a specification requiring 10mm diameter nylon rope that can withstand 15,000 N without failing. The rope manufacturers submit to the swing maker the results of tests on their 10mm ropes showing that their rope can withstand 15,000 N without failing. At this point, the swing maker qualifies several rope manufacturers as suppliers, and adds them to a qualified producer list (QPL). In brief terms:
>
> - The swing maker certifies that their rope swing design is fit for service. The design that is certified specifies the kind of rope that can be used;
>
> - The swing maker qualifies rope manufacturers as suppliers of conforming rope.
>
> - Extending it further: the rope manufacturers qualify suppliers of nylon strand that conforms to the rope manufacturer’s specification to be used for making 10mm diameter rope.
>
> To bring this into a common AM application – aircraft manufacturing – the analogy would be:
>
> - The swing maker is analogous to the the system builder – the airplane manufacturer.
>
> - The rope maker is analogous to the AM part maker.
>
> - The nylon strand supplier is analogous to the powder production facility.
>
> In the AM application above, to ensure proper, effective, safe, and efficient production, the airplane manufacturer needs to qualify the part supplier, and the part supplier needs to qualify the powder production facility.
>
> #### Facility Qualification
>
> Facility is the highest level of qualification and is usually the result of some of the other qualification types. Facility qualification also indicates that the facility (or the overall company) has the proper business, manufacturing, training, and other quality processes integrated throughout the operations. This qualification often involves the coordination of different organizations such as the following:
>
> - Facility Quality and Management – Organization that will be using the machine to make parts
>
> - Part Customer – Organization that will be receiving parts made on the machine
>
> - Industry Group or 3rd Party Organization – Organization that represents the part customer, as part of a larger industry organization. Examples of these are NADCAP, Lloyd’s Registry, etc.
>
> - Regulatory Agency – Governmental body or industry group
>
> A qualified AM facility must be able to demonstrate a few key systemic, organizational, and process-oriented capacities, including having an overall quality management system, approved AM-related processes and equipment, and relevant non-AM-related processes and equipment. These three areas are described in more detail below.
>
> **Overall Quality Management System** : This often requires that the facility operates in accordance with an industryapproved specification, such as ISO-9000, AS-9100 (aerospace), or ISO-13485 (medical).
>
> Typical parts of the overall quality management system are:
>
> - Understanding customer and contract requirements
>
> - Organized and documented leadership roles and responsibilities
>
> - Involvement of employees, which includes personnel training and qualification
>
> - Control of business, manufacturing, and other processes. This includes control of materials, designs (build files) software, machines, work instructions (build programs), operators, inspectors, etc.
>
> - Closed-loop improvement processes – Monitoring production and making improvements in a controlled fashion, or taking timely corrective action when things go wrong
>
> - Data-based decision making
>
> - Management of relationships with suppliers and subcontractors
>
> **Approved AM-Related Processes and Equipment** : Prior to receiving a facility qualification, it is usually necessary for the AM-related processes and equipment to be qualified. Examples of these qualifications include feedstock handling and tracking, qualification of at least one AM machine, and qualifications of operators for the machines.
>
> **Non-AM-Related Processes and Equipment** : This can apply to processes outside of the actual print operations. In some cases, these processes are performed within the facility, or they may be performed in sister facilities or subcontractors, which have been approved.
>
> Examples of these processes and equipment that may require approval are:
>
> - Heat treatment
>
> - Machining and other post-processes
>
> - Nondestructive testing
>
> - Mechanical and material testing
>
> - Dimensional inspection
>
> A qualified AM facility consists of qualified personnel, equipment, and processes working together in an integrated fashion to reliably produce AM hardware that meets requirements and is consistently being improved in a controlled fashion.
>
> #### Machine Qualification
>
> A qualified AM machine is one that can reliably produce AM parts that meet requirements. As the AM industry matures, machine qualification is coalescing on a staged approach that closely aligns with medical equipment qualification. The stages differ in the propose of the testing, feedstock used during the testing, types of testing being done, the pass/fail criteria, and who is involved in the qualification testing, and determining a machine to be qualified.
>
> The different types of organizations involved may include the following:
>
> - Machine Builder – Organization that designs and builds the machine
>
> - User – Organization (Facility) that will be using the machine to make parts
>
> - Part Customer – Organization that will be receiving parts made on the machine
>
> - Industry Group or 3rd Party Organization – Organization that represents the part customer, as part of a larger industry accreditation organization; examples of these are Nadcap and Lloyd’s Registry
>
> - Regulatory Agency – Governmental body or industry group
>
> **Factory Acceptance Testing (FAT)** : Factory acceptance testing is usually conducted at the site at which the machine is built and performed by employees of the machine builder, to determine whether a hardware and software of the product satisfies the requirements. Since FAT occurs before the machine is accepted by the user, it is sometimes considered outside the realm of qualification, but either way, it is considered a prerequisite to the other qualification stages. FAT is also good practice as it provides data to a default or baseline known point. FAT essentially consists of the machine builder verifying that the machine operates as intended. The involved parties are the machine builder and the user. In the case of smaller machines (e.g. 250mm class Laser Powder Bed Fusion machines), this testing takes place at the factory where the machine was built. In the case of large Direct Energy Deposition or Material Extrusion machines where the machine is assembled for the first time in the user’s facility, this would take place at the user’s facility.
>
> FAT consists of a number of operational tests to verify compliance with the machine specification. Some of these tests will check the performance of individual sub-systems, including the items below.
>
> - Testing the optical train on a L-PBF machine by scanning the laser over the build area that has a series of detectors installed to measure beam profile, placement accuracy, consistency, and power.
>
> - Translating the deposition head on a DED or ME machine over the full build volume to verify accuracy and repeatability over that volume.
>
> - Measuring the protective gas flow on a machine to verify the lack of dead spots in coverage
>
> - Measuring the heating tip temperature on a ME machine.
>
> - Testing the powder recoating system over a range of powder sizes and layer thicknesses to verify range of operation.
>
> - Verifying operation of the feedstock handling system by checking material feed rates or dosing rates.
>
> While the feedstock used for the actual tests may be a standard material specified by the machine builder, it is more commonly that material the user intends to put in the machine in production. This is not only to avoid potential contamination issues, but to have a continuity of material type from FAT through Installation Qualification, Operational Qualification, and Part Qualification. After these tests have been successfully completed, FAT will often culminate with making a series of test parts that validate the performance of the machine over a range of geometries and location within the build volume. These geometries are generally determined by the machine builder as ones that provide the best information on the performance of the machine in the shortest amount of time and cost. Post-build dimensional inspection is the most common, with radiographic, CT scanning, and surface roughness measurements often employed. Additionally, the log files that were generated during the builds are analyzed for any anomalies. After successful completion of FAT, the machine is then disassembled to the extent necessary and shipped to the user’s facility.
>
> **Installation Qualification (IQ)** : IQ Is a process that verifies that all aspects of facility, utilities and equipment that affect product quality adhere to the specification, and that the equipment has been properly delivered and correctly installed. IQ, sometimes known as Site Acceptance Testing (SAT), almost always takes place at the user’s facility, after the machine has been received, installed, and re-assembled. In the case of machines that are only assembled at the user’s facility, IQ and FAT may be performed simultaneously to reduce time and cost. In many cases, the first stage of IQ is repeating all of the FAT testing to ensure that the newly re-assembled machine performs the same as it did at the factory. A SAT may include the FAT initially but then increase in scope to the user’s definition if they possess or add capability to the standard machine and thus becomes the default condition for the user which is then different from the original factory.
>
> IQ will often consist of additional tests required by the machine user. In the case where final payment on the machine is contingent on passing IQ, the machine builder will also be involved in designing the tests and determining pass/fail criteria. Depending on the industry, the part customer or a 3rd party may also be involved. While some of these acceptance tests are subsystem diagnostic type tests, they will usually include building test parts that are representative of the geometries that the user is intending to make with the machine. The intended production feedstock is almost always used for this testing, for the aforementioned reasons. Figure F07\_02\_iq shows an example IQ component. In addition to the tests performed for FAT, additional tests sometimes include chemistry, microstructural, dissection, and mechanical property tests. Depending on the testing performed, post-processing may be necessary. Mechanical testing at this stage would generally require exceeding specification minimums.
>
> ![[c181-003.webp|581]]
>
> **Operational Qualification (OQ)** – OQ is series of tests which ensure that equipment and its sub-systems will operate within their specified limits consistently. This 3rd stage of machine qualification almost always involves the user and the part customer or 3rd party in defining the qualification tests and the pass/fail criteria. They may even collaborate in performing the actual testing, such as the part customer performing the actual chemical, microstructural and mechanical tests. This is generally the earliest instance for a regulatory body to get involved, although usually in a review capacity. Another prerequisite for OQ is that the basic processes for building and post-processing parts is locked down and documented in what is often referred to as a process control document (PCD).
>
> The requirements for OQ are generally found in the specification used by the part customer to procure production hardware. While in most cases, the specification used for OQ are proprietary to the part customer, the general push is to move to industry-standard specifications. Examples of this are AWS D20.1 (Specification for Fabrication of Metal Components using Additive Manufacturing) and AMS 7032 (Additive Manufacturing Machine Qualification). The specification will either include or reference a specification that contains the full range of qualification tests, along with the relevant pass/fail criteria.
>
> OQ will use the feedstock intended for production, as the end result is the approval to use the machine to make production hardware to a specification that includes the feedstock and final part material. Feedstock from a qualified source is also generally required. Full post-processing may need to be performed to properly perform certain tests like chemistry, microstructure, and mechanical properties. These will also need to be performed by post-processors who have the necessary approvals from the part customer or 3rd party.
>
> Because the objective of OQ is to demonstrate that the machine and feedstock combination are capable of repeatedly making hardware that conforms to specification, the following are often part of an OQ:
>
> Test material comes from the full volume of the machine that will be used for production: While this is potentially the full build volume of the machine, in many cases, certain parts of the build volume, will not be used to make production hardware. In this case, test material would not come from these regions, and the qualification documents would state which areas of the build volume are excluded. An example of this is shown in Figure 6.3.Qualification Volume is the portion of the build volume qualified to make the specified hardware.
>
> ![[c181-004.webp|451]]
>
> Multiple lots of material: While some specifications allow all of the test material to come from a single build, others will require 2 or more builds. These builds may allow the same feedstock lots, or they may require different feedstock lots. Producers consider the same options for post-processing operations. The objective is to show that the machine can produce conforming material multiple times. The specification may even require that the builds be non-consecutive or that the feedstock contain a range of chemistry within the range allowed by the feedstock specification. In the case of this example, chemistry and microstructure tests will be done on material in the grip areas of the specimens, but additional coupons or excess material could also be used. (A coupon is a small piece of material that is used as a representative of the entire build for the purposes of testing. It is common in AM and other areas of fabrication.) It should be noted that designing the test builds for qualification to meet all of the coupon size, orientation, and location requirements can be quite challenging. Making spare coupons is recommended because it is possible to have a “bad” test that would then invalidate the qualification by having insufficient tests.
>
> Machine performance during builds meets specification requirements: This means that the machine being qualified performs as expected during the qualification builds, without any anomalies that would require the build to be stopped or the parts to be rejected, such as a loss of shielding gas or input energy.
>
> Hardware meets specification requirements: This means that the parts and coupons built during the qualification builds meet all of the specification requirements for chemistry, microstructure, dimensions, NDT, minimum mechanical properties, and so on.
>
> Consistent mechanical properties: While the specifications for many engineering materials require that their mechanical properties meet the minimums in the specification, newer ones are beginning to require that the population of the material used for qualification match or be more consistent that that used in generating the design values. The reason is to show that not only does the material meet minimum properties, but that the process/machine is sufficiently in control to prevent drift over the production run that could result in the part having low properties that are not detected in lot acceptance testing. While only a few AM specifications currently require this, it may become more common as AM moves to more critical applications.
>
> An example of this is shown in Table 6.1. Note the bottom three rows of the table, which contain the mean, standard deviation, and mean – 3 standard deviations. The high scatter in the X-Direction testing (41 MPa standard deviation, versus 20 MPa for the design value population) means that the potential minimum values for the process (899 UTS and 849 YS) falls below that of the design value population, even though the actual values are all above the specification minimum. There are many methods to compare data sets to see if they are the same population, some of which are described in MMPDS. In this example, the high scatter in UTS strongly suggests that the process is different from that used to develop the design values, and the machine would fail OQ if consistency were one of the criteria.
>
> ![[c181-005.webp|629]]
>
> #### Part Qualification
>
> While prototyping, risk reduction, and pre-production development for a part may be performed prior to machine qualification, part qualification may only take place on a machine that has been qualified, except in instances where the engineering authority allows simultaneous machine and part qualification. In part qualification, the user is demonstrating that the combination of the feedstock, machine, general build process (as documented in the PCD), and the part-unique processes produces a part that not only conforms to the general part specification, but also to the Engineering requirements for the part. This part qualification can consist of 3 to 5 activities:
>
> Build File and Build: After the qualification part or parts are built, the log file for that build, like the builds for OQ, are reviewed and analyzed for any anomalies that would normally have caused the build to be halted or the parts rejected.
>
> Engineering Lot and Part Acceptance: Once the build has been deemed to be acceptable, the qualification part or parts are subjected to the post-processing, lot acceptance testing (chemistry, witness tensile coupons, etc.) and part acceptance testing (dimensional and NDT). In the case where final part machining would prevent destructive coupon testing, that post-processing may be omitted.
>
> First Article Testing: In the general case, first article testing refers to any testing that is performed on a first article or articles that would not be performed on production articles. For the purposes of this, it will refer to additional dimensional and NDT. Examples of first article testing are:
>
> - While part acceptance testing may require dimensional inspection of key interface and other critical dimensions, first article testing may consist of making a 3-D point cloud of the whole part and comparing it to the model. This could also include detailed surface roughness measurements.
>
> - While part acceptance may require film radiographic inspection of the part, first article testing may also include CT scanning the part. This can also be used to generate a part model to compare to the Engineering model.
>
> Destructive Testing: As has been practiced in the forging and casting industries for decades, or even centuries, one or more of the first articles may be destructively tested. Examples of this type of testing are:
>
> - Excising mechanical test coupons from the part to verify that the mechanical properties of the material in the part meets specification requirements. In most cases, the only requirement is to meet specification minimums, but for parts that are critical or have low design margins, it may be required that sufficient coupons may be tested to compare the mean values and property scatter. Depending on the part and the number of coupons needed, it may be necessary to destructively test multiple parts. Additionally, the properties of the coupons excised from the part should be compared with any witness mechanical test coupons used for lot acceptance. This is shown in the table below. In this example, two parts were destructively tested, with 6 X-direction, 2 Y-direction, and 4 Z-direction coupons excised from the parts. In addition, 2 X-direction and 2-Z-direction tests were performed from the lot witness coupon. In the case of this data set, all of the tensile values are higher than the specification minimum, and the UTS and YS values are higher than the Design Value Population Mean. While the number of tests are too small for a true statistical comparison, it is apparent that the part properties are consistent or better than the Design Value Population. Finally, the values from the part are higher than those from the witness coupon, which indicates that the witness coupon will provide an early indicator if the process drifts out of control and the overall properties get lower.
>
> ![[c181-006.webp|615]]
>
> ![[c181-007.webp|615]]
>
> - Excising macrostructure (approximately 10x-50x magnification) and microstructure (>50x magnification) coupons to make sure the material in the part matches what would be expected. For all materials, this would be looking for porosity, lack of fusion, laps, inclusions, etc. that are too small to be detected with NDT or visual methods. In the case of metals, this would include grain size, orientation, and the presence of strengthening or deleterious phases. In the case of composites, it would be reinforcement content, size, orientation, and distribution.
>
> - Perform dimensional inspection of features that cannot be accessed in normal production or with nondestructive first article testing, such as the roughness of internal cavities or the dimensions and straightness of micro-trusses. These can be compared with engineering assumptions.
>
> If multiple parts are made in the same build or lot, a decision needs to be made to perform first article testing of one, some, or all parts, and the extent of the testing. A common approach would be to perform the additional dimensional and NDT tests on all the parts, but only perform destructive testing on either one or two of the parts, or parts in the extremes of the build volume.
>
> Part or System Component Qualification Testing: The most involved, and often most expensive form of first article testing is performing a component qualification test on the entire part. This can consist of testing the part individually or as part of a subsystem or system. They type of testing can be static, fatigue or even impact/fracture testing. In the case of a subsystem or system test, the part is installed in a test system, is usually highly instrumented, and the entire subsystem or system is subjected to qualification testing. An example of that could be the testing of an AM manifold for a hydraulic system.
>
> In the case of an individual component test, an elaborate fixture for introducing the loads into the part is designed and built. The part is highly instrumented and installed into the fixture, like that shown in Figure 2, and the part is subjected to the load or loads that the design authority has determined is appropriate for the qualification test. Because of the time and expense of such testing, it is often done either for the initial qualification of a material/process combination or design concept, with the results of the test used to support qualification of future parts without component testing.
>
> #### Process Qualification / Validation
>
> The previous paragraphs described a qualification structure where machines are qualified, and then each individual part is qualified. While this approach is appropriate in many cases, it can be quite costly and time-consuming, especially when a machine or cell of identical machines is making a large number of similar parts. An alternate approach, commonly known in the medical industry as Process Qualification (PQ) or Process Validation (PV), and referred to in other industries as a Part Family approach.
>
> Consider the manufacture of implants for hip or shoulder replacements. The shape of the typical implant stem is basically the same: A ball-like structure is connected to a curved stem, which attaches to the femur (in a hip replacement) or the humorous (in a shoulder replacement). From there, however, there is a good degree of variance: Surgeons need stems of various lengths, thicknesses, and with different surface details (ribbing, texture) for the purposes of attachment. As a medical replacement part, it can be imagined that a manufacturer would need multiple machines to meet the production rate on most of the parts, which will be discussed later. The desirability of performing PQ on this family of parts is apparent. Instead of qualifying each part individually, the manufacturer could develop a common process (location and orientation in the build chamber, build parameters, post-build thermal processing, finishing), and qualify by testing the extremes and the middle of the process windows. As new variants are added, a lower level of qualification (potentially just NDT, dimensional, and a single destruct article) may be needed.
>
> ![[c181-008.webp|578]]
>
> #### Personnel Qualification
>
> Intrinsic to having a facility qualified, or to have an expectation of success on a machine or part qualification, is having qualified personnel. Like many other industries, such as welding, personnel qualification consists of the operator or operators undergoing a series of classroom (increasingly virtual or web-based) and practical training on the equipment they will be qualified on. A certain number of on-the-job hours running the equipment under the supervision may also be required. After completing training, they will then have a series of oral, written, and practical (on-machine) examinations. After successfully passing these examinations, the operator certified to operate the equipment. In some instances, especially for critical parts or ones that require skilled manual operations, an additional level of qualification for that part may also be necessary. Like many of the skilled trades, AM levels of qualification could look like:
>
> - Apprentice – Able to operate equipment under supervision of a Journeyman or Master. Generally, not qualified for critical parts.
>
> - Journey-level – Able to operate equipment without supervision. May supervise apprentices. Could be qualified for critical parts.
>
> - Master level – Able to operate equipment without supervision and supervise apprentices. Qualified for critical parts. Responsible for other aspects of an AM facility, such as approving build files, signing off on maintenance, administering qualification of Apprentices and Journey-level.
>
> Some industries, professional groups, and higher education institutions have been reconsidering the use of “master” to indicate authority over other people, due to the term’s deep association with slavery. Nearly all states, certifying bodies, and college systems have decided to continue using the term, but those involved in the field should consider the implications of its use and be conscious of the context and connotations of the word.
>
> Some skilled workers, such as plumbers and electricians, are certified in reaching these levels through state-specific evaluation and experience standards. (In other words, to progress from journey level to master level requires specific evidence of experience.) Others, such as machinists, often do not have such formalized levels, but workers can still showcase their experience and qualifications through evidence and resumes. AM may fall into the latter, less formalized category, but the field is growing significantly and there will be plenty of opportunities for career progression.
>
> #### Feedstock Qualification
>
> Without feedstock that reliably meets specification, any manufacturing process will be hard-pressed to repeatably produce hardware that meets requirements, hence the need to qualify feedstock. The use of a qualified feedstock is almost always a requirement for OQ, Part Qualification, or PQ. The specification the covers printing and processing the AM parts will generally require the use of feedstock qualified to a specification. ASTM and SAE (AMS Series) are issuing a series of feedstock specifications for many of the commonly used powders, wires, and filaments. Where a public specification does not exist, or where different controls are needed, organization will issue their own proprietary specifications.
>
> Feedstock specifications contain requirements for items such as the following:
>
> - Classifications – Sub-categories
>
> - Chemistry – Intentional Constituents
>
> - Chemistry – Unintentional Constituents or Contaminants
>
> - Method of Manufacture
>
> - Product Form and Size – Powder size distribution, wire/filament diameter, foil thickness
>
> - Physical Properties – Density, Flow Rate, etc
>
> - Types and Frequency of Testing
>
> - Packaging, Safety, Handling, Labeling, etc.
>
> Many of these specifications also contain qualification requirements or call out another specification that covers qualification. Qualifying a feedstock to a specification generally requires sampling a certain number of feedstock lots (often 3 or more) and testing them against the requirements in the specification. If all of the lots pass, then a feedstock supplier will be considered qualified. Additionally, each lot of material that is produced will be individually qualified to meet the specification. A powder lot that passes the qualification tests, can then be certified to meet the specification, as mentioned above.
>
> Each company and industry has its own approach to who can be qualified against a feedstock specification. Industries that produce more critical hardware (aerospace, medical) will often only qualify the factory/plant where the feedstock is made from a precursor (monomer for polymers, bar stock for wire or powder, etc.). For critical parts, the facility that produces the precursor and its precursors (e.g. ingot or sponge for titanium powder) may need to be qualified. In other industries and applications, a distributor (facility that procures feedstock and re-sells to users) may be qualified.
>
> #### Qualification of Additional Facilities, Machines, Personnel, and Feedstock Sources
>
> The simplest and lowest-cost method of qualifying an additional feedstock source is to perform the same qualification tests (3 lots, etc) that were done for the original source. In some cases, however, the engineering authority may want to expand upon that qualification, which would include the building and testing of hardware. This may be driven by the criticality of the part. Another reason, especially in an emerging industry like AM, is to ensure that what is nominally the same feedstock from a different source also performs the same in processing. The extent of this additional qualification can range from building and testing and IQ test part, to one or more OQ builds and testing, to repeating the qualification testing for each part.
>
> Like additional feedstock sources, there is a broad range for qualification of additional machines. This range is also highly influenced by the similarity of the additional machines to the initial machines. The range of similarity can be expressed by the categorizations listed below.
>
> - Identical – Same model number with exact same hardware, firmware, and software
>
> - Very Similar – Same model number but slight differences in hardware, firmware, or software that do not influence the operation of the machine. Examples of this would be a larger spool for filament, or different software for uploading the build log file to memory.
>
> - Similar – Same model number but differences in hardware, firmware, or software that could influence the operation of the machine. Examples of this would be a larger heater tip for improved thermal stability, or a redesigned galvanometer that has higher reliability.
>
> - Not Similar – Same model number but differences in hardware, firmware, or software that will influence the operation of the machine. Examples of this would be a different laser, process control software, etc.
>
> - Different Machine – Different model number and design.
>
> While all of the machines would receive a full IQ, OQ or PQ could range from a full repeat of the OQ for the first machine (definite for a different machine, with a demonstration of equivalent material property values and scatter), to something abbreviated, such as a single build and a check of the material properties against the specification (Identical or Very Similar). Likewise, part qualification could range from full component and/or destructive testing (different machine) to first article testing without a destruct (similar or very similar) to part acceptance testing only (identical). Additionally, the criticality of the part will play a role, with more critical parts requiring more intensive qualification.

## 6.2 Production Acceptance Testing

> [!sec]- Read 6.2
> By the end of this section, students will be able to:
>
> - Describe the types of hardware-accepted testing that are employed in industry.
>
> - Differentiate between lot and part acceptance testing.
>
> - Describe statistical process control and conceptually connect it to lot and part acceptance.
>
> Everything thus far addressed in this chapter has gotten the AM part to the verge of production. Once a part has been qualified, and the system on which part is installed is certified, production may now begin. It should be noted that in some instances where certification can take a year or more, such as aircraft, parts may go into production before the aircraft is fully certified for delivery and use. While parts are in production, they will undergo both lot and part acceptance tests to not only ensure that the parts meet requirements, but often that the feedstock and processes used to make them are in control.
>
> #### Lot Acceptance Testing
>
> **Lot acceptance testing** refers to testing that is performed on a group (or lot) of parts to show that the processing the parts received meets specification. There is a range of definitions for a lot in AM, such as the following:
>
> - All of the parts in a single build in any process that go through key post-processing operations, such as thermal treatment, together.
>
> - A series of parts in DED that use the same lot of feedstock, the chamber atmosphere is never broken, and go through key post-processing operations together.
>
> - A series of parts in BJP that made in multiple consecutive builds, and undergo de-binding, sintering, and key postprocessing operations together
>
> - A series of parts in VP that use the same lot of resin and are made consecutively
>
> Note that each lot could theoretically consist of identical, opposite-hand, similar, or even different parts. What is being checked in lot acceptance is that the process met requirements. So, one type of lot acceptance would be a check of the build file and process monitoring that there were no unacceptable process events, such as energy source failure, recoater failure, contaminated atmosphere, and so on. While another type of lot acceptance could be a check of witness material in the build to verify that nominally acceptable material was produced. These types of tests consist of mechanical (mainly tensile) tests, micrographic (mainly in metals) chemistry tests, etc. Since AM builds parts in layers, careful thought must be put to the location of the witness coupons to ensure they are representative of the build process.
>
> As occasionally practiced in other industries, destructive lot acceptance testing is sometimes performed in AM. This would be driven by a combination of part criticality, and overall maturity of the process. Destructive lot acceptance testing would generally consist of selecting one or more parts from the lot and performing destructive testing on it, in a similar or less extensive manner than destructive part testing for qualification. Different schemes may be used to select the part to be tested, with some requiring the same location in the lot, and others requiring a random location.
>
> Failure of one or more of these tests can result in the entire lot being rejected, require the need for additional testing to demonstrate lot or part acceptability, or being analyzed by engineering authority to determine if any of the parts are acceptable either as-is or with rework.
>
> #### Part Acceptance Testing
>
> **Part acceptance testing** verifies that the part meets key requirements. It is generally performed on each and every part, although schemes for sampling (where some parts might not be qualified) do exist. Some examples of part acceptance testing include the following:
>
> - Dimensional tests of key dimensions
>
> - Nondestructive testing of both the part volume and/or the part surfaces
>
> - Hardness testing to ensure proper response to thermal treatments
>
> Failure of one or more of these tests can result in the part being rejected, indicate a need for additional testing, or require analysis by an engineering authority to determine if the part is acceptable as-is or with rework.
>
> #### Statistical Process Control
>
> Modern quality management systems will often utilize statistical process control (SPC), sometimes referred to as statistical quality control (SQC). SPC consist of recording data from either the process or the product and checking it against limits to determine if a process is in control. The goal is to use this tracking to get advance warning that a process is getting out of control before it happens and begins making unacceptable hardware. As a digital and data-rich technology, AM is ideally suited for this.
>
> Examples of process variables and outputs that could be tracked include the following:
>
> - Tensile properties of the witness coupons
>
> - Key dimensions of the part
>
> - Atmosphere gas consumption during build
>
> - Laser output power
>
> - Peak tip temperature in ME or peak current in an arc DED process
>
> Having an in-depth understanding of the key variables in the process can help a product team decide what inputs and outputs to monitor, with the default option being to monitor all and let advanced data analytics software to make that determination. The former is preferred, as the latter can generate numerous false warnings (crying wolf) that distract the product team from other tasks. 6.3 Fixed Designs and Processes, Change Management, and the Future of Certification and Qualification Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Understand the importance of a fixed process.
>
> - Understand the importance of having a disciplined change management process in AM.
>
> - Understand how Certification and Qualification for AM will evolve as more experience and confidence is gained in the technology.
>
> The design, manufacture, and use of AM parts should follow fixed design, fixed (also known as locked down) process and change management protocols used in modern industrial practice. This is in spite of the fact that by being a digital process that rarely requires tooling, it can be very easy from a practical standpoint to change either the design or the process. In essence, once a design or process is fixed (or locked down), any changes to the design or process need to be approved by the relevant engineering authority to ensure that the previously attained part qualification and system certifications are invalidated.
>
> The approach for change management is much like that used for qualification of additional machines. Depending on the type of change, the amount of re-qualification can range from a minimal amount (first article testing without a destruct) to a full repeat of part qualification (design or process change) to repeat of machine and part qualification (process change). Standard practice in organizations using AM is to initially require that all changes be brought to a change control board (CCB) to decide what requalification is necessary. As the organization develops a history of change management, standard practices are then developed to more quickly determine and plan the re-qualification steps. A good indication of the need for some form of requalification can be gained from reviewing the key process variables. AMS 7003 (Laser Powder Bed Fusion Process) lists 34 key process variables. A change in any of these could potentially trigger a requalification.
>
> ![[c181-009.webp|581]]
>
> Another type of change that can happen is maintenance or movement of the AM or post-processing machines. In the case of a minor maintenance action machine could be nearly identical to itself before the maintenance, which would often just require a simple IQ. In the case of a major maintenance action, the machine could be considered not similar, which would require IQ, OQ/PQ and part requalification. This would be similar if the machine is moved to a different location. In most cases, an IQ would be all that is required, unless the IQ fails, and a maintenance action is required. Like design or product change management, the initial requalification requirements for maintenance actions have a high level of oversight until history and standard practices are developed. In the case of intermittent production, or if a machine is idle for a period of time, some industries will require an IQ prior to resuming production, with a reduced OQ/ PQ or part requalification potentially required as well.
>
> #### Future Changes in Certification and Qualification
>
> As a rapidly evolving technology, AM will continue to develop and mature. Along with the general maturation of the technology, certification and qualification will continue to mature to evolve as well. At this time, most organizations qualifying AM parts on systems that require certification are being very careful in their approaches. The primary changes in the future for certification and qualification will be to streamline those processes.
>
> Because it is generally independent of the exact materials and processes used, certification will see fewer changes in the future. The primary change to certification will be a better understanding of material/process/property relationships that will enable a transition of design values from part-specific to part-family to feature-based. Advances in Integrated Computational Materials Engineering (ICME) combined with advancements in process simulation and part design/ analysis codes will give designers and analysts the ability to predict properties based on the part design. While the design value tables may be multi-dimensional, versus the 2-dimensional format, it can be imagined that these could be simplified if the potential performance impact of lower design values is minimal.
>
> Additional changes may include exploiting the same ICME advancements and developing the ability to more quickly generate design values as faster or more precise AM technologies are introduced. Also, we may transition NDT from post-build to in-situ, which may align with the future ability to undertake repairs during the build. This capability, along with the ability to predict maximum undetectable defect size will enable better analysis of critical components. Overall, we should we improved knowledge of the performance of AM-unique geometries to reduce the amount of full-scale component and system testing.
>
> Changes in qualification will be based on obtaining a better understanding of the key process variables and the impact on part performance.
>
> Qualifications changes may exhibit themselves in the following ways:
>
> - A more extensive, but more automated IQ, that will be able to make a better determination of the status and health of a machine than is currently possible.
>
> - A reduction in the number of builds and tests needed for OP or PQ, particularly due to improved IQ.
>
> - Improved characterization and better definition of feedstock requirements to eliminate the need for any feedstock qualification save acceptance testing.
>
> - Advances in process monitoring, process control, and in-situ NDT to eliminate the need for destructive testing for part qualification.
>
> - Lot and part acceptance based on process monitoring and in-situ NDT of the build, along with process monitoring of key post-processes, such as thermal treatments.
>
> - Integration of process monitoring with post-build evaluations as part of an integrated SPC program.
>
> ![[c181-010.webp|46]]

## Summary

> [!sec]- Read Summary
> Qualification in additive manufacturing (AM) ensures that machines, facilities, personnel, and feedstock meet stringent requirements for consistent, reliable production. It aligns closely with certification but focuses on production readiness. Qualification involves several levels:
>
> 1. Qualification: Verifies that an organization has comprehensive quality systems, approved AM processes, and related equipment. It encompasses training, materials control, and post-processing. 2. Machine Qualification: Includes factory acceptance testing (FAT), installation qualification (IQ), and operational qualification (OQ). FAT tests machine functionality before delivery. IQ confirms proper installation, while OQ ensures consistent part production within specified limits. 3. Part Qualification: Demonstrates that a machine-feedstock-process combination meets engineering and production specifications. It involves build file analysis, acceptance testing, and often destructive testing of first articles. 4. Process Qualification (PQ): Common in medical and high-volume industries, PQ qualifies part families by testing process extremes, reducing individual part qualification needs. 5. Personnel Qualification: Ensures operators are trained and tested for competence, with defined roles. 6. Future advancements aim to streamline qualification through automation, better process control, and integrated statistical process control (SPC). Improvements in ICME, in-situ NDT, and predictive modeling will reduce destructive testing, allowing faster, more efficient qualification and production acceptance. Certification will evolve to enable part-family and feature-based design values, enhancing flexibility while maintaining safety and reliability.
>
> Future advancements aim to streamline qualification through automation, better process control, and integrated statistical process control (SPC). Improvements in ICME, in-situ NDT, and predictive modeling will reduce destructive testing, allowing faster, more efficient qualification and production acceptance. Certification will evolve to enable partfamily and feature-based design values, enhancing flexibility while maintaining safety and reliability. Review Questions
>
> **1** . Which of the following would not be expected for qualification of a wire/plasma DED facility? a. Quality management system b. Wire feedstock source qualification c. Wire/Plasma machine qualification d. NDT lab
>
> **2** . Which of the following is out of order for qualification? a. Installation qualification b. Operational qualification c. Part qualification d. Factory acceptance testing
>
> **3** . Which is not a feature of operational qualification? a. Multiple feedstock lots of the specified material b. Encompassing a defined portion of build volume c. Multiple machine operators d. Multiple coupon orientations e. Material properties
>
> **4** . Which is generally the most involved and expensive form of part qualification? a. Lot acceptance testing b. First article testing c. Component testing d. Destructive testing
>
> **5** . Which of the following is false? a. A given feedstock can be qualified to multiple overlapping specifications b. All industries only allow feedstock manufacturing facilities to be qualified c. Feedstock qualification often requires analysis of multiple lots d. Feedstock qualification can involve a full range of properties beyond chemistry
>
> **6** . Which of the following is not an example of lot acceptance testing?
>
> ![[c181-011.webp|46]]
>
> a. Checking the chemistry of a witness coupon b. Tensile testing in the X and Z directions c. Review of build and heat treat data to ensure conformity to specification d. Radiographic inspection of every part in the build

## Key Terms

> [!sec]- Read Key Terms
> #### 6.1 Qualification
>
> Factory Acceptance Test , Installation qualification, Operational Qualification, Part Qualification, Qualification Volume
>
> #### 6.2 Production Acceptance Testing
>
> Lot Acceptance, Part Acceptance, Statistical Process Control
>
> #### 6.3 Fixed Designs and Processes, Change Management, and the Future of Certification and Qualification
>
> Fixed Process, Change Management

> [!pagefoot]
> [[181 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
