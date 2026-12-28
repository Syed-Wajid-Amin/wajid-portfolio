# Wajid portfolio

One-page portfolio: React, Vite and Motion, hosted on Vercel.

- `src/data.js`: sites, numbers, reviews, skills and jobs
- `src/sections/`: one file per section, with its CSS in `src/styles/`
- `api/chat.js`: the chat assistant. What it knows is in `api/_knowledge.js`

## Chat assistant
Add `GROQ_API_KEY` in Vercel (Project, Settings, Environment Variables), then redeploy. Without it the chat uses the short built-in answers in `src/quick.js`.

## Reviews
Put videos in `public/reviews/` and add them to `reviews` in `src/data.js`. The looping section appears by itself.

## Run locally
`npm install`, then `npm run dev`
