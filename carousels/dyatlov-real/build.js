// Dyatlov Pass — "وقت الرعب والغموض", documentary variant: black & white, real archive photos.
// Only colour: the Claash logo on its native orange (brand rule) + the red already in the memorial photo.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const IMG = p => 'file://' + path.join(__dirname, 'img', p);
const BLK = '#0A0A0A', WHT = '#EDEDED', GRY = '#9A9A9A';
const EL = '<span class="el">…</span>';
const bdi = t => `<bdi dir="ltr">${t}</bdi>`;

// ---------- monochrome diagrams ----------
const mountain = `<svg viewBox="0 0 900 430" width="900">
  <defs><radialGradient id="gl"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <path d="M0 430 L0 330 Q170 260 300 160 Q410 70 500 92 Q620 130 760 250 Q840 310 900 330 L900 430Z" fill="#151515" stroke="${WHT}" stroke-opacity=".5" stroke-width="3"/>
  <path d="M300 160 Q410 70 500 92 Q600 122 690 195 Q600 170 545 150 Q505 175 470 140 Q420 165 380 140 Q340 165 300 160Z" fill="${WHT}" opacity=".25"/>
  <circle cx="610" cy="186" r="70" fill="url(#gl)"/>
  <path d="M588 200 L610 166 L632 200Z" fill="#fff"/>
  ${[...Array(26)].map((_, i) => `<circle cx="${(i * 137) % 900}" cy="${(i * 71) % 300}" r="${1 + (i % 3)}" fill="${WHT}" opacity=".35"/>`).join('')}
</svg>`;
const slab = `<svg viewBox="0 0 900 460" width="900">
  <defs><marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#fff"/></marker></defs>
  <path d="M0 60 L380 216 L380 245 L500 245 L500 266 L900 430 L900 460 L0 460Z" fill="#151515"/>
  <path d="M0 60 L380 216 L380 245 L500 245 L500 266 L900 430" fill="none" stroke="${WHT}" stroke-width="4"/>
  <path d="M400 245 L440 196 L480 245Z" fill="#fff"/>
  <path d="M120 105 L350 200 L350 168 L120 73Z" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  <path d="M230 58 L345 105" stroke="#fff" stroke-width="8" stroke-linecap="round" marker-end="url(#ar)"/>
  ${[0, 1, 2].map(i => `<path d="M${590 + i * 18} ${40 + i * 30} q35 -12 70 0 t70 0" fill="none" stroke="${WHT}" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>`).join('')}
  <text x="190" y="40" fill="#fff" font-family="L,C" font-size="46" text-anchor="middle">لوح ثلجي</text>
  <text x="690" y="165" fill="${WHT}" font-family="C" font-weight="800" font-size="32" text-anchor="middle">الريح تكدّس الثلج</text>
  <text x="300" y="345" fill="${WHT}" fill-opacity=".85" font-family="C" font-weight="800" font-size="32" text-anchor="middle">الحفرة اللي نصبوا فيها الخيمة</text>
  <path d="M380 312 L425 252" stroke="${WHT}" stroke-opacity=".6" stroke-width="3"/>
</svg>`;
const frame = (img, cap, cls = '', pos = '50% 50%') =>
  `<figure class="frame ${cls}"><div class="fi" style="background-image:url(${IMG(img)});background-position:${pos}"></div><figcaption>${cap}</figcaption></figure>`;
const lst = (rows, cls = '') => `<div class="lst ${cls}">${rows.map(([i, t]) => `<div><span>${i}</span><p>${t}</p></div>`).join('')}</div>`;

