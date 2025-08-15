
# Carla Portfolio Starter (Next.js + Tailwind)

## Quick start
1. Install: `npm install`
2. Run dev server: `npm run dev`
3. Open http://localhost:3000

## Customize
- Colors are in `tailwind.config.ts` (`slatebrand`, `tealbrand`).
- Body font Alata is included via `next/font`. Connect *ITC Motter Corpus* via Adobe Fonts if you have access:
  - Add the Adobe Fonts embed to `app/layout.tsx` inside `<head>` or self-host.
- Content lives in `data/projects.json`. Add at least 6 projects.
- Add your `public/resume.pdf` and project images into `public/`.
- Update texts in `app/(site)/about/page.tsx` and `app/(site)/contact/page.tsx`.

## Build & Deploy
- Build: `npm run build`
- Deploy to Vercel: create project, connect repo, and push.
- Add your custom domain in Vercel when ready.
