// Eja Jobs: faqja "Paga ne Kosove" me pagat e shpalljeve dhe pagat qe njerezit i tregojne anonimisht.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const SUPA = 'https://ercqsqqfvccpwbpjmcls.supabase.co';
const KEY = 'sb_publishable_NfpjsF9jxPJ7cFGHnwlLxw_GUROvOE9';
const SITE = 'https://ejajobs.com';
const ROOT = process.env.ROOT || '.';
const LIB = process.env.EJA_LIB || '/tmp/eja/node_modules';
const MIN = 5;
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const tpl = rd('pune-prishtine.html');
const pick = re => (tpl.match(re) || [''])[0];
const STYLE = pick(/<style>[\s\S]*?<\/style>/), HEADER = pick(/<header[\s\S]*?<\/header>/), FOOTER = pick(/<footer[\s\S]*?<\/footer>/);
const CSP = pick(/<meta http-equiv="Content-Security-Policy"[^>]*>/);
const BEACON = pick(/<script defer src="https:\/\/static\.cloudflareinsights\.com[^>]*><\/script>/);
const CHIPS = pick(/<!--eja-kerkime-->[\s\S]*?<!--\/eja-kerkime-->/);
function objAfter(name) {
  const i = tpl.indexOf(name + '={'); if (i < 0) return {};
  let d = 0; const s = i + name.length + 1;
  for (let k = s; k < tpl.length; k++) { if (tpl[k] === '{') d++; else if (tpl[k] === '}') { d--; if (!d) { try { return JSON.parse(tpl.slice(s, k + 1)); } catch { return {}; } } } }
  return {};
}
const ROLE = objAfter('ROLE'), CITY = objAfter('CITY');
const LOGO_SVG = (HEADER.match(/<svg[\s\S]*?<\/svg>/) || [''])[0].replace(/\s(role|aria-label|height)="[^"]*"/g, '');
const UNITTXT = { h: '€/orë', d: '€/ditë', w: '€/javë', m: '€/muaj' };
const MUAJ = ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor'];
const monthOf = iso => { const d = new Date(iso); return isNaN(d) ? null : new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Belgrade', year: 'numeric', month: '2-digit' }).format(d).slice(0, 7); };
const monthLabel = m => { const [y, mm] = m.split('-'); return MUAJ[Number(mm) - 1] + ' ' + y; };
const num = v => v < 10 ? String(Math.round(v * 10) / 10).replace('.', ',') : String(Math.round(v));
const q = (a, f) => { const i = (a.length - 1) * f, lo = Math.floor(i), hi = Math.ceil(i); return a[lo] + (a[hi] - a[lo]) * (i - lo); };

// 1. Pagat nga shpalljet (i ruan pune.mjs) dhe pagat anonime nga njerezit.
let store = { jobs: {} };
try { store = JSON.parse(rd('_paga.json')); } catch {}
const entries = Object.values(store.jobs || {}).map(x => ({ ...x, s: 'j' }));
async function loadReports() {
  if (process.env.REPORTS_FILE) return JSON.parse(fs.readFileSync(process.env.REPORTS_FILE, 'utf8'));
  const out = [];
  for (let from = 0; from < 50000; from += 1000) {
    const r = await fetch(`${SUPA}/rest/v1/pay_reports?select=job_role,city,unit,pay,created_at&order=id.asc`, { headers: { apikey: KEY, Range: `${from}-${from + 999}` } });
    if (!r.ok) { console.log('Pagat anonime nuk u lexuan:', r.status); break; }
    const a = await r.json(); out.push(...a); if (a.length < 1000) break;
  }
  return out;
}
const reports = await loadReports();
for (const x of reports) {
  const p = Number(x.pay), m = monthOf(x.created_at);
  if (!(p > 0) || !m || !ROLE[x.job_role] || !CITY[x.city] || !UNITTXT[x.unit]) continue;
  entries.push({ m, r: x.job_role, c: x.city, u: x.unit, p, s: 'r' });
}

// 2. Grupet: muaj x qytet x profesion x njesi.
const groups = {};
for (const x of entries) for (const m of [x.m, 'all']) for (const c of [x.c, 'all']) {
  const k = m + '|' + c + '|' + x.r + '|' + x.u; (groups[k] = groups[k] || []).push(x);
}
const stats = {};
for (const [k, arr] of Object.entries(groups)) {
  const [m, c, r, u] = k.split('|'); const ps = arr.map(x => x.p).sort((a, b) => a - b);
  const nj = arr.filter(x => x.s === 'j').length, nr = arr.length - nj;
  const row = { r, u, n: arr.length, nj, nr };
  if (arr.length >= MIN) Object.assign(row, { med: +q(ps, .5).toFixed(2), lo: +q(ps, .25).toFixed(2), hi: +q(ps, .75).toFixed(2) });
  ((stats[m] = stats[m] || {})[c] = stats[m][c] || []).push(row);
}
for (const m in stats) for (const c in stats[m]) stats[m][c].sort((a, b) => (a.med ? 0 : 1) - (b.med ? 0 : 1) || b.n - a.n);

// 3. Faqja.
const src = x => [x.nj ? `${x.nj} shpallje` : '', x.nr ? `${x.nr} ${x.nr === 1 ? 'person' : 'njerëz'}` : ''].filter(Boolean).join(' dhe ');
function rowsHtml(rows) {
  rows = rows || []; const ok = rows.filter(x => x.med), few = rows.filter(x => !x.med);
  let h = ok.map(x => `<div class="pr"><div class="pt"><div class="r">${esc(ROLE[x.r] || x.r)}</div><div class="l">Shumica: ${num(x.lo)}–${num(x.hi)} ${UNITTXT[x.u]} · nga ${src(x)}</div></div><span class="pv">${num(x.med)} ${UNITTXT[x.u]}</span></div>`).join('');
  if (!ok.length) h += `<div class="pe">Ende nuk ka mjaftueshëm paga për këtë zgjedhje. Një profesion shfaqet kur ka së paku ${MIN} paga.</div>`;
  if (few.length) h += `<p class="few">Ende pak të dhëna: ${[...new Set(few.map(x => ROLE[x.r] || x.r))].map(esc).join(', ')}</p>`;
  return h;
}
const months = Object.keys(stats).filter(m => m !== 'all').sort().reverse();
const def = months[0] || 'all';
const listCities = Object.keys(stats.all || {}).filter(c => c !== 'all' && CITY[c]).sort((a, b) => CITY[a].localeCompare(CITY[b], 'sq'));
const TOP_ROLES = ['waiter', 'cleaner', 'helper', 'sales', 'kitchen', 'cook', 'barista', 'cashier', 'driver', 'loader', 'mason', 'wedwaiter'].filter(r => ROLE[r]);
const TOP_CITIES = ['pr', 'pz', 'pe', 'gk', 'fz', 'gj', 'mt'].filter(c => CITY[c]);
const byName = (o, keys) => keys.sort((a, b) => o[a].localeCompare(o[b], 'sq'));
const opt = (o, k) => `<option value="${esc(k)}">${esc(o[k])}</option>`;
const roleOpts = `<option value="">Zgjidh profesionin</option><optgroup label="Më të shpeshtat">${TOP_ROLES.map(k => opt(ROLE, k)).join('')}</optgroup><optgroup label="Të gjitha">${byName(ROLE, Object.keys(ROLE).filter(k => !TOP_ROLES.includes(k))).map(k => opt(ROLE, k)).join('')}</optgroup>`;
const cityOpts = `<option value="">Zgjidh qytetin</option><optgroup label="Qytetet e mëdha">${TOP_CITIES.map(k => opt(CITY, k)).join('')}</optgroup><optgroup label="Të tjera">${byName(CITY, Object.keys(CITY).filter(k => !TOP_CITIES.includes(k))).map(k => opt(CITY, k)).join('')}</optgroup>`;
const totalR = reports.length;
const data = JSON.stringify({ s: stats, role: ROLE, city: CITY }).replace(/</g, '\\u003c');
const logoW = LOGO_SVG.replace(/class="lg-ink"/g, 'fill="#FFFFFF"').replace(/class="lg-gold"/g, 'fill="#6FD3A4"');

// Foto per lidhjen e faqes (del kur ndahet ejajobs.com/paga.html).
let og = `${SITE}/og.jpg`;
try {
  const { Resvg } = createRequire(LIB + '/x.js')('@resvg/resvg-js');
  const fd = LIB + '/@expo-google-fonts/plus-jakarta-sans/';
  const fonts = ['500Medium', '800ExtraBold'].map(d => `${fd}${d}/PlusJakartaSans_${d}.ttf`);
  const F = 'font-family="Plus Jakarta Sans"';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#0E4A37"/>
${logoW.replace('<svg', '<svg x="490" y="40" width="220" height="70"')}
<text x="600" y="250" text-anchor="middle" ${F} font-weight="800" font-size="100" fill="#FFFFFF">Sa fiton ti?</text>
<text x="600" y="340" text-anchor="middle" ${F} font-weight="800" font-size="50" fill="#6FD3A4">Tregoje anonimisht.</text>
<text x="600" y="410" text-anchor="middle" ${F} font-weight="500" font-size="36" fill="#EAF5EE">Shiko sa fitojnë të tjerët në Kosovë</text>
<rect x="340" y="470" width="520" height="86" rx="43" fill="#6FD3A4"/><text x="600" y="526" text-anchor="middle" ${F} font-weight="800" font-size="38" fill="#0B2A21">ejajobs.com/paga.html</text></svg>`;
  fs.writeFileSync(ROOT + '/paga-og.png', new Resvg(svg, { font: { fontFiles: fonts, loadSystemFonts: false } }).render().asPng());
  og = `${SITE}/paga-og.png`;
} catch (e) { console.log('Foto e faqes së pagave nuk u krijua:', e.message); }

const title = 'Paga në Kosovë: sa fiton çdo profesion | Eja Jobs';
const desc = 'Sa paguhet kamarieri, pastruesi, ndihmësi i ndërtimit dhe profesione të tjera në Kosovë? Pagat nga shpalljet e punës dhe nga njerëzit që i tregojnë anonimisht. Trego edhe ti pagën tënde.';
const html = `<!doctype html>
<html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${SITE}/paga.html">
<meta property="og:title" content="Sa fiton ti? Paga në Kosovë | Eja Jobs"><meta property="og:description" content="Trego pagën tënde anonimisht dhe shiko sa fitojnë të tjerët."><meta property="og:url" content="${SITE}/paga.html"><meta property="og:type" content="website"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFFFFF"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${CSP}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet">
${STYLE}
<style>
.ask,.res{scroll-margin-top:84px}
.ask input[type=number]::-webkit-inner-spin-button,.ask input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.ask input[type=number]{-moz-appearance:textfield}
.ask{background:#0E4A37;color:#FFFFFF;border-radius:24px;padding:22px 18px 18px;margin:4px 0 24px}
.ask h2{color:#FFFFFF;margin:0;font-size:28px;letter-spacing:-.01em}
.ask .sub{color:#EAF5EE;opacity:.85;margin:6px 0 16px;font-size:15px}
.ask label{display:block;font-size:13px;font-weight:700;color:#6FD3A4;margin:12px 0 6px}
.ask select,.ask input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;font-weight:700;padding:12px 14px;border-radius:14px;border:2px solid transparent;background:#FFFFFF;color:#0B2A21;appearance:none;-webkit-appearance:none}
.ask select{background-image:linear-gradient(45deg,transparent 50%,#0E4A37 50%),linear-gradient(135deg,#0E4A37 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat;padding-right:34px}
.ask select:focus,.ask input:focus{outline:none;border-color:#6FD3A4}
.ask .two2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ask .eur{position:relative}.ask .eur input{padding-right:34px}.ask .eur:after{content:"€";position:absolute;right:14px;top:50%;transform:translateY(-50%);font-weight:800;color:#4A5F56}
.ask .seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#2B4C42;padding:5px;border-radius:16px}
.ask .seg input{position:absolute;opacity:0;pointer-events:none;width:1px}
.ask .seg label{margin:0;text-align:center;padding:10px 0;border-radius:12px;color:#EAF5EE;font-size:15px;cursor:pointer}
.ask .seg input:checked+label{background:#6FD3A4;color:#0B2A21}
.ask .seg input:focus-visible+label{outline:2px solid #FFFFFF}
.ask button{margin-top:18px;width:100%;font:inherit;font-weight:800;font-size:17px;padding:15px;border:0;border-radius:999px;background:#6FD3A4;color:#0B2A21;cursor:pointer}
.ask button[disabled]{opacity:.6}
.ask .err{color:#FFFFFF;background:#2B4C42;border-radius:12px;padding:10px 12px;margin:12px 0 0;font-size:14px}
.ask .priv{margin:12px 0 0;color:#EAF5EE;opacity:.75;font-size:12.5px}
.res{background:#FFFFFF;border:1px solid #E2DFD5;border-radius:24px;padding:20px 18px;margin:4px 0 24px}
.res .ok{display:inline-block;background:#EAF5EE;color:#0E7A4D;font-weight:800;font-size:13px;border-radius:999px;padding:5px 12px}
.res h2{margin:12px 0 2px;font-size:24px;color:#0B2A21}.res .me{margin:0;color:#4A5F56;font-size:15px}
.scale{position:relative;height:16px;border-radius:999px;background:#EAF5EE;margin:44px 0 10px}
.scale .rg{position:absolute;top:0;bottom:0;background:#6FD3A4;border-radius:999px}
.scale .mk{position:absolute;top:-34px;transform:translateX(-50%);text-align:center;font-size:13px;font-weight:800;color:#0B2A21;white-space:nowrap}
.scale .mk:after{content:"";display:block;width:4px;height:26px;background:#0B2A21;border-radius:2px;margin:3px auto 0}
.scale-l{display:flex;justify-content:space-between;font-size:12.5px;color:#4A5F56}
.res .verdict{font-size:17px;font-weight:800;color:#0B2A21;margin:16px 0 4px}
.res .src{font-size:13px;color:#4A5F56;margin:0}
.res .acts{display:grid;gap:10px;margin-top:18px}
.res .acts a,.res .acts button{display:flex;justify-content:center;align-items:center;font:inherit;font-weight:800;font-size:16px;padding:14px;border-radius:999px;text-decoration:none;border:0;cursor:pointer}
.res .a1{background:#0E4A37;color:#FFFFFF}.res .a2{background:#EAF5EE;color:#0E4A37}
.res .prev{margin-top:14px}.res .prev img{width:100%;border-radius:16px;display:block}
.res .prev p{font-size:13px;color:#4A5F56}
.sel{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 14px}.sel label{display:flex;flex-direction:column;gap:5px;font-size:13px;font-weight:700;color:#4A5F56}
.sel select{font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid #E2DFD5;background:#FFFFFF;color:#0B2A21}
#pl{background:#FFFFFF;border:1px solid #E2DFD5;border-radius:20px;padding:4px 16px}
.pr{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 0;border-bottom:1p
