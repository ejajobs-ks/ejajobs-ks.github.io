// Eja Jobs: krijon foton e cdo pune dhe linkun e shkurter /p/<kodi>.html (del kur linku ndahet ne WhatsApp, Facebook, Viber).
import fs from 'node:fs';
import { createRequire } from 'node:module';
const SITE = 'https://ejajobs.com';
const ROOT = process.env.ROOT || '.';
const LIB = process.env.EJA_LIB || '/tmp/eja/node_modules';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const unesc = s => String(s || '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

let Resvg = null, FONTS = [];
try {
  Resvg = createRequire(LIB + '/x.js')('@resvg/resvg-js').Resvg;
  const fd = LIB + '/@expo-google-fonts/plus-jakarta-sans/';
  FONTS = ['500Medium/PlusJakartaSans_500Medium.ttf', '700Bold/PlusJakartaSans_700Bold.ttf', '800ExtraBold/PlusJakartaSans_800ExtraBold.ttf'].map(f => fd + f).filter(f => fs.existsSync(f));
  if (FONTS.length < 3) Resvg = null;
} catch (e) { console.log('Fotot nuk krijohen:', e.message); Resvg = null; }

const tpl = fs.readFileSync(ROOT + '/pune-prishtine.html', 'utf8');
const LOGO = ((tpl.match(/<header[\s\S]*?<\/header>/) || [''])[0].match(/<svg[\s\S]*?<\/svg>/) || [''])[0]
  .replace(/class="lg-ink"/g, 'fill="#0B2A21"').replace(/class="lg-gold"/g, 'fill="#0E4A37"')
  .replace(/\s(role|aria-label|height)="[^"]*"/g, '');
const fit = (t, max, big, small) => { let z = big; while (z > small && t.length * z * 0.62 > max) z -= 2; return z; };
const cut = (t, n) => (t.length > n ? t.slice(0, n - 1).trim() + '…' : t);

function cardSvg(d) {
  const role = cut(d.role, 30), rs = fit(role, 1060, 112, 60);
  const where = cut(d.city || 'Kosovë', 30), who = d.who ? cut(d.who, 40) : '';
  const pw = Math.round(d.pay.length * 46 * 0.56 + 60), ww = Math.round(d.when.length * 34 * 0.58 + 52);
  const urg = d.urgent ? '<rect x="70" y="138" width="200" height="54" rx="27" fill="#0E7A4D"/><text x="170" y="174" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="#FFFFFF">Urgjente</text>' : '';
  const ry = d.urgent ? 318 : 270;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#F6F3EA"/><rect x="0" y="0" width="16" height="630" fill="#0E7A4D"/>
${LOGO.replace('<svg', '<svg x="70" y="44" width="250" height="80"')}
<text x="1130" y="98" text-anchor="end" font-family="Plus Jakarta Sans" font-weight="700" font-size="30" fill="#0E7A4D">Punë e re</text>
${urg}
<text x="70" y="${ry}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${rs}" fill="#0B2A21">${esc(role)}</text>
<text x="70" y="${ry + 62}" font-family="Plus Jakarta Sans" font-weight="500" font-size="38" fill="#4A5F56">${esc(where)}${who ? ' · ' + esc(who) : ''}</text>
<rect x="70" y="${ry + 100}" width="${pw}" height="78" rx="39" fill="#EAF5EE"/>
<text x="${70 + pw / 2}" y="${ry + 153}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="46" fill="#0E4A37">${esc(d.pay)}</text>
${d.when ? `<rect x="${90 + pw}" y="${ry + 112}" width="${ww}" height="54" rx="27" fill="#FFFFFF" stroke="#E2DFD5" stroke-width="2"/><text x="${90 + pw + ww / 2}" y="${ry + 149}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="30" fill="#2B4C42">${esc(d.when)}</text>` : ''}
<rect x="0" y="540" width="1200" height="90" fill="#0E4A37"/>
<text x="70" y="597" font-family="Plus Jakarta Sans" font-weight="800" font-size="36" fill="#FFFFFF">Apliko falas</text>
<text x="1130" y="597" text-anchor="end" font-family="Plus Jakarta Sans" font-weight="700" font-size="36" fill="#6FD3A4">ejajobs.com</text>
</svg>`;
}

// Te dhenat merren nga faqja e punes qe sapo u krijua.
function readJob(html) {
  const ld = JSON.parse((html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [, '{}'])[1]);
  const fact = name => unesc((html.match(new RegExp('<div><b>' + name + '</b>([^<]*)</div>')) || [, ''])[1]);
  const id = decodeURIComponent((html.match(/href="\/#pune-([^"]+)"/) || [, ''])[1]);
  const org = (ld.hiringOrganization || {}).name || '';
  const date = fact('Data dhe ora').split(',')[0];
  return {
    id, role: ld.title || 'Punë', city: ((ld.jobLocation || {}).address || {}).addressLocality || '',
    who: org === 'Punëdhënës në Eja Jobs' ? '' : org, pay: fact('Paga') || 'Paga me marrëveshje',
    when: date ? 'Më ' + date : fact('Lloji i punës'), urgent: html.includes('<span class="u">Urgjente</span>'),
  };
}

const dir = ROOT + '/pune';
fs.rmSync(dir + '/img', { recursive: true, force: true });
fs.rmSync(ROOT + '/p', { recursive: true, force: true });
fs.mkdirSync(ROOT + '/p', { recursive: true });
if (Resvg) fs.mkdirSync(dir + '/img', { recursive: true });
let n = 0, m = 0;
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
  if (!f.endsWith('.html') || f === 'index.html') continue;
  let html = fs.readFileSync(`${dir}/${f}`, 'utf8');
  let d; try { d = readJob(html); } catch (e) { console.log('Nuk u lexua', f); continue; }
  const id8 = d.id.replace(/[^a-z0-9]/gi, '').slice(0, 8).toLowerCase();
  if (!id8) continue;
  let img = `${SITE}/og.jpg`;
  if (Resvg) {
    try {
      const png = new Resvg(cardSvg(d), { fitTo: { mode: 'original' }, font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: 'Plus Jakarta Sans' } }).render().asPng();
      fs.writeFileSync(`${dir}/img/${id8}.png`, png); n++;
      img = `${SITE}/pune/img/${id8}.png`;
      html = html.replace(`<meta property="og:image" content="${SITE}/og.jpg">`, `<meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`);
      fs.writeFileSync(`${dir}/${f}`, html);
    } catch (e) { console.log('Foto dështoi', f, e.message); }
  }
  const title = `${d.role}${d.city ? ' në ' + d.city : ''} | Eja Jobs`;
  const desc = `${d.pay}${d.when ? ' · ' + d.when : ''}. Apliko falas në Eja Jobs.`;
  const go = `${SITE}/#pune-${encodeURIComponent(d.id)}`;
  fs.writeFileSync(`${ROOT}/p/${id8}.html`, `<!doctype html>
<html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="robots" content="noindex"><meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Eja Jobs"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}/p/${id8}.html">
<meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0;url=${esc(go)}">
</head><body><script>location.replace(${JSON.stringify(go)});</script><p><a href="${esc(go)}">Hape punën në Eja Jobs</a></p></body></html>
`);
  m++;
}
console.log('Foto:', n, '| linke të shkurtra:', m);
