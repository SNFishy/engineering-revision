---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 182
page: "source"
field: "mfg"
title: "182 The Additive Manufacturing Digital Thread"
pdf_pages: [131, 152]
tags: ["oc/ch182", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 182"]]})
```

> [!tabs]
> **Source** [[182 Simple Notes|Simple]] [[182 Trainers|Trainers]] [[182 Derivations|Derivs]] [[182 Flashcards|Flashcards]] [[182 Practice Questions|Questions]] [[182 Exam Paper|Paper]] [[182 Definitions|Defs]] [[182 Equations|Eqns]] [[181 Source Notes|◀ 181]] [[183 Source Notes|183 ▶]]

# 182 · The Additive Manufacturing Digital Thread

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 182, "strip": true})
```

> [!hero] Chapter 182 · Source Notes
> Verbatim text of OpenStax, *Additive Manufacturing Essentials*. CC BY 4.0. Access for free at openstax.org. Book pages 131–152 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 182, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 182})
```

> [!toc]- Contents · 4 sections
> [[#Introduction|Introduction]] [[#Chapter Outline|Chapter Outline]] [[#7.1 Digital Trends Throughout Manufacturing|7.1]] [[#Summary|Summary]]

## Introduction

> [!sec]- Read Introduction
> ![[c182-001.webp|720]]

## Chapter Outline

> [!sec]- Read Chapter Outline
> 7.1 Digital Trends Throughout Manufacturing 7.2 The Digital Thread in Design for Additive Manufacturing 7.3 Processing a file for 3D printing 7.4 Simulation 7.5 The Digital Thread in AM Quality Assurance, Post-Processing, and Standards Alignment
>
> ![[c182-002.webp|153]]
>
> The digital thread has come to represent a series of concepts throughout the manufacturing industry. Specific to additive manufacturing, it represents the accumulation of data that is generated at various steps of the 3D printing workflow. This not only includes the production of the part from an individual printer, but also the information that is generated at related steps including customer orders, design information, material details, and post-processing. The digital thread can be quite overwhelming and challenging to navigate given the fact that printing modalities and software solutions are continuing to evolve.

## 7.1 Digital Trends Throughout Manufacturing

> [!sec]- Read 7.1
> By the end of this section, students will be able to:
>
> - Understand the importance and role of the digital thread in both conventional and additive manufacturing.
>
> - Describe the end-to-end digital requirements for additive manufacturing.
>
> Additive manufacturing is a small piece of the overall manufacturing and production landscape. Within any manufacturing environment there will be multiple machines that in conjunction with the operators work together to produce physical goods. The interaction between machines, the facility, and the employees generate terabytes of data daily and insights through leveraging the digital thread have been transforming the manufacturing industry for many years.
>
> One of the principal trends moving the pace of development forward is that computing power, wireless connectivity, and the internet have allowed sensors and integration platforms to become less expensive. Functionally, the primary driver of any manufacturing organization is producing a physical product in a safe and efficient manner that allows the firm to make a profit. The systems within a manufacturing environment are oftentimes highly complex and rely on the integration of information from several processes and people over a sustained amount of time. Even the most optimized and high-tech manufacturing floor is rife with areas where sensors or increased data analysis could lead to efficiency gains that can influence the bottom line. Framing these questions and hypotheses is a central tenet to the digital thread because just capturing data at different points in the manufacturing process does not inherently add value. There needs to be some action or response tied to the outcome of this information. Listed below are some example hypotheses that manufacturing companies have sought to examine with increased digital connectivity:
>
> - How efficiently are my machines operating?
>
> - Are there machine optimizations that should be made to increase sustainability and decrease energy usage?
>
> - Where are the errors in my manufacturing process occurring and can we fix or predict them?
>
> - Can I predict when my machine is going to break down or when I have to replace a tool?
>
> Because the pace of development with sensors and wireless connectivity has accelerated more rapidly than most manufacturing plants have updated their machines, there are operational challenges to implementing digital strategies into an organization. Newer CNC equipment may have sensors already built in that allow easy downloading of analytics but older generation machines still perform their functional role very well but are not connected to any other parts of the plant. Now there are retrofit kits that enable users to install sensors on their legacy equipment in less than one hour. The functionality of the sensors varies, but users can typically select parameters that give them visibility into the machine status, heat generated from the machine, and operational statistics.
>
> ![[c182-003.webp|585]]
>
> Perisense offers low-cost retro-fit sensors that help inform production decisions on manufacturing lines. The sensors keep track of runtime, part count, process repeatability, and maintenance indicators.
>
> The challenge of digital connectivity may start with the data that one might be trying to capture. For example, a data component might be some error or inconsistency in the build. However, there is an increasing disconnect between how long it takes to acquire the data and the window of time that the information is relevant or actionable. If the error data is discovered after the build, the entire build may be disqualified, wasting expensive material and time.
>
> In conventional manufacturing similar gaps persists, especially as it refers to quality assurance. Presumably most organizations have some quality metrics in place to ensure that the parts that are being produced fulfill the customer requirements. Most of these metric systems are able to pick out an individual part or batch of parts that are out of spec once the full part is built. Digital tools based on the machine can now identify problems earlier on in the part manufacturing process. Signal irregularities or even electrical disturbances can be gleaned from mundane machine sensors and relayed back to computer systems that aim to keep a long-term cumulative view of the machine performance.
>
> #### Key Digital Requirements for Additive Manufacturing
>
> Additive manufacturing has many unique features that enable it to impact a wide variety of industrial applications. Fundamentally, the process is rooted in a digital ecosystem; no printing can take place without some sort of digital file as an input. The necessity of digital inputs avoids a major hurdle that faces other forming technologies where a 2-D drawing may suffice without any digital record. This has major implications for building a full-fledged digital thread capability within the process workflow but arguably just as important, it requires those that engage with the technology have at least some familiarity with operating in a digital ecosystem. The breadth of manufacturing sophistication and workforce training is something that should not be overlooked. Even 30 years into its existence, the AM industry faces limits on widespread adoption and operator/engineer training.
>
> Throughout this chapter, the AM digital thread will be evaluated at each step of the process workflow. As it pertains to the concept of the digital thread, we will try to maintain a consistent nomenclature; however, the nature of the additive manufacturing industry is that the acceleration of development and advances is ever increasing. The table below outlines the high-level concepts that will form the foundation of this chapter. We will cover five main sections of the digital thread: Design, File Processing, Simulation, Build Monitoring, and Quality Assurance. Within each of these sections, the methods that have been employed to retrieve data from the manufacturing ecosystem along with how end users can leverage the information to make meaningful advances in their business will be discussed.
>
> ![[c182-004.webp|585]]
>
> When considering which 3D printing workflow components have a significant digital component, the obvious component is the fundamental design input – the STL and related files. However, several other elements have a significant digital footprint, including the following:
>
> - Parts selection
>
> - Materials profile
>
> - Machine characteristics and requirements
>
> - Post-processing steps and data
>
> - Testing and inspection
>
> By using digital inputs, parts selection can be automated to assist with the evaluation of whether a part makes sense for a given AM printing system. Contained within the data of a digital part are things like geometry and part dimensions. As one progresses through the workflow the material inputs become another element of construction. Data can be generated on the type and caliber of material along with information that results in a more complete view of the operations in the facility such as usage and price.
>
> Next, the machine and process data provide a window into the actual operations that go into constructing the part. The exact data stream coming from this step will be highly variable depending on the type of process modality. Similar to traditional manufacturing, most early model 3D printers have limited ability to track and export build information to a coherent platform. Most of the time this information ends up residing in the machine and unconnected from other information generated in the full workflow. Aspects of the machine and process data that can be currently captured include build height, timing, cost as well as more fundamental machine performance details generated from data from embedded sensors. Many printers now have the ability to take a picture of each layer or provide user feedback on critical parameters such as the environmental conditions inside the build chamber.
>
> Once the parts are removed from the machine, there are a number of steps necessary to deem a production part completed. This could include support material removal, heat treatment, machining, or finishing. Most of these steps are conventional manufacturing processes that historically do not have a great deal of interconnectedness to digital documentation. Nevertheless, several printer modalities have very specific post-processing requirements and equipment that are being integrated into extensions of the printers themselves. This assists in the ability of the users to document a full digital transcript of all the activities that take place following the printing process. The reason that these steps become critical is two fold. First, since many of the processes can have a major impact on the final part properties, it is important that the end customer has visibility into the end-to-end process. Second, throughout the post-processing procedures there may be multiple employees or facilities handling each part. By documenting each part of that workflow errors can be minimized and long-term traceability preserved.
>
> ![[c182-005.webp|587]]
>
> The final stage of the AM digital workflow process is testing and inspection of the parts. There are multiple approaches to validating components and this is typically driven by the industry requirements. Many inspection methods are digital in nature whether it be dimensional analysis or material testing. Again, similar to traditional machine tools, the digital outputs may live on independent servers or platforms that are not obviously connected to a centralized repository. With all that in mind, the breadth of the 3D printing digital thread is expansive and is not uniform across even the same printing modalities.
>
> #### The Challenges of the Digital Thread for Additive Manufacturing
>
> The AM digital thread is by no means mature. While certain technologies are well established, most manufacturing, logistics, and related organizations would admit that the technology as a whole remains a new entity for manufacturing. There are three primary challenges to adoption of the digital thread in the additive manufacturing sector:
>
> - Stability of the AM Process and Technologies
>
> - Cost for Implementing End to End Solutions
>
> - Workforce that Can Build, Interact and Leverage the Digital Thread
>
> **Stability of the AM Process and Technologies** 3D printers can be considered a platform technology that enables a wide range of applications for many industries. There are dozens of printer manufacturers accounting for thousands installations globally. The relative newness of the technology and the intensive research and development underway means that significant incremental improvements or capability expansions are represented by new machines and processes. As a result, many facilities may have multiple printer modalities. Each system may have a unique workflow with different part production and processing requirements. In an ideal world, these inputs would be centralized on a data stream where information could be connected from part to part. There are software tools that are starting to connect some of the machines to gain intelligence; however it is a significant challenge to adapt to such a wide array of technologies, materials and vendor platforms and do so in a way that makes sense for multiple industries.
>
> **Costs for Implementing End-to-End Solutions** One of the biggest factors that has pushed the concept of the digital thread throughout a broad user base is the cost reductions for sensors, data storage, and high-quality internet connectivity. This set of parameters makes it possible for even the smallest manufacturer to add low cost solutions to their facility such as cameras or temperature sensors. Ultimately, this is a positive thing, but in many cases, additional data streams become unique islands of information that may not be connected to any other part of the manufacturing process. In order for the full concept of the digital thread to be realized, a significant amount of infrastructure needs to be put into place including either cloud or local databases, security protocols, and methodologies for maintaining the systems. Even more importantly, it may require manufacturing facilities to recruit different types of employees to manage these processes. Expertise in data science, machine learning, computer science, and artificial intelligence may be required alongside a fundamental understanding of how the mechanical and material aspects of the production processes work.
>
> Cost is measured not only by money but also by time for implementation. Depending on what sorts of legacy IT systems are in place at a given facility, it may take some time for facilities that are trying to modernize to integrate new platforms. This transfer becomes one of the biggest barriers to success and can push out time scales significantly. Finally, printing technology and the digital thread are not static. Things will continue to evolve and organizations can be slow in deciding when is the right time to make an investment that can pay real dividends but also not be obsolete in a few short years.
>
> **Workforce that can Build, Interact, and Leverage the Digital Thread** Assuming an organization can build a platform that enables widespread data analytics on their manufacturing processes, success is not immediately guaranteed. Data is useless unless it has some contextual grounding. Certainly, interesting insights can be gained developing machine metrics but the higher order benefits of the digital thread will come from a close collaboration and translation of real life activities on the factory floor from employees partnered with new information that is coming from the digital thread. There is a risk that having too much information being generated during the manufacturing processes can be harmful or so confusing that the tools ultimately become ignored. In many ways, the reliance on just numbers to provide top-down insight on an additive manufacturing operation is likely not going to be successful. The hope of most organizations is that the digital thread augments a workforce that together can become more efficient. This may mean that the tools will have to be designed with the existing workforce in mind and additional training would be required to make the digital thread approaches worthwhile.
>
> #### Long-Term Implications for Additive Manufacturing
>
> As 3D printing technologies continue to evolve there will be many more platforms and even fundamentally new technologies that will continue to add tools to the manufacturers’ tool belt. It is likely that more capabilities that were once segmented (such as post-processing, digital inputs) would be more integrated into the machines themselves so that users starting new will have an easier time getting deploying a digital thread strategy. Ultimately, the potential for building a robust digital strategy around 3D printing is extremely powerful. The process is driven by digital designs that can be transferred around the world (or even out of this world) with the click of a button and can make supply chains much more robust through distributed manufacturing.
>
> The other hope for more digital engagement with the manual workflow of 3D printing is that the technology will become more repeatable and stable. This has enormous implications for enabling business models for 3D printing, whether it is customized part production or building a digital warehouse of files to support repair or replacement parts. These promises are still more fantasy than reality for the average manufacturer; to implement them, the operators, engineers, and customers will need to be engaged at a level to ground the possibilities in practical reality. 7.2 The Digital Thread in Design for Additive Manufacturing Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Describe the opportunities presented by software solutions in part selection and management.
>
> - Understand the impact of design choices on the digital thread.
>
> The foundational step of any 3D printing operation is the creation of a digital design file. We covered the full process of design for additive manufacturing in detail in an earlier chapter. As we break down each step of the additive manufacturing workflow, we are going to discuss how each of these parts generate digital information that can be strung together as part of a global digital thread strategy.
>
> Digital design tools are not new for manufacturing. In fact, they have been around for the better part of several decades. What is different for AM is that they are a requirement for starting the process. A two-dimensional drawing, even if it is fully developed, will not suffice in the workflow process. Therefore, any user needs to be able to access a CAD tool to build a 3D model. This often becomes a hurdle for organizations who are building their additive manufacturing strategy because many or even most of their parts are generated for conventional manufacturing processes with 2-D drawings. Even if the part is a good business case for 3D printing (perhaps a low volume repair part or some high value component), the first step is building the model in three dimensions.
>
> Throughout this chapter, we are going to be touching on two main aspects of how design interacts with the AM digital thread. The first is through the creation of these digital files and the types of digital tools are required to do that. The second area that we will be discussing is how the design approach influences all aspects of the 3D printing process and ways that companies are trying to build tools specifically for 3D printing modalities.
>
> #### Digital Design Creation
>
> There are many different software tools available that allow a designer or engineer to construct a part in three dimensions. Typically, these approaches live in the realm of parameter-based modeling where a solid model is developed and once it is ready for export to the 3D printer the file is converted to a triangle mesh. There are certainly other types of modeling based on scanning (point clouds) and more surface based modeling approaches that can be utilized in 3D printing, however for the most part the majority of 3D printing files start in the region of solid modeling.
>
> ![[c182-006.webp|585]]
>
> Because the vast majority of traditionally manufactured parts are not 3D printed, the legacy CAD and solid modeling companies have a wide range of software options that can be adapted to 3D printing. Some of the most common industry stalwarts are SolidWorks (Dassault Systemes), Onshape, PTC, Autodesk, and Siemens NX. There are also numerous free or low cost CAD software systems on the market. The primary function as it relates to 3D printing for these tools is the creation of the digital model. However, the CAD design process is actually a very small portion of the capabilities of these software tools. Most CAD systems have the ability to create complex assemblies, do different levels of part or process simulation, and manage bill of materials.
>
> Many of the traditional CAD systems also have embedded workflows that are dedicated to specific industry applications. For instance, in the dental or medical space, imaging equipment is often used to create digital designs to assist with surgery or medical implants themselves. In these cases, point cloud data from various scanning platforms needs to be converted to STL but at the same time patient data and prescription information should be documented alongside this information. These types of workflows are where the current landscape in 3D printing is often limited because operators start to have multiple files that connect to the same patient. Manufacturers must then come up with a system to continue to manage that information as it goes into the printer and a subsequent database, ultimately landing back with the customer or patient.
>
> Something to keep in mind as we think about the digital thread is the way in which designs are built and disseminated amongst a team. In some cases, part designs are managed by a single individual that is enabled by their own single software platform. In many other cases there tends to be a sharing of CAD or design files between numerous people in an organization. This is often one of the big reasons that individual companies will tend to have a company wide policy of only using one brand of design software as it can be challenging to move design files between different CAD platforms.
>
> There is also a trend to deploy cloud-based CAD design tools that further enable collaboration within an organization. The principle advantage of having a cloud-based solution is that software tends to become obsolete over time without routine updates. Cloud-based systems are updated at a more regular basis, often with a subscription model for the user.
>
> It is important to always keep in mind that 3D printing is one of many tools in the manufacturer’s toolbelt, and that the use of the technology does not always guarantee improved outcomes on every dimension. We have discussed in earlier chapters the ability of 3D printers to produce parts that are highly complex with design features like internal passageways that may not be easily replicated in conventional manufacturing. The addition of these features may allow for lightweight parts that can improve overall performance. Typically, a complex structure may only be a portion of the overall part geometry, but can still cause challenges within existing CAD files because the geometry file becomes larger. Long term, it is also a consideration as most designs are not static. Users should consider how and who might be able to edit a part in the future for improvement or including advanced features.
>
> We have been discussing the basic tools for creating the digital files required for 3D printing. As you think about the application of the technology within an organization, a part design is not something that just materializes one day and is complete. Instead, any design file goes through numerous iterations through the prototyping process before it is finalized for production. The current STL file format does not offer an embedded iteration history in the file. A user can use an internal naming convention on the specific file to signify changes, but this is certainly a limitation of the file type. From a digital thread perspective, this does introduce potential version control issues into the process of production printing. In order for full traceability to be documented, there needs to be at minimum a process to ensure that a file is locked at a particular version signifying date and time of the last change. Not only is this important for internal organizations, but is important for organizations that are outsourcing their printing to service bureaus or contract manufacturers because there are limited controls to who can make changes to a design once they have the digital files.
>
> #### Part Selection and Management
>
> We have covered throughout this text the mechanics of designing parts for AMalong with software tools that enable that process. Up until this point, we have neglected a discussion on the ways to digitize the selection of what parts should be 3D printed. We already know that there are good and bad part choices when it comes to the technology, but as the technology becomes more improved, the hope is that the combination of geometry, materials, cost, and performance of 3D printed parts becomes more comparable to traditional technologies.
>
> There are basic screening techniques that can be applied to help organizations decide what is a good candidate for 3D printing. Organizations must consider the digital design information such as part dimensions and features. They must also gather and assess costing and material requirements, which are critical elements of the 3D printing digital thread and ultimately help inform the pathway of production for many parts.
>
> ![[c182-007.webp|577]]
>
> At the moment, the process of selecting suitable parts and design spaces for AM components is mostly a manual process. The process is relatively slow, and requires a team with expertise in the 3D printing technology space to evaluate all the potential options. Emerging digital decision approaches have been commercialized to streamline that process. For example, Castor is an automated part screening software that informs manufacturers when it is beneficial to use additive manufacturing.
>
> #### Design Implications that Impact the Digital Thread
>
> We have emphasized the importance of contextualizing your 3D printing designs within the entire process workflow. Many of the elements involved in design approaches require a strong partnership between the user and the software tools to enable a successful thread of information. There are efforts to enhance the connection nodes between design variables with underlying file types like 3MF. However, the adoption rate of new fundamental approaches to replace files like STL will undoubtedly take time to iron out of the system.
>
> In the meantime, users should focus on best practices to engage the operators and technicians of the equipment to leverage the most appropriate software relevant to their industry. This may sound obvious, but some organizations may not need the most expensive or advanced design tools with all the latest features because they may only use a small subset of their capabilities. As with most applied elements of the manufacturing sector, a thorough understanding of the critical workflow elements, led by those who operate the equipment, typically gleans the most insight.
>
> The 3D printing sector should not be thought of as a static entity. There is a constant updating of processes and procedures in relation to the overall organization, facilities, and machinery. In some ways, the job of the user is never done in finding a way to optimize the process of structuring designs both for functionality in the real world but also in a digital sense to optimize the process for their construction. Part design is not only the foundation of the overarching 3D printing process, it is also the foundation upon which the 3D printing digital thread is built. The software platforms that are utilized in the beginning of the workflow to create a part underpin what decisions can be made with the digital thread later on in the process of part production.
>
> In some cases, all design tools will reside within a single operational platform. In other cases, the software tools used to perform one aspect of the design process may be incomplete for a future step, and we need to connect that information to another software platform. These connection points are what make the digital thread so “bumpy.” We rely on operators and engineers to know what data is meaningful to keep across the timeline of the part. But the body of knowledge is not always transferable to every printing platform, new material, or design need. Many organizations go through a painful growth stage where the nuances of each machine are mapped out over a period of several months or even years to identify what signals are strong and impactful for the process.
>
> Design factors that influence final parts and the digital thread include:
>
> - Software platform
>
> - Design approach (CAD, surface modeling, etc.)
>
> - Build orientation
>
> - Printer
>
> - Materials
>
> - Collaboration requirements
>
> - Intellectual property considerations
>
> The creation of the digital file is only the first step in the printing workflow. As we build upon the subsequent steps we will continue to discuss how the data generated can influence the outcome of each 3D P\printed build but hopefully provide you with the tools to consider how best to construct your own AM digital thread that is most relevant to your industry and organization. 7.3 Processing a file for 3D printing Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Describe and prioritize the impact of the digital thread in file processing.
>
> - Explore various software solutions for AM file management.
>
> - Identify opportunities and impacts of AM-based distributed manufacturing on the digital thread.
>
> - Understand the basic intellectual property and information security considerations of additive manufacturing.
>
> The previous section highlighted the process of producing 3D printing ready files and the data concepts that go into their production. As we move into the next part of the workflow, we want to focus more precisely on the connection that the file has to the broader 3D printing process and business model for the organization. While 3D printing has a heritage in prototyping, the fact remains that the push for most organizations, involved directly or indirectly with the industry, is for production. This means that the volumes of parts are going to be potentially higher (meaning more data loads) and higher stakes for data management throughout the lifecycle of the parts. For instance, medical device parts would require a lifelong traceability story that connects the part with the manufacturer and ultimately the patient. Also, those that are operating manufacturing facilities for 3D printing will certainly have multiple projects, customers, and part requirements. These elements need to be documented correctly to maintain operational stability but also to more fully understand the business of 3D printing. Data points such as printer up time, material usage, and reject rate are important for users to assess how well their operations are functioning.
>
> ![[c182-008.webp|576]]
>
> #### 3D printing Job Management
>
> One of the biggest advantages of 3D printing is the fact that no tooling is required to build an individual part. Conceptually, you are able to produce a set of parts every build that is produced on a given printer. This has many implications including the ability to customize components for several customers in a single job or do small batch production in a cost effective manner. However, as you start to think about the combinations of parts, build data, cost, material usage, and customers, it gets overwhelming quite quickly. As the industry moved along the transition from prototyping to production, many companies had built solutions by hand in spreadsheet software to document some of these values. However, more machines and builds makes some of these basic approaches challenging.
>
> One of the first steps for many production manufacturing operations is building in a tool to connect their printer usage and the cost of operations. This step is often required as part of basic operations for many companies because the upfront investment in equipment is on the order of several hundred thousand or even millions of dollars. The most common approach is to build a cost model for each printer that calculates the cost of each part in the build based on a set of variables such as material, recycling rate, build geometry, number of parts in the machine, machine cost, time, post-processing, and finishing requirements. Building an exact cost model can be quite challenging and even more complex at the organizational level because there may be several types of printers involved in the production process. The outputs from these cost models typically have two functions. One is to provide insight for the printer operator on how much usage the organization is getting out of the machine as well as to guide things like personnel required or material ordering. The other critical use is the understanding of how much to charge a customer.
>
> A good way to understand how some of these models work is by exploring the websites of service bureaus around the industry. These companies enable their customers to submit a digital design online and will print the part for a fee. There are large service bureaus that have multiple printers, materials, and technologies in which you can select the appropriate fit for your part. Pricing will often differ based on those selections along with the lead time required.
>
> AM is not a one-size-fits-all solution for every physical part. It is better to consider AM as one of several manufacturing processes. With that in mind, the cataloguing and management of parts and inventory already has a digital environment built around it. Database companies such as SAP, Oracle, Microsoft, Salesforce, JobBOSS, and IBM have created products that allow for end-to-end supply chain management for organizations to track customer orders and manufacturing. Many of those products were built prior to widespread AM integration into that industry or application, so the integration between these legacy platforms and the information generated during the AM process and customer requisitions was not always connected. It is also the case that the methods of production that are unique to AM don’t always align with traditional manufacturing tools or could quickly overwhelm the systems. The other challenge has been that there is limited software integration between the printers themselves and management software tools requiring manual entry of data.
>
> There are several companies in the additive manufacturing industry that have built solutions to address these problems.
>
> The companies are listed below along with links to their websites showing a more complete view of their feature set. Fundamentally, these companies are aiming to add another link in the additive manufacturing digital thread to connect the full story of the digital design with the business of operating a facility where manufacturing is taking place.
>
> ![[c182-009.webp|585]]
>
> vehicle shapes. However, due to the print bed limitations, larger parts need to broken down into smaller, separate prints. The process of manually dividing parts comes with a feature that allows for the easy splitting of a part at a specified location, along with the ability to automatically create positioning pins, reducing
>
> #### Distributed Manufacturing
>
> The concept of distributed manufacturing states that a single product can be made in parallel from multiple manufacturing sites that are closer to the end customer. Thinking about this in the context of AM, we come to the definition of a single digital file being able to be manufactured at multiple locations on similar or the same equipment. This is in contrast to most conventional manufacturing approaches where a part is mass-produced at a singular location, then shipped to multiple customer or warehouse locations. The advantage of AMin this equation is that by having a series of locations that are able to produce 3D-printed products on demand is that supply chain challenges offered by traditional approaches such as high inventory costs and over producing products becomes more manageable. The model for 3D printing allows for a more nimble approach to manufacturing that could result in the product being closer to the end customer and leaves companies with flexibility to better manage their stream of product. From a digital thread perspective, this fully relies on the ability to transfer data between multiple organizations in a consistent manner without compromising the quality of the product.
>
> Some companies such as Fast Radius and UPS have teamed up to apply this model in a real-life context by having printing facilities near regional air distribution centers that give companies the ability to print a part during the day and ship it to anywhere in the US overnight. Ultimately this success of this model would require end-to-end connectivity with the digital design, printer, and material information but just as important is the communication between all the parties involved to manage quality along these dimensions to incorporate the approach into a sound business model.
>
> ![[c182-010.webp|570]]
>
> the airfield. Large aircraft rely on thousands of parts, and airlines and other organizations have can have significant logistical challenges to keep them in stock at every possible location they may be needed. Shipping them takes time and money, so distributed manufacturing is an efficient and effective means of repair. (credit: U.S. Air Force photo by Staff Sgt. Marquis Russel on DVIDS, Public Domain).
>
> #### Security and IP Considerations
>
> The digital nature of the AM process has many positives that enable the flexibility in production approaches, rapid collaboration, and the ability to produce parts without costly tooling. However, one of the implications of this flexibility is the reliance on digital files that on the surface do not have much in the way of intelligence built into them. A standard CAD, STEP, or STL file may dictate geometric requirements, but other details such as materials, quantity, and who (or who is not) authorized to print the file are not controlled as a default. Compared to traditional manufacturing, this has profound implications for manufacturers as they think about AM as an end-to-end solution for production and how it relates to the security of their product designs as well as intellectual property.
>
> From a design security standpoint, we have to take a step back to understand the different models that organizations may use to produce 3D printed products. The first approach may be to have an internal 3D printing production capability that allows them to control the full process from start to finish. In this scenario, the main security considerations remain internal to the employees and systems of the organization. An alternative approach to fully internalized AM is the scenario where the printing is done externally at a contract manufacturer. This tends to organize itself in which the parent organization develops and owns the engineering designs and shares these digital files with a manufacturer. Users should make sure that they fully define the extent of these relationships and how much leeway the final manufacturer has in building the parts. For example, defining the full extent of the production process is very important. Aspects such as build orientation, printer, and material parameters should be well defined and documented in any relationship. It should also be made clear that there are strict limitations on production of the parts to the amount ordered.
>
> This brings us to a second and important consideration for the digital thread: intellectual property (IP). The wider availability of AM technologies, due to lowered costs and increased quality, has increased access to the machines and materials. The ability to produce an individual design is available to far more people and organizations. This means that control of the digital designs, especially those with critical IP design data, opens up new risks for manufacturers. One risk is that someone or a competitor may copy a design and produce it on their own 3D printing system. Additionally, someone may take a design and produce it in such a way that was not intended. For example, a part could be counterfeited or produced on a subpar printing process; if subsequently delivered to a customer, the lower-quality, knock-off part if it could cause injury or equipment damage. In such a case, it is not always clear where the liability or fault lies: Is it the design owner, the material supplier, or machine operator/manufacturer? While these are all serious concerns, there are companies such as Identify3D who are looking to enhance the security of the 3D printing file process.
>
> An alternative risk is the one posed by the technology capabilities itself. For example, 3D scanners were developed in part to capture the geometry of existing parts. When used within an organization, there is no IP risk. However, the same devices can be used to copy other designs and completed products in order to counterfeit them or repurpose the design. To counter some of these efforts, companies can use novel materials or create elements that show authenticity. For example, the geometric flexibility of 3D printing allows also unique markings to be made on the inside/outside of the part in such a way that it cannot be easily scanned or replicated. With other types of IP theft, such as copying the materials mix, companies may protect information and issue non-disclosure agreements among their employees, contractors, and suppliers. There are even practices of inserting tracer materials to show the authenticity of a build. 7.4 Simulation Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Describe the use cases of simulation and their impact on the digital thread.
>
> - Differentiate between part simulation, build simulation, and other simulation types.
>
> - Understand the importance and several means of build monitoring.
>
> Part simulation is a part of the additive manufacturing workflow that has been becoming increasingly more prevalent. Visualizing and analyzing the structural properties of a part is an integral step in producing high-quality, effective components with the hope to reduce iterations and failed builds. We discussed simulation approaches in earlier chapters and the aim of this section is to tie in the technical approaches we’ve covered with the digital thread structure. There are two main facets of simulation that will be considered for this context including part simulation and build/process simulation. Ultimately, these two approaches are heavily reliant on one another as well as the full context of the printing
>
> #### Part simulation
>
> Part simulation consists of evaluating a part’s mechanical performance when subjected to a variety of different conditions. The simulated introduction of different physical loads, temperatures, deformations, etc can help identify the structural integrity of the various geometries that make up a part. These processes are incredibly useful in finalizing the design of a part that will be efficient in terms of material usage (and therefore cost) as well as mechanically sound enough to withstand its intended use. An additional aspect of part simulation is design optimization. Many simulation softwares geared towards additive manufacturing include the capability to optimize a part’s design for 3D printing. Design optimized parts take advantage of unique capabilities of 3D printing, utilizing geometries that would not be possible with traditional manufacturing. The two main types of part optimization we will go over are lattice creation and generative design. Both of these design optimization techniques result in parts that require less material to print, while maintaining the same physical properties of the original design.
>
> **Lattice creation** Lattice structures are design configurations based on a repeated unit cell which can be a hexagonal, honeycomb, or other geometric pattern. Integrating lattice structures into a part’s design can help reduce the part’s mass, and therefore weight without compromising the structural integrity of the design. Many software programs are capable of automatically generating them into an existing part. Companies like Altair, Autodesk, and nTopology provide software that automatically integrate optimized lattice structures into your part designs, with options to change parameters such as the unit cell geometry or lattice density.
>
> **Generative design** The second type of part optimization, generative design, achieves similar results to lattice structures in that it helps reduce a part’s weight without compromising strength. The generative design process is iterative, meaning that the simulation tool will attempt to meet a set of defined constraints through many different design options. The generative design software will identify the most integral geometries of a part and keep them as intact as possible, while removing any unnecessary mass that serves little to no purpose in terms of structural strength. Also similar to lattice structures, generative designs are unique to additive manufacturing and would be impossible to produce using traditional manufacturing methods.
>
> **Build Simulation** Build simulation is another part of the additive manufacturing workflow and is used to visualize and obtain insight of the 3D printing process of a part. Build simulations can be used to predict the layer-by-layer results of a 3D printing process under specified machine parameters and can help ensure that 3D printing jobs will not fail. Mitigating possible print failures is a key aspect of maintaining the efficiency and cost effectiveness of an additive manufacturing operation.
>
> Process optimization: Simulating part builds helps identify all of the possible reasons for print failure, and will allow you to ensure that parts are printed at the best possible quality. Process simulation software will allow you to set the different parameters for the 3D printing process, and visualize how they will affect the final printed part.
>
> Build speed: Nearly all AM build simulation software will indicate the time in which it takes the specified printer to produce a part. This information is valuable not only for identifying the turnaround time on individual parts, but also for ensuring efficient machine utilization. Additionally, the mechanical properties of printed parts is affected by the orientation in which it was printed. Different orientations can result in different print times, as an orientation that requires more support will generally take longer than a print that does not. Build speed is a key element to track in an additive manufacturing production line, as it plays a notable role in optimizing machine uptime and ensuring that production is as efficient as possible.
>
> ![[c182-011.webp|585]]
>
> Part optimization: The insights gained from process simulation can also be used to identify important mechanical properties of the part to be printed. Part deformation is one of the key factors you are able to simulate, and provides an accurate representation of how a 3D printed part will deform after being printed. Additionally, the temperature gradient of a printed part can be simulated to help identify areas where mechanical properties may be affected. Since this simulation can be quicker than the full deformation simulation, it is useful for locating places where deformation may occur.
>
> Support Structures: Support structures, generally, are needed when a part has overhanging features that are not supported by anything below them. These structures are usually printed at different settings (density, infill, etc) than the actual part, and are constructed so that they are easily removed from the final printed part. Most build simulation software will automatically generate supports based on the overhanging features of the part. The need for supports also varies from printer to printer, with some machines being capable of printing larger degree overhangs without any support structures. It is important to determine your printer’s capabilities before including support structures in your prints. This can be done with a number of “overhang tests” that can be found online. While including support structures will increase a part’s build time, and results in additional post-processing steps, it may be necessary to ensure that a part is properly printed.
>
> ![[c182-012.webp|585]]
>
> Dassault Systemes’s software, Eviation was able to simulate the aerodynamic behavior of their design, and identify the dynamic and static loads that would occur during flight. The cloud capabilities of the software manufacture lighter engines in order to decrease drag on their UAVs and increase flying efficiency. Utilizing the nTop platform, Cobra Aero was able to introduce an internal lattice structure to their air-cooled engine cylinder,
>
> #### Build Monitoring
>
> As we continue to build out a model of the digital thread that for the AM workflow the area that arguably has the most data (in terms of pure memory required) is monitoring of each layer in the build. Any 3D printing process is built on the concept of consolidating layers upon other layers to build a fully dense part. Most printing processes have a layer thickness somewhere in the range of 40-150 microns which translates to potentially thousands of build layers per part. This ultimately becomes the single biggest area for variability for a 3D Printed part. From a 3D printing digital thread perspective there are a few concepts that we will cover.
>
> The first area is simply being able to document process details about each build during the process of construction as well as compiling data from each individual layer. Depending on the printer modality there are different levels of detail that can and should be monitored during the process. In nearly all printers some elements of the machine operation should be documented (temperature, layer thickness, inert gas flow, energy inputs). For most machines, the operator has some levers to pull on this when they start the build. Lower cost printers generally do not have much in the way of sensors that can output to an accessible software data stream. This leaves the user in a trusting position to make sure that the part is constructed in a way that meets the requirements. As the industry targets more applications in the production environment, the demand from customers is that machine manufacturers allow access to a variety of sensors within the machines to enable full build visibility.
>
> Some examples of build monitoring platforms are shown in the following table. EOS and Renishaw enable build monitoring data through their DMLS Platforms. 3D Systems Examines the Build Process of Polymer Laser Sintering
>
> ![[c182-013.webp|585]]
>
> MTU Aero Engines has been using EOSTATE for process development and quality assurance in the additive series production of borescope bosses for Airbus A320neo engines. This has allowed them to completely eliminate any additively manufactured. Metal AM would allow for the integration of lattice structures into the implant’s design. Using Renishaw’s RenAM 500M metal 3D printer, IMR was able to confirm that their AM spinal implants had mechanical
>
> The second area that is important to consider due to the layer upon layer process is that any error in a single layer could potentially be catastrophic to the build process or render the part not usable. So while we have been talking about many aspects of the digital thread being historic in nature (recording data that has occurred) there is another forward-looking application: Manufacturers can use information during the build process to prevent or solve for error-prone directions in building a part. While this is an opportunity, it has a significant data load. Even a simple thermal scan of each layer of a build will result in terabytes of data that needs to be stored and analyzed. To do that at scale for multiple machines on every build is extremely challenging. However, there are tools that are being developed to quickly analyze this information use it to solve for issues in the build.
>
> Ultimately, all of this information could be documented and transferred for every part that is generated, allowing manufacturers and product companies to have a before, during, and after set of data for the construction of the component with the hope of providing a robust quality summary. 7.5 The Digital Thread in AM Quality Assurance, Post-Processing, and Standards Alignment Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Describe the importance and impact of quality assurance on the additive manufacturing digital thread.
>
> - Identify post-processing steps and decisions that impact the additive manufacturing digital thread.
>
> - Discuss the was in which industry and related standards and external requirements impact the digital thread.
>
> One of the most exciting opportunities for the implementation of the digital thread into real world production applications in the 3D printing sector is for quality assurance. A digital data approach, as described above, can provide a deeper perspective on the end-to-end process of part development, which quality assurance personnel and software could incorporate into their efforts.
>
> With this opportunity, there also challenges, such as the following:
>
> - Many variables, no consistent framework. Currently there are over 100 variables that need to be resolved, documented and stored for each production AM Part.
>
> - No centralized data source. Companies are having to build bespoke tools to track and store this information or are allowing teams to stand up siloed solutions, which may or may not map to industry standards.
>
> - Knowledge transfer and data retention is fragmented. Teams warehouse their own data and documentation is inconsistent – when people leave, so does the information.
>
> ![[c182-014.webp|579]]
>
> If we examine the full 3D printing workflow, we see that there are a number of entries that should be documented in order to maintain a traceability record on each component.
>
> ![[c182-015.webp|585]]
>
> - Machine ID
>
> - Model
>
> - Serial Number
>
> - Configuration Date
>
> - Recoater Configuration
>
> - Build Plate Material
>
> - Preheat Temperature
>
> - Purge Gas
>
> - Ventilation Flow Rate
>
> - Oxygen/ Temperature Limit
>
> - Layer Thickness
>
> - Build Date
>
> - Operator
>
> Organizations seek to address this issue and keep track of these variables. For example, TRACEam is a software tool that allows users to document and input all their production 3D printing data into a single platform, tied directly to the machine workflow that is most relevant.
>
> One of the greatest challenges with quality management for additive manufacturing approaches is the fact that each individual user of the technology may need or want to be presented with different data. This could be driven by a specific printer but also the user’s industry. For instance, the qualification requirements for the medical device industry differ greatly from that of aerospace or automotive. There are a handful of standards that are listed in the literature that provide a benchmark for these data sets and many can be found in the documents listed below:
>
> ![[c182-016.webp|585]]
>
> Another element of quality management is the warehousing of information that is pertinent to the materials and processes of the applications in the industry. There are several areas where this information is being stored for users to analyze and apply in their digital data ecosystems:
>
> #### The Digital Thread in Post-Processing
>
> Post-processing varies by the printing modality, and may include heat treatment or surface treatment of parts. The quality requirements most often documented are simple completed/non-completed. For some organizations, there are broader (and more expensive) end-to-end ecosystems where a series of machines for material and part inspection are all connected in the same software platform. This allows a single part to be transferred inside an existing database connected to a set of machines.
>
> Let’s work through an example for metal powder bed fusion. When a part is ready for production, a material needs to be selected. If this part is going to be produced to fit a specific standard or industry requirement, most likely there will be some documentation of the material characteristics of the feedstock going into the machine. In some cases, the material vendor shares a written Certificate of Conformance with the entity that is printing the part. This will include characterization details such as material composition, particle size distribution, and morphology details.
>
> For those organizations going beyond this specification, they may need to do additional screening on their in house equipment such as particle size analyzers, SEMs, flow meters, or DSC’s. Each of these tests typically take place on external test equipment (which is designed for all types of materials, not only AM materials), and the data can be outputted to a spreadsheet or test report. Even at this early stage, the team has created a substantial amount of data that may not be directly tied into an organization's digital thread. (Think of it like an island within the workflow.) Next, the material is processed in the machine and goes through a variety of thermal change before consolidating in its final shape. The machine and process data is another island of information.
>
> Finally, a third island of data is created during post-processing and inspection of the part once it is removed from the machine. This could take the form of part scanning like CMM or even CT Scanning to offer users a validated inspection record.
>
> In other words, the data can be analyzed after the fact but in-situ changes or trends are much more difficult to process because the amount of data that is connected in a standard additive manufacturing is a combination of data islands and operator intuition.
>
> An additional hurdle in quality management of 3D printed parts is the difficulty of achieving process repeatability and part-to-part reproducibility. The multitude of different process parameters, along with inconsistencies in buld-to-build job management, can make it difficult to 3D print identical parts across multiple build cycles.
>
> **Trends and Consolidation in the Quality Management Digital Thread** Inspection equipment of manufactured parts is becoming more digitized, which allows manufacturers and organizations to leverage machine learning and artificial intelligence. Since part inspection is not unique to the AM production process, the companies in the space have been looking to improve these tools for all manners of manufacturing. Some have taken the approach to build a suite of hardware and software systems that can talk to one another in a similar ecosystem. Others have approached the problem by applying lower cost scanning tools and matching them up with high powered data analysis tools.
>
> With inspection, one of the fundamental challenges is deciding what to inspect and to what degree. Part complexity, material, and size all come into play when thinking about approaches. Alongside our discussion of the digital thread is a conversation about automation. There are certainly inefficiencies in most current 3D printing workflows requiring heavy manual inputs, and part inspection is often one that relies the most heavily on this integration with the user.
>
> Overall, when considering the digital thread for quality management, manufacturers must think about the balance between how much data is being manually captured versus automatically captured, and, perhaps more importantly, how much is being analyzed by operators and engineers versus being automatically analyzed.
>
> #### Applications of Standards in the 3D printing Digital Thread
>
> Based upon the rapid pace of change throughout the sector, the addition of standards to benchmark and ground approaches to the technology has lagged behind. Most of the standards that have been generated in the industry have been rightly focused on the process and materials. The American Society for Testing and Materials has a working group dedicated specifically to additive manufacturing (ASTM F42). Collaborations between them and the international community, embodied by the International Organization for Standards (ISO), have produced a series of detailed documents to help guide users along their AM development cycle. Many of these standards do provide details on elements of vocabulary and structure for a consistent language across the various platforms but very few report on specific standards relative to the digital elements of 3D printing.
>
> In addition to the AMMD system architecture, the NIST team along with a series of collaborators have created a common dictionary to help users, machine producers, and software companies across the industry develop new tools to increase capabilities among the AM digital thread.
>
> As with many elements of the 3D printing sector, analogous efforts have been taking place in technologies such as machining for a number of years as well. The MTConnect platform is a device information model that helps organizations and teams define a series of structures within their machines that can be outputted to a common data structure. This is an effective tool for some aspects of manufacturing; however given the range of data streams that could be tapped for AM, the variable set can become much wider than a technology like machining. This has led to an approach by many machine manufacturers of 3D printing equipment to build their own software connectors (APIs) that can transfer data to partner software platforms. In some ways having a unique API is a competitive advantage for these organizations but the ability for software developers to have widespread interoperability is highly limited with this approach.
>
> #### Approaches to integrating the Digital Thread in an Organization
>
> The opportunities presented by the potential of an end-to-end digital AM thread are enormous. We have discussed how the fundamental inputs (a 3D Digital CAD) start the process of 3D printing, and that through the workflow there are a number of interactions that reside both in the digital as well as the physical realm. As we think about how this ecosystem will have an impact on the additive manufacturing sector, it is useful to think about this question from three different perspectives: the printing machine manufacturer, the operator processes and support equipment, and the end user.
>
> The first is within the 3D printing machine manufacturer space. There are dozens of different machine manufacturers producing equipment for different materials, end uses, and customers. Most equipment manufacturers are focused on providing their customers with a stable platform that delivers parts on a repeatable basis. Historically, because many of the platforms were targeted towards the prototyping market, the necessity to have additional software integrations outputting machine analytics or costing was not really necessary. It was also the case that most printer manufacturers were not considering how the technology could relay data from other parts of the 3D printing workflow. That is slowly changing, and the ability to connect machines is coming down in price. WIth that said, the structure and format of these data flows remain at the early stages of usefulness. Efforts such as the MTconnect platform alongside third-party vendors in the AM software space are building that digital functionality space along with efforts from NIST and other standards organizations to structure the data for the end users.
>
> The second perspective is from the standpoint of support equipment and steps involved in the 3D printing workflow. There remain a number of steps that are not machine-centric and often rely on actions of people involved in the operations. This includes aspects such as those associated with the material and material characterization alongside all the post-processing and inspection elements that come with any build. These aspects are starting to get integrated into the digital thread and are critical elements for end-to-end quality assurance for the process.
>
> Finally, the third perspective is based upon the end user. There is a wide range in knowledge regarding AM technology throughout the greater manufacturing environment. Current manufacturers may not have deep experience with the technology, and personnel may not have had AM as a core part of their education or training. Also, there are so many technologies that it is hard for any one person or even one organization to be an expert at every single platform. Often, the adoption and investment in AM equipment and processes comes with high expectations and showing feasibility for a particular application is the first order of business. Ultimately, a mature digital thread that enables users to have an easy way to increase the effectiveness of their operations will help drive more usage and business models for the technology.
>
> ![[c182-017.webp|46]]

## Summary

> [!sec]- Read Summary
> Even though there is still a lot of work to be done when it comes to the 3D printing Digital Thread the long term implications of the potential will continue to drive innovation in the space. The key learnings from this chapter rest fundamentally on being able to assess the digital data being generated at each step of the additive manufacturing workflow and being able to tie this information back to meaningful and beneficial areas for users of the technology. Certainly as you continue on the journey of understanding and applying the lessons of this textbook, keeping in mind the AM digital thread is an important element to further enhance your ability to leverage the technology in a way that is beneficial to your career, business, and customers. Review Questions
>
> **1** . What industries could most benefit from a thorough digital thread?
>
> **2** . What data might be most useful to manufacturers in these industries?
>
> **3** . How can manufacturers leverage this data not only for their own internal purposes, but as a method of providing value to their customers?
>
> **4** . Which is the least commonality of all AM processes? a. A layer by layer approach b. Use of powders c. They can be described with describing the layer, energy and material d. Starting at the design concept phase
>
> **5** . Which is not a question used to define any AM process? a. How is the layer created? b. How is the energy applied?
>
> c. How is the DfAM applied? d. How is the material applied?
>
> **6** . What layer or layers of a part might be most worth monitoring at higher detail?
>
> **7** . How can you utilize build monitoring data to inform decisions regarding subsequent prints? Discussion Questions
>
> **8** . What industries or companies do you think might most benefit from distributed manufacturing?
>
> **9** . How might the increased prevalence of personally-owned 3D printers affect a manufacturer’s ability to sell replacement parts?
>
> **10** . How can companies that utilize additive manufacturing best convey to their customers that their 3D printed parts/ components are quality checked to the latest standards?
>
> **11** . How would you manage the quality inspection of a product that contains both additively and traditionally manufactured components?
>
> **12** . What do you foresee as possible roadblocks to the widespread adoption of uniform AM quality standards? Key Terms
>
> #### 7.1 Digital Trends Throughout Manufacturing
>
> Data stream
>
> #### 7.3 Processing a file for 3D printing
>
> Distributed manufacturing, Intellectual property
>
> #### 7.4 Simulation
>
> Build monitoring

> [!pagefoot]
> [[182 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
