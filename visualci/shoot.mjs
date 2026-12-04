// Screenshot every page in visualci/pages in the light and dark themes.
import { chromium } from 'playwright';
import { readdirSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
const out = resolve(process.argv[2]); const pages = resolve(import.meta.dirname, 'pages');
const browser = await chromium.launch();
for (const theme of ['light', 'dark']) {
  mkdirSync(join(out, theme), { recursive: true });
  for (const file of readdirSync(pages).filter((f) => f.endsWith('.html')).sort()) {
    const page = await browser.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 1 });
    // Set the theme before the page loads and turn transitions off: a theme set
    // afterwards starts colour transitions (text-decoration-color included),
    // and a screenshot taken mid-transition shows colours that aren't final.
    await page.addInitScript((t) => document.documentElement.setAttribute('data-theme', t), theme);
    await page.goto('file://' + join(pages, file));
    await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(out, theme, file.replace('.html', '.png')), fullPage: true, animations: 'disabled' });
    await page.close();
  }
}
await browser.close();