// ---------- slides ----------
const tag = `<div class="tag">👁 وقت الرعب والغموض</div>`;
const foot = `<div class="foot"><img src="${B('logo-wordmark.png')}"></div>`;
const T = 12;
const num = i => `<div class="num">${i} / ${T}</div>`;
const slides = [
 // 1 HOOK — real search-party photo, framed like an archive print
 `<div class="photo faint" style="background-image:url(${IMG('tent.jpg')});background-position:70% 60%"></div>
  <div class="stack hk">${tag}
    <div class="hook">9 شباب قطعوا خيمتهم <span class="u">من الداخل</span>${EL}</div>
    ${frame('tent.jpg', '📷 صورة حقيقية: المنقذين قدّام الخيمة، 1959', 'hero', '78% 85%')}
    <div class="sub">وهربوا بلا صبابط، في برد تقريباً 30 تحت الصفر</div>
    <div class="swipe">زلّق إذا عندك القلب ←</div></div>`,
 // 2 WHO
 `${num(2)}<div class="stack">${tag}
    <div class="h1">روسيا، شتاء ${bdi('1959')}</div>
    ${frame('group.jpg', 'من الكاميرات تاعهم: ليودميلا، رستم، ألكسندر، زينة', 'tall')}
    <div class="p">10 طلبة متمرّسين في التسلّق،<br>يقودهم <span class="u">إيغور دياتلوف</span>،<br>رايحين لجبال الأورال الشمالية</div>
    ${foot}</div>`,
 // 3 SURVIVOR
 `${num(3)}<div class="stack">${tag}
    <div class="h1">الناجي الوحيد</div>
    ${frame('ski.jpg', 'من الصور اللي لقاوها في كاميراتهم', 'wide')}
    <div class="p">في 28 جانفي، <span class="u">يوري يودين</span> مرض ورجع${EL}<br>الفريق كمّل بـ 9</div>
    <div class="note">عاش حتى ${bdi('2013')}… وما عرفش واش صرا لصحابو</div>
    ${foot}</div>`,
 // 4 MOUNTAIN
 `<div class="photo faint" style="background-image:url(${IMG('tent.jpg')});background-position:60% 0%"></div>${num(4)}<div class="stack">${tag}
    <div class="h1">الليلة الأخيرة</div>
    <div class="vis">${mountain}</div>
    <div class="p">نصبوا الخيمة على منحدر جبل اسمو<br><b>«خولات سياخل»</b></div>
    <div class="card"><span>بلغة سكان المنطقة يترجموه:</span><span class="big">الجبل الميت</span></div>
    ${foot}</div>`,
 // 5 FOUND
 `${num(5)}<div class="stack">${tag}
    <div class="h1">واش لقاو المنقذين؟</div>
    ${frame('tent.jpg', 'المنقذين قدّام الخيمة، فيفري 1959', 'wide')}
    ${lst([['🔪', 'الخيمة مقطوعة <span class="u">من الداخل</span>'], ['🥾', 'الصبابط والحوايج… خلّاوهم داخل'], ['👣', 'آثار رجلين، بالتقاشر ولا حفيانين، نازلة للغابة']])}
    ${foot}</div>`,
 // 6 FIRST 5
 `${num(6)}<div class="stack">${tag}
    <div class="h1">أول 5 جثث</div>
    ${frame('memorial.jpg', 'صورة حديثة: رسومات في الثلج وصور الضحايا', 'tall memo')}
    <div class="p">لقاوهم بين الخيمة وشجرة أرز، تقريباً 1.5 كم بعيد،<br><span class="u">بحوايج خفاف</span>${EL} ماتوا بالبرد 🥶</div>
    ${foot}</div>`,
 // 7 MAY FILE
 `<div class="photo faint" style="background-image:url(${IMG('ski.jpg')});background-position:50% 50%"></div>${num(7)}<div class="stack">${tag}
    <div class="h1">ماي ${bdi('1959')}: الأغرب</div>
    <div class="file"><div class="fh"><span>ملف القضية</span><span class="stamp">سرّي</span></div>
      <div class="fn">الـ 4 الباقيين: تحت الثلج في وادي</div>
      <ul><li>كسور في الراس والضلوع</li><li>بلا جروح من برّا… كيما حادث سيارة</li><li>بعضهم لابس حوايج صحابو</li><li>آثار إشعاع في بعض الحوايج ☢️</li></ul></div>
    <div class="note">وهنا بدات النظريات${EL}</div>
    ${foot}</div>`,
 // 8 YETI PHOTO + THEORIES
 `<div class="photo top" style="background-image:url(${IMG('yeti.jpg')});background-position:50% 30%"></div><div class="shade"></div>
  ${num(8)}<div class="stack">${tag}<div class="sp"></div>
    <div class="h1">شكون هذا؟</div>
    <div class="p">صورة لقاوها في وحدة من الكاميرات${EL}<br>بزاف قالوا: <span class="u">الإنسان الثلجي</span>!<br>والأرجح: واحد من الفريق</div>
    <div class="note">ونظريات أخرى: كائنات فضائية، تجربة سلاح سرّية${EL} وحتى وحدة ما عندها دليل</div></div>`,
 // 9 SCIENCE
 `${num(9)}<div class="stack">${tag}
    <div class="h1">واش يقول العلم؟</div>
    <div class="vis slab">${slab}</div>
    <div class="p">دراسة سويسرية في ${bdi('2021')}:<br>حفروا في المنحدر باش ينصبوا الخيمة، والريح كدّست الثلج فوقهم${EL}<br>حتى طاح عليهم <span class="u">«لوح ثلجي»</span></div>
    <div class="note">وحاكاو الإصابات ببيانات اختبارات حوادث السيارات 🚗</div>
    ${foot}</div>`,
 // 10 BUT
 `${num(10)}<div class="stack">${tag}
    <div class="h1">بصح${EL} اللغز مازال</div>
    <div class="quote">«ما ندّعيوش بلي حلّينا اللغز،<br>حتى واحد ما نجا باش يحكي»<span>يوهان غوم، صاحب الدراسة</span></div>
    ${lst([['❓', 'علاش هربوا تقريباً 1.5 كم في الظلام؟'], ['❓', 'والإشعاع، منين جا؟'], ['❓', `النيابة الروسية عاودت فتحت القضية في ${bdi('2019')} وقالت: انهيار ثلجي وبرد، بصح ما نشرتش البيانات`]], 'q')}
    ${foot}</div>`,
 // 11 QUESTION — the hikers walking into the white
 `<div class="photo top" style="background-image:url(${IMG('ski.jpg')});background-position:40% 50%"></div><div class="shade"></div>
  ${num(11)}<div class="stack">${tag}<div class="sp"></div>
    <div class="sub pre">العلم يقول: انهيار ثلجي.<br>بصح 9 متسلّقين متمرّسين هربوا <span class="u">بلا صبابط</span> للظلام${EL}</div>
    <div class="hook q">لو كنت معاهم في الخيمة${EL} واش اللي يخلّيك تقطعها وتهرب؟</div>
    <div class="swipe">اكتب نظريتك 👇</div></div>`,
 // 12 CTA
 `<div class="photo faint cl" style="background-image:url(${IMG('tent.jpg')});background-position:70% 60%"></div><div class="stack cta">${tag}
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
.photo.faint{opacity:.16;filter:grayscale(1) blur(1px)}.photo.cl{opacity:.3}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,10,.7) 0,rgba(10,10,10,0) 20%,rgba(10,10,10,0) 45%,rgba(10,10,10,.88) 70%,${BLK} 86%)}
.stack{position:absolute;inset:0;z-index:3;padding:${ig ? '52px 70px 44px' : '170px 80px 290px'};display:flex;flex-direction:column;align-items:center;justify-content:${ig ? 'space-between' : 'space-evenly'};text-align:center}
.sp{flex:1}
.num{position:absolute;z-index:4;top:${ig ? 28 : 100}px;left:60px;font:800 30px C;color:${GRY};direction:ltr}
.tag{font:800 28px C;color:${WHT};border:2px solid rgba(237,237,237,.55);padding:4px 26px 8px;border-radius:40px;letter-spacing:1px;background:rgba(0,0,0,.5)}
.h1{font:400 ${ig ? 80 : 92}px/1.15 L,C;color:#fff;text-shadow:0 6px 30px #000;text-wrap:balance}
.hook{font:400 ${ig ? 118 : 134}px/1.12 L,C;color:#fff;text-shadow:0 8px 40px #000;text-wrap:balance}
.u{white-space:nowrap;background:${WHT};color:${BLK};padding:0 14px 4px;border-radius:8px;text-shadow:none;-webkit-box-decoration-break:clone}
.sub{font:800 40px/1.5 C;text-shadow:0 2px 12px #000;margin-top:14px}
.swipe{font:800 36px C;color:${BLK};background:${WHT};padding:10px 40px 14px;border-radius:40px;margin-top:26px}
.credit{font:600 24px C;color:${GRY};margin-top:18px}
.p{font:600 ${ig ? 38 : 44}px/1.55 C;text-wrap:balance}.p b{font-weight:800;color:#fff}
.note{font:600 ${ig ? 28 : 30}px/1.5 C;color:${GRY};text-wrap:balance}
.el{font-family:C;font-weight:800}
.frame{background:${WHT};padding:14px 14px 0;box-shadow:0 30px 80px rgba(0,0,0,.8);margin:0}
.fi{background-size:cover;filter:grayscale(1) contrast(1.05)}
.frame.wide .fi{width:${ig ? 860 : 900}px;height:${ig ? 420 : 500}px}
.frame.hero{transform:rotate(-1.2deg)}.frame.hero .fi{width:${ig ? 880 : 920}px;height:${ig ? 470 : 720}px;background-size:auto 165%}
.hk{justify-content:space-evenly}
.frame.tall .fi{width:${ig ? 430 : 600}px;height:${ig ? 520 : 740}px}
.frame.memo .fi{filter:none}
figcaption{font:600 ${ig ? 22 : 26}px/1 C;color:#555;text-align:right;padding:12px 4px 14px}
.vis svg{max-height:${ig ? 360 : 460}px;width:auto}
.card{display:flex;flex-direction:column;align-items:center;border:2px solid rgba(237,237,237,.5);border-radius:24px;padding:14px 46px;font:800 34px C;background:rgba(255,255,255,.04)}
.card .big{font:400 72px L,C;color:#fff}
.lst{display:flex;flex-direction:column;gap:${ig ? 10 : 16}px;width:100%;text-align:right;font:600 ${ig ? 34 : 40}px/1.45 C}
.lst div{display:flex;gap:18px;align-items:flex-start;background:rgba(255,255,255,.05);border-right:5px solid ${WHT};padding:10px 24px;border-radius:12px}
.lst span{flex:none}.lst p{margin:0;flex:1}
.lst.q{font-size:${ig ? 30 : 36}px}
.file{background:#E6E4DF;color:#151515;width:${ig ? 820 : 880}px;border-radius:8px;padding:30px 44px 34px;text-align:right;box-shadow:0 20px 60px rgba(0,0,0,.7);transform:rotate(-1.5deg)}
.fh{display:flex;justify-content:space-between;align-items:center;font:800 30px C;color:#666;border-bottom:3px dashed #aaa;padding-bottom:10px}
.stamp{color:#151515;border:5px solid #151515;border-radius:10px;padding:0 18px 4px;transform:rotate(-8deg);font:400 40px L,C;opacity:.8}
.fn{font:400 ${ig ? 60 : 68}px/1.2 L,C;margin-top:16px}
.file ul{margin:14px 0 0;padding-right:36px;font:600 ${ig ? 32 : 36}px/1.65 C}
.quote{font:400 ${ig ? 52 : 60}px/1.35 L,C;border:2px solid rgba(237,237,237,.35);border-radius:28px;padding:24px 40px 20px;background:rgba(255,255,255,.03);text-wrap:balance}
.quote span{display:block;font:800 28px C;color:${GRY};margin-top:10px}
.hook.q{font-size:${ig ? 72 : 84}px;line-height:1.3}
.pre{font:600 ${ig ? 32 : 36}px/1.6 C;margin:0 0 18px}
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
