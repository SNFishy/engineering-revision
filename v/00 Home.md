---
cssclasses: ["oc-dash", "oc-site", "oc-home"]
tags: ["oc/home"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/zenhome")
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/decks", {"silent": true})
```

## Exam countdown

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/countdown")
```

## Sections

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["Chapters", "📚", "196 topics from 16 free textbooks"], ["Trainers", "🎯", "Question banks and generators"], ["Look Up", "🔎", "Formulas, data, glossary"], ["3D Models", "🧊", "Engines, beams, robots"], ["Exam Prep", "📝", "Papers, auto-marked"], ["Progress", "🏆", "Levels, badges, stats"]]})
```

## By field

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["Mechanical & Aerospace Trainers", "⚙️", "FAA Powerplant Handbook"], ["Civil & Structural Trainers", "🏗️", "Rajan, Intermediate Structural Analysis and Design"], ["Electrical & Electronics Trainers", "⚡", "Lessons in Electric Circuits, Vol. I"], ["Robotics Trainers", "🤖", "Lynch & Park, Modern Robotics"], ["CAD Trainers", "📐", "Moon, Introduction to CAD Using SOLIDWORKS (NJIT)"], ["Statics & Mechanics Trainers", "🧱", "Baker & Haynes, Engineering Statics: Open and Interactive"], ["Thermofluids Trainers", "🔥", "OpenStax University Physics (thermodynamics, fluids)"], ["Aerodynamics & Flight Trainers", "✈️", "Marchman, Aerodynamics and Aircraft Performance"], ["Airframe & Aircraft Systems Trainers", "🛩️", "FAA Airframe Handbook"], ["AC Power & Machines Trainers", "🔌", "Lessons in Electric Circuits, Vol. II (AC)"], ["Electronics Trainers", "💡", "Lessons in Electric Circuits, Vol. III (Semiconductors)"], ["Digital & Logic Trainers", "🔢", "Lessons in Electric Circuits, Vol. IV (Digital)"], ["Instrumentation & Control Trainers", "🎛️", "Kuphaldt, Lessons in Industrial Instrumentation"], ["Additive Manufacturing Trainers", "🏭", "OpenStax, Additive Manufacturing Essentials"], ["Engineering Statistics Trainers", "📈", "OpenStax, Introductory Statistics 2e"]]})
```

> [!pagefoot]
> [[00 Home|⌂ Home]]
