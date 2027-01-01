// Eja Jobs: krijon nje faqe per cdo pune te hapur (/pune/...), listen /pune/ dhe sitemap.xml.
import fs from 'node:fs';
const API = 'https://ercqsqqfvccpwbpjmcls.supabase.co/rest/v1/jobs';
const KEY = 'sb_publishable_NfpjsF9jxPJ7cFGHnwlLxw_GUROvOE9';
const SITE = 'https://ejajobs.com';
const ROOT = process.env.ROOT || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');

// Profesione te reja: shtohen vete ne listen ROLE te faqeve te qyteteve dhe fushave.
const EXTRA_ROLE = { dritare: 'Mjeshtër dritaresh (PVC, alumin)' };
for (const f of fs.readdirSync(ROOT).filter(x => x.endsWith('.html') && x !== 'index.html')) {
  const s = rd(f);
  if (!s.includes('ROLE={"waiter": "')) continue;
  const add = Object.entries(EXTRA_ROLE).filter(([k]) => !s.includes(`"${k}": "`)).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}, `).join('');
  if (add) fs.writeFileSync(ROOT + '/' + f, s.replace('ROLE={"waiter": "', 'ROLE={' + add + '"waiter": "'));
}

// Pamja e njejte me kryefaqen: ngjyrat dhe shiriti poshte (vetem nje here per faqe).
const STIL9 = "/*eja-stil-2026*/\nbody{background:#FFFFFF;color:#111827}\na{color:#0A7A4E}\n.top{background:rgba(255,255,255,.92);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);border-bottom:1px solid #E5E7EB}\n.btn{background:#0A7A4E;min-height:44px}.btn.alt{background:#FFFFFF;color:#0A7A4E;border-color:#0A7A4E}\n.crumb,.crumb a,.job .l{color:#5B6470}.lead,details p{color:#374151}\n.job,.box,details,.empty{border-color:#E5E7EB;box-shadow:none}\n.job .r{color:#374151}\n.tags span{background:#F3F4F6;color:#111827}.tags .p{background:#F3F4F6;color:#111827}\n.chips a,.chips span{border-color:#E5E7EB;color:#111827;min-height:40px;display:inline-flex;align-items:center}\nfooter{border-radius:24px 24px 0 0;margin-top:24px}\n.bn9{display:none}\n@media (max-width:767px){\nbody{padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))}\n.bn9{display:flex;position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:20;background:rgba(255,255,255,.92);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);border:1px solid #E5E7EB;border-radius:22px;box-shadow:0 10px 30px -12px rgba(17,24,39,.35);padding:6px 4px}\n.bn9 a{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;color:#5B6470;font:600 12px/1.2 \"Plus Jakarta Sans\",system-ui,sans-serif;text-decoration:none;padding:4px 2px;min-height:44px;justify-content:center}\n.bn9 svg{width:24px;height:24px}\n}\n";
const NAV9 = "<nav class=\"bn9\" aria-label=\"Menyja\"><a href=\"/\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-6h4v6\"/></svg>Kryefaqja</a><a href=\"/pune/\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2\"/></svg>Punët</a><a href=\"/#punetore\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0113 0\"/><path d=\"M16 4.5a3.5 3.5 0 010 7M21.5 20a6.5 6.5 0 00-4-6\"/></svg>Punëtorët</a><a href=\"/#llogaria\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0116 0\"/></svg>Llogaria</a></nav>";
for (const f of fs.readdirSync(ROOT).filter(x => x.endsWith('.html') && !['index.html', 'kushtet.html', 'privatesia.html'].includes(x))) {
  const o = rd(f);
  if (!o.includes('<header class="top">')) continue;
  let s = o;
  if (!s.includes('/*eja-stil-2026*/')) s = s.replace('</style>', STIL9 + '</style>');
  if (!s.includes('class="bn9"')) s = s.replace('<footer>', '<footer>' + NAV9);
  if (s !== o) fs.writeFileSync(ROOT + '/' + f, s);
}

// Fundi i faqes (modeli B): i njejte ne te gjitha faqet.
const FTB_CSS = "/*eja-fund-B*/\nfooter.ftB{background:#E7F5EE;color:#111827;border-top:1px solid #CFE6D8;border-radius:0;margin-top:32px;padding:28px max(16px,env(safe-area-inset-right,0px)) calc(28px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));font-size:14px}\n@media (max-width:767px){footer.ftB{padding-bottom:calc(100px + env(safe-area-inset-bottom,0px))}}\n.ftB .w{max-width:1080px;margin:0 auto}\n.ftB .lg{font:800 30px/1 \"Plus Jakarta Sans\",system-ui,sans-serif;letter-spacing:-.04em;color:#0A7A4E;text-decoration:none;display:inline-flex;align-items:baseline;gap:8px}.ftB .lg small{font-size:11px;letter-spacing:.4em;font-weight:700}\n.ftB .tg{margin:8px 0 0;color:#5B6470;font-size:14px}\n.ftB .cta{background:#0A7A4E;color:#fff;border-radius:20px;padding:20px;margin:18px 0 24px}.ftB .cta b{display:block;font-size:19px;font-weight:800}.ftB .cta p{margin:6px 0 14px;font-size:14px;line-height:1.45;color:#fff;opacity:.92}.ftB .cta a{display:inline-flex;align-items:center;min-height:46px;padding:0 22px;border-radius:999px;background:#fff;color:#0A7A4E;font-weight:700;text-decoration:none}\n.ftB .cols{display:grid;grid-template-columns:1fr 1fr;gap:22px 12px}.ftB h4{margin:0 0 6px;font-size:13px;font-weight:700;color:#111827}\n.ftB .cols a{display:flex;align-items:center;min-height:38px;color:#111827;text-decoration:none;font-weight:500}.ftB .cols a:hover{color:#0A7A4E}\n.ftB .so{display:flex;gap:8px;margin-top:22px}.ftB .so a{width:44px;height:44px;border-radius:14px;background:#fff;color:#374151;border:1px solid #E5E7EB;display:grid;place-items:center}\n.ftB .le{border-top:1px solid #CFE6D8;margin-top:22px;padding-top:14px;font-size:13px;color:#5B6470;line-height:1.7}.ftB .le p{margin:0 0 4px}.ftB .le a{color:#111827;font-weight:600;text-decoration:none;margin-right:16px;display:inline-flex;min-height:32px;align-items:center}\n@media (min-width:900px){.ftB .cols{grid-template-columns:repeat(4,1fr)}.ftB .cta{display:flex;align-items:center;gap:20px}.ftB .cta p{margin:0;flex:1}}\n/*ftB-kompakt3*/\nhtml,:root,body,select,option,input,textarea{color-scheme:light only!important}\nselect,option{background-color:#fff;color:#111827}\nbody:has(footer.ftB){padding-bottom:0!important}\nfooter.ftB{padding-top:18px;margin-top:24px}\n@media (max-width:767px){footer.ftB{padding-bottom:calc(84px + env(safe-area-inset-bottom,0px))}}\n.ftB .lg{font-size:24px}.ftB .tg{font-size:13px;margin-top:2px}\n.ftB .cta{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px;border-radius:16px;margin:12px 0 14px}.ftB .cta b{font-size:15px}.ftB .cta p{display:none}.ftB .cta a{min-height:40px;padding:0 16px;font-size:14px;margin-left:auto;flex:none}\n.ftB .cols{grid-template-columns:1fr 1fr;gap:12px 12px}.ftB h4{margin:0 0 2px;font-size:13px}.ftB .cols a{display:flex;min-height:26px;font-size:14px;line-height:1.2}\n.ftB .so{margin-top:12px;gap:6px}.ftB .so a{width:36px;height:36px;border-radius:11px}\n.ftB .le{margin-top:12px;padding-top:10px;font-size:12px;line-height:1.5}.ftB .le a{min-height:26px;margin-right:14px}\n@media (min-width:900px){.ftB .cols{grid-template-columns:repeat(4,1fr)}.ftB .cta p{display:block;margin:0;font-size:14px}}\n/*603010*/\n.job .r{color:#374151!important}.tags .p,.pv{background:#F3F4F6!important;color:#111827!important}\n";
const FI = p => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const FTB_IN = '<div class="w"><a class="lg" href="/">eja<small>JOBS</small></a><p class="tg">Punë dhe punëtorë në gjithë Kosovën.</p>'
  + '<div class="cta"><b>Ke punë për dikë?</b><p>Posto falas. Punëtorët e qytetit marrin njoftim menjëherë.</p><a href="/#posto">Posto punë</a></div><div class="cols">'
  + '<div><h4>Qytetet</h4>' + [['pune-prishtine', 'Prishtinë'], ['pune-prizren', 'Prizren'], ['pune-peje', 'Pejë'], ['pune-gjakove', 'Gjakovë'], ['pune-ferizaj', 'Ferizaj'], ['pune-gjilan', 'Gjilan'], ['pune-mitrovice', 'Mitrovicë']].map(([h, t]) => `<a href="/${h}.html">${t}</a>`).join('') + '</div>'
  + '<div><h4>Fushat</h4>' + [['pune-gastronomi', 'Gastronomi'], ['pune-dasma-evente', 'Dasma dhe evente'], ['pune-ndertim', 'Ndërtim dhe prodhim'], ['pune-ne-shtepi', 'Punë në shtëpi'], ['pune-pastrim', 'Pastrim'], ['pune-mjekesi', 'Mjekësi'], ['pune-tregti-siguri', 'Tregti dhe siguri'], ['pune-transport-magazina', 'Transport e magazina'], ['pune-zyre', 'Zyrë e thirrje'], ['pune-bujqesi', 'Bujqësi']].map(([h, t]) => `<a href="/${h}.html">${t}</a>`).join('') + '</div>'
  + '<div><h4>Më shumë</h4><a href="/pune/">Të gjitha punët</a><a href="/#punetore">Punëtorë të lirë</a><a href="/paga.html">Paga në Kosovë</a><a href="/siguria.html">Siguria</a><a href="/rreth-nesh.html">Kush jemi</a></div>'
  + '<div><h4>Kontakti</h4><a href="https://wa.me/38344197556" rel="noopener">+383 44 197 556</a><a href="mailto:info@ejajobs.com">info@ejajobs.com</a></div></div>'
  + '<div class="so"><a href="https://wa.me/38344197556" rel="noopener" aria-label="WhatsApp">' + FI('<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.4A9 9 0 1 1 21 12z"/>') + '</a><a href="https://instagram.com/eja.jobs" rel="noopener" aria-label="Instagram">' + FI('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>') + '</a><a href="https://www.tiktok.com/@eja.jobs" rel="noopener" aria-label="TikTok">' + FI('<path d="M14 3v11.5a3.5 3.5 0 11-3.5-3.5"/><path d="M14 3c.5 2.6 2.4 4.4 5 4.6"/>') + '</a></div>'
  + '<div class="le"><p><a href="/kushtet.html">Kushtet e përdorimit</a><a href="/privatesia.html">Politika e privatësisë</a></p><p>© ' + new Date().getFullYear() + ' Eja Jobs &amp; SBBB L.L.C. Pagesa për punën bëhet drejtpërdrejt mes palëve.</p></div></div>';
for (const f of fs.readdirSync(ROOT).filter(x => x.endsWith('.html') && x !== 'index.html')) {
  const o = rd(f);
  if (!o.includes('<header class="top">')) continue;
  let s = o;
  if (!s.includes('/*603010*/')) { s = s.replace(/\/\*eja-fund-B\*\/[\s\S]*?(?=<\/style>)/, ''); s = s.replace('</style>', FTB_CSS + '</style>'); }
  const nav = (s.match(/<nav class="bn9"[\s\S]*?<\/nav>/) || [''])[0];
  if (/<footer[\s>]/.test(s)) s = s.replace(/<footer[^>]*>[\s\S]*?<\/footer>/, '<footer class="ftB">' + nav + FTB_IN + '</footer>');
  else if (nav) s = s.replace(nav, '<footer class="ftB">' + nav + FTB_IN + '</footer>');
  else continue;
  if (s !== o) fs.writeFileSync(ROOT + '/' + f, s);
}

// Pjeset e perbashketa merren nga faqja e Prishtines, qe pamja te jete e njejte.
const tpl = rd('pune-prishtine.html');
const grab = (re, name) => { const m = tpl.match(re); if (!m) throw new Error('Mungon ' + name); return m[0]; };
const STYLE = grab(/<style>[\s\S]*?<\/style>/, 'style');
const HEADER = grab(/<header[\s\S]*?<\/header>/, 'header');
const FOOTER = grab(/<footer[\s\S]*?<\/footer>/, 'footer');
const CSP = (tpl.match(/<meta http-equiv="Content-Security-Policy"[^>]*>/) || [''])[0];
const BEACON = (tpl.match(/<script defer src="https:\/\/static\.cloudflareinsights\.com[^>]*><\/script>/) || [''])[0];
function objAfter(name) {
  const i = tpl.indexOf(name + '={'); if (i < 0) return {};
  let d = 0, s = i + name.length + 1;
  for (let k = s; k < tpl.length; k++) { if (tpl[k] === '{') d++; else if (tpl[k] === '}') { d--; if (!d) { try { return JSON.parse(tpl.slice(s, k + 1)); } catch { return {}; } } } }
  return {};
}
const ROLE = objAfter('ROLE'), CITY = objAfter('CITY');
const TYPE = { d: 'Ditore', w: 'Javore', m: 'Mujore' };
const UNIT = { h: '€/orë', d: '€/ditë', w: '€/javë', m: '€/muaj' };
const UNIT_G = { h: 'HOUR', d: 'DAY', w: 'WEEK', m: 'MONTH' };
const CITYPAGE = { pr: 'pune-prishtine.html', pz: 'pune-prizren.html', pe: 'pune-peje.html', gk: 'pune-gjakove.html', fz: 'pune-ferizaj.html', gj: 'pune-gjilan.html', mt: 'pune-mitrovice.html' };

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => String(s || '').toLowerCase().replace(/[ëè]/g, 'e').replace(/ç/g, 'c').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
const ksToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Belgrade' }).format(new Date());
const fmtDate = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('sq-AL', { timeZone: 'Europe/Belgrade', day: 'numeric', month: 'long', year: 'numeric' }); };
const fmtDay = ymd => { const [y, m, d] = String(ymd).split('-'); return d && m && y ? `${d}.${m}.${y}` : ''; };

function life(j) { return j.job_type === 'w' ? 14 : 30; }
function base(j) { return j.renewed_at || j.created_at; }
function validThrough(j) {
  if (j.job_type === 'd') return j.work_date ? j.work_date + 'T23:59:00+01:00' : null;
  const b = new Date(base(j)); if (isNaN(b)) return null;
  return new Date(b.getTime() + life(j) * 864e5).toISOString();
}
function open(j) {
  if (j.active === false) return false;
  if (j.job_type === 'd') return !j.work_date || j.work_date >= ksToday();
  const v = validThrough(j); return !v || new Date(v) > new Date();
}
function poster(j, mode) {
  if (j.on_behalf_name) return j.on_behalf_name;
  const f = j.firm || {};
  if (mode === 'role') return f.role === 'private' ? '' : (f.name || '');
  return (f.verified || f.has_nui || f.nui) ? (f.name || '') : ''; // pa rolin: emri vetem per firma te verifikuara
}

// Vendi i punes fshihet per personat private. Kur nuk dihet lloji i llogarise, shfaqet vetem per firma te verifikuara.
function hidePlace(j, mode) {
  if (j.on_behalf_name) return false;
  const f = j.firm || {};
  return mode === 'role' ? f.role === 'private' : !(f.verified || f.has_nui || f.nui);
}

async function load() {
  if (process.env.JOBS_FILE) return { jobs: JSON.parse(fs.readFileSync(process.env.JOBS_FILE, 'utf8')), mode: 'role' };
  const tries = [['*,firm:profiles!owner(name,verified,has_nui,role)', 'role'], ['*,firm:profiles!owner(name,verified,has_nui)', 'safe'], ['*', 'none']];
  for (const [sel, mode] of tries) {
    const r = await fetch(`${API}?select=${encodeURIComponent(sel)}&active=eq.true&order=created_at.desc&limit=1000`, { headers: { apikey: KEY } });
    if (r.ok) return { jobs: await r.json(), mode };
    console.log('Provë e dështuar:', mode, r.status, (await r.text()).slice(0, 200));
  }
  throw new Error('Punët nuk u lexuan');
}

function page(j, mode, file) {
  const role = ROLE[j.job_role] || j.job_role || 'Punë';
  const city = CITY[j.city] || '';
  const who = poster(j, mode);
  const priv = hidePlace(j, mode);
  const nzP = x => String(x).toLowerCase().replace(/ë/g, 'e').replace(/sh/g, 's').replace(/[^a-zçšž]/g, '').slice(0, 6);
  const plC = priv ? '' : String(j.place || '').replace(/\s+,/g, ',').replace(/\s{2,}/g, ' ').split(',').map(x => x.trim()).filter(x => x && nzP(x) !== nzP(city)).join(', ');
  const where = city + (plC ? ', ' + plC : '');
  const pay = Number(j.pay) > 0 ? `${Number(j.pay)} ${UNIT[j.unit] || '€'}` : 'Paga me marrëveshje';
  const when = j.job_type === 'd' && j.work_date ? fmtDay(j.work_date) + (j.start_time ? `, ${String(j.start_time).slice(0, 5)}${j.end_time ? '–' + String(j.end_time).slice(0, 5) : ''}` : '') : '';
  const title = `${role}${city ? ' në ' + city : ''}${who ? ' – ' + who : ''} | Eja Jobs`;
  const desc = `${who || 'Punëdhënësi'} kërkon ${role.toLowerCase()}${city ? ' në ' + city : ''}. ${TYPE[j.job_type] || ''}, ${pay}. Apliko falas në Eja Jobs.`;
  const url = `${SITE}/pune/${file}`;
  const about = String(j.about || '').trim();
  const ld = {
    '@context': 'https://schema.org/', '@type': 'JobPosting', title: role,
    description: `<p>${esc(desc)}</p>` + (about ? `<p>${esc(about).replace(/\n/g, '<br>')}</p>` : ''),
    datePosted: base(j), validThrough: validThrough(j) || undefined,
    employmentType: j.job_type === 'm' ? 'OTHER' : 'TEMPORARY',
    hiringOrganization: { '@type': 'Organization', name: who || 'Punëdhënës në Eja Jobs' },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: city || 'Kosovë', ...(j.place && !priv ? { streetAddress: j.place } : {}), addressCountry: 'XK' } },
    ...(Number(j.pay) > 0 ? { baseSalary: { '@type': 'MonetaryAmount', currency: 'EUR', value: { '@type': 'QuantitativeValue', value: Number(j.pay), unitText: UNIT_G[j.unit] || 'DAY' } } } : {}),
    ...(j.spots > 1 ? { totalJobOpenings: Number(j.spots) } : {}),
  };
  const tags = [j.urgent ? '<span class="u">Urgjente</span>' : '', `<span class="p">${esc(pay)}</span>`, `<span>${esc(TYPE[j.job_type] || '')}</span>`, j.spots > 1 ? `<span>${Number(j.spots)} vende</span>` : '', j.students_ok ? '<span>Për studentë</span>' : ''].join('');
  const cp = CITYPAGE[j.city];
  return `<!doctype html>
