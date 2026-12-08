# 30-Day Interview Prep Tracker

A Next.js app for a 30-day interview sprint across Backend, Full-Stack, AI, GTM and Forward Deployed Engineer roles.

## Features

- **Dashboard**: today's plan, progress stats, a 30-day grid, hours-per-day chart, topic progress by area, and a "needs attention" list.
- **Day plan** (`/day/1` to `/day/30`, `/today`): checklist, focus timer that logs hours, confidence rating, notes, that day's LeetCode problems and warm-up questions.
- **Flashcards** (`/quiz`): spaced repetition (Leitner boxes) over 248 interview questions. Filter by area, level and frequently-asked. Keyboard: Space reveals, 1 / 2 / 3 grade.
- **Question bank** (`/questions`): search and browse every question, each with Google and video links instead of model answers.
- **DSA** (`/dsa`): 53 LeetCode problems by pattern and day, with solved / needed-help status and a redo list.
- **Topics** (`/topics`): 70 topics with P0 to P2 priority and role filters.
- **Intro practice** (`/intro`): 30-second, 90-second and 3-minute intros with a timer, hide-text mode, role-specific closing lines and a run log.
- **Mocks** (`/mocks`): 5 mock interview scripts, a section timer, a clickable 1–4 rubric and a radar chart of scores across mocks.
- **Weak spots** (`/weak`): everything you missed, with redo dates.
- **Settings**: change the plan's start date, export / import progress as JSON, reset.

Progress is saved in the browser's localStorage. Use Settings → Download JSON to back it up or move devices.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a GitHub repository:
   ```bash
   git init && git add . && git commit -m "Interview prep tracker"
   git branch -M main
   git remote add origin https://github.com/<your-username>/interview-prep-tracker.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, import the repository, keep the defaults (Framework: Next.js), and click **Deploy**.

Or with the Vercel CLI: `npm i -g vercel && vercel` from this folder.

No environment variables are needed.

## Edit the content

- Plan, topics, DSA problems, mocks, rubric and intros: `lib/data.ts`
- Questions and answer key points: `lib/questions.json`
- Progress store and spaced repetition: `lib/store.ts`
- Styles: `app/globals.css`

## Stack

Next.js 16 (App Router), React 19, TypeScript. No other runtime dependencies; charts are hand-written SVG.
