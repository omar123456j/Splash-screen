// "وقت الرعب والغموض" — dark series variant of the Claash AI identity (approved by user).
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const IMG = p => 'file://' + path.join(__dirname, 'img', p);
const NAVY = '#1B1B3A', ORANGE = '#FF6B1A', INK = '#07070D', TXT = '#ECEAF2';

// ---------- code-drawn visuals ----------
const wave = (() => {
  let d = 'M0 150', x = 0, seed = 3;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (; x < 520; x += 10) d += ` L${x} ${150 + (rnd() - .5) * 8}`;
  const spike = [[530, 40], [545, 270], [560, 10], [575, 290], [590, 60], [605, 230], [620, 100], [640, 200], [660, 125], [690, 170], [720, 140]];
  spike.forEach(([sx, sy]) => d += ` L${sx} ${sy}`);
  for (x = 730; x <= 900; x += 10) d += ` L${x} ${150 + (rnd() - .5) * 6}`;
  return `<svg viewBox="0 0 900 300" width="900"><line x1="0" y1="150" x2="900" y2="150" stroke="${TXT}" stroke-opacity=".08" stroke-width="2"/>
  <path d="${d}" fill="none" stroke="${ORANGE}" stroke-width="14" opacity=".25" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="${ORANGE}" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="560" cy="150" r="120" fill="${ORANGE}" opacity=".07"/></svg>`;
})();
const head = lit => `<svg viewBox="0 0 80 100" width="80"><g fill="${lit ? ORANGE : TXT}" opacity="${lit ? 1 : .22}"><circle cx="40" cy="34" r="22"/><path d="M6 98 Q6 62 40 62 Q74 62 74 98Z"/></g>${lit ? `<g stroke="${ORANGE}" stroke-width="4" stroke-linecap="round"><path d="M40 2 v-10" transform="translate(0 0)"/><path d="M8 14 l-8 -7"/><path d="M72 14 l8 -7"/><path d="M2 36 h-9"/><path d="M78 36 h9"/></g>` : ''}</svg>`;
const heads = `<div class="heads">${[...Array(10)].map((_, i) => head(i === 2 || i === 7)).join('')}</div>`;
const sw = (t, on) => `<div class="sw ${on ? 'on' : ''}"><span>${t}</span><i><b></b></i>${on ? '<em>بووم!</em>' : ''}</div>`;
const icon = (svg, t) => `<div class="ic">${svg}<span>${t}</span></div>`;
const icMoon = `<svg viewBox="0 0 100 100" width="110"><path d="M64 12 A40 40 0 1 0 88 66 A32 32 0 1 1 64 12Z" fill="none" stroke="${ORANGE}" stroke-width="7" stroke-linejoin="round"/></svg>`;
const icStress = `<svg viewBox="0 0 100 100" width="110"><path d="M10 50 L25 50 L32 25 L44 80 L54 15 L64 70 L72 50 L90 50" fill="none" stroke="${ORANGE}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const icClock = `<svg viewBox="0 0 100 100" width="110"><circle cx="50" cy="50" r="38" fill="none" stroke="${ORANGE}" stroke-width="7"/><path d="M50 26 V50 L66 60" fill="none" stroke="${ORANGE}" stroke-width="7" stroke-linecap="round"/></svg>`;
const EL = '<span class="el">…</span>';

// ---------- slides ----------
const tag = `<div class="tag">👁 وقت الرعب والغموض</div>`;
const foot = `<div class="foot"><img src="${B('logo-wordmark.png')}"></div>`;
const num = (i, t) => `<div class="num">${i} / ${t}</div>`;
const T = 8;
const slides = [
 // 1 HOOK (photo)
 `<div class="photo top" style="background-image:url(${IMG('hook-head.jpg')});background-position:30% 35%"></div><div class="shade"></div>
  <div class="stack">${tag}<div class="sp"></div>
    <div class="hook"><bdi>1 من كل 5</bdi> أشخاص<br>سمع هذا الصوت${EL}<br><span class="o">هل أنت منهم؟</span></div>
    <div class="sub">صوت انفجار داخل رأسك… لم يسمعه أحد غيرك</div>
    <div class="swipe">اسحب إن كنت تجرؤ ←</div></div>`,
 // 2 SCENARIO
 `<div class="photo faint" style="background-image:url(${IMG('door-face.jpg')});background-position:50% 30%"></div>${num(2, T)}<div class="stack">${tag}
    <div class="h1">تغفو بهدوء، ثم فجأة:</div>
    <div class="vis wave">${wave}<div class="boom">بووم!</div></div>
    <div class="p">انفجار، طلقة نار، باب يُصفع بقوة<br>تقفز من السرير وقلبك يدق…<br><b class="o">والغرفة صامتة تماماً</b></div>
    ${foot}</div>`,
 // 3 WHAT
 `${num(3, T)}<div class="stack">${tag}
    <div class="h1">لها اسم طبي حقيقي</div>
    <div class="file"><div class="fh"><span>ملف طبي</span><span class="stamp">حالة موثّقة</span></div>
      <div class="fn">متلازمة الرأس المنفجر</div><div class="fe" dir="ltr">Exploding Head Syndrome</div>
      <ul><li>صوت وهمي عالٍ لحظة النوم أو الاستيقاظ</li><li>يحدث في لحظة خاطفة</li><li>بلا ألم وبلا ضرر جسدي</li></ul></div>
    <div class="note">أول وصف لها عام <bdi>1876</bdi>: مريض يسمع «طلقة مسدس» كل ليلة</div>
    ${foot}</div>`,
 // 4 PREVALENCE
 `${num(4, T)}<div class="stack">${tag}
    <div class="h1">ليست نادرة كما تظن</div>
    ${heads}
    <div class="p">دراسة في جامعة ولاية واشنطن <bdi dir="ltr">(2015)</bdi><br>على <bdi>211</bdi> طالباً جامعياً:<br><b class="o"><bdi dir="ltr">18%</bdi> سمعوا الانفجار مرة على الأقل</b></div>
    <div class="note">وثلثهم تقريباً عانوا أيضاً من «الجاثوم»… شلل النوم 👀</div>
    ${foot}</div>`,
 // 5 SCIENCE
 `${num(5, T)}<div class="stack">${tag}
    <div class="h1">لماذا يحدث؟</div>
    <div class="sws">${sw('البصر')}${sw('الحركة')}${sw('الوعي')}${sw('السمع', true)}</div>
    <div class="p">عند النوم يطفئ الدماغ أقسامه تدريجياً<br>الفرضية الأشهر: <b class="o">قسم السمع يتأخر</b><br>ثم ينطفئ دفعة واحدة… فتسمع «انفجاراً» لم يحدث</div>
    <div class="note">السبب الدقيق لم يُحسم علمياً بعد</div>
    ${foot}</div>`,
 // 6 DANGER
 `${num(6, T)}<div class="stack">${tag}
    <div class="h1">هل هي خطيرة؟</div>
    <div class="card"><span class="big">غالباً لا</span><span>مخيفة… لكنها غير مؤذية</span></div>
    <div class="p">لكنها تزيد مع:</div>
    <div class="ics">${icon(icMoon, 'قلة النوم')}${icon(icStress, 'التوتر')}${icon(icClock, 'السهر غير المنتظم')}</div>
    <div class="note">إن تكررت وأثّرت على نومك، استشر طبيب نوم</div>
    ${foot}</div>`,
 // 7 QUESTION (photo)
 `<div class="photo top" style="background-image:url(${IMG('door-hand.jpg')});background-position:50% 75%"></div><div class="shade"></div>
  ${num(7, T)}<div class="stack">${tag}<div class="sp"></div>
    <div class="sub pre">العلم يقول: خلل بسيط في «إطفاء» الدماغ…<br>لكن كل من سمعها يقسم أنها كانت <span class="o">حقيقية جداً</span>.</div>
    <div class="hook q">هل سمعتَ يوماً صوتاً عالياً وأنت تغفو${EL} ثم لم تجد شيئاً؟</div>
    <div class="swipe">اكتب ماذا سمعت 👂</div></div>`,
 // 8 CTA
 `<div class="photo faint cl" style="background-image:url(${'file://' + path.join(__dirname, '../deja-vu/img/cloak.jpg')})"></div><div class="stack cta">${tag}
    <div class="logo"><img src="${B('logo-full.png')}"></div>
    <div><div class="h1 c">تابعنا</div><div class="sub">وأخبرنا إن سمعت شيئاً الليلة 👁</div></div>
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