<html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${SITE}/og.jpg">
<meta name="theme-color" content="#FFFFFF"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${CSP}
<link rel="preload" href="/fonts/plus-jakarta-sans-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/fonts/jakarta.css">
${STYLE}
<style>.facts{display:grid;gap:10px;margin:18px 0}.facts div{background:#fff;border:1px solid rgba(10,122,78,.1);border-radius:14px;padding:12px 14px}.facts b{display:block;font-size:13px;color:#5B6470;font-weight:700}.about{background:#fff;border:1px solid rgba(10,122,78,.1);border-radius:18px;padding:16px;white-space:pre-line}@media(min-width:640px){.facts{grid-template-columns:1fr 1fr}}</style>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head><body>
${HEADER}
<main>
<p class="crumb"><a href="/">Eja Jobs</a> / ${cp ? `<a href="/${cp}">Punë në ${esc(city)}</a>` : `<a href="/pune/">Punët</a>`} / ${esc(role)}</p>
<h1>${esc(role)}</h1>
${who ? `<p class="lead"><strong>${esc(who)}</strong></p>` : ''}
<div class="tags">${tags}</div>
<div class="facts">
<div><b>Vendi</b>${esc(where || 'Kosovë')}</div>
<div><b>Lloji i punës</b>${esc(TYPE[j.job_type] || '')}</div>
<div><b>Paga</b>${esc(pay)}</div>
${when ? `<div><b>Data dhe ora</b>${esc(when)}</div>` : `<div><b>Postuar më</b>${esc(fmtDate(base(j)))}</div>`}
</div>
${about ? `<h2>Përshkrimi</h2><div class="about">${esc(about)}</div>` : ''}
<div class="cta" style="margin-top:22px"><a class="btn" href="/#pune-${encodeURIComponent(j.id)}">Apliko në Eja Jobs</a><a class="btn alt" href="${cp ? '/' + cp : '/'}">Punë të tjera${city ? ' në ' + esc(city) : ''}</a></div>
<p style="color:#5B6470;font-size:14px">Aplikimi është falas. Numri yt i jepet punëdhënësit vetëm kur e pranon ofertën.</p>
</main>
${FOOTER}
${BEACON}
</body></html>
`;
}

function listPage(items) {
  const byCity = {};
  for (const it of items) (byCity[it.city] = byCity[it.city] || []).push(it);
  const parts = Object.keys(byCity).sort((a, b) => (CITY[a] || a).localeCompare(CITY[b] || b, 'sq')).map(c =>
    `<h2>Punë në ${esc(CITY[c] || c)} (${byCity[c].length})</h2><div class="jobs">` + byCity[c].map(it =>
      `<a class="job" href="/pune/${it.file}"><div class="r">${esc(it.role)}</div>${it.who ? `<div class="f">${esc(it.who)}</div>` : ''}<div class="l">${esc(it.where)}</div><div class="tags"><span class="p">${esc(it.pay)}</span><span>${esc(it.type)}</span></div></a>`).join('') + '</div>').join('\n');
  const title = 'Të gjitha punët e hapura në Kosovë | Eja Jobs';
  const desc = 'Lista e punëve të hapura në Eja Jobs: punë ditore, javore dhe mujore në gjithë Kosovën. Apliko falas.';
  return `<!doctype html>
<html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${SITE}/pune/">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${SITE}/pune/"><meta property="og:image" content="${SITE}/og.jpg">
<meta name="theme-color" content="#FFFFFF"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${CSP}
<link rel="preload" href="/fonts/plus-jakarta-sans-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/fonts/jakarta.css">
${STYLE}
</head><body>
${HEADER}
<main>
<p class="crumb"><a href="/">Eja Jobs</a> / Punët e hapura</p>
<h1>Punët e hapura</h1>
<p class="lead">Punë me ditë, me javë dhe me muaj në gjithë Kosovën. Apliko falas nga telefoni.</p>
<div class="cta"><a class="btn" href="/">Hap Eja Jobs</a><a class="btn alt" href="/#llogaria">Posto punë falas</a></div>
${parts || '<div class="empty">Tani nuk ka punë të hapura. Punët e reja dalin çdo ditë në <a href="/">ejajobs.com</a>.</div>'}
<h2>Kërkime të shpeshta</h2><div class="chips">${NICHECHIPS}</div>
<h2>Punë sipas qytetit</h2><div class="chips">${CITYCHIPS}</div>
</main>
${FOOTER}
${BEACON}
</body></html>
`;
}

function sitemap(items) {
  const old = fs.existsSync(ROOT + '/sitemap.xml') ? rd('sitemap.xml') : '';
  const day = ksToday();
  const keep = (old.match(/<url>[\s\S]*?<\/url>/g) || []).filter(u => !u.includes(SITE + '/pune/') && !NICHE.some(n => u.includes(SITE + '/' + n.f + '<')))
    .map(u => (/\/pune-[a-z-]+\.html</.test(u) || u.includes('<loc>' + SITE + '/</loc>')) ? u.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${day}</lastmod>`) : u);
  keep.splice(0, keep.length, ...keep.filter(u => !u.includes(SITE + '/paga.html<')));
  keep.push(`<url><loc>${SITE}/paga.html</loc><lastmod>${day}</lastmod><changefreq>daily</changefreq><priority>0.8</priority></url>`);
  for (const n of NICHE) keep.push(`<url><loc>${SITE}/${n.f}</loc><lastmod>${day}</lastmod><changefreq>daily</changefreq><priority>0.8</priority></url>`);
  const add = [`<url><loc>${SITE}/pune/</loc><lastmod>${day}</lastmod><changefreq>daily</changefreq><priority>0.8</priority></url>`]
    .concat(items.map(it => `<url><loc>${SITE}/pune/${it.file}</loc><lastmod>${String(it.mod).slice(0, 10)}</lastmod><changefreq>daily</changefreq><priority>0.6</priority></url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  ${keep.concat(add).join('\n  ')}\n</urlset>\n`;
}

// Faqet e qyteteve dhe fushave: fshehin edhe punet javore/mujore qe kane kaluar afatin.
function fixCityPages() {
  const OLD = 'function ended(j){ return j.job_type==="d"&&j.work_date&&j.work_date<today(); }';
  const NEW = 'function ended(j){ if(j.job_type!=="d"){ var b=j.renewed_at||j.created_at; return !!b&&(Date.now()-new Date(b).getTime())/864e5>=(j.job_type==="w"?14:30); } return !!(j.work_date&&j.work_date<today()); }';
  let n = 0;
  for (const f of fs.readdirSync(ROOT)) {
    if (!/^pune-[a-z-]+\.html$/.test(f)) continue;
    let s = rd(f), o = s;
    s = s.replace(OLD, NEW).replace('on_behalf_name,created_at";', 'on_behalf_name,created_at,renewed_at";');
    if (s !== o) { fs.writeFileSync(ROOT + '/' + f, s); n++; }
  }
  console.log('Faqe qytetesh të përditësuara:', n);
}


// ---- Faqet e qyteteve/fushave: punet shkruhen brenda faqes, qe Google t'i lexoje ----
function card(it) {
  return `<a class="job" href="/pune/${it.file}"><div class="r">${esc(it.role)}</div>${it.who ? `<div class="f">${esc(it.who)}</div>` : ''}<div class="l">${esc(it.where)}</div><div class="tags">${it.j.urgent ? '<span class="u">Urgjente</span>' : ''}<span class="p">${esc(it.pay)}</span><span>${esc(it.type)}</span></div></a>`;
}
function sortJobs(list) { return list.slice().sort((a, b) => (b.j.urgent ? 1 : 0) - (a.j.urgent ? 1 : 0) || String(base(b.j)).localeCompare(String(base(a.j)))); }
function matcher(filter) {
  let m = filter.match(/^city=eq\.([a-z]+)$/); if (m) return it => it.j.city === m[1];
  m = filter.match(/^job_role=in\.\(([^)]*)\)$/); if (m) { const set = new Set(m[1].split(',')); return it => set.has(it.j.job_role); }
  return null;
}
const cntTxt = n => n === 1 ? '1 punë e hapur' : `${n} punë të hapura`;
function retitle(s, n) {
  const suf = n ? ': ' + cntTxt(n) : '';
  return s.replace(/<title>([^<]*?)(?:: \d+ punë (?:të hapura|e hapur))? \| Eja Jobs<\/title>/, (x, t) => `<title>${t}${suf} | Eja Jobs</title>`)
          .replace(/<meta property="og:title" content="([^"]*?)(?:: \d+ punë (?:të hapura|e hapur))? \| Eja Jobs">/, (x, t) => `<meta property="og:title" content="${t}${suf} | Eja Jobs">`);
}
const NICHE = [
  { f: 'pune-me-dite.html', h: 'Punë me ditë në Kosovë', name: 'me ditë', test: it => it.j.job_type === 'd',
    lead: 'Punë për një ditë ose disa orë në gjithë Kosovën: kamarier/e, ngarkim, pastrim, ndihmë në ndërtim dhe më shumë. Apliko falas nga telefoni.',
    faq: [['Çfarë është puna me ditë?', 'Punë për një ditë ose disa orë. Data, ora dhe paga shkruhen te çdo shpallje.'], ['Kur hiqet puna ditore nga faqja?', 'Pasi të kalojë dita e punës, hiqet vetë.'], ['Sa kushton?', 'Për punëtorët është falas. Tani postimi i punëve është falas edhe për firmat dhe personat privatë.']] },
  { f: 'pune-ditore-prishtine.html', h: 'Punë ditore në Prishtinë', name: 'ditore në Prishtinë', test: it => it.j.job_type === 'd' && it.j.city === 'pr',
    lead: 'Punë me ditë në Prishtinë: shiko punët e hapura për sot dhe ditët në vijim, dhe apliko falas nga telefoni.',
    faq: [['Si aplikoj për punë ditore në Prishtinë?', 'Hap punën, shtyp Apliko dhe krijo profilin falas. Firma të shkruan nëse të pranon.'], ['Kur e marr numrin e firmës?', 'Numrat shfaqen vetëm kur oferta pranohet.'], ['Sa kushton?', 'Për punëtorët është falas.']] },
  { f: 'pune-sot.html', h: 'Punë sot në Kosovë', name: 'për sot', test: it => it.j.job_type === 'd' && it.j.work_date === ksToday(),
    lead: 'Punë që fillojnë sot në Kosovë. Lista përditësohet disa herë në ditë.',
    faq: [['A ka punë për sot?', 'Punët për sot dalin këtu sapo postohen. Nëse lista është bosh, shiko punët me ditë për ditët në vijim.'], ['Si të gjej punëtor për sot?', 'Posto punën falas dhe shëno Urgjente, ose dërgoju ofertë direkt punëtorëve të lirë.']] },
  { f: 'pune-per-studente.html', h: 'Punë për studentë në Kosovë', name: 'për studentë', test: it => !!it.j.students_ok,
    lead: 'Punë që firmat i kanë shënuar si të përshtatshme për studentë: me ditë, me javë ose me muaj. Apliko falas.',
    faq: [['Çfarë do të thotë "Për studentë"?', 'Firma e ka shënuar punën si të përshtatshme për studentë, për shembull me orar të shkurtër ose në fundjavë.'], ['Sa kushton?', 'Për punëtorët është falas.']] },
  { f: 'kamarier-prishtine.html', h: 'Punë si kamarier/e në Prishtinë', name: 'si kamarier/e në Prishtinë', test: it => it.j.city === 'pr' && ['waiter', 'wedwaiter', 'banakier'].includes(it.j.job_role),
    lead: 'Punë si kamarier/e, kamarier/e dasme dhe banakier/e në Prishtinë: me ditë, me javë ose me muaj.',
    faq: [['A ka punë kamarier/e me ditë?', 'Po. Shumë lokale dhe dasma kërkojnë kamarier/e për një ditë ose për fundjavë.'], ['Si aplikoj?', 'Hap punën, shtyp Apliko dhe krijo profilin falas.']] },
];
const CITYCHIPS = '<a href="/pune-prishtine.html">Prishtinë</a><a href="/pune-prizren.html">Prizren</a><a href="/pune-peje.html">Pejë</a><a href="/pune-gjakove.html">Gjakovë</a><a href="/pune-ferizaj.html">Ferizaj</a><a href="/pune-gjilan.html">Gjilan</a><a href="/pune-mitrovice.html">Mitrovicë</a>';
const NICHECHIPS = NICHE.map(n => `<a href="/${n.f}">${esc(n.h.replace(' në Kosovë', ''))}</a>`).join('') + '<a href="/paga.html">Paga në Kosovë</a>';
const FIELDCHIPS = (tpl.match(/<h2>Punë sipas fushës<\/h2><div class="chips">[\s\S]*?<\/div>/) || [''])[0];
function nichePage(n, list) {
  const cnt = list.length;
  const title = `${n.h}${cnt ? ': ' + cntTxt(cnt) : ''} | Eja Jobs`;
  const desc = `${n.h}. ${n.lead}`.slice(0, 300);
  const url = `${SITE}/${n.f}`;
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: n.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return `<!doctype html>
<html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${SITE}/og.jpg">
<meta name="theme-color" content="#FFFFFF"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${CSP}
<link rel="preload" href="/fonts/plus-jakarta-sans-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/fonts/jakarta.css">
${STYLE}
<script type="application/ld+json">${JSON.stringify(faqLd).replace(/</g, '\\u003c')}</script>
</head><body>
${HEADER}
<main>
<p class="crumb"><a href="/">Eja Jobs</a> / ${esc(n.h)}</p>
<h1>${esc(n.h)}</h1>
<p class="lead">${esc(n.lead)}</p>
<div class="cta"><a class="btn" href="/">Shiko të gjitha punët</a><a class="btn alt" href="/#llogaria">Posto punë falas</a></div>
<h2>Punët e hapura tani${cnt ? ` (${cnt})` : ''}</h2>
<div class="jobs">${cnt ? list.map(card).join('') : `<div class="empty">Tani nuk ka punë të hapura ${esc(n.name)}. Punët e reja dalin çdo ditë në <a href="/">ejajobs.com</a>.</div>`}</div>
<h2>Si funksionon</h2><div class="two">
<div class="box"><h3>Për punëtorët</h3><ol><li>Krijo profilin falas me profesionet dhe ditët kur je i lirë.</li><li>Apliko për punë me një shtypje.</li><li>Ose prit ofertë direkt nga firmat. Numri yt shfaqet vetëm kur e pranon ofertën.</li></ol></div>
<div class="box"><h3>Për firmat</h3><ol><li>Posto punën falas.</li><li>Shiko punëtorët e lirë para se të postosh.</li><li>Dërgo ofertë direkt dhe merr numrin pasi punëtori e pranon.</li></ol></div></div>
<h2>Pyetje të shpeshta</h2>
${n.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
<h2>Kërkime të shpeshta</h2><div class="chips">${NICHECHIPS}</div>
${FIELDCHIPS}
<h2>Punë sipas qytetit</h2><div class="chips">${CITYCHIPS}</div>
</main>
${FOOTER}
${BEACON}
</body></html>
`;
}
function injectPages(items) {
  let n = 0;
  for (const f of fs.readdirSync(ROOT)) {
    if (!/^pune-[a-z-]+\.html$/.test(f) || NICHE.some(x => x.f === f)) continue;
    let s = rd(f), o = s;
    const fm = s.match(/FILTER="([^"]*)"/); const test = fm && matcher(fm[1]); if (!test) continue;
    const list = sortJobs(items.filter(test)).slice(0, 20);
    if (list.length) {
      s = s.replace(/(<div class="jobs" id="jobs">)[\s\S]*?(<\/div>\n<p class="more">)/, (x, a, b) => a + list.map(card).join('') + b);
      s = s.replace(/<span id="cnt">[^<]*<\/span>/, `<span id="cnt"> (${list.length})</span>`);
    } else {
      s = s.replace(/(<div class="jobs" id="jobs">)[\s\S]*?(<\/div>\n<p class="more">)/, (x, a, b) => a + '<div class="sk"></div><div class="sk"></div><div class="sk"></div>' + b);
      s = s.replace(/<span id="cnt">[^<]*<\/span>/, '<span id="cnt"></span>');
    }
    s = retitle(s, list.length);
    s = s.replace('.catch(function(){ box.innerHTML=', '.catch(function(){ if(box.querySelector(".job")) return; box.innerHTML=');
    const block = `<!--eja-kerkime--><h2>Kërkime të shpeshta</h2><div class="chips">${NICHECHIPS}</div><!--/eja-kerkime-->`;
    s = s.includes('<!--eja-kerkime-->') ? s.replace(/<!--eja-kerkime-->[\s\S]*?<!--\/eja-kerkime-->/, block) : s.replace('</main>', block + '\n</main>');
    if (s !== o) { fs.writeFileSync(ROOT + '/' + f, s); n++; }
  }
  for (const nd of NICHE) fs.writeFileSync(ROOT + '/' + nd.f, nichePage(nd, sortJobs(items.filter(nd.test)).slice(0, 30)));
  console.log('Faqe qytetesh/fushash me punë brenda:', n, '| faqe të reja kërkimi:', NICHE.length);
}

