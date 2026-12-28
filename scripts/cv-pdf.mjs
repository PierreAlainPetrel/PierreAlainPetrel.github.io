// Regenerates public/cv/*.pdf from the /cv pages. Run after `npm run build`.
// Playwright is not a dependency of the site: install it once with `npx playwright install chromium`.
import { createRequire } from 'node:module';
import { preview } from 'astro';

const { chromium } = createRequire(import.meta.url)('playwright');
const server = await preview({ logLevel: 'error' });
const origin = `http://localhost:${server.port}`;
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [path, file] of [
  ['/cv/', 'pierre-alain-petrel-resume-en.pdf'],
  ['/fr/cv/', 'pierre-alain-petrel-cv-fr.pdf'],
]) {
  await page.goto(origin + path, { waitUntil: 'networkidle' });
  await page.pdf({ path: `public/cv/${file}`, preferCSSPageSize: true, printBackground: true, tagged: true });
}
await browser.close();
await server.stop();
