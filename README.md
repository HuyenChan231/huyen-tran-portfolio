# Huyen Tran — Portfolio Website

Clean, employer-reusable portfolio built for **Huyen Tran** (*Master’s in Industrial Engineering & Management, University of Vaasa — Operations, Supply Chain & Project Management*).

## Structure

- `src/data/resume.ts` — Single source of truth for verified CV content, natural prose summaries, metrics, education, research theses, certifications, and references.
- `src/styles/editorial.css` — Clean `Inter` sans-serif design system, pastel editorial background, subtle geometric Hero accent, transparent company/client logo layout, and A4 `@media print` rules.
- `src/render.ts` & `scripts/build.ts` — Zero-dependency static HTML compiler (`dist/`).
- `public/` — Original portrait (`huyen-tran.jpg`), transparent company/partner logos, community photos, and downloadable CV (`Huyen_Tran_CV.pdf`).

## Commands

```powershell
# Rebuild static site into dist/
npm run build

# Local preview at http://127.0.0.1:4173
npm run preview
```

## Production Hosting (24/7)

Live production site: **https://huyen-tran-portfolio.vercel.app**

1. **Vercel Production (Git-linked or CLI):**
   ```powershell
   npx vercel --prod
   ```
2. **Cloudflare Pages:**
   ```powershell
   npx wrangler pages deploy ./dist --project-name huyen-tran-portfolio
   ```
3. **GitHub Pages:** Publish the `dist/` folder (includes `.nojekyll`).
