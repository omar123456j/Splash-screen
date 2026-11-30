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
const person = faded => `<svg viewBox="0 0 40 54" width="80" height="108"><g fill="#fff" fill-opacity="${faded ? .3 : 1}" ${faded ? '' : `stroke="${NAVY}" stroke-width="2.2"`}><circle cx="20" cy="13" r="11"/><path d="M3 52 Q3 28 20 28 Q37 28 37 52 Z"/></g>${faded ? `<path d="M10 8 L30 48 M30 8 L10 48" stroke="${NAVY}" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>` : ''}</svg>`;
const people = `<div class="people">${[...Array(10)].map((_, i) => person(i >= 6)).join('')}</div>`;
const sc = (n, f, c) => `<div class="row sc"><div class="rn nm">${n}</div><div class="rt">${f}</div><div class="rn r cn">${c}</div></div>`;
const slides = [
 // 1 HOOK
 `<div class="stack">
    <img class="mark" src="${B('logo-mark.png')}">
    <div class="kicker">ماذا لو وُلدتَ في<br>العصور الوسطى؟</div>
    <div class="big seqcard"><span>هل كنتَ ستنجو؟</span></div>
    <div class="h2">الحقيقة أبعد ما تكون<br>عن أفلام الفرسان</div>
    <div class="swipe">اسحب لتعرف مصيرك ←</div>
  </div>`,
 // 2 CHILDHOOD
 `${num(2, T)}<div class="stack">
    <div class="h1">الاختبار الأول: الطفولة</div>
    ${people}
    <div class="p">كثير من الأطفال لا يبلغون سن الرشد:<br>ما بين <b class="y">ثلث ونصف</b> منهم تقريباً</div>
    <div class="card"><div class="cardt">لهذا كان متوسط العمر عند الولادة</div><div class="bigw" dir="ltr">≈ 30–35</div><div class="cardt">لكن من تجاوز الطفولة عاش غالباً حتى الخمسينات والستينات</div></div>
    ${foot}</div>`,
 // 3 PEASANT
 `${num(3, T)}<div class="stack">
    <div class="h1">على الأغلب كنتَ فلاحاً</div>
    <div class="sbar" dir="ltr"><div class="s9">≈ 90%</div><div class="s1"></div></div>
    <div class="legend"><span><i class="d9"></i>فلاحون يعملون بالأرض</span><span><i class="d1"></i>نبلاء ورجال دين وحرفيون وتجار</span></div>
    <div class="p">لا مدرسة ولا كهرباء،<br>عمل من الفجر إلى الغروب<br><b class="y">ومكانك في المجتمع يحدده مولدك</b></div>
    ${foot}</div>`,
 // 4 PLAGUE
 `${num(4, T)}<div class="stack">
    <div class="h1">ثم جاء الطاعون الأسود</div>
    <div class="card"><div class="cardt">من <bdi dir="ltr">1347</bdi> إلى <bdi dir="ltr">1351</bdi> مات تقريباً</div><div class="bigw">ثلث إلى نصف</div><div class="cardt">سكان أوروبا</div></div>
    <div class="p">ولم يكن أحد يعرف أن السبب جرثومة،<br>فكانوا يلومون <b class="y">الهواء الفاسد</b> والنجوم</div>
    <div class="note">الأرقام تقديرات المؤرخين</div>
    ${foot}</div>`,
 // 5 BAGHDAD
 `${num(5, T)}<div class="stack">
    <div class="h1">لكن في بغداد أو قرطبة؟</div>
    <div class="rows">${sc('الخوارزمي', 'أسّس علم الجبر', 'القرن 9')}${sc('ابن الهيثم', 'أبو علم البصريات', 'القرن 11')}${sc('الزهراوي', 'رائد الجراحة', 'القرن 10')}</div>
    <div class="p">كانت عواصم العلم في العالم الإسلامي<br>تُترجم وتخترع وتفتح المكتبات للناس</div>
    ${foot}</div>`,
 // 6 CTA
 `<div class="stack cta">
    <img class="full" src="${B('logo-full.png')}">
    <div class="h1 c">أعجبك هذا؟ تابعنا!</div>
    <div class="p c">حقائق تاريخية وعلمية تُدهش عقلك 🤯</div>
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
