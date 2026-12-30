# SkillKwiz

SkillKwiz is a responsive skills assessment and hiring web application built for the AOW Information Technology assessment. It provides the public marketing pages, interactive assessment workflows, downloadable resources, and candidate/employer UI flows.

## Technology Stack

- **Framework:** Next.js 15 (`15.5.x`, App Router)
- **UI Library:** React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3 (`tailwindcss-animate`)
- **Components & Motion:** Radix UI primitives, Framer Motion, Lucide React

## Implemented Features

- **Home (`/`):** Four-slide banner carousel, background hero video, animated skill authentication and feature cards, client testimonials carousel, and sign-in preview.
- **About Us (`/about`):** Company mission, vision, and purpose cards, leadership overview, and company introduction video with a 15-second poster thumbnail (playback starts from the beginning).
- **Blog (`/blog`):** Featured articles with three downloadable PDF guides and additional learning articles.
- **Services (`/services`):** Interactive employee and employer sign-in/sign-up role flows, registration forms, employee assessment scheduling with confirmation modal, and employer profile, assessment request, and candidate list views with sample assessment report PDF downloads.

> **Note:** These workflows are frontend demonstrations using sample data only. The application does not perform real backend authentication, database persistence, or live assessment scoring.

## Node.js Requirements

- **Node.js:** `22.x` (declared in `package.json` `engines`)
- **Package Manager:** `npm` (included `.npmrc` sets `legacy-peer-deps=true`)

## Installation

Run commands from the project root containing `package.json` and `package-lock.json`. Preserve the hidden `.npmrc` file so `npm ci` uses the required peer dependency configuration.

```sh
npm ci
```

## Development

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. No environment variables are required. Installation and production builds require network access for npm packages and the Inter font loaded via `next/font/google`.

## Production Build & Verification

Stop any running development server in the same folder before building:

```sh
npx tsc --noEmit
npm run build
npm run start
```

Verify `/`, `/about`, `/blog`, and `/services`, including page refreshes, video playback, interactive registration navigation, and PDF downloads.

## Vercel Deployment

Import the Git repository in Vercel or deploy manually with the Vercel CLI from the project root (ensuring `.npmrc` is included). Recommended Vercel project settings:

| Setting | Value |
| --- | --- |
| Framework Preset | Next.js |
| Root Directory | Folder containing `package.json` |
| Node.js Version | `22.x` |
| Package Manager | `npm` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | Framework default (`.next`) |

For manual CLI deployment:

```sh
npx vercel login
npx vercel link
npx vercel deploy --prod
```

After deployment, verify `/`, `/about`, `/blog`, `/services`, videos, and PDF downloads on the live URL.
