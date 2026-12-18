---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 177
page: "source"
field: "mfg"
title: "177 Core AM Technologies and Supporting Processes"
pdf_pages: [25, 48]
tags: ["oc/ch177", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 177"]]})
```

> [!tabs]
> **Source** [[177 Simple Notes|Simple]] [[177 Trainers|Trainers]] [[177 Derivations|Derivs]] [[177 Flashcards|Flashcards]] [[177 Practice Questions|Questions]] [[177 Exam Paper|Paper]] [[177 Definitions|Defs]] [[177 Equations|Eqns]] [[176 Source Notes|◀ 176]] [[178 Source Notes|178 ▶]]

# 177 · Core AM Technologies and Supporting Processes

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 177, "strip": true})
```

> [!hero] Chapter 177 · Source Notes
> Verbatim text of OpenStax, *Additive Manufacturing Essentials*. CC BY 4.0. Access for free at openstax.org. Book pages 25–48 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 177, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 177})
```

> [!toc]- Contents · 4 sections
> [[#Introduction|Introduction]] [[#Chapter Outline|Chapter Outline]] [[#2.2 Vat-based Processes|2.2]] [[#Summary|Summary]]

## Introduction

> [!sec]- Read Introduction
> ![[c177-001.webp|720]]

## Chapter Outline

> [!sec]- Read Chapter Outline
> 2.1 Processes and Process Organization 2.2 Vat-based Processes 2.3 Powder Bed Processes 2.4 Liquid-Addition Processes 2.5 Molten Material-Addition Processes 2.6 Solid Material-Addition Processes 2.7 Supporting Processes
>
> ![[c177-002.webp|153]]
>
> Within this chapter, we will walk through the various technologies and supporting processes used in additive manufacturing. These will include additive polymer, metallic and ceramic processes. In addition, we will present supporting technologies that transform AM from initially fabricated object to the completed part. 2.1 Processes and Process Organization Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Describe the basic categorization of AM technologies originally developed by ASTM.
>
> - Describe the limitations of ASTM definitions.
>
> - Apply the AM subfunctions.
>
> During the early 2000s, engineers were continually inventing new AM machines and technologies. With each new development, they brought forth a new process with specific advantages and disadvantages in relation to others that already existed. These new AM technologies required different types of energy sources, feedstocks, and material types, and it soon became confusing for people – even those with deep expertise and experience – to understand exactly what type of AM was being discussed.
>
> To solve this confusion, in 2012, the American Society for Testing and Materials (ASTM) F42 committee defined seven categories of AM processes, as follows:
>
> - VAT Photopolymerization - process in which liquid photopolymer in a vat is selectively cured by light-activated polymerization
>
> - Material Jetting - process in which droplets of build material are selectively deposited
>
> - Binder Jetting - process in which a liquid bonding agent is selectively deposited to join powder materials
>
> - Material Extrusion - process in which material is selectively dispensed through a nozzle or orifice
>
> - Powder Bed Fusion - process in which thermal energy selectively fuses regions of a powder bed
>
> - Sheet Lamination - process in which sheets of material are bonded to form a part
>
> - Direct Energy Deposition - process in which focused thermal energy is used to fuse materials by melting as they are being deposited
>
> By grouping AM technologies into seven different types, it became easier for people to understand exactly what type of AM technology was being described. However, the development of process variants and hybrid AM processes began to accelerate at an unprecedented pace. By 2019, processes were being created that did not fit neatly into the seven categories.
>
> To maintain the classification method and develop a more logical way to differentiate between the technologies, experts began looking at the AM process itself in combination with the subfunctions are used to create a part. Specifically, how each Layer is created, where or how the Material feedstock is added to the layer and what Energy source is used during the process.
>
> Additional post-processing and, sometime, Densification steps, described below, may also be required for some processes. Table 2.1 defines the options for each of these technologies and how often they are required.
>
> ![[c177-003.webp|585]]
>
> **Table 2.1** Overview of downstream processing requirements for each AM process (Original data compiled by TBGT).
>
> For example, the Material Extrusion process is characterized by: a) wire material feedstock commonly known as filament, b) mechanical fusion from a nozzle, using c) liquification as the means to push the feedstock through the nozzle, resulting in a d) fully dense part. By deconstructing AM processes into three distinct subfunctions of material, layers, and energy sources, and an optional fourth, densification when required, an unlimited number of AM processes can be mapped that stretch beyond the limits of the limited ASTM process definitions.
>
> #### Energy Source
>
> The energy source subfunction describes how the AM process initiates to create a chain of events that produces AM hardware. Using thermal energy and/or pressure overcomes the material flow stress to change the physical characteristics of the material feedstock. This can be accomplished using a number of different technologies, these include:
>
> - Laser, which is a device that emits a special type of light that can be focused in a tight spot. ◦ Nd:YVO4 (aka UV): Used in commercial SLA machines to generate ultraviolet laser energy ◦ Nd:YAG: Used in some metal powder bed fusion machines. Typically, older machines CO2: Used in SLS polymer machines ◦ Yb-fiber: Used in most metal powder bed fusion machines and DED blown powder or wire fed machines
>
> - Plasma: Similar to conventionally manufacturing process known as plasma arc welding (PAW), AM machines have been outfitted with PAW deposition heads to build up freeform structure
>
> - Fluid Flow: Spouts a liquid that is made up of nanoparticles of ceramic or metallic material to freeform build a part. This category may include low pressure and temperature deposition process that deposits a variety of materials through an inkjet printing head system. Materials could be conductive for circuitry or polymer based.
>
> - High Pressure Gas: A gas is compressed at a high pressure to act as a catalyst to the remaining process.
>
> - Electrical Resistance: An energy source that opposes the flow of electrical current in a circuit, thereby converting electrical energy to thermal energy
>
> - Compression: The phase transformation of a solid material to a liquid typically through a compression and/or material sheering in a heated process.
>
> - Electron Beam: A discharging of a stream of electrons generated by magnetic and electric fields
>
> #### Material Feedstock
>
> **Material feedstock** is defined as the raw material form factor that is used at the beginning of the AM process, that is ultimately, physically transformed by the energy source. These may be in the forms of the following:
>
> - Liquid ◦ Epoxy based photopolymer ◦ Nano particle slurry
>
> - Powder Either metallic or polymeric ◦ Stationary before the energy source is applied ◦ Dynamically moving when the energy source is applied
>
> - Wire Typically, in the form of conventional welding wire that is ordered in spools
>
> - Polymer filament A polymer monofilament feedstock that comes in spools
>
> - Pellets of polymer Similar to injection molding feedstock. Resin pellets created specifically for engineering plastic applications
>
> - Sheets Sheets or foil made from metal, plastic, paper or other fibrous material
>
> ![[c177-004.webp|539]]
>
> #### Layer Creation
>
> Once the raw material is physically transformed into the AM processing material form factor, new layers are created during the AM process fabrication. As such, the layer is created with the energy and material coming together at a focused point. The following are ways that AM layers are formed:
>
> - Curing: A change in physical state of transformation within a material. The material is hardened by a cross linking of polymer chains typically from a liquid solution to a solid.
>
> - Welding: Joining of additive layers using high thermal energy to melt the feedstock together thereby creating a fusion of metallic or polymer layers into a homogenous structure
>
> - Mechanical fusion from nozzle: Joining liquified polymer material together by welding a heated bead of material to an already cooled region of polymer material
>
> - Kinetic energy: The successive buildup of layers by impacting new material on top of previously impacted material to form a thick coating or structure
>
> - Ultrasonic energy: The bonding of materials using an ultra-high frequency sound waves that is vibrates material thereby merging feedstock together to form a mechanical layered bond
>
> - Friction: The use of a tool or rotating body to locally increase temperature of a mater to allow solid state bonding.
>
> For some of the layer creation method, a material other than the feedstock can be applied. For example, a low-melting polymer powder used to fuse sheet materials together, an agent that increases the feedstock’s ability to absorb energy and fuse, or that prevents fusion for control of features.
>
> #### Full Densification
>
> Though not a strict definition, full densification is an aggregate of each layer creating hardware that results in a structure which is greater than 99.5% dense directly from the machine without post-processing steps being necessary. These postprocessing steps would include other non-AM related processes such as sintering, ultraviolet curing, etc. In the densification sub function, it is a binary decision. Will the part that is removed from the AM machine exhibit 99.5% microstructural density or not?

## 2.2 Vat-based Processes

> [!sec]- Read 2.2
> By the end of this section, students will be able to:
>
> - Provide a baseline description of vat-based AM processes.
>
> - Differentiate based on the nuances of SLA, DLP and LCD technologies.
>
> **Stereolithography (SLA)** is the most common vat-based process. It has traditionally held the title of being one of the oldest 3D printing technologies still on the market and continued to be used daily throughout medical, industry and educational sectors. The SLA vat size ranges from 100mm3 to 2100 x 700 x 800 mm.
>
> ![[c177-005.webp|566]]
>
> Derivative technologies to SLA include Digital Light Projection (DLP) and Liquid Crystal Display (LCD) masking systems. DLP is an AM process where a projector screen is used to cure photopolymer resin by projecting pixels of light using a digital micromirror device. LCD, also known as masked SLA, uses a liquid crystal display to mask projects one full layer at a time using UV light emitting diodes as a light source. Resolution on the XY axis depends on the LCD screen pixel size. We will highlight each of the major characteristics of each 3D printing subsystem to distinguish the difference among the processes (SLA, DLP, LCD).
>
> #### Material Feedstock
>
> Generally, SLA, DLP, and LCD use similar materials: ultraviolet-sensitive photo curable liquid resins. The UV sensitive liquid material is filled in a tank, or vat, which holds the material. The type of liquid resin depends on the size of the machine and the machine’s UV laser wavelength energy. For example, the small desktop SLA systems have a laser wavelength of approximately 395 nm.
>
> Material options include:
>
> - ABS-like
>
> - Polypropylene-like
>
> - Epoxy
>
> - Polyurethane
>
> - Silicone
>
> - Cyanate Ester
>
> - Urethane Methacrylate
>
> Once the laser discharges into the material feedstock, a solid structure is formed layer upon layer. The resultant part is considered a “green part,” whereas it is not at full material strength. Green parts are removed from the vat and postprocessed in a UV light chamber to reach full material strength.
>
> DLP energy systems use a wavelength ranging from 400 nm up to 680 nm. Due to the differences in wavelengths, the UV sensitive liquid that is held in the vat must be compatible with the DLP system.
>
> Similarly, LCD energy systems use a wavelength from 405 nm for UV-based versions and royal blue 450 nm for daylight versions.
>
> In summary, SLA, DLP and LCD all use a vat-based material feedstock system with similar material types, however, the feedstock itself must be compatible with the light wavelength for each respective technology to produce optimal parts.
>
> #### Energy Sources
>
> SLA: As discussed in the material section, for SLA systems, the energy source is a UV laser. The energy from the laser partially cures the liquid material, and the specific wattage varies from the large industrial SLA machines that can have up to 800mW to the small desktop machines of 400mW. The laser spot size governs how small of features one may be able to print and is steered in the X-Y plane by a set of galvanometer mirrors
>
> DLP: The DLP systems cure resin with a much different approach than the laser SLA systems. The digital light projector flashes images of layers onto the vat. A digital micromirror device (DMD) selectively directs the light. DLP printers produce layers made up of “voxels” the 3D equivalent of pixels”
>
> LCD: LCD technology is similar to DLP, with the light flashing images with LEDs. In this case, a screen reveals only the pixels necessary for the current layer. The screen eliminates the need for a special device to direct the light.
>
> #### Process Architecture
>
> **SLA** : The platform lowers by a layer thickness and a vacuum pumping smooths out any disturbances in the surface of the liquid material using a metal re-coater blade. There are two distinct approaches to the build plate. Some SLA technologies have a platform dropping, top-down laser approach, other SLA technologies have a platform lifting, bottom-up projection. For clarity regarding the distinction, reference the images below.
>
> ![[c177-006.webp|541]]
>
> No matter if the build platform raises up during fabrication or lowers, the basic machine anatomy is made up of:
>
> - Laser/Light Source
>
> - Mirror/Scanning Galvanometers
>
> - Build Platform and Motion System
>
> - Vat (Liquid Resin)
>
> - Computer / HMI
>
> The laser beam is columnated through a series of optics and steered directionally into the vat of liquid resin using scanning galvanometers as shown. The liquid resin is temporarily cured using a process known as photopolymerization.
>
> **DLP and LCD** : DLP and LCD processes exhibit the same processing architecture as SLA machines and may also be platform dropping or platform raising. However, the major difference between SLA and DLP/LCD is the energy source, which is less expensive to manufacture for DLP and even less expensive for LCD. As highlighted in the DLP energy sources subsection, DLP technology uses tiny mirrors to project an image, while the LCD machines project LED based light energy.
>
> #### Part removal
>
> **SLA, DLP and LCD** : All SLA based processes may require sacrificial support material to be designed into the part to support features of a part. This supporting material will be in either tension for platform lifting machines or in compression for platform dropping machines. In either condition, extreme care must be taken to gently remove the support material after curing.
>
> The actual parts fabricated during the SLA, DLP or LCD process may go through a rinsing system after fabrication to remove all loose resin from the part before being placed in a UV light booth for final curing. 2.3 Powder Bed Processes Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Understand the foundation of: ◦ Powder Bed Electron Beam. ◦ Powder Bed Fusion Laser Metal. ◦ Selective Laser Sintering Polymer. ◦ Binder jet.
>
> #### Powder Bed Fusion Laser Metal System Architecture
>
> For metallic powder bed systems, the basic machine architecture consists of the following:
>
> - Powder Distribution System ◦ Powder Feed Tank or Hopper ◦ Roller, Rake or Knife
>
> - Heat Source and Control System ◦ Laser with Optics ◦ Electron Beam with Magnetic Coil
>
> - Build Platform and Motion System
>
> - Build Plate
>
> - Gas System or Vacuum Chamber
>
> - Computer / HMI
>
> ![[c177-007.webp|550]]
>
> #### Recoating systems
>
> The recoating system is a critical aspect of powder-based AM processes. It ensures that the layer is uniform and even, and it controls the thickness of the layer. Recoating, then, influences the structure, shape, and function of the part. Common recoating systems are described below.
>
> - Roller - The roller system, offered in a few powder bed fusion laser metal systems, affords the ability for consistent powder spreading without risk of catching on previously melted features that may have heaved out of the powder during fabrication. In some systems the roller additionally provides a downforce that compacts the powder bed, which is useful in materials systems that have some degree of compressibility.
>
> - Hard knife blade – While not as forgiving as the roller, this system is found in most powder bed fusion laser metal systems and electron beam melting systems and is made of a blade that spreads the powder evenly. This offers superior powder spreading consistency over the roller method. Blades can be made of several different materials from hardened steels, to erosion resistant cobalt alloys such as stellite to ceramics.
>
> - Soft gasket wiper blade - Offered as an option on many powder bed fusion laser metal systems. This type of system acts as a hybrid approach to powder spreading by allowing for superior powder spreading, while at the same time, remaining flexible enough to accommodate the occasional feature heaving from the powder bed during fabrication.
>
> - Dosing wheel systems – This system is designed to dose, or drop a measured amount of feedstock material over the bed as the recoating system traverses the print bed. Dosing is coordinated with the motion of the recoating mechanism so each area of the bed receives a uniform dose. Dosing wheel systems are often followed by a soft gasket-style wiper blade to ensure uniformity. As designed today, dosing wheel systems can require feedstocks with high flowability requirements than the other recoating system styles.
>
> #### Energy sources
>
> - Laser: The Yb-fiber laser is by far the most common laser found in commercial metal powder bed fusion machines. Depending on the relative scale of the machine, this laser can be specified from 100W to 1000W. Other lasers for specific applications, like green for printing copper are available.
>
> - Electron Beam: The electron beam gun is used in powder bed electron beam machines. This gun is capable of over 3000W of electron energy for metallic fusion, and consists of a filament used to generate electrons, and a strong magnet used to accelerate them towards the build layer.
>
> #### Material Feedstock
>
> Typically, the powdered material used to date for both laser and EBM systems are different in terms of the powder particle size distribution range. Most Laser Powder Bed Fusion users specify finer PSDs, such as 15-45 microns, whereas EBM powder lots are typically specified at larger PSD ranges, such as 45-105 microns. This is because the EBM process runs at an elevated temperature, and fine powders have a higher driving force for sintering which results in powder cake that is difficult to exhume parts from.
>
> Common materials used in metal powder bed fusion laser machines include Aluminum, Tool Steel, Cobalt Chrome, Copper, Nickel Alloys, Tungsten, Stainless Steel, and Titanium.
>
> Common materials used in metal powder bed electron beam machines include Titanium, Cobalt Chrome, Niobium, Pure Copper, and Nickel Alloys.
>
> #### Selective Laser Sintering – Polymer System Architecture
>
> For Selective Laser Sintering – Polymer Systems, the basic machine architecture consists of the following:
>
> - Powder Distribution System ◦ Powder Feed Tank or Hopper ◦ Roller or Hard Blade
>
> - Heat Source and Control System ◦ Laser with Optics
>
> - Build Platform and Motion System
>
> - Build Plate
>
> - Gas System
>
> - Computer / HMI
>
> #### Recoating systems
>
> - Roller - The roller system, used in SLS systems, affords the ability for consistent powder spreading without risk of catching on previously melted features that may have heaved out of the powder during fabrication.
>
> - Hard knife blade – While not as forgiving as the roller, this system is found in EOS SLS systems and is made of a hardened steel blade that spreads the powder evenly. This approach offers superior powder spreading and layer thickness consistency over the roller method.
>
> **Energy sources** The energy source for the polymer SLS systems is a CO2 laser. In CO2 lasers, the gas CO2, fills a tube electrified using a DC or AC current to induce the lasing. 10.6 μm is the most widely used wavelength for SLS polymers.
>
> The laser wattage specified for polymer SLS machines can vary depending on the specific polymer being fused, but a range between 20-50W will typically cover most of the polymer powders commercially available.
>
> **Material Feedstock** Though not as stable in wattage as fiber lasers, the wavelength of the CO2 laser offers compatibility with the semicrystalline polymers used in SLS. Therefore, the commercially available materials used in the SLS process are the following semi-crystalline polymers:
>
> - Semicrystalline ◦ Polyamide ◦ Polypropylene ◦ Polyaryletherketones
>
> There are also limited cases of amorphous polymers being printed in SLS. These include:
>
> - Amorphous ◦ Elastomers ◦ Polystyrene (used for indirect tooling patterns)
>
> #### Binder Jet Technology System Architecture
>
> ASTM defines binder jet technology as an additive manufacturing process in which liquid bonding catalyst is selectively deposited to join powder materials. Once joined, the parts are fired in a sintering oven to melt out of the bonding catalyst and form a dense part. For binder jet machines, which range from machine size from 100mm3 to 10m3. The basic machine architecture consists of the following:
>
> - Powder Distribution System – Powder Feed and Leveling Roller
>
> - Binder Printhead
>
> - Build Platform and Motion System
>
> - Build Plate
>
> - Computer / HMI
>
> #### Recoating system
>
> - Roller - The roller system, typically used in direct manufacturing systems, affords the ability for consistent powder spreading from the feed bin.
>
> - Blade – Blade based systems are common in the sand and aggregate printing used in the foundry industry. These systems typically consist of a moving hopper containing the aggregate. The hopper deposits the aggregate on the powder bed, and connected hard recoater blade that ensures good layer uniformity. Vibration and/or rotary distribution systems are used to uniformly fill the moving hopper.
>
> One of the biggest advantages to using binder jet technology is that no sacrificial supports need to be produced with the parts. The powder itself self supports part made from the process.
>
> #### Energy source
>
> The energy source used for binder jet printing is the ink jetting process itself. The ink jet deposition from the print head flows droplets of a catalyst material that acts like a glue to ‘bind’ the catalyst material to the raw material loaded in the powder bed.
>
> #### Material Feedstock
>
> As the binder jet process requires no heated physical transformation, a number of different materials are available for printing. The following list of materials are commercially available for binder jetting:
>
> - Ceramics ◦ Silicon Carbide ◦ Alumina ◦ Zirconia ◦ Boron Carbide ◦ Silica ◦ Sand
>
> - Metals ◦ Titanium ◦ Tool steel ◦ Stainless steel ◦ Inconel ◦ Tungsten ◦ Tungsten Carbide
>
> #### Curing
>
> In many binder jet processes, the printed part contains binder that is partially cured during the print process. This is known as the brown stage. In order to develop sufficient binder strength to be able to handle the parts, the entire build box is thermally cured in an oven at moderate temperature (between 100 and 300 C). After curing the parts are in the green stage, and can be removed from the build box.
>
> #### De-powdering
>
> **De-powdering** is the act of removing unfused powder from fused powder and is typically accomplished by vacuuming of the unbound material out of the print bed, followed by layerwise removal of the printed objects.
>
> #### Debinding, Infiltration and Sintering
>
> For direct manufacturing operations, after printing is complete, the parts are placed in a high temperature furnace for either the process of infiltration or sintering. Because the binder content is typically less that 5% by weight, a separate de-binding step is rarely used in BJP processes. Once parts are in the furnace, the binder is melted out burned or vaporized from the part early in the thermal cycle, and separated from the raw material powder, leaving voided areas. This is what is known as debinding. At this point in the process, the part exhibits between 50%-75% porosity, depending on the density of the powder bed, and initial binder content.
>
> - Infiltration - In infiltration another material is introduced, such as bronze, that wicks into the part void areas, resulting in lower porosity. The infiltrated material has typical mechanical properties between the base material and the infiltrate so is used for prototyping, art pieces and consumer products like jewelry.
>
> - Sintering - Alternatively, the part is placed in an even higher temperature furnace directly after de-powdering to go through a sintering process. During early stages in this process, the raw material powder is fused together, and as temperature increases begins the process of densification. Densification can be thought of as a process whereby the individual powder particle centers move towards each other, resulting in a shrinkage of the part. As the part densifies, the porosity present after printing curing and de-binding is eliminated, resulting in a solid piece of the printed material.
>
> During these secondary processes, it is important to note that significant shrinkage of the part will occur. Shrinkage may be as much as 20%-30% by volume if sintering process is used, whereas if the infiltration process is used, shrinkage may only be 1- 3% of the part volume.
>
> Hewlett Packard has commercialized a binder jet technology known as Multi Jet Fusion (MJF). MJF is similar to traditional binder jet processes, however, with two notable differences. 1) the materials used in MJF are nylon polymers instead of metal and ceramic 2) the parts are heated at each layer of fusion, therefore eliminating any post-processing step.
>
> Like all binder jet processes, MJF affords the ability to rapidly produce a large quantity of plastic parts, nested in all three dimensions within the build chamber, without the need for sacrificial support structures. As such, this technology is meant to compete more with the injection molding industry, but with the notable difference of being able to print complex parts that may be difficult to injection mold. 2.4 Liquid-Addition Processes Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Understand material jetting.
>
> - Comprehend slurry-based AM systems.
>
> - Grasp the concept of direct ink write systems.
>
> #### Material Jetting System Architecture
>
> **Material jetting** is an AM process in which droplets of specialized materials sometimes referred to as ink are selectively applied to a build surface. The layer is typically cured using UV light, and the process repeats itself to construct the 3D object. The size limits of the machines can range from 500mm3 to 1200mm3. The basic machine architecture consists of the following:
>
> - Jetting Head
>
> - UV Lamp
>
> - Build Platform and Motion System
>
> - Build Plate
>
> - Roller
>
> - Computer / HMI
>
> ![[c177-008.webp|566]]
>
> #### Material Feedstock
>
> - Polypropylene
>
> - ABS
>
> - Acrylic thermoset photopolymers
>
> - Nano ceramics
>
> - Electrically conductive nano metal particles
>
> **Slurry based system architecture** The sustainable and affordable housing industry has adopted slurry-based AM as a way to make quick housing on the worksite using cement deposited on a very large gantry system. Cement is fed as a slurry into a deposition head that is suspended from a gantry to additively construct housing.
>
> By fabricating homes at the worksite, may pre-fabricated labor and shipping steps are eliminated, thereby making the homes more affordable.
>
> ![[c177-009.webp|572]]
>
> #### Direct ink-writing system architecture
>
> **Direct ink writing** , also known as aerosol jetting or robocasting, is a process that allows for the additive manufacturing of functional electronics. In this process, a conducting ink made from silver or copper sprays 1 to 5 micron droplets onto a surface using an atomizer to create an aerosol mist that moves to the deposition head. In many cases, the machines capable of doing this work also operate on a 5 axis platform. This allows for direct writing of circuitry on conformal surfaces. This aerosol spray can apply the conductive ink to a variety of substrates. Features can be from 10 microns to a few millimeters in scale. Individual layer thicknesses can range from 10nm to greater than 10 microns. The basic machine architecture consists of the following:
>
> #### • Deposition Head • Atomizer • Sheath Gas • Build Plate • Ink Material Feed • Computer / HMI 2.5 Molten Material-Addition Processes Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Understand EBM wire technology.
>
> - Comprehend DED blown powder technology.
>
> - Grasp the concept of DED wire fed technology.
>
> - Realize both large and small scale polymer material extrusion.
>
> #### EBM wire process architecture
>
> The Electron Beam Melting wire process is used to melt metal wire feedstock with an EBM gun that discharges directly in the melt weld pool. This entire process takes place inside of a vacuum chamber. The resultant weld pool is approximately 3/8” wide and must be machined after being fabricating. Gross deposition rates range from 7 to 25 lbs. of metal per hour depending on the specific metal selected. The EBM wire process machines are quite large, existing machines scaling to 19ft x 4ft x 4ft, and the process is not size constrained. After feature deposition on the build plate substrate, the resulting structure is stress relieved and machined to the final shape.
>
> Relative to traditional hog-out machined parts, the advantage of using EBM wire to construct parts includes:
>
> - Less material wasted during fabrication
>
> - Less processing time incurred during fabrication
>
> The typical machine architecture consists of the following:
>
> - Wire Feed
>
> - Electron Beam Gun
>
> - 3 Axis Gantry
>
> - Vacuum Chamber
>
> - Build Plate Substrate
>
> - Melt Pool Closed Loop Control Optical Feedback System
>
> - Computer / HMI
>
> **Material Delivery System** The material delivery system consists of a mechanism that feeds common welding wire feedstock through a feeding system. Similar to traditional welding systems, the feed system is installed at an angle to provide the optimum material fusion upon electron beam welding
>
> **Energy Source** An electron beam gun is used to provide the energy to the workpiece. The electron beam gun used in this process uses a high powered laser, ranging up to 42kW. Coupled with the feedstock, this energy creates a weld pool on the surface of the workpiece.
>
> **Metal Wire Feedstock** Example wire materials that are used in this process include:
>
> - Titanium
>
> - Inconel
>
> - Tantalum
>
> - Tungsten
>
> - Stainless Steel
>
> - 4340 Steel
>
> - Aluminum
>
> - Zircalloy
>
> #### DED blown powder process architecture
>
> **DED blown powder process** architecture is defined as an additive manufacturing process in which a laser source, attached to a gantry, melts a weld pool from a feedstock of free-flowing powder typically being discharged from a coaxial deposition head. In addition to constructing freeform geometry, DED blown powder is often used as a weld repair cladding process to efficiently laser weld cracked surfaces on various metallic structures. This entire process takes place inside of an Argon filled low pressure chamber. The resultant weld pool can range from .065” - .100” wide and exhibits a rough surface similar to a casting. The DED blown powder process machines can range in scale and capability. Some of the larger machines commercially available displays a build volume of up to 5ft x 5ft x 7ft. Hybrid DED blown powder machines are also commercially available. These machines have the ability to build layer by layer similar to a traditional AM machine, but also include the ability to stop between deposition and machine away the previously deposited surface, thereby leaving a very smooth surface finish.
>
> The basic machine architecture consists of the following:
>
> - Powder Feed Mechanism
>
> - Deposition Head
>
> - Laser
>
> - 3 Axis or 5 Axis Gantry System with Articulating Table
>
> - Argon chamber
>
> - Baseplate Substrate
>
> - Optional Mill Cutting System for Hybrid Machines
>
> - Computer / HMI
>
> **Material Delivery System** Metallic powder is pressurized through a series of tubes to a coaxial deposition head, where a stream of powder is evenly distributed onto the surface of the workpiece. Only about 25% of the feedstock is melted during the deposition process, with the remaining 75% of material being recycled.
>
> A unique aspect of the DED blown powder process is the ability to include multiple powder feedstocks at different rates into the deposition head, thereby creating a functionally gradient weld system within a part.
>
> **Energy Source** DED blown powder processes use a solid state IPG laser system. Smaller systems contain 2-3kW lasers, where some of the larger machines can showcase up to 4kW laser systems. The DED blown powder process are easily capable to scaling to much larger sizes and laser wattages will scale in relation to the machine sizing.
>
> **Metal Powder Feedstock** Like all powder based additive manufacturing technologies, the particle size distribution, morphology and flowability are key variables in maintaining a quality powder. Compared to laser powder bed material and EBM, the optimum particle size distribution range for DED blown powder is much coarser and is typically between 20-200μm.
>
> Typical materials used in DED blown powder machines include:
>
> - Nickel Alloys
>
> - Cobalt Chrome
>
> - Stainless Steel
>
> - Titanium
>
> #### DED wire fed process architecture
>
> **DED wire fed process** architecture is defined as an additive manufacturing process in which a plasma arc discharging from a deposition head is attached to a gantry. This melts a weld pool from a feedstock of welding wire typically being fed from the side of the deposition head. This entire process takes place inside of an argon filled low pressure chamber or alternatively, shielded gas provides the appropriate environment to retard oxidization. The resultant weld pool can range from .125”-.250” wide and exhibits a rough surface similar to the EBM wire fed process. The DED wire fed process machines can range in scale and capability. Some of the larger machines commercially available exhibit a build volume of up to 6ft x 1.25ft x 2ft.
>
> The basic machine architecture consists of the following:
>
> - Wire Feed Mechanism
>
> - Deposition Head
>
> - Optional Pre-heat head
>
> - 3 Axis or Gantry System
>
> - Argon chamber or gas shielded deposition head
>
> - Baseplate Substrate
>
> - Optional Mill Cutting System for Hybrid Machines
>
> - Computer / HMI
>
> #### Material Delivery System
>
> **Metallic welding wire** is fed through a series of pinch rollers to a deposition head, where a plasma arc flows the molten metal onto the surface of the workpiece. As with all AM systems, layers of newly deposited material are placed on top of previously deposited layers, thereby building up structure.
>
> #### Energy Source
>
> Similar to traditional welding, DED wire fed processes use a plasma arc energy source to deposit the material. Specifications for each plasma deposition head may vary between 50 to 350 amps and voltage from 27 to 31 volts. On some systems two multiple plasma arc heads are used. One head for preheating the baseplate substrate, while the other head is used for material deposition. This approach limits the amount of distortion of the baseplate during part fabrication. Similar to DED blown powder, the DED wire fed process is easily capable to scaling to much larger sizes and the amount of plasma arc heads will scale in relation to the machine sizing.
>
> #### Metal Welding Wire Feedstock
>
> Much more cost effective than powder based additive manufacturing technologies, the welding wire used in DED wire fed processes reduces production costs substantially. Commercial grade off the shelf welding wire may be used which can vary in diameter from .025”-.120” and price based on the material type.
>
> Typical materials used in DED wire fed machines include:
>
> - Steel
>
> - Titanium
>
> #### Small scale polymer material extrusion process architecture
>
> One of the most common desktop AM technologies, small scale polymer material extrusion machines are available in very small scale for hobbyists (4” x 4” x 6”), and larger scale (39” x 39” x 39”) for industrial applications, and a range of sizes in between. Also known as Fused Deposition Modeling (FDM), this technology uses amorphous polymer filament as a feedstock. The feedstock is liquified in a deposition head which moves in the x-y plane, depositing the polymer material. The part is built upon a table that moves in a z direction. Variant machines also exist that allow for the build plate to move in y axis and the deposition head to move in the x and z axis.
>
> The basic machine architecture consists of the following:
>
> - Material Feeder
>
> - Heated Head/Nozzle
>
> - Build Platform and Motion System
>
> - Build Plate
>
> - Computer / HMI
>
> **Delivery Systems Polymer filament** is pulled from a spool of material through a series of pinch rollers and pushed into a liquefier head, where it is melted. Material oozes out of the tip of the head and belted stepper motors drive a linear x-y motion, thereby depositing a small contour of material in a selective manner.
>
> **Energy Sources** Electrical resistance in heating elements provide the energy to melt the polymer filament. The heating elements are embedded in the deposition head around the liquification tip. Before the process begins, the deposition tip must warm to a temperature just above the melting temperature of the filament, but not too high that it burns the filament leaving behind carbon buildup deposits.
>
> **Material** A wide variety of polymers are available to be processed using small scale polymer extrusion. Typically, because of the relatively large melt range, amorphous polymers tend to be more compatible with small scale polymer extrusion than semi-crystalline. Though semi-crystalline Nylon and PEKK materials have started to become available recently. The following list provides an idea of the type of polymers compatible with small scale extrusion technology:
>
> #### Large scale polymer material extrusion process architecture
>
> Large scale polymer material extrusion machines are available exclusively for industrial applications. Also known as big area additive manufacturing, these machines represent a very scaled up version of the small-scale polymer extrusion machines. These are enormous systems had originally been designed for laser/plasma cutting applications and retrofitted with a deposition head to create large AM machines. This technology uses polymer injection molding pellets as a feedstock as it is less expensive to scale to larger sizes relative to filament. The feedstock is liquified by a heated screw in a deposition head which moves in the x-y plane, depositing the polymer material. The part is built upon a table that moves in a z direction. Deposition rates of 80 pounds of material per hour are attained on a build workpieces as large as 240” x 90” x 72”.
>
> **Delivery Systems Polymer pellets** are stored in an air dryer system to ensure little humidity effect on the pelletized polymers. The pellets are sourced from injection molding polymer suppliers. Once dried to a desired relative humidity level, the pelletized resin is transferred through air handler lines to the injection screw. Material oozes out of the tip of the screw head and linear motors drive the large gantry up and down the part build area, thereby depositing a large contour of material in a selective manner. Various extrusion die nozzle diameters are available from .200”, .300” and .400” to adjust to specific part application feature sizes.
>
> **Energy Sources** The screw head is heated and spins to create a compressive shearing effect on the pelletized polymer resin which liquifies the material for deposition. The spin rate, shape and pitch of the screw threads are adjusted depending on the material being extruded. For example, it is not uncommon to have an optimized screw for use with ABS and a different screw shape for PPS.
>
> **Material** Most common injection molding materials are used for large scale polymer extrusion. These would include:
>
> #### • PEI • PPS • PC • PLA • ABS • Carbon filled ABS • TPU 2.6 Solid Material-Addition Processes Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Understand sheet lamination processes.
>
> - Comprehend cold spray technology.
>
> #### Sheet Lamination Process Architecture
>
> **Sheet lamination** process architecture is defined as an additive manufacturing process in which an ultrasonic transducer attached to a 3-axis gantry fuses feedstock of thin metallic foil that is coiled approximately .5” wide with a thickness similar to aluminum foil used in everyday household needs. After a few layers of ultrasonic bonding of the foil feedstock, a mill cutter is introduced into the process and material is machined away to provide the feature definition needed to fabricate the part. After the part is completed, the part exhibits a smooth machined surface. This process is known as ultrasonic consolidation.
>
> Due to the relatively low temperature solid state bonding process, ultrasonic consolidation has unique benefits compared to other AM processes. These include:
>
> - The ability to embed temperature sensitive objects into the part during fabrication. Some examples include strain gage wires, sensors, fiber optics, printed circuits, etc.
>
> - Being able to bond very dissimilar metals together that would typically be difficult to bond using a high heat fusion process.
>
> It is worth noting that there exists an alternative sheet lamination process that involves adhesive backed paper rolls that are layered. At each layer, the paper is cut to the desired profile with a laser cutter on a gantry system. The resultant wooden part is mainly used for basic prototyping. This type of AM technology is known as Laminated Object Manufacturing (LOM) or Selective Laminated Deposition (SLD) and is very niche with limited application space. For the sake of brevity, it will be excluded from the sheet lamination discussion with a sole focus on ultrasonic consolidation.
>
> Commercially available ultrasonic consolidation machines are capable of a build volume of up to 6ft x 6ft x 3ft. The fundamental systems that make up an ultrasonic consolidation system includes:
>
> - Foil Feed Mechanism
>
> - Transducer
>
> - Horn
>
> - Booster
>
> - 3 Axis Gantry System
>
> - Baseplate Substrate
>
> - Mill Cutting System
>
> - Computer / HMI
>
> **Delivery Systems** The transducer and horn fusion head are directly mounted to a X-Y gantry system. The gantry system moves the horn to the desired location for fusion. The foil feedstock is fed into the work area. A specified amount of force is applied from the horn onto the foil to hold it in place while the ultrasonic vibration motion takes place. After a few layers are deposited, a CNC programmed mill cuts away undesired material from the consolidated metal part profile. Water soluble material may be used as a support structure if needed for overhanging features.
>
> **Energy Sources** Ultrasonic consolidation occurs primarily through the energy transfer of the transducer which generates ultrasonic vibrations at 20 kHz. The frequency is a static value whereas the amplitude value may be varied depending on the type of metal being fused. The sonotrode, which is a disc shaped horn, transmits the ultrasonic vibrations to the foil feedstock that are being fused together.
>
> **Materials** There are a wide variety of metals available for the ultrasonic consolidation process, some of which may be bonded together to create functionally gradient metal. Some examples have been demonstrated include, steel-nickel, tantalumsteel, aluminum-titanium, aluminum-copper. For single metal bonding, the typical materials used in the ultrasonic consolidation process include:
>
> - Aluminum alloys
>
> - Copper alloys
>
> - Low alloy steel
>
> - Titanium
>
> #### Cold Spray Process Architecture
>
> Cold spray technology is commonly used as a coating process; however, it has been demonstrated to be effective for freeform AM. Despite being named ‘cold’ spray, the process is heated just below the melting temperature of the metal being deposited and is anything but ‘cold’.Cold spray is an impaction process where metal powder is discharged from a gas nozzle jet at extremely high velocities. These metal powder particles impact onto a surface and buildup material based on force. Care must be taken to tune process parameters to ensure part integrity and avoid delamination and porosity in the resulting built up structure. Once the bulk geometry is deposited, the structure is transported to a 5-axis mill for final machining.
>
> ![[c177-010.webp|586]]
>
> **Delivery Systems** There are a number of variations to the delivery systems for cold spray. The first includes a gas nozzle jet moving in a linear motion spraying material on feedstock on a lathe producing a gradual buildup. Second, the nozzle jet may remain stationary below a tilt table shooting material vertically while a 5-axis tilt table receives the material from the nozzle creating a 3D freeform structure (shown in F02\_19). A third approach includes a substrate plate mounted vertically in a stationary format while a nozzle delivers material horizontally against the build up baseplate.
>
> **Energy Sources** The originating source of energy for cold spray technology is highly compressed heated gas. The heated gas acts as a supersonic velocity carrier to transfer the metallic powder to a substrate to be impacted on the surface up to 4000 feet/ sec. The kinetic energy of the particles is transferred to plastic deformation energy in the bonding process. The gas composition is typically either helium, nitrogen, or compressed air above 15 bar resulting in a flow rate of more than 71 ft3/min. The power required for the heating the gas. can range from 3-5kW.
>
> **Material** Similar to other AM powder based systems, cold spray is sensitive to powder particle size variation. Ceramics and metal powders can all be used for cold spray. Some of these include:
>
> - Aluminum
>
> - Copper
>
> - Nickel
>
> #### • Titanium • Zinc • Tantalum • Niobium • Tungsten • Zirconium • Steel • Copper-Tungsten • Al-SiC 2.7 Supporting Processes Learning Objectives
>
> By the end of this section, students will be able to:
>
> - Understand all of the post-processing requirements relative to each AM technology.
>
> - Grasp the concepts of: ◦ Powder removal. ◦ Support removal. ◦ Curing. ◦ Sintering and densification. ◦ Thermal post-processing (stress relief, heat treatment, HIP). ◦ Machining surface and surface preparation.
>
> Once an AM part has been processed using any of the aforementioned processes, the part will most likely endure subsequent processing steps on its journey to become a quality part. These additional steps are what is known as postprocessing. The specific post-processing steps will vary significantly depending on which AM process is being considered. Reference Table 2.1 on which specific AM technology requires which specific post-processing type.
>
> #### Powder/Support Removal
>
> Once a part is removed from the build chamber of SLS Polymer, Binder Jet machines, the resulting volume of powder, also known as a build cake, is removed from the build chamber and de-powdered. Parts are dug out of a build cake of powder to expose the parts fabricated.
>
> Next, for powder bed electron beam and laser metal systems, part build cakes are removed from the machine and depowdered. In addition to de-powdering, since these processes require supporting structure, sacrificial support structures are removed from the parts. This is accomplished by a technician using conventional hand tools to chisel, pry and machine off the support structure from the parts.
>
> Finally, large scale polymer material extrusion, stereolithography and liquid deposition requires a physical removal of support structure after fabrication. Small scale polymer material extrusion may also require a physical removal of support structures, however, water soluble support material has been developed that allows for support structure to be dissolved easily from the part.
>
> Some AM processes require curing, or the introduction of additional heat to strengthen the part after the part is built. For example, stereolithography and liquid deposition processes require a subsequent UV curing process that occurs after parts are temporarily cured in the AM machine because they are UV photopolymer based.
>
> For binder jet technology, a binder catalyst temporarily ‘cures’ a structure into a green part during the fabrication process so that it can be moved to a sintering and densification step.
>
> Curing of the binder is necessary to develop sufficient mechanical strength in the bound metal part for handling, in most of the binder jet processes. Curing is typically done as a batch process where the entire build box is fit into an oven and heated to 150-260°C (300-500°F) for a couple of hours.The temperature allows the polymer in the binder to crosslink, increasing its strength and therefore the strength of the printed part.
>
> **Sintering and Densification** Once binder jet technology is partially cured, it is sintered to bake out the binder material and then subjected to a densification process to reduce internal porosity.
>
> There are several important subtopics to sintering: Setters and Trays, Furnace Environment and Control, De-Binding and Sintering. Table 2.2 highlights just a few of the topics and impacts.
>
> ![[c177-011.webp|585]]
>
> Table 2.2 Sintering Steps and Impacts
>
> Choice of atmosphere in the furnace and thermal control is closely related to the binder employed and the material being processed. There is no one single solution to sintering. The atmosphere in the furnace could be a reducing gas, flowing hydrogen, or a vacuum. Control of the furnace thermal profile is important to achieve good results given variable ramp up and hold schemes to “burn out” the binder.
>
> In addition to the temperature and environment, the part will be necessarily shrinking to densify. This shrinkage is influenced by gravity, so some tooling may be required to control slumping. It is also necessary to consider that great care was taken to put the binder in the right place and cured. The binder is removed as the particles transition from being held together by the binder, to being held together by powder particle to powder particle bonding.
>
> Sintering is fairly simple in concept. Where two particles contact, atoms can begin to move from one to the other, and, with time, multiple particles coalesce in 3 stages: 1) Neck growth, 2) Intermediate sintering and 3) Final sintering. Table 2.3 shows the main considerations, and Figure 2.9 Stages of Sintering shows the stages conceptually.
>
> ![[c177-012.webp|585]]
>
> Table 2.3 Three Stages of Sintering
>
> ![[c177-013.webp|541]]
>
> All sintering stages are important, but the packing density of powders in the printed part is important in Stage 3 as a higher density produces more rapid sintering. The powder bed density can be impacted by the binder impacting the surface. The bulk of densification occurs during this stage which drives the entire body to shrink up to 15-20% by volume. This shrinkage results in distortion of the part, because thick features shrink more than thin features. Abrupt changes in section thickness can result in surface cracks due to the differences in shrinkage.
>
> Large openings and overhangs can distort due to gravity during this stage of sintering, and the drag of the shrinking part on the tray can cause the bottom of the part to shrink less than the top.
>
> A typical debind and sintering cycle for an Iron-based alloy is shown in Figure 2.8\_Typical Debind and Sinter Cycle. Debinding occurs at the first hold at 300C, and finishes at the 2nd hold at 600c. This temperature is chosen such that stage 1 sintering begins at about the same temperature. Sintering completes stage 3 in this example cycle during the hold at 1400C.
>
> With the exception of sheet lamination, all metallic AM processes typically require one or more processes of stress relief, heat treatment and hot isostatic pressing to achieve full mechanical density.
>
> **Machining/Surface Preparation** All metallic AM processes require some form of post-process machining. Some powder based metallic processes may simply require wire EDM or bandsaw removal of parts from the build plate. Complex parts with threaded holes and features that fit up into assemblies will at least need mating surfaces machined, and many tight tolerance features will also need machining or finishing.
>
> However, all metallic wire fed, sheet lamination and cold spray processes will require subsequent machining to reach final feature definition. Also, large scale polymer material extrusion will need full machining. This is due to the fact that these processes produce parts that are near net shape preforms.
>
> SLS polymer and small-scale polymer material extrusion may also require surface treatment of sanding, painting and seal coating to provide a smooth surface. The need for these additional steps will depend on the customer requirements.
>
> Which post processing steps are required for binder jet technology?
>
> ![[c177-014.webp|46]]

## Summary

> [!sec]- Read Summary
> Choices for AM technology are extensive and distinct, with each option offering unique benefits and extensive processes. The most common processes are vat-based processes, powder processes, liquid addition processes, molten material processes, and solid material processes. Each requires expertise and equipment to bring to bear the proper materials and energy source. Within each AM technology there may be dedicated steps that are highly specific to that application, such as recoating in a powder-process. Supporting processes include curing, polishing, and sintering. Review Questions
>
> **1** . What are the original ASTM categories of AM, and how were they grouped?
>
> **2** . Describe the different ways that layers are formed in AM processes. Can one way be more effective than another?
>
> **3** . What are the different types of feedstocks available for AM processes?
>
> **4** . Describe the differences and similarities between SLA, DLP and LCD stereolithography.
>
> **5** . How are parts cured after being fabricated used vat-based processes?
>
> **6** . Which UV wavelength is compatible with DLP?
>
> **7** . Which process is more similar to injection molding?
>
> **8** . Which recoating process is the most forgiving for part failure during the build process?
>
> **9** . Which is a more powerful energy source for metallic powder bed, laser or electron beam?
>
> **10** . Which liquid addition process can be used to fabricate homes?
>
> **11** . Which liquid addition process can be used to fabricate circuit boards?
>
> **12** . What is the resolution size limitation of direct ink write technology?
>
> **13** . Which polymer addition process can be used to fabricate full size car chassis?
>
> **14** . What is the most significant advantage of using welding wire as a feedstock over metallic powder?
>
> **15** . What is the most significant advantage of using a screw over filament for polymer processes?
>
> **16** . Which process has a unique ability of making functionally gradient parts, and why?
>
> **17** . What are some advantages of using the sheet lamination process called ultrasonic consolidation?
>
> **18** . What types of items can be embedded within ultrasonically consolidated parts?
>
> **19** . Which post processing steps are required for DED blown powder?
>
> **20** . Which post processing steps are required for powder bed fusion laser metal? Discussion Questions
>
> **21** . Of the different types of energy sources, which do you believe is the most powerful for AM processing?
>
> **22** . As more AM processes become available, how would you categorize AM technologies?
>
> **23** . Of the different types of Vat based processes, which process would be best for a hobbyist or student?
>
> **24** . Describe in your own words the definition of a green part.
>
> **25** . From a process standpoint, in what significant way is a binder jet part similar to SLA?
>
> **26** . Why does binder jet technology require infiltration or sintering where EBM does not?
>
> **27** . Describe how a slurry-based process can be used to fabricate homes.
>
> **28** . Provide your thoughts on what the future may hold for slurry-based AM.
>
> **29** . Why is there a limit to geometric design freedom for wire fed EBM systems compared to powder bed processes?
>
> **30** . Why is blown powder DED used for crack repair in parts?
>
> **31** . In your own words describe the process of cold spray.
>
> **32** . Why is cold spray typically a coating process?
>
> ![[c177-015.webp|46]]
>
> **33** . Why is sintering and densification needed for binder jet technology, but not for SLA?
>
> **34** . Why is an UV curing process needed for SLA, but not for SLS polymer powder? Case Questions
>
> **35** . Print out the process mapping image. Search online for 3 different additive manufacturing technologies of your choice and learn all aspects of the technology. Follow the flow lines on the process map of each of your identified technologies to ensure the process map’s accuracy. Is it correct? Did you find errors? Will the technology change in the future thereby making the process map obsolete?
>
> **36** . Read the following case study (https://openstax.org/l/AMMammoth) and answer the following questions. a. Why did it take so long to print the mammoth skeleton? b. With the file size of 21 GB of data representing the mammoth, what problems could this cause with processing AM files?
>
> **37** . Read the case studies (https://openstax.org/AMEOS) and answer the following questions. a. Why was AM used for these systems? b. Which case study is your favorite example of AM powder bed processes, and why?
>
> **38** . Read the case study (https://openstax/org/l/AMGuestHouses) and answer the following questions. a. What are the advantages and disadvantages of these homes? b. Could this technology be used beyond earth?
>
> **39** . Read the case study (https://openstax.org/l/AMOptoMec) and answer the following questions. a. What are the advantages and disadvantages of direct ink write technology? b. What applications exist for this technology?
>
> **40** . Watch the case study videos regarding large scale polymer material extrusion technology known as BAAM (https://openstax.org/l/AMBAAM) and answer the following questions. a. What are some other applications you could think of that could be made with this system? b. Which demonstrated application could have broader industrial implications?
>
> **41** . Read the case study (https://openstax.org/l/AMRockets) and answer the following questions. a. Given the scale of DED blown powder technology, what other uses do you see for this technology? b. What is a main advantage of using DED blown powder for this application?
>
> **42** . Watch the video regarding ultrasonic consolidation (https://openstax.org/l/AMUC) and answer the following question. What are some other applications you could think of that could be made with this system?
>
> **43** . Watch the video on cold spray of a copper rocket nozzle (https://openstax.org/l/AMspee3d) and answer the following questions. a. Given the scale of cold spray, what other uses do you see for this technology? b. What would be the limitation of this technology relative to feature detail of metal powder bed fusion or binder jet?
>
> **44** . Read the article on post processing costs (https://openstax.org/l/AMPostCosts) and answer the following questions. a. How much extra cost would you incur beyond printing your part with post processing in mind? b. Though the article doesn’t mention a time frame for each post processing step, take a guess on how much extra time may be involved to post process sheet lamination ultrasonic consolidated parts versus powder bed fusion laser metal. Key Terms
>
> #### 2.1 Processes and Process Organization
>
> ASTM F42, Binder jetting, Densification, Directed energy deposition, Energy Source, Material extrusion, Material jetting, Powder bed fusion, Sheet lamination, Vat photopolymerization, Laser, Plasma, High Pressure Gas, Electrical Resistance, Compression, Electron Beam, Feedstock, Curing, Welding, Mechanical Fusion , Kinetic Energy, Ultrasonic Energy
>
> #### 2.2 Vat-based Processes
>
> LCD, DLP, SLA
>
> ![[c177-016.webp|46]]
>
> #### 2.3 Powder Bed Processes
>
> Roller System, Hard Knife Blade, Soft Gasket Wiper Blade, Yb-Fiber Laser, Electron Beam Gun, Infiltration, Sintering, Depowdering, Debinding
>
> #### 2.4 Liquid-Addition Processes
>
> Direct Ink Writing, Slurry-based AM, Material Jetting
>
> #### 2.5 Molten Material-Addition Processes
>
> Powder Bed EBM, DED blown powder process, Small Scale Polymer Material Extrusion, Large Scale Polymer Material Extrusion, Polymer Filament, Polymer Pellets, Screw Head, Metallic Welding Wire
>
> #### 2.6 Solid Material-Addition Processes
>
> Sheet Lamination, Ultrasonic Consolidation, LOM, SLD, Foil Feedstock, Sonotrode, Cold Spray
>
> #### 2.7 Supporting Processes
>
> Post-processing, Build cake

> [!pagefoot]
> [[177 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
