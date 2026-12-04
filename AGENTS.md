# Workspace Agent Rules

## Work Update Preview Rule
Whenever the user asks **"show me the work update"** (or asks to see the latest output/progress):
1. Ensure the local Next.js server (`npm run dev`, started outside the sandbox so it is reachable) is running at `http://localhost:3000`.
2. Open the live site using the `browser` subagent, capture screenshots of the updated output, inspect the rendered screenshots, and present the live preview URL and visual output clearly to the user.

## Hosting Restriction
- Do not configure GitHub Pages, deployment workflows, or publish live unless the user explicitly says `"Let's host this portfolio."`
