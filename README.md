# Cours IA — Quizz (`cours-ia.milieme.ch/quizz`)

Full-stack interactive, multilingual (FR / EN / ES / IT) questionnaire web app built with **Next.js (App Router)**, **Supabase (PostgreSQL)**, **GitHub**, and **Vercel**, following the **AI & Security Student Questionnaire Brand Book** (Light, Dark & WCAG AAA High-Contrast themes).

## URL Structure (Ready for Your Future Student Website)

- `https://cours-ia.milieme.ch/quizz/securite-ia` — Direct link to the 15-question AI Security questionnaire
- `https://cours-ia.milieme.ch/quizz/statistiques` — Public anonymous statistics dashboard (no login required, linked directly from the score screen)
- `https://cours-ia.milieme.ch/quizz/catalogue` — Multi-quiz directory (set `NEXT_PUBLIC_SHOW_HOME_DIRECTORY=true` when you add more quizzes so `/quizz` lists them all)
- `https://cours-ia.milieme.ch/` — Redirects to `/quizz` for now, ready for your future student website homepage!

## Features

- **15-question one-at-a-time interactive player** (`/quizz/securite-ia`):
  - Answers lock immediately after selection so statistics stay accurate.
  - Instant explanation panel opens below with explicit icons + text labels (never color-alone) and clickable links (RTS article, OFCS guide, UPCGe).
  - 4 user-selectable languages: **Français**, **English**, **Español**, **Italiano**.
  - 3 switchable theme modes: **Light**, **Dark**, and **High Contrast (WCAG AAA)**.
- **Two-step post-quiz experience**:
  - Responses save **100% anonymously** only once all 15 questions are completed.
  - First: *Thank you for participating!* + Important Reminder + OFCS Hacked-Account Checklist + UPCGe Save the Date + **"See my results"** button.
  - Second: *Have a question or comment?* box + **Your Summary** card with score ring, encouraging feedback, **Redo**, **Share** (E-mail, WhatsApp, Copy link), and a direct link to **View group statistics**.
- **Public Statistics Dashboard** (`/quizz/statistiques`):
  - Accessible to anyone with the link (no login or password, no reset button).
  - Fully multilingual (FR / EN / ES / IT), KPI overview, question-by-question accuracy breakdown, expandable history, and one-click CSV export (comments are strictly private and forwarded only to `hello@milieme.ch`).

## Running Locally

```bash
npm install
npm run dev
```

Without Supabase keys in `.env.local`, the app runs in **Local Preview Mode** (saving test submissions in `.data/submissions.json`).

## Connecting Supabase (Production)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Copy your **Project URL** and **anon public key** from **Project Settings → API** into Vercel Environment Variables (or `.env.local`).
