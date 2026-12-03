// "وقت الرعب والغموض" — dark series variant of the Claash AI identity (approved by user).
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const IMG = p => 'file://' + path.join(__dirname, 'img', p);
const NAVY = '#1B1B3A', ORANGE = '#FF6B1A', INK = '#07070D', TXT = '#ECEAF2';

// ---------- code-drawn visuals ----------
const SEQ = 'WLWWLWLLLLWWLWLWWLWW'; // one run of exactly 4 losses (positions 7–10)
const coin = (r, i) => { const hot = i >= 6 && i <= 9; const L = r === 'L';
  return `<div class="coin ${L ? 'l' : 'w'} ${hot ? 'hot' : ''}">${L ? '✕' : '✓'}</div>`; };
const coins = `<div class="coins" dir="ltr">${[...SEQ].map(coin).join('')}</div>`;
const spiral = (() => {
  const R = 230, c = 300, labels = ['خسارة', 'توتر', 'تردد', 'أخطاء'];
  const pts = labels.map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 2; return [c + R * Math.cos(a), c + R * Math.sin(a)]; });
  const arcs = pts.map((p, i) => { const q = pts[(i + 1) % 4]; return `<path d="M${p[0]} ${p[1]} A${R} ${R} 0 0 1 ${q[0]} ${q[1]}" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-dasharray="14 12" marker-end="url(#ah)" opacity=".8"/>`; }).join('');
  const nodes = pts.map(([x, y], i) => `<g><circle cx="${x}" cy="${y}" r="74" fill="${i === 0 ? ORANGE : '#1d1d33'}" stroke="${ORANGE}" stroke-width="4"/><text x="${x}" y="${y + 16}" text-anchor="middle" font-family="L" font-size="44" fill="${i === 0 ? INK : TXT}">${labels[i]}</text></g>`).join('');
  return `<svg viewBox="0 0 600 600" width="560"><defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="${ORANGE}"/></marker></defs>${arcs}${nodes}
  <text x="300" y="315" text-anchor="middle" font-family="L" font-size="40" fill="${TXT}" opacity=".5">↻</text></svg>`;
})();
const scale = `<svg viewBox="0 0 640 420" width="620">
  <path d="M320 60 V380 M240 380 H400" stroke="${TXT}" stroke-opacity=".5" stroke-width="8" stroke-linecap="round"/>
  <g transform="rotate(-14 320 70)"><path d="M90 70 H550" stroke="${TXT}" stroke-width="8" stroke-linecap="round"/>
    <g transform="rotate(14 90 70)"><path d="M90 70 L40 190 M90 70 L140 190" stroke="${TXT}" stroke-opacity=".5" stroke-width="3"/><path d="M20 190 H160 Q150 240 90 240 Q30 240 20 190Z" fill="#2a2a44"/><text x="90" y="300" text-anchor="middle" font-family="L" font-size="46" fill="${TXT}" opacity=".7">ربح</text></g>
    <g transform="rotate(14 550 70)"><path d="M550 70 L500 190 M550 70 L600 190" stroke="${ORANGE}" stroke-opacity=".7" stroke-width="3"/><path d="M480 190 H620 Q610 240 550 240 Q490 240 480 190Z" fill="${ORANGE}"/><text x="550" y="300" text-anchor="middle" font-family="L" font-size="46" fill="${ORANGE}">خسارة</text></g></g>
  <circle cx="320" cy="64" r="16" fill="${ORANGE}"/></svg>`;
const EL = '<span class="el">…</span>';
const card = (n, t, d) => `<div class="cc"><div class="cn">${n}</div><div><div class="tt">${t}</div><div class="td">${d}</div></div></div>`;

