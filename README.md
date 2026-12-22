# Casa Luma Clinic

Bilingual (English / Spanish) concept website for a fictional private clinic in Los Angeles.
The clinic, doctors and prices are fictional. Created by [Boldline](https://boldlinesmm.com/en).

## Stack

TanStack Start, React, TypeScript and Tailwind CSS, built with Vite and Nitro.

## Development

```sh
bun install
bun run dev      # http://localhost:8080
bun run test
bun run build
```

## Deploying to Vercel

Import the repository in Vercel; no settings are needed. Nitro detects Vercel during
the build and produces the Vercel output automatically.

## Optional environment variables

| Name | Purpose |
| --- | --- |
| `SITE_URL` | Public address for hreflang links and the share image. Defaults to the Vercel domain. |
| `AI_API_KEY` | Server-only key of an OpenAI-compatible model for the Luma assistant. Without it Luma uses built-in keyword rules and costs nothing. |
| `AI_BASE_URL` | Base URL of that provider. Defaults to `https://api.openai.com/v1`. |
| `AI_MODEL` | Model name for the assistant. |

Luma never shows model-written text: the model (or the built-in rules) only picks an
intent, and every reply comes from the clinic data in `src/lib/clinic.ts`.
