# Pierre-Alain Petrel — Portfolio

Bilingual (EN/FR) portfolio built with Astro. The design direction is described in `DESIGN.md`.

## Commands

| Command           | Action                                    |
| :----------------- | :---------------------------------------- |
| `npm install`       | Install dependencies                      |
| `npm run dev`       | Start the dev server at `localhost:4321`  |
| `npm run build`     | Build the production site to `./dist/`    |
| `npm run preview`   | Preview the production build locally      |
| `npm run cv:pdf`    | Regenerate the CV PDFs (after a build; needs Playwright) |

## Structure

- `src/pages/` — routes (`/` in English, `/fr/` in French)
- `src/components/` — shared components (board, case study layout, etc.)
- `src/i18n/content.ts` — home page and terminal copy, English and French
- `src/i18n/projects.ts` — project case studies
- `src/i18n/cv.ts` — the CV: feeds the CV pages, the terminal and the PDFs in `public/cv/`
- `.github/workflows/deploy.yml` — builds and deploys to GitHub Pages on every push to `main`

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` — the workflow builds the site and figures out the right base path automatically, whether the repo is named `<username>.github.io` (served at the root) or something else (served at `/<repo-name>/`).

To use a custom domain instead: add a `CNAME` file to `public/` with the domain name, point the domain's DNS at GitHub Pages, then set that domain in the repo's Pages settings.

## Still to do

- Check that the VaultKeeeper demo credentials shown on the site still work.
- Update Heroia's status in `src/i18n/projects.ts` once it is in the stores.
