# SkillKwiz

SkillKwiz is a responsive skills assessment and hiring frontend built for the AOW Information Technology assessment. It uses the Next.js 15 App Router, React 19, TypeScript and Tailwind CSS.

## Features

- Home includes a four-slide banner, animated feature cards and client testimonials.
- About Us includes the company video with a poster taken at 15 seconds. Playback starts at the beginning.
- Blog offers three downloadable PDF guides.
- Services demonstrates employee and employer registration, assessment scheduling, submission confirmation and sample candidate report downloads.

These are frontend demonstrations. Use sample data only. The app does not authenticate users, store registrations in a database or score assessments.

## Local development

Use Node.js 22.x and npm. Run commands from the folder containing `package.json` and `package-lock.json`. Keep the included `.npmrc` so npm uses the project's existing peer dependency settings.

```sh
npm ci
npm run dev
```

Open [the development server](http://localhost:3000). No application environment variables are required. Installation and builds need network access for npm packages and the Inter font from Google Fonts.

## Production check

Stop the development server before building in the same folder.

```sh
npx tsc --noEmit
npm run build
npm run start
```

Open and refresh `/`, `/about`, `/blog` and `/services`. Check the video, registration screens and PDF downloads.

## Manual deployment to Vercel

Import the repository or extract the source ZIP and run the Vercel CLI from its root. Keep the hidden `.npmrc` file. Use the following project settings.

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Root directory | Folder containing `package.json` |
| Node.js | 22.x |
| Package manager | npm |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | Leave the framework default |

For a manual CLI release, sign in and select the intended project when prompted. The final command publishes to production.

```sh
npx vercel login
npx vercel link
npx vercel deploy --prod
```

After deployment, repeat the route and download checks on the deployed URL.
