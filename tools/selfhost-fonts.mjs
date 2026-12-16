#!/usr/bin/env node
/**
 * Baixa as fontes externas (Google Fonts + Adobe Typekit) usadas pelo C.R.I.S.
 * e reescreve o CSS para que tudo seja servido localmente (/fonts/...).
 *
 * Uso: node tools/selfhost-fonts.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const FONTS = path.join(PUBLIC, 'fonts');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const GOOGLE_IMPORTS = [
  'https://fonts.googleapis.com/css2?family=Roboto&display=swap',
  'https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap',
  'https://fonts.googleapis.com/css2?family=Protest+Strike&display=swap',
  'https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100..900;1,100..900&display=swap',
  'https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Raleway:ital,wght@0,100..900;1,100..900&display=swap',
  'https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap',
];
const TYPEKIT_CSS = 'https://use.typekit.net/ccq2nwv.css';

async function get(url, asBuffer = false) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 60000);
      const res = await fetch(url, { signal: ctl.signal, headers: { 'User-Agent': UA } });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + url);
      return asBuffer ? Buffer.from(await res.arrayBuffer()) : await res.text();
    } catch (e) {
      if (attempt === 3) throw e;
      await new Promise(r => setTimeout(r, 800 * (attempt + 1)));
    }
  }
}

function safeName(url, ext) {
  const u = new URL(url);
  const base = (u.pathname.split('/').pop() || 'font').replace(/[^a-zA-Z0-9._-]/g, '_');
  const key = Buffer.from(url).toString('base64url').slice(-8);
  return `${base}-${key}.${ext}`;
}

/** Reescreve urls(...) de um CSS baixando os arquivos para /fonts/<subdir>/ */
async function localizeCss(css, subdir, origin) {
  const outDir = path.join(FONTS, subdir);
  fs.mkdirSync(outDir, { recursive: true });
  const urls = [...new Set([...css.matchAll(/url\(["']?(https?:)?\/\/[^)"']+["']?\)/g)].map(m => m[0].replace(/^url\(["']?/, '').replace(/["']?\)$/, '')))];
  const map = new Map();
  let i = 0;
  for (const raw of urls) {
    const url = raw.startsWith('//') ? 'https:' + raw : raw;
    const ext = /\.(woff2?|otf|ttf)(\?|$)/i.test(new URL(url).pathname) ? new URL(url).pathname.split('.').pop().toLowerCase() : 'woff2';
    const name = safeName(url, ext);
    const dest = path.join(outDir, name);
    if (!fs.existsSync(dest) || fs.statSync(dest).size === 0) {
      const buf = await get(url, true);
      fs.writeFileSync(dest, buf);
    }
    map.set(raw, `/fonts/${subdir}/${name}`);
    i++;
    if (i % 25 === 0) console.log(`  ${subdir}: ${i}/${urls.length}`);
  }
  let out = css;
  for (const [raw, local] of map) out = out.split(raw).join(local);
  console.log(`  ${subdir}: ${map.size} arquivos`);
  return out;
}

async function main() {
  fs.mkdirSync(FONTS, { recursive: true });

  // ---- Google Fonts -------------------------------------------------------
  const googleParts = [];
  for (const url of GOOGLE_IMPORTS) {
    console.log('Google:', url.slice(0, 70));
    const css = await get(url);
    const localized = await localizeCss(css, 'google', 'https://fonts.gstatic.com');
    // marca o bloco para permitir reescrita no index css
    googleParts.push(`/* src: ${url} */\n${localized}`);
  }
  fs.writeFileSync(path.join(FONTS, 'google.css'), googleParts.join('\n'));

  // ---- Typekit ------------------------------------------------------------
  console.log('Typekit:', TYPEKIT_CSS);
  const tk = await get(TYPEKIT_CSS);
  // remove o pixel de tracking (p.css) — não é necessário offline
  const tkClean = tk.replace(/@import url\("?https:\/\/p\.typekit\.net[^)]*\)?;?/g, '');
  const tkLocal = await localizeCss(tkClean, 'typekit', 'https://use.typekit.net');
  fs.writeFileSync(path.join(FONTS, 'typekit.css'), tkLocal);

  // ---- Reescreve o CSS principal do app -----------------------------------
  const html = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  const mainCssPath = (/href="\/assets\/(index-[A-Za-z0-9_-]+\.css)"/.exec(html) || [])[1]
    || fs.readdirSync(path.join(PUBLIC, 'assets')).find(f => /^index-.*\.css$/.test(f));
  const mainCss = path.join(PUBLIC, 'assets', mainCssPath);
  let css = fs.readFileSync(mainCss, 'utf8');
  for (const url of GOOGLE_IMPORTS) {
    const re = new RegExp('@import\\s*"?' + url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"?;?');
    css = css.replace(re, '');
  }
  if (!css.includes('/fonts/google.css')) {
    css = `@import url("/fonts/google.css");\n@import url("/fonts/typekit.css");\n` + css;
  }
  fs.writeFileSync(mainCss, css);
  console.log('CSS principal atualizado:', mainCssPath);
}

main().catch(e => { console.error(e); process.exit(1); });
