// Rasputin — "وقت الرعب والغموض", documentary B&W (same language as dyatlov-real).
// Colours: black/white/grey + the Claash logo on its native orange (brand rule)
// + ONE accent red, used only for the eye / death motif (hook reticle, the eye line, 1918).
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const IMG = p => 'file://' + path.join(__dirname, 'img', p);
const BLK = '#0A0A0A', WHT = '#EDEDED', GRY = '#9A9A9A', RED = '#D61E1E';
const EL = '<span class="el">…</span>';
const bdi = t => `<bdi dir="ltr">${t}</bdi>`;

// ---------- monochrome diagram: the Yusupov palace at night, one lit cellar window ----------
const palace = `<svg viewBox="0 0 900 400" width="900">
  <defs><radialGradient id="gl"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <circle cx="760" cy="62" r="34" fill="${WHT}" opacity=".85"/><circle cx="745" cy="54" r="34" fill="${BLK}" opacity=".9"/>
  <path d="M70 110 L830 110 L830 300 L70 300Z" fill="#141414" stroke="${WHT}" stroke-opacity=".55" stroke-width="3"/>
  <path d="M60 110 L450 70 L840 110Z" fill="#1c1c1c" stroke="${WHT}" stroke-opacity=".55" stroke-width="3"/>
  <path d="M70 248 L830 248" stroke="${WHT}" stroke-opacity=".35" stroke-width="3"/>
  ${[...Array(9)].map((_, i) => `<rect x="${104 + i * 80}" y="132" width="34" height="46" rx="3" fill="#262626"/><rect x="${104 + i * 80}" y="192" width="34" height="42" rx="3" fill="#262626"/>`).join('')}
  ${[...Array(9)].map((_, i) => i === 3
    ? `<circle cx="${121 + i * 80}" cy="274" r="62" fill="url(#gl)"/><rect x="${104 + i * 80}" y="262" width="34" height="24" rx="3" fill="#fff"/>`
    : `<rect x="${104 + i * 80}" y="262" width="34" height="24" rx="3" fill="#202020"/>`).join('')}
  <path d="M0 300 L900 300" stroke="${WHT}" stroke-width="4"/>
  ${[0, 1, 2].map(i => `<path d="M${40 + i * 90} ${330 + i * 22} L${300 + i * 140} ${330 + i * 22}" stroke="${WHT}" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>`).join('')}
  <path d="M400 372 L380 314" stroke="${WHT}" stroke-opacity=".7" stroke-width="3"/>
  <text x="440" y="392" fill="#fff" font-family="L,C" font-size="40" text-anchor="middle">القبو</text>
  ${[...Array(30)].map((_, i) => `<circle cx="${(i * 137) % 900}" cy="${(i * 53) % 110}" r="${1 + (i % 3)}" fill="${WHT}" opacity=".4"/>`).join('')}
</svg>`;
const frame = (img, cap, cls = '', pos = '50% 50%') =>
  `<figure class="frame ${cls}"><div class="fi" style="background-image:url(${IMG(img)});background-position:${pos}"></div><figcaption>${cap}</figcaption></figure>`;
const lst = (rows, cls = '') => `<div class="lst ${cls}">${rows.map(([i, t]) => `<div><span class="n">${i}</span><p>${t}</p></div>`).join('')}</div>`;

