// Builds the legal-document PDFs linked from the footer: legal/<slug>.html → public/legal/<slug>.pdf.
// Edit the text in legal/*.html, then run `npm run legal`. Needs Microsoft Edge or Chrome
// (set BROWSER_PATH if it is not in the default Windows location).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const out = join(root, 'public', 'legal');

// Keep titles in sync with LEGAL_DOCS in src/data/site.ts.
const DOCS = [
  { slug: 'contract', title: 'ინტერნეტით მომსახურების ხელშეკრულება N ______' },
  { slug: 'terms', title: 'ინტერნეტ მომსახურების დამატებითი სტანდარტული პირობები' },
  { slug: 'complaints', title: 'მომხმარებელთა საჩივრების განმხილველი სამსახურის დებულება' },
  { slug: 'ethics', title: 'აბონენტის ეთიკის კოდექსი' },
];

const browser =
  process.env.BROWSER_PATH ??
  [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ].find((p) => existsSync(p));
if (!browser) throw new Error('No Edge/Chrome found; set BROWSER_PATH.');

const font = pathToFileURL(
  join(root, 'node_modules/@fontsource-variable/noto-sans-georgian/files/noto-sans-georgian-georgian-wght-normal.woff2'),
).href;
const fontLatin = pathToFileURL(
  join(root, 'node_modules/@fontsource-variable/noto-sans-georgian/files/noto-sans-georgian-latin-wght-normal.woff2'),
).href;

const page = (title, body) => `<!DOCTYPE html>
<html lang="ka"><head><meta charset="utf-8"><title>${title} — NB Networks</title>
<style>
  @font-face { font-family: 'Noto Sans Georgian'; font-weight: 100 900; src: url('${font}') format('woff2'); unicode-range: U+0589, U+10A0-10FF, U+1C90-1CBF, U+2D00-2D2F; }
  @font-face { font-family: 'Noto Sans Georgian'; font-weight: 100 900; src: url('${fontLatin}') format('woff2'); }
  @page { size: A4; margin: 18mm 17mm 18mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Noto Sans Georgian', sans-serif; font-size: 10pt; line-height: 1.55; color: #141a3a; margin: 0; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; padding-bottom: 12px; border-bottom: 2px solid #b026c9; margin-bottom: 18px; }
  .brand { font-weight: 700; font-size: 15pt; letter-spacing: -0.2px; }
  .brand span { font-weight: 500; color: #5a6186; }
  .approve { text-align: right; font-size: 8.5pt; line-height: 1.5; color: #3a4166; }
  .approve strong { color: #141a3a; }
  h1 { font-size: 15pt; line-height: 1.35; margin: 0 0 14px; text-align: center; }
  h2 { font-size: 11pt; margin: 18px 0 6px; break-after: avoid; }
  h3 { font-size: 10.5pt; margin: 0 0 6px; }
  p { margin: 0 0 6px; }
  ul { margin: 0 0 6px; padding-left: 18px; }
  li { margin-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 9pt; }
  table.narrow { width: 60%; }
  th, td { border: 1px solid #9aa0bd; padding: 6px 8px; text-align: left; vertical-align: top; }
  th { background: #f0f1f7; }
  td { height: 26px; }
  .blank { display: inline-block; border-bottom: 1px solid #141a3a; height: 1em; vertical-align: baseline; }
  .w-md { width: 150px; } .w-lg { width: 240px; } .w-full { width: 100%; }
  .meta-row { display: flex; justify-content: space-between; margin-bottom: 8px; }
  .fields p { margin-bottom: 10px; }
  .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; break-inside: avoid; }
  .signatures p { text-align: left; margin-bottom: 9px; }
  .ack { margin-top: 22px; font-size: 9pt; color: #3a4166; break-inside: avoid; }
</style></head>
<body>
  <div class="top">
    <div class="brand">nb<span>networks</span></div>
    <div class="approve">
      დამტკიცებულია ინდ. მეწარმის მიერ<br>
      <strong>ი/მ ნუგზარ ლაფანაშვილი</strong>, ს/კ 16001001155<br>
      nb.net.ge<br>
      ძალაშია 2026 წლის ____ ______________დან
    </div>
  </div>
  <h1>${title}</h1>
  ${body}
  <p class="ack">გავეცანი და ვადასტურებ მომსახურების სტანდარტულ პირობებს: ______________________</p>
</body></html>`;

mkdirSync(out, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'nb-legal-'));
try {
  for (const d of DOCS) {
    const html = join(tmp, `${d.slug}.html`);
    writeFileSync(html, page(d.title, readFileSync(join(root, 'legal', `${d.slug}.html`), 'utf8')));
    const pdf = join(out, `${d.slug}.pdf`);
    execFileSync(browser, [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--user-data-dir=${join(tmp, 'profile')}`,
      `--print-to-pdf=${pdf}`,
      pathToFileURL(html).href,
    ], { stdio: 'ignore' });
    console.log(`✓ public/legal/${d.slug}.pdf`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
