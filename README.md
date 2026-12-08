# Molecular Nutrition Quiz | امتحان التغذية الجزيئية

Interactive quiz website for the Molecular Nutrition course (Dietetic program – Fourth Year).

- **421 questions** across **14 parts**
- Arabic (Egyptian) / English UI toggle
- Question types: multiple choice, true/false, fill-in-the-blank (with fuzzy matching), image questions
- Instant feedback with the explanation quoted from the lecture
- Per-part and total score, share result on WhatsApp

Prepared by: **Amr Rakha** — Group: **على الله حكايتنا 😴📚**

## Question sources

| Parts | Source |
| --- | --- |
| 1–7 | Molecular Nutrition – Question Practical Bank (Sections 1–7) |
| 8 | Emphasized questions (الحاجات اللي الدكتورة أكدت عليها) |
| 9 | Picture questions (8 images split into 44 fill-in-the-blank items) |
| 10–13 | Molecular Nutrition – Question Oral Bank (Lectures 1–4) |
| 14 | Solved practical sheet (شيت جزيئية عملى محلول) |

## Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · framer-motion · lucide-react

## Getting started

```bash
npm install
npm run dev      # development server on http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
public/
  group-image.jpg          # group image shown on the cover screen
  questions/q1..q8.jpg     # images used by the picture questions
src/
  app/page.tsx             # the quiz app (cover / quiz / results screens)
  app/layout.tsx           # root layout (RTL, Arabic-first)
  app/globals.css          # Tailwind layers + the shiny-gold effect
  lib/quiz-data.ts         # all 421 questions (quizPart1 … quizPart14)
  components/ui/*          # button, card, progress, badge
```

## Adding questions

Append entries to the relevant `quizPartN` array in `src/lib/quiz-data.ts`:

```ts
{
  id: 1,
  question: "…",        // English / source language
  questionAr: "…",      // Arabic (keep the source wording, do not translate)
  type: 'multiple-choice' | 'true-false' | 'fill-blank' | 'image' | 'matching',
  options: ["A", "B", "C", "D"],
  optionsAr: ["A", "B", "C", "D"],
  correctAnswer: 0,     // index of the correct option
  explanation: "…",
  explanationAr: "…",
  image: "/questions/q1.jpg"   // optional
}
```
