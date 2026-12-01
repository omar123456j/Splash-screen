const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const NAVY = '#1B1B3A', ORANGE = '#FF6B1A';

// ---------- math ----------
const pm = n => { let q = 1; for (let i = 0; i < n; i++) q *= (365 - i) / 365; return 1 - q; };
const pct = (x, d = 1) => (x * 100).toFixed(d);

// ---------- visuals ----------
function dots() {
  const cols = 29, rows = 13, pitch = 30, hi = new Set();
  let s = 7; while (hi.size < 23) { s = (s * 1103515245 + 12345) & 0x7fffffff; hi.add(s % 365); }
  let out = '';
  for (let i = 0; i < 365; i++) {
    const x = (i % cols) * pitch + 15, y = Math.floor(i / cols) * pitch + 15;
    out += hi.has(i)
      ? `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${NAVY}" stroke-width="3.5"/>`
      : `<circle cx="${x}" cy="${y}" r="7" fill="#fff" fill-opacity=".38"/>`;
  }
  return `<svg width="${cols * pitch}" height="${rows * pitch}" viewBox="0 0 ${cols * pitch} ${rows * pitch}">${out}</svg>`;
}
function circle() {
  const n = 23, R = 330, c = 360, pts = [...Array(n)].map((_, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2; return [c + R * Math.cos(a), c + R * Math.sin(a)];
  });
  let l = '';
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++)
    l += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}"/>`;
  const p = pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="#fff" stroke="${NAVY}" stroke-width="5"/>`).join('');
  return `<svg width="720" height="720" viewBox="0 0 720 720"><g stroke="#fff" stroke-opacity=".5" stroke-width="1.6">${l}</g>${p}</svg>`;
}
function bars() {
  const data = [[10, 'أشخاص'], [23, 'شخصاً'], [30, 'شخصاً'], [50, 'شخصاً'], [70, 'شخصاً']];
  return `<div class="bars">` + data.map(([n, w]) => {
    const p = pm(n), h = Math.max(p * 380, 6), hl = n === 23;
    const label = n === 70 ? '99.9%' : pct(p, 0) + '%';
    return `<div class="bar"><div class="val ${hl ? 'hl' : ''}">${label}</div>
      <div class="col ${hl ? 'hl' : ''}" style="height:${h}px"></div>
      <div class="lab"><b>${n}</b><span>${w}</span></div></div>`;
  }).join('') + `</div>`;
}

// ---------- slides ----------
const foot = `<img class="foot" src="${B('logo-wordmark.png')}">`;
const num = (i, t) => `<div class="num">${i} / ${t}</div>`;
const T = 6;
const tip = (t, c) => `<div class="row tip"><div class="tt">${t}</div><div class="tc" dir="ltr">${c}</div></div>`;
const slides = [
 // 1 HOOK
 `<div class="stack">
    <img class="mark" src="${B('logo-mark.png')}">
    <div class="kicker">الحاسوب لا يعرف<br>كيف يجمع!</div>
    <div class="big hook" dir="ltr"><div class="q">0.1 + 0.2 =</div><div class="a">0.3<b>0000000000000004</b></div></div>
    <div class="h2">ليس خطأً في جهازك،<br>بل سرٌّ في طريقة تفكيره</div>
    <div class="swipe">اسحب لتعرف السبب ←</div>
  </div>`,
 // 2 TRY IT
 `${num(2, T)}<div class="stack">
    <div class="h1">جرّبها بنفسك</div>
    <div class="code" dir="ltr">
      <div><s>&gt;&gt;&gt;</s> 0.1 + 0.2</div><div class="o">0.30000000000000004</div>
      <div><s>&gt;&gt;&gt;</s> 0.1 + 0.2 == 0.3</div><div class="o">False</div>
    </div>
    <div class="p">نفس النتيجة في بايثون وجافاسكريبت<br>ومعظم لغات البرمجة</div>
    ${foot}</div>`,
 // 3 WHY: BINARY
 `${num(3, T)}<div class="stack">
    <div class="h1">السبب: الحاسوب يعدّ بـ 0 و1 فقط</div>
    <div class="card cmp"><div class="cardt">نحن لا نستطيع كتابة الثلث بدقة</div><div class="mono" dir="ltr">1/3 = 0.33333333…</div></div>
    <div class="card cmp"><div class="cardt">والحاسوب لا يستطيع كتابة 0.1 بدقة</div><div class="mono" dir="ltr">0.1 = 0.0001100110011…<sub>2</sub></div></div>
    <div class="p">في النظام الثنائي، <b class="y"><bdi dir="ltr">0.1</bdi> رقم لا ينتهي</b></div>
    ${foot}</div>`,
 // 4 ROUNDING
 `${num(4, T)}<div class="stack">
    <div class="h1">فيحفظ أقرب قيمة ممكنة</div>
    <div class="card vals" dir="ltr">
      <div><span>0.1</span>≈ 0.1000000000000000<b>0555</b></div>
      <div><span>0.2</span>≈ 0.2000000000000000<b>1110</b></div>
      <div class="sum"><span class="ar">مجموعهما</span>≈ 0.3000000000000000<b>4441</b></div>
      <div><span class="ar"><bdi dir="rtl">أما 0.3</bdi></span>≈ 0.2999999999999999<b>8890</b></div>
    </div>
    <div class="p">لكل رقم <b class="y"><bdi dir="ltr">64</bdi> بِت فقط</b> (معيار <bdi dir="ltr">IEEE 754</bdi>)<br>فالمجموع لا يطابق <bdi dir="ltr">0.3</bdi> أبداً!</div>
    ${foot}</div>`,
 // 5 FIX
 `${num(5, T)}<div class="stack">
    <div class="h1">كيف يحلّها المبرمجون؟</div>
    <div class="rows">${tip('قرّب النتيجة', 'round(x, 2)')}${tip('قارن بهامش خطأ', 'abs(a - b) &lt; 1e-9')}${tip('للحسابات المالية', 'Decimal("0.1")')}</div>
    <div class="p">لهذا لا تُحسب أموال البنوك<br>بالأعداد العشرية العادية</div>
    ${foot}</div>`,
 // 6 CTA
 `<div class="stack cta">
    <img class="full" src="${B('logo-full.png')}">
    <div class="h1 c">أعجبك هذا؟ تابعنا!</div>
    <div class="p c">أسرار التقنية والعلوم ببساطة 🤯</div>
    <div class="pill">Claash AI ← تابِع</div>
  </div>`,
];

const css = (W, H) => {
  const ig = H === 1350;
  return `
