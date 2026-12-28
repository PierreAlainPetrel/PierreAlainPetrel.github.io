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

- `src/pages/` — routes, in English at the root and in French under `/fr/`:
  - `/` asks the visitor to choose an interface
  - `/classic/` is the readable portfolio, a wall of project posters
  - `/geek/` is the terminal version, a full-screen text-mode system
  - `/cv/` is shared by both; `/projects/x/` only redirects to `/classic/projects/x/`
- `src/components/geek/` — geek interface (styles in `src/styles/geek.css`, shell and character screen in `src/scripts/`); `src/components/classic/` — classic interface (styles in `src/styles/classic.css`)
- `src/i18n/content.ts` — home page and terminal copy, English and French
- `src/i18n/projects.ts` — project case studies, used by both interfaces
- `src/i18n/work.ts` — work at Équinoxe and certifications, used by both interfaces
- `src/i18n/ui.ts` — chooser and classic interface labels
- `src/i18n/cv.ts` — the CV: feeds the CV pages, the terminal and the PDFs in `public/cv/`
- `.github/workflows/deploy.yml` — builds and deploys to GitHub Pages on every push to `main`

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` — the workflow builds the site and figures out the right base path automatically, whether the repo is named `<username>.github.io` (served at the root) or something else (served at `/<repo-name>/`).

To use a custom domain instead: add a `CNAME` file to `public/` with the domain name, point the domain's DNS at GitHub Pages, then set that domain in the repo's Pages settings.

## Still to do

- Update Heroia's status in `src/i18n/projects.ts` once it is in the stores.
- Update the certifications in `src/i18n/work.ts` and `src/i18n/cv.ts` when they end (February 2027).
- Add BirdHelp screenshots to `src/i18n/projects.ts` once the new version runs.