// ---- Paga ne Kosove: raport nga punet e verteta (ruhet ne _paga.json, qe te mbahet historia) ----
const PAGA_MIN = 5;
const MUAJ = ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor'];
const UNITTXT = { h: '€/orë', d: '€/ditë', w: '€/javë', m: '€/muaj' };
function monthOf(iso) { const d = new Date(iso); if (isNaN(d)) return null; return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Belgrade', year: 'numeric', month: '2-digit' }).format(d).slice(0, 7); }
function monthLabel(m) { const [y, mm] = m.split('-'); return MUAJ[Number(mm) - 1] + ' ' + y; }
function updateStore(items) {
  let store = { jobs: {} };
  try { store = JSON.parse(rd('_paga.json')); if (!store.jobs) store = { jobs: {} }; } catch {}
  for (const it of items) {
    const j = it.j, p = Number(j.pay), m = monthOf(j.created_at);
    if (!(p > 0) || !m || !j.job_role || !UNITTXT[j.unit]) continue;
    store.jobs[j.id] = { m, r: j.job_role, c: j.city || '', u: j.unit, p };
  }
  fs.writeFileSync(ROOT + '/_paga.json', JSON.stringify(store));
  return store;
}
function q(a, f) { const i = (a.length - 1) * f, lo = Math.floor(i), hi = Math.ceil(i); return a[lo] + (a[hi] - a[lo]) * (i - lo); }
const num = v => v < 10 ? String(Math.round(v * 10) / 10).replace('.', ',') : String(Math.round(v));
function pagaStats(store) {
  const groups = {};
  for (const x of Object.values(store.jobs)) {
    for (const m of [x.m, 'all']) for (const c of [x.c, 'all']) {
      const k = m + '|' + c + '|' + x.r + '|' + x.u; (groups[k] = groups[k] || []).push(x.p);
    }
  }
  const out = {};
  for (const [k, arr] of Object.entries(groups)) {
    const [m, c, r, u] = k.split('|'); arr.sort((a, b) => a - b);
    const row = arr.length >= PAGA_MIN ? { r, u, n: arr.length, med: num(q(arr, .5)), lo: num(q(arr, .25)), hi: num(q(arr, .75)) } : { r, u, n: arr.length, few: 1 };
    ((out[m] = out[m] || {})[c] = out[m][c] || []).push(row);
  }
  for (const m in out) for (const c in out[m]) out[m][c].sort((a, b) => (a.few ? 1 : 0) - (b.few ? 1 : 0) || b.n - a.n);
  return out;
}
function pagaRows(rows) {
  const ok = (rows || []).filter(x => !x.few), few = (rows || []).filter(x => x.few);
  let h = ok.map(x => `<div class="pr"><div><div class="r">${esc(ROLE[x.r] || x.r)}</div><div class="l">Shumica: ${x.lo}–${x.hi} ${UNITTXT[x.u]} · nga ${x.n} shpallje</div></div><span class="pv">${x.med} ${UNITTXT[x.u]}</span></div>`).join('');
  if (!ok.length) h += '<div class="empty">Ende nuk ka mjaftueshëm punë me pagë për këtë zgjedhje. Paga shfaqet kur një profesion ka së paku ' + PAGA_MIN + ' shpallje.</div>';
  if (few.length) h += `<p class="few">Ende pak të dhëna: ${few.map(x => esc(ROLE[x.r] || x.r)).filter((v, i, a) => a.indexOf(v) === i).join(', ')}</p>`;
  return h;
}
function pagaPage(stats) {
  const months = Object.keys(stats).filter(m => m !== 'all').sort().reverse();
  const def = months[0] || 'all';
  const cities = Object.keys(stats.all || {}).filter(c => c !== 'all' && CITY[c]).sort((a, b) => CITY[a].localeCompare(CITY[b], 'sq'));
  const title = 'Paga në Kosovë sipas profesionit | Eja Jobs';
  const desc = 'Sa paguhet kamarieri, pastruesi dhe profesione të tjera në Kosovë? Paga nga punët e vërteta të postuara në Eja Jobs, sipas qytetit.';
  const data = JSON.stringify({ s: stats, role: Object.fromEntries(Object.values(stats).flatMap(o => Object.values(o)).flat().map(x => [x.r, ROLE[x.r] || x.r])) }).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${SITE}/paga.html">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${SITE}/paga.html"><meta property="og:type" content="website"><meta property="og:image" content="${SITE}/og.jpg">
<meta name="theme-color" content="#FFFFFF"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${CSP}
<link rel="preload" href="/fonts/plus-jakarta-sans-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/fonts/jakarta.css">
${STYLE}
<style>.sel{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 16px}.sel label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700;color:#5B6470}.sel select{font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid rgba(10,122,78,.2);background:#fff;color:#111827}
#pl{background:#fff;border:1px solid rgba(10,122,78,.1);border-radius:18px;padding:4px 16px}.pr{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid rgba(10,122,78,.08)}.pr:last-of-type{border-bottom:0}.pr .r{font-weight:800}.pr .l{font-size:13px;color:#5B6470}.pv{white-space:nowrap;background:#F3F4F6;color:#111827;font-weight:800;border-radius:999px;padding:6px 12px}.few{font-size:13px;color:#5B6470;margin:12px 0}#pl .empty{margin:12px 0}</style>
</head><body>
${HEADER}
<main>
<p class="crumb"><a href="/">Eja Jobs</a> / Paga në Kosovë</p>
<h1>Paga në Kosovë</h1>
<p class="lead">Sa paguhet çdo profesion, sipas punëve të vërteta të postuara në Eja Jobs. Numri i madh është paga e mesme (mediana). Përditësohet disa herë në ditë.</p>
<div class="sel"><label for="pm">Muaji<select id="pm"><option value="all">Të gjithë muajt</option>${months.map(m => `<option value="${m}"${m === def ? ' selected' : ''}>${monthLabel(m)}</option>`).join('')}</select></label>
<label for="pc">Qyteti<select id="pc"><option value="all">Gjithë Kosova</option>${cities.map(c => `<option value="${c}">${esc(CITY[c])}</option>`).join('')}</select></label></div>
<div id="pl" aria-live="polite">${pagaRows((stats[def] || {}).all)}</div>
<h2>Je firmë?</h2>
<p>Ofro pagë si tregu dhe gjej punëtor më shpejt. Postimi i punës bëhet nga telefoni në pak minuta.</p>
<div class="cta"><a class="btn" href="/#llogaria">Posto punë</a><a class="btn alt" href="/pune/">Shiko punët e hapura</a></div>
<h2>Si llogariten pagat</h2>
<details><summary>Nga vijnë të dhënat?</summary><p>Nga punët e postuara në Eja Jobs që kanë pagë të shkruar. Punët me pagë me marrëveshje nuk numërohen.</p></details>
<details><summary>Pse disa profesione nuk kanë pagë?</summary><p>Paga shfaqet vetëm kur një profesion ka së paku ${PAGA_MIN} shpallje në atë muaj dhe qytet, që numri të jetë i besueshëm.</p></details>
<details><summary>Çfarë do të thotë "Shumica"?</summary><p>Gjysma e shpalljeve në mes kanë pagë brenda këtij kufiri. Pagat shumë të ulëta ose shumë të larta nuk e ndikojnë.</p></details>
<h2>Kërkime të shpeshta</h2><div class="chips">${NICHECHIPS}</div>
</main>
${FOOTER}
<script>
(function(){
var D=${data}, U={h:"€/orë",d:"€/ditë",w:"€/javë",m:"€/muaj"}, MIN=${PAGA_MIN};
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function rows(a){ a=a||[]; var ok=a.filter(function(x){return !x.few;}), few=a.filter(function(x){return x.few;}), h="";
  h+=ok.map(function(x){ return '<div class="pr"><div><div class="r">'+esc(D.role[x.r]||x.r)+'</div><div class="l">Shumica: '+x.lo+'–'+x.hi+' '+U[x.u]+' · nga '+x.n+' shpallje</div></div><span class="pv">'+x.med+' '+U[x.u]+'</span></div>'; }).join("");
  if(!ok.length) h+='<div class="empty">Ende nuk ka mjaftueshëm punë me pagë për këtë zgjedhje. Paga shfaqet kur një profesion ka së paku '+MIN+' shpallje.</div>';
  if(few.length){ var n=[]; few.forEach(function(x){ var t=D.role[x.r]||x.r; if(n.indexOf(t)<0) n.push(t); }); h+='<p class="few">Ende pak të dhëna: '+n.map(esc).join(", ")+'</p>'; }
  return h; }
var pm=document.getElementById("pm"), pc=document.getElementById("pc"), pl=document.getElementById("pl");
function go(){ pl.innerHTML=rows((D.s[pm.value]||{})[pc.value]); }
pm.addEventListener("change",go); pc.addEventListener("change",go);
})();
</script>
${BEACON}
</body></html>
`;
}

const { jobs, mode } = await load();
console.log('Punë të lexuara:', jobs.length, 'mënyra:', mode);
const dir = ROOT + '/pune';
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
const items = [];
for (const j of jobs.filter(open)) {
  const role = ROLE[j.job_role] || j.job_role || 'pune';
  const who = poster(j, mode);
  const file = `${slug(role)}-${slug(CITY[j.city] || j.city)}${who ? '-' + slug(who) : ''}-${String(j.id).replace(/[^a-z0-9]/gi, '').slice(0, 8).toLowerCase()}.html`.replace(/-+/g, '-');
  fs.writeFileSync(`${dir}/${file}`, page(j, mode, file));
  const priv = hidePlace(j, mode);
  items.push({ j, file, city: j.city, role, who, where: (CITY[j.city] || '') + (j.place && !priv ? ', ' + j.place : ''), pay: Number(j.pay) > 0 ? `${Number(j.pay)} ${UNIT[j.unit] || '€'}` : 'Paga me marrëveshje', type: TYPE[j.job_type] || '', mod: base(j) || new Date().toISOString() });
}
fs.writeFileSync(`${dir}/index.html`, listPage(items));
fs.writeFileSync(ROOT + '/sitemap.xml', sitemap(items));
fixCityPages();
injectPages(items);
fs.writeFileSync(ROOT + '/paga.html', pagaPage(pagaStats(updateStore(items))));

// Tekst i veçantë për çdo faqe fushe dhe qyteti (pagat vetëm nga shpalljet reale, së paku 5).
const INFO = {"pune-gastronomi.html": {"cat": "food", "h": "Si është puna në gastronomi", "p": ["Në gastronomi hyjnë punët në restorante, kafiteri, picerira, furra dhe ëmbëltore. Kamarieri ose kamarierja shërben mysafirët dhe merr porositë, kuzhinieri dhe ndihmësi i kuzhinës përgatitin ushqimin, ndërsa banakieri dhe barista përgatitin pijet.", "Puna bëhet zakonisht me ndërrime, shpesh edhe në mbrëmje dhe në fundjavë. Për shumë vende nuk kërkohet përvojë: mjafton të jesh i saktë, i shpejtë dhe i sjellshëm me njerëzit. Në verë dhe në festat e fundvitit ka më shumë punë sezonale."], "f": [["A më duhet përvojë për kamarier/e?", "Jo gjithmonë. Shumë lokale pranojnë fillestarë dhe të mësojnë në punë. Shkruaje te profili nëse ke punuar më parë, edhe për pak kohë."], ["A ka punë me ditë në gastronomi?", "Po, sidomos për fundjavë, festa dhe evente. Zgjidh \"Ditore\" te kërkimi në Eja Jobs."], ["Si aplikoj?", "Hap punën në Eja Jobs dhe shtyp \"Apliko\". Numri yt i jepet punëdhënësit vetëm kur e pranon aplikimin."]], "l": [["pune-dasma-evente.html", "Dasma dhe evente"], ["pune-per-studente.html", "Punë për studentë"], ["kamarier-prishtine.html", "Kamarier/e në Prishtinë"]], "roles": ["waiter", "kitchen", "cook", "barista", "furrtar", "piceri", "embeltor", "banakier", "pjatalares", "skarist"]}, "pune-dasma-evente.html": {"cat": "events", "h": "Si është puna në dasma dhe evente", "p": ["Dasmat, ahengjet, festat e firmave dhe eventet kërkojnë shumë njerëz për pak orë ose për një natë: kamarierë dasme, kuzhinierë, dekorues, DJ dhe fotografë.", "Kjo punë paguhet zakonisht me ditë ose me natë dhe është e mirë për ata që duan të fitojnë diçka shtesë në fundjavë. Sezoni më i ngarkuar është vera, por eventet bëhen gjatë gjithë vitit."], "f": [["Sa zgjat një punë në dasmë?", "Zakonisht një mbrëmje ose një natë. Ora e fillimit dhe e mbarimit shkruhen te shpallja."], ["A mund të punoj vetëm në fundjavë?", "Po. Ndize \"Jam i lirë për punë\" te Llogaria dhe zgjidh kur je i lirë, që firmat të të dërgojnë oferta."], ["Si merret vesh pagesa?", "Paga shkruhet te shpallja ose merret vesh me punëdhënësin. Eja Jobs nuk e prek pagën."]], "l": [["pune-gastronomi.html", "Gastronomi"], ["pune-me-dite.html", "Punë me ditë"], ["pune-per-studente.html", "Punë për studentë"]], "roles": ["wedwaiter", "wedcook", "decorator", "dj", "photographer"]}, "pune-ndertim.html": {"cat": "build", "h": "Si është puna në ndërtim dhe prodhim", "p": ["Në ndërtim kërkohen ndihmës ndërtimi, muratorë, suvatues, pllakashë, saldatorë, gipsarë, fasadistë dhe mjeshtër dritaresh. Në prodhim kërkohen punëtorë në linjë, operatorë makinerish dhe operatorë CNC.", "Shumica e këtyre punëve janë fizike dhe janë vetëm për persona mbi 18 vjeç. Shpesh punohet me ditë ose me javë, sidomos në pranverë dhe verë kur punimet janë më shumë."], "f": [["A ka punë në ndërtim pa përvojë?", "Po, si ndihmës ndërtimi. Mjeshtrit zakonisht kërkojnë përvojë, prandaj shkruaje te profili çfarë di të bësh."], ["A paguhet puna në ndërtim me ditë?", "Shpesh po. Te çdo shpallje shkruhet a paguhet me ditë, me javë apo me muaj."], ["A mund të punojnë të rinjtë nën 18 vjeç?", "Jo. Punët e rënda në ndërtim janë vetëm për persona mbi 18 vjeç."]], "l": [["pune-me-dite.html", "Punë me ditë"], ["pune-transport-magazina.html", "Transport dhe magazinë"], ["pune-ne-shtepi.html", "Punë në shtëpi"]], "roles": ["helper", "mason", "suvatues", "pllakash", "zdrukthetar", "hekurpunues", "catives", "saldator", "gipsar", "fasadist", "operator_makinerie", "montues_mobiljesh", "tapetar", "prodhim", "operator_cnc", "dritare"]}, "pune-ne-shtepi.html": {"cat": "home", "h": "Punë në shtëpi dhe shërbime për familje", "p": ["Këtu janë punët që bëhen në shtëpi ose për një familje: pastrim, kopsht dhe oborr, bartje mobiljesh, riparime të vogla, lyerje, kujdes për fëmijë ose të moshuar dhe mësim privat. Këtu hyjnë edhe mjeshtrit si elektricisti dhe hidrauliku.", "Shpesh këto punë i poston një person privat, jo një firmë, dhe puna zgjat disa orë ose një ditë. Për punën në shtëpi, takimi dhe pagesa merren vesh drejtpërdrejt me personin."], "f": [["Si e di që punëdhënësi është i besueshëm?", "Shiko profilin dhe vlerësimet e tij në Eja Jobs. Mos jep kurrë para përpara punës."], ["A mund të postoj si person privat?", "Po. Krijo llogari si person privat dhe posto punën nga telefoni."], ["A shihet adresa ime?", "Jo. Adresa e plotë dhe numri i telefonit i shfaqen vetëm punëtorit që e pranon."]], "l": [["pune-pastrim.html", "Pastrim"], ["pune-ndertim.html", "Ndërtim"], ["pune-me-dite.html", "Punë me ditë"]], "roles": ["hclean", "garden", "moving", "repair", "care", "paint", "errand", "elektricist", "hidraulik", "ngrohje", "mekanik", "berber", "kozmetiste", "rrobaqepes", "larje", "frizer", "llamarinist", "mesim"]}, "pune-mjekesi.html": {"cat": "health", "h": "Si është puna në mjekësi", "p": ["Në mjekësi kërkohen infermierë, mjekë, laborantë, farmacistë, teknikë farmacie, fizioterapeutë, stomatologë dhe asistentë, si dhe kujdestarë për të sëmurë.", "Shumica e këtyre punëve kërkojnë diplomë ose licencë në fushën përkatëse. Punohet shpesh me ndërrime, edhe natën, sidomos në klinika dhe barnatore që janë të hapura gjatë."], "f": [["A duhet licencë për punë në mjekësi?", "Për shumicën e pozitave po. Shkruaje te profili shkollimin dhe licencën që ke."], ["A ka punë me orar të pjesshëm?", "Po, sidomos në barnatore dhe laboratorë. Orari shkruhet te çdo shpallje."], ["A mund të punojnë të rinjtë nën 18 vjeç?", "Jo. Punët në mjekësi janë vetëm për persona mbi 18 vjeç."]], "l": [["pune-zyre.html", "Zyrë dhe thirrje"], ["pune-ne-shtepi.html", "Kujdes në shtëpi"], ["paga.html", "Paga në Kosovë"]], "roles": ["infermier", "mjek", "laborant", "farmacist", "teknik_farmacie", "fizioterapeut", "stomatolog", "asistent_stomatolog", "mami", "teknik_radiologjie", "kujdestar_shendet", "ndihmes_shendet"]}, "pune-tregti-siguri.html": {"cat": "retail", "h": "Si është puna në tregti dhe siguri", "p": ["Në tregti kërkohen shitës, arkëtarë dhe komercialistë për dyqane, markete dhe firma. Në siguri kërkohen roje për objekte, dyqane dhe evente.", "Shitja kërkon durim dhe sjellje të mirë me klientët. Për roje sigurie zakonisht kërkohet licencë dhe moshë mbi 18 vjeç. Shumë dyqane punojnë me ndërrime, edhe të shtunën."], "f": [["A ka punë si shitës/e për studentë?", "Po, shpesh me orar të pjesshëm. Shiko etiketën \"Për studentë\" te shpalljet."], ["A duhet licencë për roje sigurie?", "Zakonisht po. Shkruaje te profili nëse e ke."], ["Si aplikoj?", "Hap punën dhe shtyp \"Apliko\". Firma të njofton kur e pranon aplikimin."]], "l": [["pune-per-studente.html", "Punë për studentë"], ["pune-zyre.html", "Zyrë dhe thirrje"], ["pune-transport-magazina.html", "Transport dhe magazinë"]], "roles": ["cashier", "sales", "komercialist", "roje"]}, "pune-transport-magazina.html": {"cat": "logi", "h": "Si është puna në transport dhe magazinë", "p": ["Këtu kërkohen ngarkues, dërgues, magazinierë dhe shoferë me kategorinë B ose C/CE. Puna bëhet në magazina, depo, firma shpërndarjeje dhe transporti.", "Për shoferët kërkohet patentë e vlefshme dhe zakonisht përvojë. Për ngarkim dhe magazinë shpesh mjafton të jesh i fortë fizikisht dhe i saktë. Këto punë janë vetëm për persona mbi 18 vjeç."], "f": [["Çfarë patente kërkohet?", "Për dërgime me veturë mjafton kategoria B. Për kamion kërkohet C ose CE."], ["A ka punë ngarkimi me ditë?", "Po, shpesh kur vjen malli. Zgjidh \"Ditore\" te kërkimi."], ["A mund të shkruaj që kam veturë?", "Po. Te profili shënoje që ke patentë dhe veturë, se kjo të ndihmon të marrësh më shumë oferta."]], "l": [["pune-ndertim.html", "Ndërtim dhe prodhim"], ["pune-me-dite.html", "Punë me ditë"], ["pune-tregti-siguri.html", "Tregti dhe siguri"]], "roles": ["loader", "driver", "magazinier", "shofer", "shofer_kamioni"]}, "pune-pastrim.html": {"cat": "clean", "h": "Si është puna në pastrim", "p": ["Punët e pastrimit janë në zyra, objekte, hotele, shkolla dhe shtëpi. Disa janë të përditshme me orar të caktuar, e të tjera janë me ditë ose me orë.", "Shpesh punohet herët në mëngjes ose në mbrëmje, kur zyrat janë të zbrazëta. Për shumicën e vendeve nuk kërkohet përvojë, por kërkohet saktësi dhe besueshmëri."], "f": [["A ka punë pastrimi me orar të pjesshëm?", "Po, shumë. Orari shkruhet te çdo shpallje."], ["A sjell punëdhënësi mjetet e pastrimit?", "Zakonisht po, por pyete para se të fillosh."], ["Ku janë punët e pastrimit në shtëpi?", "Te faqja Punë në shtëpi, ku postojnë edhe personat privatë."]], "l": [["pune-ne-shtepi.html", "Punë në shtëpi"], ["pune-me-dite.html", "Punë me ditë"], ["pune-sot.html", "Punë sot"]], "roles": ["cleaner"]}, "pune-zyre.html": {"cat": "office", "h": "Si është puna në zyrë dhe thirrje", "p": ["Këtu janë punët në zyrë: operatorë thirrjesh, asistentë zyre, sekretarë, recepsionistë, kontabilistë, marketing, grafikë dhe programerë.", "Për shumë punë në thirrje kërkohet njohja e një gjuhe të huaj, sidomos anglisht ose gjermanisht. Për punët e tjera të zyrës shpesh kërkohet njohja e kompjuterit dhe e programeve bazë."], "f": [["A ka punë në thirrje pa përvojë?", "Po, shpesh firmat të trajnojnë. Gjuha e huaj është zakonisht kushti më i rëndësishëm."], ["A ka punë nga shtëpia?", "Disa firma e lejojnë. Shkruhet te përshkrimi i punës."], ["Si e plotësoj profilin për punë zyre?", "Shkruaj gjuhët që di, shkollimin dhe programet që përdor."]], "l": [["pune-tregti-siguri.html", "Tregti dhe siguri"], ["pune-per-studente.html", "Punë për studentë"], ["paga.html", "Paga në Kosovë"]], "roles": ["agent", "assistant", "sekretar", "marketing", "grafik", "kontabilist", "recepsionist", "programer"]}, "pune-bujqesi.html": {"cat": "farm", "h": "Si është puna në bujqësi", "p": ["Punët në bujqësi janë në fusha, serra, pemishte dhe ferma: mbjellje, vjelje, mbledhje e frutave dhe perimeve, si dhe kujdes për bagëtinë.", "Shumica janë punë sezonale, sidomos nga pranvera deri në vjeshtë, dhe paguhen zakonisht me ditë. Puna bëhet jashtë, prandaj fillon herët në mëngjes."], "f": [["Kur ka më shumë punë në bujqësi?", "Në pranverë dhe verë, në kohën e mbjelljes dhe të vjeljes."], ["A paguhet me ditë?", "Zakonisht po. Paga shkruhet te shpallja ose merret vesh me punëdhënësin."], ["A siguron punëdhënësi transport?", "Disa po. Pyete punëdhënësin para se ta pranosh punën."]], "l": [["pune-me-dite.html", "Punë me ditë"], ["pune-ndertim.html", "Ndërtim dhe prodhim"], ["pune-sot.html", "Punë sot"]], "roles": ["farmhand"]}, "pune-prishtine.html": {"city": "pr", "h": "Punë në Prishtinë", "p": ["Prishtina ka më shumë firma se çdo qytet tjetër në Kosovë, prandaj këtu ka punë në shumë fusha: gastronomi, tregti, zyra, ndërtim dhe shërbime.", "Në Eja Jobs gjen punë me ditë, me javë, me muaj dhe të përhershme në Prishtinë dhe afër saj, si në Fushë Kosovë, Obiliq dhe Graçanicë."], "f": [["A ka punë për studentë në Prishtinë?", "Po. Shiko faqen Punë për studentë ose filtrin \"Studentë\" në kryefaqe."], ["A ka punë me ditë në Prishtinë?", "Po. Shiko faqen Punë ditore në Prishtinë."], ["Si marr njoftim për punë të reja në Prishtinë?", "Krijo profil si punëtor, zgjidh Prishtinën dhe ndiz njoftimet."]], "l": [["pune-ditore-prishtine.html", "Punë ditore në Prishtinë"], ["kamarier-prishtine.html", "Kamarier/e në Prishtinë"], ["pune-ferizaj.html", "Punë në Ferizaj"]]}, "pune-prizren.html": {"city": "pz", "h": "Punë në Prizren", "p": ["Në Prizren kërkohen shpesh punëtorë në gastronomi dhe tregti, sidomos në verë kur qyteti ka më shumë vizitorë.", "Në Eja Jobs gjen punë në Prizren dhe në komunat përreth, si Suharekë, Dragash dhe Rahovec."], "f": [["A ka punë sezonale në Prizren?", "Po, sidomos në verë në restorante dhe kafiteri."], ["Si marr njoftim për punë të reja në Prizren?", "Krijo profil si punëtor, zgjidh Prizrenin dhe ndiz njoftimet."], ["A mund të postoj punë si firmë në Prizren?", "Po. Krijo llogari si firmë dhe posto punën nga telefoni."]], "l": [["pune-gastronomi.html", "Gastronomi"], ["pune-gjakove.html", "Punë në Gjakovë"], ["pune-peje.html", "Punë në Pejë"]]}, "pune-peje.html": {"city": "pe", "h": "Punë në Pejë", "p": ["Në Pejë ka punë në gastronomi, tregti, ndërtim dhe shërbime. Në verë dhe në dimër shtohen punët në turizëm dhe lokale.", "Në Eja Jobs gjen punë në Pejë dhe afër saj, si në Istog, Klinë dhe Deçan."], "f": [["A ka punë në turizëm në Pejë?", "Po, sidomos në sezonin e verës dhe të dimrit, në restorante dhe hotele."], ["Si marr njoftim për punë të reja në Pejë?", "Krijo profil si punëtor, zgjidh Pejën dhe ndiz njoftimet."], ["A mund të punoj edhe në qytetet afër?", "Po. Te profili shto qytetet ku mund të punosh."]], "l": [["pune-gjakove.html", "Punë në Gjakovë"], ["pune-prizren.html", "Punë në Prizren"], ["pune-gastronomi.html", "Gastronomi"]]}, "pune-gjakove.html": {"city": "gk", "h": "Punë në Gjakovë", "p": ["Në Gjakovë kërkohen punëtorë në gastronomi, tregti, ndërtim dhe prodhim.", "Në Eja Jobs gjen punë në Gjakovë dhe afër saj, si në Rahovec, Junik dhe Deçan."], "f": [["Si marr njoftim për punë të reja në Gjakovë?", "Krijo profil si punëtor, zgjidh Gjakovën dhe ndiz njoftimet."], ["A ka punë me ditë në Gjakovë?", "Po, kur postohen. Zgjidh \"Ditore\" te kërkimi."], ["A mund të postoj punë si person privat?", "Po. Krijo llogari si person privat dhe posto punën."]], "l": [["pune-peje.html", "Punë në Pejë"], ["pune-prizren.html", "Punë në Prizren"], ["pune-ndertim.html", "Ndërtim dhe prodhim"]]}, "pune-ferizaj.html": {"city": "fz", "h": "Punë në Ferizaj", "p": ["Në Ferizaj ka punë në tregti, transport, ndërtim dhe gastronomi. Qyteti është afër Prishtinës, prandaj shumë njerëz punojnë në të dy qytetet.", "Në Eja Jobs gjen punë në Ferizaj dhe afër saj, si në Kaçanik, Shtime dhe Shtërpcë."], "f": [["A mund të punoj në Prishtinë nëse jetoj në Ferizaj?", "Po. Te profili shto Prishtinën te qytetet ku mund të punosh."], ["Si marr njoftim për punë të reja në Ferizaj?", "Krijo profil si punëtor, zgjidh Ferizajn dhe ndiz njoftimet."], ["A ka punë në transport?", "Po, shiko faqen Transport dhe magazinë."]], "l": [["pune-prishtine.html", "Punë në Prishtinë"], ["pune-gjilan.html", "Punë në Gjilan"], ["pune-transport-magazina.html", "Transport dhe magazinë"]]}, "pune-gjilan.html": {"city": "gj", "h": "Punë në Gjilan", "p": ["Në Gjilan kërkohen punëtorë në tregti, gastronomi, ndërtim dhe prodhim.", "Në Eja Jobs gjen punë në Gjilan dhe afër saj, si në Kamenicë, Viti dhe Novobërdë."], "f": [["Si marr njoftim për punë të reja në Gjilan?", "Krijo profil si punëtor, zgjidh Gjilanin dhe ndiz njoftimet."], ["A ka punë për studentë në Gjilan?", "Kur postohen, shënohen me etiketën \"Për studentë\"."], ["A mund të postoj punë si firmë?", "Po. Krijo llogari si firmë dhe posto punën nga telefoni."]], "l": [["pune-ferizaj.html", "Punë në Ferizaj"], ["pune-prishtine.html", "Punë në Prishtinë"], ["pune-tregti-siguri.html", "Tregti dhe siguri"]]}, "pune-mitrovice.html": {"city": "mt", "h": "Punë në Mitrovicë", "p": ["Në Mitrovicë ka punë në arsim, tregti, gastronomi dhe shërbime.", "Në Eja Jobs gjen punë në Mitrovicë dhe afër saj, si në Vushtrri, Skenderaj dhe Zveçan."], "f": [["Si marr njoftim për punë të reja në Mitrovicë?", "Krijo profil si punëtor, zgjidh Mitrovicën dhe ndiz njoftimet."], ["A ka punë për mësim privat?", "Po, kur postohen. Shiko te Punë në shtëpi."], ["A mund të punoj edhe në Vushtrri?", "Po. Te profili shto qytetet ku mund të punosh."]], "l": [["pune-prishtine.html", "Punë në Prishtinë"], ["pune-ne-shtepi.html", "Punë në shtëpi"], ["pune-per-studente.html", "Punë për studentë"]]}};
{
  let st = { jobs: {} }; try { st = JSON.parse(rd('_paga.json')); } catch {}
  const all = Object.values(st.jobs || {});
  for (const [f, v] of Object.entries(INFO)) {
    if (!fs.existsSync(ROOT + '/' + f)) continue;
    const rows = all.filter(x => v.roles ? v.roles.includes(x.r) : x.c === v.city);
    const g = {}; for (const x of rows) (g[x.r + '|' + x.u] = g[x.r + '|' + x.u] || []).push(x.p);
    const ok = Object.entries(g).filter(([, a]) => a.length >= PAGA_MIN).map(([k, a]) => { a.sort((x, y) => x - y); const [r, u] = k.split('|'); return `<li>${esc(ROLE[r] || r)}: shumica ${num(q(a, .25))}–${num(q(a, .75))} ${UNITTXT[u]} (nga ${a.length} shpallje)</li>`; });
    const pay = ok.length ? `<ul>${ok.join('')}</ul><p><a href="/paga.html">Shiko të gjitha pagat</a></p>` : `<p>Pagat dalin këtu sapo një profesion të ketë së paku ${PAGA_MIN} shpallje me pagë në Eja Jobs. Deri atëherë shiko <a href="/paga.html">faqen e pagave</a>, ku njerëzit tregojnë edhe pagën e tyre anonimisht.</p>`;
    const block = `<!--eja-info--><section class="info9"><h2>${esc(v.h)}</h2>${v.p.map(x => `<p>${esc(x)}</p>`).join('')}<h2>Sa paguhet</h2>${pay}<h2>Pyetje për këtë faqe</h2>${v.f.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join('')}<h2>Shiko edhe</h2><div class="chips">${v.l.map(([h, t]) => `<a href="/${h}">${esc(t)}</a>`).join('')}</div></section><!--/eja-info-->`;
    const o = rd(f);
    let s = o.includes('<!--eja-info-->') ? o.replace(/<!--eja-info-->[\s\S]*?<!--\/eja-info-->/, block)
      : (o.includes('<!--eja-kerkime-->') ? o.replace('<!--eja-kerkime-->', block + '\n<!--eja-kerkime-->') : o.replace('</main>', block + '\n</main>'));
    if (s !== o) fs.writeFileSync(ROOT + '/' + f, s);
  }
}

// Kartat e punëtorëve: një faqe /k/<kodi>.html për secilën, me foton e kartës për WhatsApp dhe Messenger.
try {
  const r = await fetch('https://ercqsqqfvccpwbpjmcls.supabase.co/rest/v1/worker_cards?select=code,worker_id,img,updated_at', { headers: { apikey: KEY } });
  if (r.ok) {
    const cards = (await r.json()).filter(c => /^[a-z0-9]{8}$/.test(c.code) && /^[0-9a-f-]{36}$/.test(c.worker_id) && /^https:\/\/ercqsqqfvccpwbpjmcls\.supabase\.co\/storage\/v1\/object\/public\//.test(c.img));
    const kd = ROOT + '/k'; fs.mkdirSync(kd, { recursive: true });
    // A është punëtori i lirë tani? Nëse jo, karta nuk tregon #GatiPërPunë; nëse është bllokuar, faqja hiqet.
    const ST = {};
    try {
      const sr = await fetch('https://ercqsqqfvccpwbpjmcls.supabase.co/rest/v1/rpc/card_status', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: '{}' });
      if (sr.ok) for (const x of await sr.json()) ST[x.code] = x;
    } catch {}
    const keep = new Set();
    for (const c of cards) {
      const st = ST[c.code];
      if (st && st.blocked) continue;
      const f = c.code + '.html'; keep.add(f);
      const ver = String(c.updated_at || '').replace(/[^0-9]/g, '').slice(0, 14);
      // Foto e kartës ruhet edhe te faqja jonë (si og.jpg), që Facebook/Messenger ta lexojnë pa problem.
      let img = c.img + '?v=' + encodeURIComponent(ver);
      try {
        const jp = kd + '/' + c.code + '.jpg', vf = kd + '/' + c.code + '.v';
        if (!fs.existsSync(jp) || !fs.existsSync(vf) || fs.readFileSync(vf, 'utf8') !== c.img) {
          const ir = await fetch(c.img);
          const buf = ir.ok ? Buffer.from(await ir.arrayBuffer()) : null;
          if (buf && buf.length > 1000 && buf.length < 1500000 && buf[0] === 0xFF && buf[1] === 0xD8) { fs.writeFileSync(jp, buf); fs.writeFileSync(vf, c.img); }
        }
        if (fs.existsSync(jp)) img = SITE + '/k/' + c.code + '.jpg?v=' + ver;
      } catch {}
      const go = SITE + '/#punetor-' + c.worker_id, url = SITE + '/k/' + c.code;
      const html = (st && !st.avail) ? `<!doctype html><html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Karta e punës | Eja Jobs</title><meta name="description" content="Ky punëtor nuk është i lirë tani. Shiko punëtorë të tjerë në Eja Jobs.">
<meta property="og:title" content="Karta e punës në Eja Jobs"><meta property="og:description" content="Ky punëtor nuk është i lirë tani. Shiko punëtorë të tjerë në Eja Jobs."><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="Eja Jobs"><meta property="og:locale" content="sq_AL">
<meta property="og:image" content="${SITE}/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#0A7A4E">
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#E7F5EE;color:#111827;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px 16px calc(24px + env(safe-area-inset-bottom,0px))}.w{background:#fff;border-radius:24px;padding:32px 24px;max-width:420px;width:100%}.l{font-weight:800;font-size:34px;color:#0A7A4E;margin:0 0 12px}h1{font-size:22px;margin:0 0 8px}p{color:#5B6470;margin:0}a.b{margin-top:22px;display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:999px;background:#0A7A4E;color:#fff;font-weight:800;font-size:18px;text-decoration:none}</style></head>
<body><div class="w"><div class="l">eja</div><h1>Ky punëtor nuk është i lirë tani</h1><p>Në Eja Jobs ka punëtorë të tjerë që janë gati për punë.</p><a class="b" href="${SITE}/">Shiko Eja Jobs →</a></div></body></html>
` : `<!doctype html><html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>#GatiPërPunë · Karta e punës | Eja Jobs</title><meta name="description" content="Shiko profilin dhe dërgo ofertë në Eja Jobs.">
<meta property="og:title" content="#GatiPërPunë · Karta e punës në Eja Jobs"><meta property="og:description" content="Shtyp që të shohësh profilin dhe t'i dërgosh ofertë."><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="Eja Jobs"><meta property="og:locale" content="sq_AL">
<meta property="og:image" content="${esc(img)}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1080"><meta property="og:image:height" content="1350"><meta property="og:image:alt" content="Karta e punës në Eja Jobs"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#0A7A4E">
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#E7F5EE;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 16px calc(24px + env(safe-area-inset-bottom,0px))}a.c{display:block;width:100%;max-width:440px}a.c img{width:100%;height:auto;display:block;border-radius:24px}a.b{margin-top:18px;display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:999px;background:#0A7A4E;color:#fff;font-weight:800;font-size:18px;text-decoration:none}</style></head>
<body><a class="c" href="${go}"><img src="${esc(img)}" alt="Karta e punës në Eja Jobs" width="1080" height="1350"></a><a class="b" href="${go}">Më gjej në Eja Jobs →</a></body></html>
`;
      const p = kd + '/' + f; if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== html) fs.writeFileSync(p, html);
    }
    for (const f of fs.readdirSync(kd)) { const base = f.replace(/\.(html|jpg|v)$/, ''); if (/\.(html|jpg|v)$/.test(f) && !keep.has(base + '.html')) fs.unlinkSync(kd + '/' + f); }
    console.log('Karta punëtorësh:', cards.length);
  } else console.log('Kartat nuk u lexuan:', r.status);
} catch (e) { console.log('Kartat u kaluan:', e.message); }

// Pershkrime te shkurtra per Google (deri 160 shkronja).
const DESC = {
  "pune-dasma-evente.html": "Punë për dasma dhe evente në Kosovë: kamarier/e dasme, kuzhinier/e, dekorues/e, DJ dhe fotograf/e. Punë ditore, javore dhe mujore. Apliko falas.",
  "pune-gastronomi.html": "Punë në gastronomi në Kosovë: kamarier/e, kuzhinier/e, barista, piceri, furrtar/e dhe më shumë. Punë ditore, javore dhe mujore. Apliko falas.",
  "pune-me-dite.html": "Punë për një ditë ose disa orë në gjithë Kosovën: kamarier/e, ngarkim, pastrim, ndihmë në ndërtim dhe më shumë. Apliko falas nga telefoni.",
  "pune-mjekesi.html": "Punë në mjekësi në Kosovë: infermier/e, mjek/e, laborant/e, farmacist/e, fizioterapeut/e dhe më shumë. Punë ditore, javore dhe mujore. Apliko falas.",
  "pune-ndertim.html": "Punë në ndërtim dhe prodhim në Kosovë: ndihmës ndërtimi, murator, pllakash, saldator/e, mjeshtër dritaresh dhe më shumë. Apliko falas në Eja Jobs.",
  "pune-ne-shtepi.html": "Punë në shtëpi në Kosovë: pastrim, kopsht, bartje, riparime, kujdes për fëmijë, lyerje, elektricist, hidraulik dhe më shumë. Apliko falas.",
  "pune-transport-magazina.html": "Punë në transport dhe magazinë në Kosovë: ngarkues/e, dërgues, magazinier/e dhe shofer (B, C/CE). Punë ditore, javore dhe mujore. Apliko falas.",
  "pune-zyre.html": "Punë në zyrë dhe thirrje në Kosovë: operator/e thirrjesh, asistent/e zyre, sekretar/e, marketing, kontabilist/e dhe më shumë. Apliko falas."
  };
for (const [f, d] of Object.entries(DESC)) {
  if (!fs.existsSync(ROOT + '/' + f)) continue;
  const o = rd(f);
  const s = o.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(d)}">`).replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(d)}">`);
  if (s !== o) fs.writeFileSync(ROOT + '/' + f, s);
}
console.log('Faqe punësh:', items.length);