// ---------- slides ----------
const tag = `<div class="tag">👁 وقت الرعب والغموض</div>`;
const foot = `<div class="foot"><img src="${B('logo-wordmark.png')}"></div>`;
const T = 12;
const num = i => `<div class="num">${i} / ${T}</div>`;
const slides = [
 // 1 HOOK — Conan's Scorpion shot the right eye; reticle on Rasputin's right eye
 `<div class="photo faint" style="background-image:url(${IMG('portrait.jpg')});background-position:50% 20%"></div>
  <div class="stack hk">${tag}
    <div class="kick">تفكروا القاتلة في فيلم كونان، اللي كانت تضرب ضحاياها في <span class="r">العين اليمنى</span>؟</div>
    <div class="hook">كانت تنتقم <span class="u">لهذا الراجل</span>${EL}</div>
    ${frame('eyes.jpg', '📷 صورة حقيقية: غريغوري راسبوتين', 'hero keep', '50% 38%')}
    <div class="sub">سمّموه، ضربوه بالرصاص، رماوه في وادي متجمّد${EL}<br>والقصة الحقيقية أرعب من الفيلم</div>
    <div class="swipe">زلّق إذا عندك القلب ←</div></div>`,
 // 2 WHO
 `${num(2)}<div class="stack">${tag}
    <div class="h1">شكون هو راسبوتين؟</div>
    ${frame('table.jpg', '📷 صورة حقيقية: راسبوتين (على اليسار)', 'tall', '50% 30%')}
    <div class="p">فلاح من قرية صغيرة في <span class="u">سيبيريا</span>، تزاد حوالي ${bdi('1869')}<br>ما قراش… بصح ولّى يدور في القرى،<br>والناس قالوا عليه: <b>يشفي المرضى</b></div>
    <div class="note">واللي شافوه قالوا: نظرتو تخوّف 👁</div>
    ${foot}</div>`,
 // 3 THE SECRET — Alexei's haemophilia
 `${num(3)}<div class="stack">${tag}
    <div class="h1">السرّ في القصر</div>
    ${frame('alexei.jpg', 'أليكسي، ولي عهد روسيا', 'tall', '50% 25%')}
    <div class="p">الولد الوحيد تاع القيصر، وعندو <span class="u">الهيموفيليا</span>:<br>جرح صغير${EL} والدم ما يحبسش</div>
    <div class="note">والأطباء ما عندهم حتى دوا</div>
    ${foot}</div>`,
 // 4 1912 TELEGRAM — with the tsar's children
 `${num(4)}<div class="stack">${tag}
    <div class="h1">${bdi('1912')}: «الصغير ما يموتش»</div>
    ${frame('children.jpg', 'راسبوتين مع ولاد القيصر الخمسة، حوالي 1908', 'tall', '50% 40%')}
    <div class="p">أليكسي كان قريب يموت من نزيف.<br>راسبوتين بعث تلغرام: <span class="u">«الصغير ما يموتش»</span><br>ومن بعد${EL} النزيف حبس</div>
    <div class="note">الأطباء اليوم يقولو: النزيف يقدر يحبس وحدو${EL}<br>بصح الإمبراطورة، من هداك النهار، ولات تثيق فيه في كل شي</div>
    ${foot}</div>`,
 // 5 THE PLOT — the palace cellar
 `<div class="photo faint" style="background-image:url(${IMG('winter.jpg')});background-position:50% 50%"></div>${num(5)}<div class="stack">${tag}
    <div class="h1">«لازم يموت»</div>
    <div class="p">في الحرب، ولات الإمبراطورة تسمع لكلامو حتى في تعيين الوزراء${EL}<br>والنبلاء قرّروا يقتلوه</div>
    <div class="vis">${palace}</div>
    <div class="p">ليلة ${bdi('30')} ديسمبر ${bdi('1916')}، الأمير <span class="u">فيليكس يوسوبوف</span><br>عرضو لقصرو… وهبط بيه للقبو</div>
    ${foot}</div>`,
 // 6 THE LEGEND — 4 steps
 `<div class="photo faint" style="background-image:url(${IMG('winter.jpg')});background-position:30% 50%"></div>${num(6)}<div class="stack">${tag}
    <div class="h1">واش تقول الأسطورة؟</div>
    ${lst([
      ['1', '<b>سمّ السيانيد</b> في الحلويات والشراب${EL} وما صرالو والو'],
      ['2', '<b>رصاصة في الصدر</b>، طاح. بعد دقايق <span class="u">حلّ عينيه</span> وهجم'],
      ['3', '<b>هرب للحوش</b> في الثلج${EL} وضربوه بالرصاص مرة أخرى'],
      ['4', '<b>رماوه من فوق جسر</b> في وادي متجمّد، وتقول الحكاية بلي كان مازال حي'],
    ].map(([a, b]) => [a, b.replace('${EL}', '…')]), 'steps')}
    <div class="note">هكذا حكاها يوسوبوف في مذكراتو${EL} سنين من بعد</div>
    ${foot}</div>`,
 // 7 THE AUTOPSY — and the right eye
 `${num(7)}<div class="stack">${tag}
    <div class="h1">بصح${EL} واش قال التشريح؟</div>
    ${lst([
      ['✗', 'السمّ؟ <b>ما لقاوش حتى أثر</b>'],
      ['✓', `${bdi('3')} رصاصات${EL} وحدة <span class="u">في الجبهة</span> هي اللي قتلاتو`],
      ['✗', 'غرق وهو حي؟ <b>الأرجح مات قبل ما يطيح في الماء</b>'],
    ].map(([a, b]) => [a, b.replace('${EL}', '…')]), 'chk')}
    <div class="eye"><span class="r">👁 والعين اليمنى؟</span><br>تقرير التشريح يذكر إصابة فيها${EL}<br>تفكروا القاتلة تاع كونان؟</div>
    <div class="note">والقصة تاع "ما يموتش"؟ الأرجح يوسوبوف زوّقها في مذكراتو</div>
    ${foot}</div>`,
 // 8 THE LETTER
 `<div class="photo faint" style="background-image:url(${IMG('portrait.jpg')});background-position:50% 30%"></div>${num(8)}<div class="stack">${tag}
    <div class="h1">رسالة قبل الموت؟</div>
    <div class="file"><div class="fh"><span>رسالة تُنسب لراسبوتين، للقيصر</span><span class="stamp">مشكوك فيها</span></div>
      <div class="lt">«إذا قتلوني ناس من الشعب${EL}<br>تحكموا روسيا قرون.<br><br>وإذا قتلوني <span class="ub">أقاربكم</span>${EL}<br>حتى واحد من ولادكم<br>ما يعيش أكثر من عامين»</div></div>
    <div class="note">ظهرت أول مرة في مذكرات سكرتيرو، في العشرينات${EL}<br>والمؤرخين يشكّو فيها</div>
    ${foot}</div>`,
 // 9 1918 — the same children
 `${num(9)}<div class="stack">${tag}
    <div class="h1">بعد عام ونص${EL}</div>
    <div class="date">${bdi('17')} جويلية ${bdi('1918')}</div>
    ${frame('children.jpg', 'نفس الصورة: ولاد القيصر الخمسة', 'tall mid', '50% 40%')}
    <div class="p">هاذو الولاد الخمسة، مع باباهم ويماهم${EL}<br><span class="u">تعدموا كامل</span> في قبو</div>
    <div class="note">وشكون قتل راسبوتين؟ يوسوبوف، راجل بنت أخت القيصر${EL}<br>ودميتري، ابن عمّ القيصر</div>
    ${foot}</div>`,
 // 10 EVEN THE BODY
 `<div class="photo faint" style="background-image:url(${IMG('portrait.jpg')});background-position:50% 30%"></div>${num(10)}<div class="stack">${tag}
    <div class="h1">وحتى الجثة${EL}</div>
    <div class="p">دفنوه${EL} وفي مارس ${bdi('1917')} الحكومة الجديدة أمرت:<br><b>يحفروا القبر، ويحرقوا الجثة في الليل</b></div>
    <div class="big">تقول الحكاية بلي الجثة <span class="u">قعدت</span> وسط النار${EL}</div>
    <div class="note">التفسير: الحرارة تشدّ عضلات الجسم${EL}<br>بصح الحكاية مازالت تتعاود حتى لليوم</div>
    ${foot}</div>`,
 // 11 QUESTION — the portrait
 `<div class="photo top" style="background-image:url(${IMG('portrait.jpg')});background-position:50% 18%"></div><div class="shade"></div>
  ${num(11)}<div class="stack">${tag}<div class="sp"></div>
    <div class="sub pre">قتلوه أقارب القيصر${EL}<br>وبعد عام ونص، العائلة كاملة ماتت</div>
    <div class="hook q">لعنة${EL} ولا صدفة؟</div>
    <div class="swipe">اكتب رأيك 👇</div></div>`,
 // 12 CTA
 `<div class="photo faint cl" style="background-image:url(${IMG('portrait.jpg')});background-position:50% 20%"></div><div class="stack cta">${tag}
    <div class="logo"><img src="${B('logo-full.png')}"></div>
    <div><div class="h1 c">تابعنا</div><div class="sub">باش ما يفوتكش اللغز الجاي 👁</div></div>
    <div class="pill">تابِع ${bdi('@claash.ai')}</div></div>`,
];

