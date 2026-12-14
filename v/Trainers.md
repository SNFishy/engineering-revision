---
cssclasses: ["oc-wide", "oc-site", "oc-hub"]
tags: ["oc/hub"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] **[[Trainers|Trainers]]** [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], [null, "Trainers"]]})
```

> [!subnav]
> **Overview** [[Spaced Review|Spaced Review]] [[Mock Exams|Mock Exams]] [[Redo Mistakes|Redo Mistakes]] [[Daily 10|Daily 10]] [[Question Bank|Questions]] [[Chapter Questions|Chapter Qs]] [[All Trainers|Generators]] [[Glossary Quiz|Glossary]]

# Trainers

> [!lede]
> Every trainer and question bank in one place. Each chapter has 40 trainers in four sets of ten: recall, exam practice, calculate and apply, and understand. Written answers are auto-marked and you can always mark them yourself.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/game", {"strip": true})
```

## Chapter trainers · 40 per chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/ctrain", {"hub": true})
```

## Review

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["Spaced Review", "🧠", "Flashcards and misses, spaced"], ["Mock Exams", "⏱️", "Timed, auto-marked, grade estimate"], ["Redo Mistakes", "🔁", "Everything you got wrong, spaced out"], ["Daily 10", "🌟", "10 questions a day"]]})
```

## Question banks

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["Question Bank", "❓", "4,160 exam questions, typed + auto-marked"], ["Chapter Questions", "📝", "3,007 worked problems, auto-marked"], ["Glossary Quiz", "🔤", "Definition → term"]]})
```

## Endless generators

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/cards", {"items": [["All Trainers", "🎯", "197 generators, endless questions"], ["Mechanical & Aerospace Trainers", "⚙️", "43 trainers"], ["Civil & Structural Trainers", "🏗️", "41 trainers"], ["Electrical & Electronics Trainers", "⚡", "44 trainers"], ["Robotics Trainers", "🤖", "37 trainers"], ["CAD Trainers", "📐", "32 trainers"]]})
```

> [!pagefoot]
> [[00 Home|⌂ Home]]