@font-face{font-family:L;src:url(${B('fonts/Lalezar.ttf')})}
@font-face{font-family:C;font-weight:600;src:url(${B('fonts/Cairo600.ttf')})}
@font-face{font-family:C;font-weight:800;src:url(${B('fonts/Cairo800.ttf')})}
*{box-sizing:border-box;margin:0}
html,body{width:${W}px;height:${H}px;background:${ORANGE};direction:rtl;overflow:hidden;font-family:C,sans-serif;color:#fff}
.stack{position:absolute;inset:0;padding:${ig ? '70px 70px 50px' : '190px 80px 300px'};display:flex;flex-direction:column;align-items:center;justify-content:${ig ? 'space-between' : 'space-evenly'};text-align:center}
.num{position:absolute;top:${ig ? 40 : 110}px;left:60px;font:800 34px C;opacity:.85;direction:ltr}
.h1{text-wrap:balance;font:400 ${ig ? 88 : 96}px/1.15 L;text-shadow:5px 5px 0 ${NAVY};}
.h2{font:400 66px/1.3 L;text-shadow:4px 4px 0 ${NAVY}}
.kicker{font:400 66px/1.2 L;text-shadow:4px 4px 0 ${NAVY}}
.big{background:#fff;color:${ORANGE};border-radius:48px;padding:0 70px 8px;box-shadow:12px 12px 0 ${NAVY};transform:rotate(-3deg)}
.big span{font:400 ${ig ? 230 : 290}px/1.15 L;direction:ltr;unicode-bidi:isolate}
.mark{width:${ig ? 400 : 520}px}
.swipe{font:800 40px C;background:${NAVY};padding:12px 36px;border-radius:40px}
.p{font:600 48px/1.5 C;text-shadow:2px 2px 0 rgba(27,27,58,.35)}
.p b{font-weight:800}.y{color:${NAVY};background:#fff;padding:0 16px;border-radius:14px;text-shadow:none}
.card{background:#fff;color:${NAVY};border-radius:44px;padding:28px 50px;box-shadow:12px 12px 0 ${NAVY};text-align:center;max-width:920px}
.cardt{font:800 44px C}.bigw{font:400 ${ig ? 120 : 130}px/1.15 L;color:${ORANGE}}
.card .bigw{display:block}.card .bigw[dir=ltr]{font-size:${ig ? 84 : 92}px;white-space:nowrap}
.foot{width:${ig ? 230 : 260}px}
.circ svg{width:${ig ? 600 : 760}px;height:auto}
.dots svg{width:870px;height:auto}
.eq{font:400 76px L;background:${NAVY};padding:6px 50px 14px;border-radius:30px}
.formula{padding:34px 36px}
.f1{font:800 40px C;display:flex;align-items:baseline;justify-content:center;gap:2px;flex-wrap:nowrap;white-space:nowrap}
.f1 i{font-style:normal;color:#8a8aa8;margin-right:6px}.f1 em{font-style:normal;color:${ORANGE};margin:0 10px}
.f2{font:400 100px/1.2 L;color:${ORANGE};margin-top:6px}
.bars{display:flex;align-items:flex-end;justify-content:center;gap:28px;height:${ig ? 560 : 640}px;direction:ltr}
.bar{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;width:150px}
.col{width:130px;background:${NAVY};border-radius:22px 22px 0 0}.col.hl{background:#fff;box-shadow:8px 8px 0 ${NAVY}}
.val{font:400 56px L;margin-bottom:8px;text-shadow:3px 3px 0 ${NAVY}}.val.hl{font-size:76px}
.lab{display:flex;flex-direction:column;border-top:6px solid #fff;width:150px;padding-top:6px}
.lab b{font:400 60px/1 L}.lab span{font:600 30px C}
.cta{justify-content:${ig ? 'space-between' : 'space-evenly'}}
.full{width:${ig ? 560 : 760}px}
.c{text-align:center}.pill{font:400 64px L;background:#fff;color:${ORANGE};padding:6px 70px 16px;border-radius:70px;box-shadow:10px 10px 0 ${NAVY}}

.seqcard{padding:14px 40px 20px;transform:rotate(-2deg)}
.seqcard span{font:400 ${ig ? 84 : 84}px/1.2 L;white-space:nowrap;color:${NAVY}}
.seqcard u{text-decoration:none;color:${ORANGE};font-size:110px}
.rows{display:flex;flex-direction:column;gap:26px;width:100%}
.row{background:#fff;color:${NAVY};border-radius:36px;box-shadow:10px 10px 0 ${NAVY};padding:20px 30px;display:flex;align-items:center;justify-content:space-between;gap:14px}
.row.hl{background:${NAVY};color:#fff;box-shadow:10px 10px 0 #fff}
.rn{font:400 64px/1 L;min-width:190px;text-align:center}.rn.r{color:${ORANGE}}
.ra{font:800 44px C;color:${ORANGE}}
.rt{font:800 34px/1.35 C;flex:1;text-align:center}
.ans{background:#fff;color:${NAVY};border-radius:48px;padding:14px 60px 20px;box-shadow:12px 12px 0 ${NAVY};transform:rotate(-2deg)}
.ans .bigw{font-size:${ig ? 140 : 160}px}
.terms{display:flex;flex-direction:column;gap:6px;padding:30px 50px}
.terms div{font:800 54px/1.3 C;color:#9a9ab8;letter-spacing:2px}.terms .on{color:${ORANGE};font-size:66px}

.people{display:grid;grid-template-columns:repeat(5,80px);gap:20px 34px;direction:ltr}
.sbar{display:flex;width:900px;height:130px;border-radius:30px;overflow:hidden;box-shadow:10px 10px 0 ${NAVY};border:6px solid ${NAVY}}
.s9{width:90%;background:${NAVY};color:#fff;font:400 84px/118px L,C;text-align:center}.s1{flex:1;background:#fff}
.legend{display:flex;flex-direction:column;gap:8px;font:800 38px C;align-items:center}
.legend i{display:inline-block;width:34px;height:34px;border-radius:10px;margin-left:14px;vertical-align:middle;border:4px solid ${NAVY}}
.legend .d9{background:${NAVY}}.legend .d1{background:#fff}
.note{font:600 30px C;opacity:.9}
.sc .nm{font:400 58px/1 L,C;min-width:250px;text-align:right}
.sc .cn{font:400 46px/1 L,C;min-width:150px}
.sc .rt{font-size:38px}

.hook{padding:24px 40px 30px;color:${NAVY};text-align:center}
.hook .q{font:400 90px/1.1 L,C}
.hook .a{font:400 ${ig ? 74 : 78}px/1.2 L,C;color:${ORANGE};white-space:nowrap}.hook .a b{font-weight:400;color:${NAVY}}
.code{background:${NAVY};border-radius:36px;padding:40px 50px;box-shadow:12px 12px 0 #fff;font:700 48px/1.6 'DejaVu Sans Mono',monospace;text-align:left;width:900px}
.code s{text-decoration:none;color:${ORANGE}}.code .o{color:#9fa0c8;margin-bottom:14px}
.cmp{width:920px}.mono{font:700 52px/1.5 'DejaVu Sans Mono',monospace;color:${ORANGE};white-space:nowrap}.mono sub{font-size:28px}
.vals{text-align:left;font:700 40px/1.8 'DejaVu Sans Mono',monospace;width:920px;padding:30px 40px}
.vals span{display:inline-block;width:110px;}.vals span.ar{width:220px;font:400 40px L,C;text-align:left}.vals span{color:#9a9ab8}.vals b{color:${ORANGE}}
.vals .sum{border-top:5px solid ${NAVY};margin-top:6px;padding-top:6px}
.tip{padding:24px 34px}.tt{font:400 50px/1 L,C;min-width:340px;text-align:right}
.tc{font:700 38px 'DejaVu Sans Mono',monospace;color:${ORANGE};flex:1;text-align:left;white-space:nowrap}
`;
};

(async () => {
  const br = await chromium.launch();
  for (const [name, W, H] of [['tiktok', 1080, 1920], ['instagram', 1080, 1350]]) {
    const dir = path.join(__dirname, 'out', name); fs.mkdirSync(dir, { recursive: true });
    const pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    for (let i = 0; i < slides.length; i++) {
      const f = path.join(dir, `slide-${i + 1}.html`);
      fs.writeFileSync(f, `<html><head><meta charset="utf-8"><style>${css(W, H).replace(/ L([;}])/g, ' L,C$1')}</style></head><body>${slides[i]}</body></html>`);
      await pg.goto('file://' + f);
      await pg.evaluate(() => document.fonts.ready);
      await pg.waitForTimeout(250);
      await pg.screenshot({ path: path.join(dir, `slide-${i + 1}.png`) }); fs.unlinkSync(f);
    }
  }
  await br.close();
})();
