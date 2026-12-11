# AI Career Compass

![Banner](/public/Banner.png)

AI Career Compass is a career coach for job seekers. You tell it your industry and skills, and it helps with the rest of the job hunt: it shows what your industry looks like right now, improves your resume, writes cover letters for specific roles, and quizzes you with mock interview questions.

## Features

- **Industry insights dashboard**: salary ranges by role, growth rate, demand level, top skills and key trends for your industry. The insights refresh every week in the background.
- **Resume builder**: write your resume in sections, preview it as Markdown and export it to PDF. "Improve with AI" rewrites a section to read better. It keeps the numbers you gave and puts placeholders like `[X%]` where a metric would help, so it never invents results.
- **Cover letter generator**: paste a job description and get a letter written for that role from your profile.
- **Mock interviews**: 10 multiple-choice questions for your industry and skills, with explanations. You get a score history chart and a short tip on what to work on next.

## Tech stack

| Area | Tools |
| --- | --- |
| App | Next.js 15 (App Router, server actions), React 19 |
| UI | Tailwind CSS, shadcn/ui, Recharts |
| Auth | Clerk |
| Database | PostgreSQL with Prisma |
| AI | Claude through the Anthropic SDK, with structured outputs validated by Zod |
| Background jobs | Inngest: a weekly job refreshes industry insights |
| Forms | React Hook Form + Zod |

All AI calls go through `lib/ai.js`. The default model is `claude-opus-5-5`; set `ANTHROPIC_MODEL` to change it. Requests turn on server-side fallbacks, so a request the model declines can be retried on a fallback model.

## Running locally

You need Node 20+, a PostgreSQL database, a Clerk app and an Anthropic API key.

```sh
git clone https://github.com/Hxrshxl/Ai-Career-Compass.git
cd Ai-Career-Compass
npm install
cp .env.example .env    # then fill in the values
npx prisma migrate deploy
npm run dev
```

Open http://localhost:3000.

To run the weekly insights job locally, start the Inngest dev server in a second terminal:

```sh
npx inngest-cli@latest dev
```

## Environment variables

See `.env.example` for the full list:

- `DATABASE_URL`: the Postgres connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`: from the Clerk dashboard
- `ANTHROPIC_API_KEY`: from the Claude Console
- `ANTHROPIC_MODEL` (optional): overrides the default model
- `INNGEST_EVENT_KEY`, `INNGEST_SIGNING_KEY`: only needed in production

## Project layout

```
actions/        server actions (dashboard, resume, cover letter, interview, user)
app/            routes: landing, onboarding, dashboard, resume, ai-cover-letter, interview
components/     shared UI and shadcn components
lib/ai.js       the Claude client and helpers
lib/inngest/    the weekly insights job
prisma/         schema and migrations
```
