# Victor Adegbulugbe — Portfolio

Next.js App Router portfolio with TypeScript, responsive layouts, interactive evidence charts and three statically generated case studies.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production: `npm run build` then `npm start`.

## Edit

- `lib/projects.ts`: project content, contact links, resume paths, repository base and optional Tableau URL.
- `app/page.tsx`: home page.
- `app/work/[slug]/page.tsx`: case study pages.
- `components/interactive.tsx`: charts, recruiter disclosure and clipboard interaction.
- `app/globals.css`: design tokens and responsive styles.
- `public/assets`: portrait, original dashboard screenshots and both resume PDFs.

The original single-file site is preserved as `index.html`. The Next.js app is the active implementation. Deploy `06_portfolio` as the project root on a Next.js-compatible host. No environment variables are required. Project repository links remain under MohBuilds until ownership transfers; update `repoBase` when that happens. Tableau links appear only when configured.
