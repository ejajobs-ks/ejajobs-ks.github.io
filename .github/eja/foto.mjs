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
  // Gjithcka ne qender, qe edhe katrori i vogel i WhatsApp-it te tregoje punen dhe pagen.
  const W = 600, F = 'font-family="Plus Jakarta Sans"';
  const role = cut(d.role, 40);
  let lines = [role], rs = fit(role, W, 96, 50);
  if (rs < 70 && role.includes(' ')) {
    const w = role.split(' '); let best = null;
    for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')]; const z = Math.min(...l.map(x => fit(x, W, 88, 50))); if (!best || z > best.z) best = { l, z }; }
    if (best.z > rs) { lines = best.l; rs = best.z; }
  }
  const sub = cut((d.city || 'Kosovë') + (d.who ? ' · ' + d.who : ''), 34), ss = fit(sub, W, 34, 24);
  const pz = fit(d.pay, W - 70, 50, 32), pw = Math.round(d.pay.length * pz * 0.58 + 70);
  const ww = Math.round(d.when.length * 28 * 0.6 + 48);
  const fixedH = (d.urgent ? 66 : 0) + ss + 34 + 84 + (d.when ? 60 : 0);
  while (rs > 44 && fixedH + Math.round(rs * 1.08) * lines.length > 410) rs -= 2;
  const lh = Math.round(rs * 1.08);
  const parts = [];
  let h = 0;
  if (d.urgent) { parts.push(['urg', h]); h += 66; }
  parts.push(['role', h]); h += lh * lines.length;
  parts.push(['sub', h]); h += ss + 34;
  parts.push(['pay', h]); h += 84;
  if (d.when) { parts.push(['when', h]); h += 60; }
  const top = Math.round(118 + (412 - h) / 2), cx = 600;
  let out = '';
  for (const [k, y0] of parts) {
    const y = top + y0;
    if (k === 'urg') out += `<rect x="${cx - 100}" y="${y}" width="200" height="50" rx="25" fill="#0E7A4D"/><text x="${cx}" y="${y + 34}" text-anchor="middle" ${F} font-weight="800" font-size="26" fill="#FFFFFF">Urgjente</text>`;
    if (k === 'role') lines.forEach((l, i) => { out += `<text x="${cx}" y="${y + lh * i + Math.round(rs * 0.86)}" text-anchor="middle" ${F} font-weight="800" font-size="${rs}" fill="#0B2A21">${esc(l)}</text>`; });
    if (k === 'sub') out += `<text x="${cx}" y="${y + ss + 6}" text-anchor="middle" ${F} font-weight="500" font-size="${ss}" fill="#4A5F56">${esc(sub)}</text>`;
    if (k === 'pay') out += `<rect x="${cx - pw / 2}" y="${y}" width="${pw}" height="72" rx="36" fill="#EAF5EE"/><text x="${cx}" y="${y + 36 + Math.round(pz * 0.35)}" text-anchor="middle" ${F} font-weight="800" font-size="${pz}" fill="#0E4A37">${esc(d.pay)}</text>`;
    if (k === 'when') out += `<rect x="${cx - ww / 2}" y="${y}" width="${ww}" height="48" rx="24" fill="#FFFFFF" stroke="#E2DFD5" stroke-width="2"/><text x="${cx}" y="${y + 33}" text-anchor="middle" ${F} font-weight="700" font-size="28" fill="#2B4C42">${esc(d.when)}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#F6F3EA"/>
${LOGO.replace('<svg', '<svg x="490" y="30" width="220" height="70"')}
${out}
<rect x="0" y="540" width="1200" height="90" fill="#0E4A37"/>
<text x="${cx}" y="597" text-anchor="middle" ${F} font-weight="800" font-size="36" fill="#FFFFFF">Apliko falas · <tspan fill="#6FD3A4">ejajobs.com</tspan></text>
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
</head><body><script>location.replace(${JSON.stringify(go)});</script><p><a href="${esc(go)}">Hape punën në Eja Jobs</a></p></body></html>
`);
  m++;
}
console.log('Foto:', n, '| linke të shkurtra:', m);