// ---------- slides ----------
const foot = `<div class="foot"><img src="${B('logo-wordmark.png')}"></div>`;
const num = (i, t) => `<div class="num">${i} / ${t}</div>`;
const T = 10;
const slides = [
 // 1 HOOK
 `<div class="photo top" style="background-image:url(${IMG('united-bottom.jpg')});background-position:50% 40%"></div><div class="shade"></div>
  <div class="stack"><div class="sp"></div>
    <div class="kick"><bdi>11</bdi> مباراة بلا فوز</div>
    <div class="hook">لماذا تأتي الخسارات<br><span class="o">متتالية؟</span></div>
    <div class="sub">سؤال لا يخص كرة القدم فقط</div>
    <div class="swipe">اسحب ←</div></div>`,
 // 2 BRIDGE
 `<div class="photo top" style="background-image:url(${IMG('corner.jpg')});background-position:55% 40%"></div><div class="shade"></div>
  ${num(2, T)}<div class="stack"><div class="sp"></div>
    <div class="p">ليس مانشستر يونايتد وحده…<br>امتحان بعد امتحان، مشروع بعد مشروع، رفض بعد رفض</div>
    <div class="hook q2">حظ؟ قدر؟<br><span class="o">أم أخطاء؟</span></div>
    ${foot}</div>`,
 // 3 RANDOMNESS
 `${num(3, T)}<div class="stack">
    <div class="lbl">التفسير العلمي ①</div>
    <div class="h1">العشوائية تصنع «سلاسل»</div>
    ${coins}
    <div class="p">ارمِ عملة <bdi>20</bdi> مرة…<br>احتمال أن تخسر <bdi>4</bdi> مرات متتالية أو أكثر:</div>
    <div class="card"><span class="big" dir="ltr">≈ 50%</span><span>السلسلة طبيعية… لكن دماغك يراها «لعنة»</span></div>
    ${foot}</div>`,
 // 4 SPIRAL
 `${num(4, T)}<div class="stack">
    <div class="lbl">التفسير العلمي ②</div>
    <div class="h1">دوامة الخسارة</div>
    <div class="vis">${spiral}</div>
    <div class="p">بعد فشل متكرر قد يتوقف الإنسان عن المحاولة<br>حتى عندما يصبح النجاح ممكناً<br>يسمّيه علماء النفس: <b class="o">«العجز المكتسب»</b></div>
    ${foot}</div>`,
 // 5 LOSS AVERSION
 `${num(5, T)}<div class="stack">
    <div class="lbl">التفسير العلمي ③</div>
    <div class="h1">دماغك يضخّم الخسارة</div>
    <div class="vis">${scale}</div>
    <div class="p">ألم الخسارة أقوى بنحو <b class="o">الضعف</b> من متعة الربح<br>لذلك تتذكر خساراتك… وتنسى انتصاراتك</div>
    <div class="note">نظرية «النفور من الخسارة»، كانيمان وتفيرسكي</div>
    ${foot}</div>`,
 // 6 RELIGIOUS (concepts only)
 `${num(6, T)}<div class="stack">
    <div class="lbl">الفهم الديني</div>
    <div class="h1">نظرة أعمق للخسارة</div>
    <div class="ccs">${card('١', 'الابتلاء', 'الصعوبات جزء من الحياة… وليست دائماً عقوبة')}${card('٢', 'الأخذ بالأسباب', 'الإيمان لا يُغني عن التخطيط والعمل')}${card('٣', 'الرضا بعد الجهد', 'ابذل كل ما تستطيع… ثم تقبّل النتيجة بلا جلد للذات')}</div>
    ${foot}</div>`,
 // 7 WHAT'S IN YOUR HAND
 `${num(7, T)}<div class="stack">
    <div class="lbl">ما الذي بيدك؟</div>
    <div class="h1">كيف تكسر السلسلة؟</div>
    <div class="ccs">${card('1', 'ابدأ بانتصار صغير', 'هدف سهل يعيد لك الثقة')}${card('2', 'غيّر شيئاً واحداً', 'لا تقلب كل شيء مرة واحدة')}${card('3', 'قيّم طريقتك لا النتيجة', 'قد تخسر… وأنت تلعب جيداً')}</div>
    ${foot}</div>`,
 // 8 SUMMARY
 `${num(8, T)}<div class="stack sum">
    <div class="lbl">الخلاصة</div>
    <div class="lines"><div>الحظ موجود${EL}</div><div>والقدر حق${EL}</div><div class="o big2">لكن الأخطاء بأيدينا</div></div>
    <div class="p">ركّز على ما تملكه، واترك ما لا تملكه</div>
    ${foot}</div>`,
 // 9 QUESTION
 `<div class="photo faint" style="background-image:url(${IMG('united-top.jpg')});background-position:50% 40%"></div>
  ${num(9, T)}<div class="stack"><div class="sp"></div>
    <div class="hook q">ما الخسارة التي<br><span class="o">غيّرتك للأفضل؟</span></div>
    <div class="sub">احكِ لنا في التعليقات 💬</div><div class="sp"></div>
    ${foot}</div>`,
 // 10 CTA
 `<div class="stack cta">
    <div class="logo"><img src="${B('logo-full.png')}"></div>
    <div><div class="h1 c">تابعنا</div><div class="sub">محتوى يجعلك ترى الأشياء بطريقة مختلفة</div></div>
    <div class="pill">Claash AI ← تابِع</div></div>`,
];

