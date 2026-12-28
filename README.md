# Pierre-Alain Petrel — Portfolio

Bilingual (EN/FR) portfolio built with Astro. Case studies over link lists — see `PRODUCT.md` for the product brief and `.impeccable/surfaces/home.md` for the design direction.

## Commands

| Command           | Action                                    |
| :----------------- | :---------------------------------------- |
| `npm install`       | Install dependencies                      |
| `npm run dev`       | Start the dev server at `localhost:4321`  |
| `npm run build`     | Build the production site to `./dist/`    |
| `npm run preview`   | Preview the production build locally      |

## Structure

- `src/pages/` — routes (`/` in English, `/fr/` in French)
- `src/components/` — shared components (board, case study layout, etc.)
- `src/i18n/content.ts` — all site copy, English and French, in one place
- `.github/workflows/deploy.yml` — builds and deploys to GitHub Pages on every push to `main`

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` — the workflow builds the site and figures out the right base path automatically, whether the repo is named `<username>.github.io` (served at the root) or something else (served at `/<repo-name>/`).

To use a custom domain instead: add a `CNAME` file to `public/` with the domain name, point the domain's DNS at GitHub Pages, then set that domain in the repo's Pages settings.

## Still to do

- Add real product screenshots for BoothForge, PokerPulse, and EquiMac (private repos/desktop apps — captured manually, not from a live URL) in place of the architecture schematics, if desired.
- Double check the VaultKeeeper demo credentials in `src/i18n/content.ts` still work before sharing the link widely.
