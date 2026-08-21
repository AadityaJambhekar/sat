# Prepwise — SAT Study Hub

An interactive SAT Math study site: practice questions with instant feedback, timed mock
tests, a searchable formula sheet, an embedded Desmos graphing calculator, and a digital
scratchpad — all in one place.

## Question bank

The 234 practice questions are real, official **Hard-difficulty SAT Math** questions
exported from the College Board Question Bank (`questionbank-export-*.pdf`). Since much of
the PDF's math notation (fractions, roots, exponents) is rendered as images rather than
text, the questions were recovered via full-page OCR (`scripts/ocr_extract.sh` +
`scripts/parse_questions.py`) and cleaned into `src/data/questions.ts`. About 20% of the
original ~294 questions were dropped because OCR couldn't recover them cleanly (mostly
questions built around a chart/graph image, or with heavily garbled math notation).
Some minor OCR artifacts (e.g. a `7` misread as `T`, or `x` misread as `2`) may still slip
through occasionally — if you spot one, it can be corrected directly in `questions.ts`.

This content is College Board's — keep this repo private and don't redistribute the
question bank.

## Stack

Vite + React + TypeScript + Tailwind CSS v4, React Router, and `localStorage` for progress
tracking (no backend). The graphing calculator embeds Desmos's public API.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # typecheck + production build
```

## Regenerating the question bank

If you get a fresh Question Bank export, drop the PDF(s) in the repo root and run:

```bash
bash scripts/ocr_extract.sh          # renders pages to images and OCRs them
python3 scripts/parse_questions.py   # parses OCR text into structured JSON
```

Then adjust the quality filters at the top of `parse_questions.py` as needed and re-export
to `src/data/questions.ts`.