const css = (W, H) => {
  const ig = H === 1350;
  return `
@font-face{font-family:L;src:url(${B('fonts/Lalezar.ttf')})}
@font-face{font-family:C;font-weight:600;src:url(${B('fonts/Cairo600.ttf')})}
@font-face{font-family:C;font-weight:800;src:url(${B('fonts/Cairo800.ttf')})}
*{box-sizing:border-box;margin:0}
html,body{width:${W}px;height:${H}px;direction:rtl;overflow:hidden;font-family:C,sans-serif;color:${TXT};
  background:radial-gradient(ellipse at 50% 40%, #191927 0, ${INK} 70%)}
body:after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.16;mix-blend-mode:screen;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
body:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:2;background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 2px,transparent 2px 5px)}
.photo{position:absolute;inset:0;background-size:cover;background-position:center;filter:saturate(.8) contrast(1.1)}
.photo.top{bottom:auto;height:${ig ? 72 : 68}%;-webkit-mask-image:linear-gradient(#000 55%,transparent);filter:contrast(1.15)}
.photo.faint{opacity:.22;filter:blur(1px)}.photo.cl{opacity:.4;background-position:50% 30%}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,7,13,.75) 0,rgba(7,7,13,0) 22%,rgba(7,7,13,0) 45%,rgba(7,7,13,.85) 70%,#07070D 85%)}
.stack{position:absolute;inset:0;z-index:3;padding:${ig ? '56px 70px 46px' : '170px 80px 290px'};display:flex;flex-direction:column;align-items:center;justify-content:${ig ? 'space-between' : 'space-evenly'};text-align:center}
.sp{flex:1}
.num{position:absolute;z-index:4;top:${ig ? 30 : 100}px;left:60px;font:800 30px C;opacity:.6;direction:ltr}
.tag{font:800 30px C;color:${ORANGE};border:3px solid ${ORANGE};padding:4px 26px 8px;border-radius:40px;letter-spacing:1px;background:rgba(7,7,13,.55)}
.h1{font:400 ${ig ? 84 : 92}px/1.15 L,C;text-shadow:-4px 0 0 rgba(255,107,26,.75),4px 0 0 rgba(236,234,242,.18);text-wrap:balance}
.hook{font:400 ${ig ? 120 : 136}px/1.12 L,C;text-shadow:-5px 0 0 rgba(255,107,26,.8),5px 0 0 rgba(236,234,242,.2),0 8px 40px #000}
.o{color:${ORANGE}}
.sub{font:800 40px/1.5 C;text-shadow:0 2px 12px #000;margin-top:14px}
.swipe{font:800 36px C;color:${INK};background:${ORANGE};padding:10px 40px 14px;border-radius:40px;margin-top:26px}
.p{font:600 ${ig ? 40 : 44}px/1.55 C}.p b{font-weight:800}
.note{font:600 30px/1.5 C;opacity:.7}
.warn{color:${ORANGE};opacity:1;font-weight:800;border:2px dashed ${ORANGE};padding:8px 26px;border-radius:20px}
.vis svg{max-height:${ig ? 330 : 420}px;width:auto;filter:drop-shadow(0 0 40px rgba(255,107,26,.25))}
.card{display:flex;align-items:center;gap:24px;border:3px solid ${ORANGE};background:rgba(255,107,26,.08);border-radius:28px;padding:14px 40px;font:800 36px C}
.card .big{font:400 70px L,C;color:${ORANGE}}
.ths{display:flex;flex-direction:column;gap:${ig ? 26 : 40}px;width:100%}
.th{display:flex;align-items:center;gap:30px;text-align:right;background:rgba(255,255,255,.04);border:2px solid rgba(236,234,242,.14);border-radius:30px;padding:${ig ? '18px 30px' : '26px 34px'}}
.th svg{flex:none;width:${ig ? 110 : 130}px;height:auto}
.tt{font:400 56px/1.1 L,C}.td{font:600 34px/1.45 C;opacity:.8}
.foot{background:${ORANGE};border-radius:22px;padding:6px 18px;line-height:0}.foot img{width:${ig ? 150 : 180}px}
.cta{justify-content:space-evenly}
.logo{background:${ORANGE};border-radius:60px;padding:30px 50px;box-shadow:0 0 120px rgba(255,107,26,.35);line-height:0}.logo img{width:${ig ? 400 : 520}px}
.c{text-align:center}
.pill{font:400 62px L,C;background:${ORANGE};color:${INK};padding:6px 70px 16px;border-radius:70px}

.el{font-family:C;font-weight:800}
.p{text-wrap:balance}
.hook.q{font-size:${ig ? 74 : 84}px;line-height:1.3;text-wrap:balance}
.pre{font:600 36px/1.6 C;margin:0 0 18px}
.wave{position:relative}.wave svg{width:${ig ? 860 : 920}px;max-height:none}
.boom{position:absolute;top:-30px;left:50%;transform:translateX(10%) rotate(-8deg);font:400 96px L,C;color:${ORANGE};text-shadow:0 0 40px rgba(255,107,26,.6)}
.file{background:#EDE8DC;color:#1d1a14;width:${ig ? 820 : 880}px;border-radius:10px;padding:30px 44px 36px;text-align:right;box-shadow:0 20px 60px rgba(0,0,0,.6);transform:rotate(-1.5deg);position:relative}
.fh{display:flex;justify-content:space-between;align-items:center;font:800 30px C;color:#6b6252;border-bottom:3px dashed #b9af9b;padding-bottom:10px}
.stamp{color:#c4320a;border:5px solid #c4320a;border-radius:10px;padding:0 18px 4px;transform:rotate(-8deg);font:400 40px L,C;opacity:.85}
.fn{font:400 ${ig ? 66 : 72}px/1.2 L,C;margin-top:18px}.fe{font:800 30px C;color:#6b6252;text-align:right;letter-spacing:1px}
.file ul{margin:16px 0 0;padding-right:36px;font:600 36px/1.7 C}
.heads{display:grid;grid-template-columns:repeat(5,80px);gap:34px 44px;direction:ltr}
.sws{display:flex;flex-direction:column;gap:22px;width:${ig ? 640 : 700}px}
.sw{display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,.04);border:2px solid rgba(236,234,242,.14);border-radius:26px;padding:14px 30px;font:400 52px L,C;position:relative;opacity:.55}
.sw i{width:110px;height:56px;border-radius:30px;background:#2a2a3a;position:relative;display:block}
.sw i b{position:absolute;top:6px;left:6px;width:44px;height:44px;border-radius:50%;background:#55536a}
.sw.on{opacity:1;border-color:${ORANGE};box-shadow:0 0 50px rgba(255,107,26,.35)}.sw.on span{color:${ORANGE}}
.sw.on i{background:${ORANGE}}.sw.on i b{left:auto;right:6px;background:#fff}
.sw em{position:absolute;left:-40px;top:-34px;font:400 50px L,C;font-style:normal;color:${ORANGE};transform:rotate(-12deg)}
.ics{display:flex;gap:${ig ? 50 : 60}px;justify-content:center}
.ic{display:flex;flex-direction:column;align-items:center;gap:10px;font:800 32px C}

/* ---- calm dark variant: no glitch, no scanlines ---- */
html,body{background:radial-gradient(ellipse at 50% 35%, #202040 0, #0B0B16 72%)}
body:before{display:none}body:after{opacity:.06}
.h1{text-shadow:none}.hook{text-shadow:0 6px 30px rgba(0,0,0,.8)}
.kick{font:800 44px C;color:${ORANGE};letter-spacing:1px;text-shadow:0 2px 14px #000}
.hook.q2{font-size:${ig ? 110 : 124}px;margin:10px 0}
.lbl{font:800 30px C;color:${ORANGE};letter-spacing:1px;border-bottom:3px solid ${ORANGE};padding-bottom:4px}
.coins{display:grid;grid-template-columns:repeat(10,74px);gap:16px}
.coin{width:74px;height:74px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 34px C;border:3px solid rgba(236,234,242,.25);color:rgba(236,234,242,.55)}
.coin.l{background:rgba(255,255,255,.05)}
.coin.hot{background:${ORANGE};border-color:${ORANGE};color:${INK};box-shadow:0 0 30px rgba(255,107,26,.5)}
.vis svg{filter:none;max-height:${ig ? 470 : 600}px;width:auto}
.card .big{white-space:nowrap}
.ccs{display:flex;flex-direction:column;gap:${ig ? 22 : 34}px;width:100%}
.cc{display:flex;align-items:center;gap:30px;text-align:right;background:rgba(255,255,255,.05);border:2px solid rgba(236,234,242,.12);border-radius:30px;padding:${ig ? '22px 34px' : '30px 38px'}}
.cn{flex:none;width:84px;height:84px;border-radius:50%;background:${ORANGE};color:${INK};display:flex;align-items:center;justify-content:center;font:400 52px L,C}
.lines{font:400 ${ig ? 96 : 104}px/1.35 L,C}.big2{font-size:${ig ? 108 : 118}px}
.sum .p{opacity:.85}
`;
};

(async () => {
  const br = await chromium.launch();
  for (const [name, W, H] of [['tiktok', 1080, 1920], ['instagram', 1080, 1350]]) {
    const dir = path.join(__dirname, 'out', name); fs.mkdirSync(dir, { recursive: true });
    const pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    for (let i = 0; i < slides.length; i++) {
      const f = path.join(dir, `slide-${i + 1}.html`);
      fs.writeFileSync(f, `<html><head><meta charset="utf-8"><style>${css(W, H)}</style></head><body>${slides[i]}</body></html>`);
      await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
      await pg.screenshot({ path: path.join(dir, `slide-${i + 1}.png`) }); fs.unlinkSync(f);
    }
  }
  await br.close();
})();
