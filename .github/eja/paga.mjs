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
.pr{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid #E2DFD5}.pr:last-of-type{border-bottom:0}
.pr .pt{min-width:0}.pr .r{font-weight:800;color:#0B2A21}.pr .l{font-size:13px;color:#4A5F56}
.pv{white-space:nowrap;background:#EAF5EE;color:#0E4A37;font-weight:800;border-radius:999px;padding:6px 12px}
.pe{margin:14px 0;color:#4A5F56}.few{font-size:13px;color:#4A5F56;margin:12px 0}
</style>
</head><body>
${HEADER}
<main>
<p class="crumb"><a href="/">Eja Jobs</a> / Paga në Kosovë</p>
<h1>Paga në Kosovë</h1>
<p class="lead">Sa paguhet çdo profesion, nga shpalljet e punës dhe nga njerëzit që e tregojnë pagën anonimisht. Numri i madh është paga e mesme.</p>

<form class="ask" id="ask" novalidate>
<h2>Sa fiton ti?</h2>
<p class="sub">Trego pagën tënde anonimisht dhe shiko ku je krahasuar me të tjerët.</p>
<label for="fr">Profesioni</label><select id="fr" required>${roleOpts}</select>
<label for="fc">Qyteti</label><select id="fc" required>${cityOpts}</select>
<div class="two2"><div><label for="fp">Paga</label><div class="eur"><input id="fp" type="number" inputmode="decimal" min="1" step="0.5" placeholder="p.sh. 25" required></div></div>
<div><label>Paga është</label><div class="seg" role="radiogroup"><input type="radio" name="fu" id="fu-h" value="h"><label for="fu-h">orë</label><input type="radio" name="fu" id="fu-d" value="d" checked><label for="fu-d">ditë</label><input type="radio" name="fu" id="fu-m" value="m"><label for="fu-m">muaj</label></div></div></div>
<div class="err" id="ferr" hidden></div>
<button type="submit" id="fb">Dërgo anonimisht</button>
<p class="priv">Pa emër, pa numër telefoni, pa llogari. Ruhet vetëm profesioni, qyteti dhe paga.</p>
</form>
<div class="res" id="res" hidden aria-live="polite"></div>

<h2>Pagat sipas profesionit</h2>
<div class="sel"><label for="pm">Muaji<select id="pm"><option value="all">Të gjithë muajt</option>${months.map(m => `<option value="${m}"${m === def ? ' selected' : ''}>${monthLabel(m)}</option>`).join('')}</select></label>
<label for="pc">Qyteti<select id="pc"><option value="all">Gjithë Kosova</option>${listCities.map(c => `<option value="${c}">${esc(CITY[c])}</option>`).join('')}</select></label></div>
<div id="pl">${rowsHtml((stats[def] || {}).all)}</div>

<h2>Je firmë?</h2>
<p>Ofro pagë si tregu dhe gjej punëtor më shpejt. Postimi i punës bëhet nga telefoni në pak minuta.</p>
<div class="cta"><a class="btn" href="/#llogaria">Posto punë</a><a class="btn alt" href="/pune/">Shiko punët e hapura</a></div>

<h2>Pyetje të shpeshta</h2>
<details><summary>A dihet kush e dërgoi pagën?</summary><p>Jo. Nuk ruhet emri, numri i telefonit, email-i apo llogaria. Ruhet vetëm profesioni, qyteti, paga dhe muaji. Për të ndaluar dërgimet e shumta, për 2 ditë ruhet vetëm një kod i përzier që nuk tregon kush je.</p></details>
<details><summary>Nga vijnë të dhënat?</summary><p>Nga punët e postuara në Eja Jobs që kanë pagë të shkruar, dhe nga njerëzit që e tregojnë pagën e tyre në këtë faqe.</p></details>
<details><summary>Pse disa profesione nuk kanë pagë?</summary><p>Paga shfaqet vetëm kur një profesion ka së paku ${MIN} paga në atë muaj dhe qytet, që numri të jetë i besueshëm.</p></details>
<details><summary>Çfarë do të thotë "Shumica"?</summary><p>Gjysma e pagave në mes bien brenda këtij kufiri. Pagat shumë të ulëta ose shumë të larta nuk e ndikojnë.</p></details>
<details><summary>Kur shfaqet paga ime?</summary><p>Faqja përditësohet disa herë në ditë. Paga jote numërohet në përditësimin e radhës.</p></details>
${CHIPS.replace('<!--eja-kerkime-->', '').replace('<!--/eja-kerkime-->', '')}
</main>
${FOOTER}
<script>
(function(){
var D=${data}, MIN=${MIN}, U={h:"€/orë",d:"€/ditë",w:"€/javë",m:"€/muaj"};
var API="${SUPA}/rest/v1/rpc/ej_submit_pay", KEY="${KEY}", LOGO=${JSON.stringify(logoW)};
function el(i){ return document.getElementById(i); }
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function num(v){ return v<10?String(Math.round(v*10)/10).replace(".",","):String(Math.round(v)); }
function src(x){ var a=[]; if(x.nj) a.push(x.nj+" shpallje"); if(x.nr) a.push(x.nr+(x.nr===1?" person":" njerëz")); return a.join(" dhe "); }
function rows(a){ a=a||[]; var ok=a.filter(function(x){return x.med;}), few=a.filter(function(x){return !x.med;}), h="";
  h+=ok.map(function(x){ return '<div class="pr"><div class="pt"><div class="r">'+esc(D.role[x.r]||x.r)+'</div><div class="l">Shumica: '+num(x.lo)+'–'+num(x.hi)+' '+U[x.u]+' · nga '+src(x)+'</div></div><span class="pv">'+num(x.med)+' '+U[x.u]+'</span></div>'; }).join("");
  if(!ok.length) h+='<div class="pe">Ende nuk ka mjaftueshëm paga për këtë zgjedhje. Një profesion shfaqet kur ka së paku '+MIN+' paga.</div>';
  if(few.length){ var n=[]; few.forEach(function(x){ var t=D.role[x.r]||x.r; if(n.indexOf(t)<0) n.push(t); }); h+='<p class="few">Ende pak të dhëna: '+n.map(esc).join(", ")+'</p>'; }
  return h; }
var pm=el("pm"), pc=el("pc");
function go(){ el("pl").innerHTML=rows((D.s[pm.value]||{})[pc.value]); }
pm.addEventListener("change",go); pc.addEventListener("change",go);

function find(r,c,u){ var all=(D.s.all||{}); var pick=function(k){ return (all[k]||[]).filter(function(x){ return x.r===r&&x.u===u&&x.med; })[0]; };
  var x=pick(c); if(x) return {x:x,where:D.city[c]}; x=pick("all"); return x?{x:x,where:"Kosovë"}:null; }
function showResult(r,c,u,p){
  var f=find(r,c,u), role=D.role[r], h='<span class="ok">Faleminderit, paga jote u ruajt</span><h2>'+esc(role)+'</h2><p class="me">Ti: <b>'+num(p)+' '+U[u]+'</b> në '+esc(D.city[c])+'</p>';
  if(f){ var x=f.x, lo=Math.min(x.lo,p), hi=Math.max(x.hi,p), a=lo*0.7, b=hi*1.25, pos=function(v){ return Math.max(2,Math.min(98,(v-a)/(b-a)*100)); };
    var v=p<x.lo?"Paga jote është nën shumicën.":p>x.hi?"Paga jote është mbi shumicën.":"Paga jote është brenda shumicës.";
    h+='<div class="scale"><div class="rg" style="left:'+pos(x.lo)+'%;width:'+(pos(x.hi)-pos(x.lo))+'%"></div><div class="mk" style="left:'+pos(p)+'%">Ti</div></div>'
     +'<div class="scale-l"><span>Më pak</span><span><b>Shumica: '+num(x.lo)+'–'+num(x.hi)+' '+U[u]+'</b></span><span>Më shumë</span></div>'
     +'<p class="verdict">'+v+'</p><p class="src">'+esc(role)+' në '+esc(f.where)+', nga '+src(x)+'.</p>';
  } else {
    h+='<p class="verdict">Ende pak paga për këtë profesion.</p><p class="src">Paga jote u numërua. Kur të ketë së paku '+MIN+' paga, këtu del krahasimi. Thuaju edhe shokëve që punojnë si '+esc(role.toLowerCase())+' ta tregojnë të tyren.</p>';
  }
  var t="Unë e tregova pagën time anonimisht. Po ti? Shiko sa fitojnë të tjerët në Kosovë: https://ejajobs.com/paga.html";
  h+='<div class="acts"><button type="button" class="a1" id="shimg">Ndaj foton me shokët</button><a class="a2" href="https://wa.me/?text='+encodeURIComponent(t)+'" target="_blank" rel="noopener">Dërgo në WhatsApp</a></div><div class="prev" id="prev"></div>';
  el("res").innerHTML=h; el("res").hidden=false; el("ask").hidden=true; el("res").scrollIntoView({behavior:"smooth",block:"start"});
  el("shimg").addEventListener("click",shareImg);
}
function card(cb){
  var cv=document.createElement("canvas"); cv.width=1080; cv.height=1350; var g=cv.getContext("2d"), f='"Plus Jakarta Sans", system-ui, sans-serif';
  g.fillStyle="#0E4A37"; g.fillRect(0,0,1080,1350);
  var draw=function(img){
    if(img) g.drawImage(img,380,110,320,102);
    g.textAlign="center"; g.fillStyle="#FFFFFF"; g.font="800 92px "+f;
    g.fillText("Unë e tregova",540,470); g.fillText("pagën time",540,580); g.fillStyle="#6FD3A4"; g.fillText("anonimisht.",540,690);
    g.fillStyle="#FFFFFF"; g.font="800 124px "+f; g.fillText("Po ti?",540,860);
    g.fillStyle="#6FD3A4"; var x=190,y=980,w=700,hh=120,r=60; g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+hh,r); g.arcTo(x+w,y+hh,x,y+hh,r); g.arcTo(x,y+hh,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); g.fill();
    g.fillStyle="#0B2A21"; g.font="800 46px "+f; g.fillText("ejajobs.com/paga.html",540,1058);
    g.fillStyle="#EAF5EE"; g.font="500 36px "+f; g.fillText("Shiko sa fitojnë të tjerët në Kosovë",540,1220);
    cb(cv);
  };
  var go2=function(){ var img=new Image(); img.onload=function(){ draw(img); }; img.onerror=function(){ draw(null); }; img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(LOGO); };
  if(document.fonts&&document.fonts.load){ Promise.all([document.fonts.load('800 92px "Plus Jakarta Sans"'),document.fonts.load('500 36px "Plus Jakarta Sans"')]).then(go2,go2); } else go2();
}
function shareImg(){
  card(function(cv){
    cv.toBlob(function(b){
      var file=null; try{ file=new File([b],"sa-fiton-ti.png",{type:"image/png"}); }catch(_){}
      if(file&&navigator.canShare&&navigator.canShare({files:[file]})){ navigator.share({files:[file],text:"https://ejajobs.com/paga.html"}).catch(function(){}); return; }
      var u=cv.toDataURL("image/png");
      el("prev").innerHTML='<img alt="Unë e tregova pagën time anonimisht. Po ti?" src="'+u+'"><p>Mbaje gishtin mbi foto për ta ruajtur, pastaj vendose në Story ose Status.</p>';
    },"image/png");
  });
}
el("ask").addEventListener("submit",function(e){
  e.preventDefault();
  var r=el("fr").value, c=el("fc").value, p=parseFloat(String(el("fp").value).replace(",",".")), u=(document.querySelector('input[name="fu"]:checked')||{}).value, er=el("ferr");
  var lim={h:[1.5,30],d:[10,250],m:[200,6000]}[u];
  var msg=!r?"Zgjidh profesionin.":!c?"Zgjidh qytetin.":!(p>0)?"Shkruaj pagën.":(p<lim[0]||p>lim[1])?"Kjo pagë nuk duket e saktë për "+(u==="h"?"një orë":u==="d"?"një ditë":"një muaj")+". Kontrollo numrin dhe a është në orë, ditë apo muaj.":"";
  if(msg){ er.textContent=msg; er.hidden=false; return; }
  er.hidden=true; var b=el("fb"); b.disabled=true; b.textContent="Duke dërguar…";
  fetch(API,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({p_role:r,p_city:c,p_unit:u,p_pay:p})})
   .then(function(x){ return x.ok?x.json():Promise.reject(x.status); })
   .then(function(res){
     if(res==="ok"){ showResult(r,c,u,p); return; }
     er.textContent=res==="shume"?"Nga ky internet janë dërguar shumë paga sot. Provo nesër.":"Kjo pagë nuk u pranua. Kontrollo numrin.";
     er.hidden=false;
   })
   .catch(function(){ er.textContent="Nuk u dërgua. Kontrollo internetin dhe provo përsëri."; er.hidden=false; })
   .then(function(){ b.disabled=false; b.textContent="Dërgo anonimisht"; });
});
})();
</script>
${BEACON}
</body></html>
`;
fs.writeFileSync(ROOT + '/paga.html', html);
console.log('Faqja e pagave: ' + entries.length + ' paga (' + reports.length + ' anonime)');