const css = (W, H) => {
  const ig = H === 1350;
  return `
@font-face{font-family:L;src:url(${B('fonts/Lalezar.ttf')})}
@font-face{font-family:C;font-weight:600;src:url(${B('fonts/Cairo600.ttf')})}
@font-face{font-family:C;font-weight:800;src:url(${B('fonts/Cairo800.ttf')})}
*{box-sizing:border-box;margin:0}
html,body{width:${W}px;height:${H}px;direction:rtl;overflow:hidden;font-family:C,sans-serif;color:${WHT};
  background:radial-gradient(ellipse at 50% 40%, #1a1a1a 0, ${BLK} 72%)}
body:after{content:"";position:absolute;inset:0;pointer-events:none;z-index:5;opacity:.14;mix-blend-mode:screen;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.photo{position:absolute;inset:0;background-size:cover;background-position:center;filter:grayscale(1) contrast(1.1)}
.photo.top{bottom:auto;height:${ig ? 74 : 70}%;-webkit-mask-image:linear-gradient(#000 55%,transparent)}
.photo.faint{opacity:.14;filter:grayscale(1) blur(1px)}.photo.cl{opacity:.28}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,10,.7) 0,rgba(10,10,10,0) 20%,rgba(10,10,10,0) 45%,rgba(10,10,10,.88) 70%,${BLK} 86%)}
.stack{position:absolute;inset:0;z-index:3;padding:${ig ? '52px 70px 44px' : '170px 80px 290px'};display:flex;flex-direction:column;align-items:center;justify-content:${ig ? 'space-between' : 'space-evenly'};text-align:center}
.sp{flex:1}
.num{position:absolute;z-index:4;top:${ig ? 28 : 100}px;left:60px;font:800 30px C;color:${GRY};direction:ltr}
.tag{font:800 28px C;color:${WHT};border:2px solid rgba(237,237,237,.55);padding:4px 26px 8px;border-radius:40px;letter-spacing:1px;background:rgba(0,0,0,.5)}
.h1{font:400 ${ig ? 78 : 92}px/1.15 L,C;color:#fff;text-shadow:0 6px 30px #000;text-wrap:balance}
.hook{font:400 ${ig ? 96 : 118}px/1.15 L,C;color:#fff;text-shadow:0 8px 40px #000;text-wrap:balance}
.kick{font:800 ${ig ? 34 : 42}px/1.45 C;color:${WHT};text-wrap:balance;max-width:900px}
.r{color:${RED};white-space:nowrap}
.u{white-space:nowrap;background:${WHT};color:${BLK};padding:0 14px 4px;border-radius:8px;text-shadow:none}
.ub{white-space:nowrap;background:#151515;color:#E6E4DF;padding:0 12px 4px;border-radius:6px}
.sub{font:800 ${ig ? 34 : 40}px/1.5 C;text-shadow:0 2px 12px #000;margin-top:10px}
.swipe{font:800 36px C;color:${BLK};background:${WHT};padding:10px 40px 14px;border-radius:40px;margin-top:20px}
.p{font:600 ${ig ? 36 : 44}px/1.55 C;text-wrap:balance}.p b{font-weight:800;color:#fff}
.note{font:600 ${ig ? 27 : 30}px/1.5 C;color:${GRY};text-wrap:balance}
.big{font:400 ${ig ? 62 : 76}px/1.35 L,C;color:#fff;text-wrap:balance;text-shadow:0 6px 30px #000}
.el{font-family:C;font-weight:800}
.frame{background:${WHT};padding:14px 14px 0;box-shadow:0 30px 80px rgba(0,0,0,.8);margin:0}
.fi{background-size:cover;filter:grayscale(1) contrast(1.05)}
.frame.keep .fi{filter:none}
.frame.hero{transform:rotate(-1.2deg)}.frame.hero .fi{width:${ig ? 880 : 920}px;height:${ig ? 400 : 660}px}
.hk{justify-content:space-evenly}
.frame.tall .fi{width:${ig ? 420 : 600}px;height:${ig ? 500 : 740}px}
.frame.mid .fi{width:${ig ? 380 : 540}px;height:${ig ? 440 : 660}px}
figcaption{font:600 ${ig ? 22 : 26}px/1 C;color:#555;text-align:right;padding:12px 4px 14px}
.vis svg{max-height:${ig ? 300 : 400}px;width:auto}
.lst{display:flex;flex-direction:column;gap:${ig ? 12 : 18}px;width:100%;text-align:right;font:600 ${ig ? 33 : 40}px/1.45 C}
.lst>div{display:flex;gap:20px;align-items:flex-start;background:rgba(255,255,255,.05);border-right:5px solid ${WHT};padding:14px 24px;border-radius:12px}
.lst p{margin:0;flex:1;text-wrap:balance}.lst .u{padding:0 10px 2px;line-height:1.25;display:inline-block}.lst{line-height:1.6}.lst b{font-weight:800;color:#fff}
.n{flex:none;display:inline-grid;place-items:center;width:${ig ? 50 : 58}px;height:${ig ? 50 : 58}px;border-radius:50%;background:${WHT};color:${BLK};font:800 ${ig ? 28 : 32}px/1 C;margin-top:2px}
.eye{font:800 ${ig ? 34 : 40}px/1.5 C;border:3px solid ${RED};border-radius:24px;padding:16px 40px 20px;background:rgba(214,30,30,.07);text-wrap:balance}
.eye .r{font:400 ${ig ? 52 : 60}px/1.3 L,C}
.file{background:#E6E4DF;color:#151515;width:${ig ? 840 : 900}px;border-radius:8px;padding:28px 44px 36px;text-align:right;box-shadow:0 20px 60px rgba(0,0,0,.7);transform:rotate(-1.5deg)}
.fh{display:flex;justify-content:space-between;align-items:center;gap:20px;font:800 ${ig ? 26 : 28}px C;color:#666;border-bottom:3px dashed #aaa;padding-bottom:12px}
.stamp{flex:none;color:#151515;border:5px solid #151515;border-radius:10px;padding:0 16px 4px;transform:rotate(-8deg);font:400 ${ig ? 36 : 40}px L,C;opacity:.8}
.lt{font:800 ${ig ? 38 : 44}px/1.55 C;margin-top:18px}
.date{font:400 ${ig ? 50 : 60}px/1 L,C;color:#fff;background:${RED};padding:10px 40px 18px;border-radius:14px}
.hook.q{font-size:${ig ? 100 : 120}px;line-height:1.25}
.pre{font:600 ${ig ? 34 : 40}px/1.6 C;margin:0 0 18px}
.foot{background:#FF6B1A;border-radius:22px;padding:6px 18px;line-height:0}.foot img{width:${ig ? 140 : 170}px}
.cta{justify-content:space-evenly}
.logo{background:#FF6B1A;border-radius:60px;padding:30px 50px;line-height:0}.logo img{width:${ig ? 380 : 500}px}
.c{text-align:center}
.pill{font:400 62px L,C;background:${WHT};color:${BLK};padding:6px 70px 16px;border-radius:70px}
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
      await pg.screenshot({ path: path.join(dir, `slide-${String(i + 1).padStart(2, '0')}.png`) }); fs.unlinkSync(f);
    }
  }
  await br.close();
})();
