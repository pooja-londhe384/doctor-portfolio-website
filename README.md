# Dr. Priya Sharma — Medical Portfolio

A responsive, single-page scrolling medical portfolio website built with React, TypeScript, Vite, and Tailwind CSS. No backend or environment variables are required, so it deploys cleanly as a static site on Vercel.

## Customize Content

Update the placeholder doctor profile, specializations, services, qualifications timeline, testimonials, and clinic contact details in:

- `src/data/doctorContent.ts`

Replace the portrait and clinic images inside `src/assets/images/` if you want to use your own photography.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Option 1: Deploy from GitHub
1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your repository.
4. Vercel automatically detects `vercel.json` (`vite` framework, build command `npm run build`, output directory `dist`).
5. Click **Deploy**.

### Option 2: Deploy with the Vercel CLI
```bash
npm install -g vercel
vercel
vercel --prod
```

No environment variables are needed to run or deploy this portfolio.
