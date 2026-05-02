# SignalBrief

SignalBrief is a Next.js, TypeScript, and Tailwind MVP for AI-assisted competitive intelligence briefings. It is designed as a Business Insights internship portfolio project.

## Features

- Landing page with CTA
- Dashboard with placeholder competitor updates
- Add-update form for company, title, source URL, raw update text, and date
- `/api/analyze` endpoint that returns structured analysis JSON
- Clean analysis card UI with category, summary, implication, threat level, follow-up, and why-it-matters fields
- Weekly executive brief generator
- Case-study page explaining the problem, approach, and business insights relevance
- Local storage persistence for the first version
- Works without API keys using deterministic placeholder analysis

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add OpenAI

The app works without an API key. To enable AI-generated structured analysis, create `.env.local`:

```bash
OPENAI_API_KEY=your_api_key_here
```

Optional model override:

```bash
OPENAI_MODEL=gpt-4o-mini
```

Restart the dev server after adding environment variables.

The API routes use OpenAI's Responses API with Structured Outputs. If the OpenAI request fails or no key is configured, SignalBrief falls back to local placeholder logic so the portfolio demo remains usable.

## Scripts

```bash
npm run dev
npm run build
npm run typecheck
```
