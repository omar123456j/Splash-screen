// Dyatlov Pass (darija) — "وقت الرعب والغموض" dark series variant of the Claash AI identity (approved by user).
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const IMG = p => 'file://' + path.join(__dirname, 'img', p);
const NAVY = '#1B1B3A', ORANGE = '#FF6B1A', INK = '#07070D', TXT = '#ECEAF2';

// ---------- code-drawn visuals ----------
const EL = '<span class="el">…</span>';
const bdi = t => `<bdi dir="ltr">${t}</bdi>`;
const tl = rows => `<div class="tl">${rows.map(([d, t, hl]) => `<div class="tlr ${hl ? 'hl' : ''}"><span class="tld">${d}</span><i></i><span class="tlx">${t}</span></div>`).join('')}</div>`;
const person = (gone) => `<svg viewBox="0 0 80 110" width="78"><g fill="${gone ? 'none' : TXT}" stroke="${gone ? ORANGE : 'none'}" stroke-width="4" stroke-dasharray="${gone ? '7 6' : ''}" opacity="${gone ? 1 : .85}"><circle cx="40" cy="30" r="20"/><path d="M8 106 Q8 60 40 60 Q72 60 72 106Z"/></g></svg>`;
const people = `<div class="ppl">${[...Array(10)].map((_, i) => `<div class="pp ${i === 9 ? 'gone' : ''}">${person(i === 9)}${i === 9 ? '<span>يودين</span>' : ''}</div>`).join('')}</div>`;
const mountain = `<svg viewBox="0 0 900 430" width="900">
  <defs><radialGradient id="gl"><stop offset="0" stop-color="${ORANGE}" stop-opacity=".55"/><stop offset="1" stop-color="${ORANGE}" stop-opacity="0"/></radialGradient></defs>
  <path d="M0 430 L0 330 Q170 260 300 160 Q410 70 500 92 Q620 130 760 250 Q840 310 900 330 L900 430Z" fill="#161622" stroke="${TXT}" stroke-opacity=".45" stroke-width="3"/>
  <path d="M300 160 Q410 70 500 92 Q600 122 690 195 Q600 170 545 150 Q505 175 470 140 Q420 165 380 140 Q340 165 300 160Z" fill="${TXT}" opacity=".22"/>
  <circle cx="610" cy="186" r="70" fill="url(#gl)"/>
  <path d="M588 200 L610 166 L632 200Z" fill="${ORANGE}"/>
  <path d="M610 166 L610 200" stroke="${INK}" stroke-width="3"/>
  ${[...Array(26)].map((_, i) => `<circle cx="${(i * 137) % 900}" cy="${(i * 71) % 300}" r="${1 + (i % 3)}" fill="${TXT}" opacity=".35"/>`).join('')}
</svg>`;
const map = `<svg viewBox="0 0 900 560" width="900">
  <path d="M0 0 L900 0 L900 560 L0 560Z" fill="#11111b" stroke="${TXT}" stroke-opacity=".12" stroke-width="3"/>
  ${[...Array(9)].map((_, i) => `<path d="M${-40 + i * 40} ${40 + i * 62} Q 450 ${-10 + i * 62} 940 ${120 + i * 62}" fill="none" stroke="${TXT}" stroke-opacity=".07" stroke-width="2"/>`).join('')}
  <path d="M170 120 C 300 190, 330 300, 470 330 S 640 400, 690 410" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>
  <g transform="translate(170 120)"><path d="M-34 22 L0 -30 L34 22Z" fill="${ORANGE}"/><path d="M0 -30 L-4 22" stroke="${INK}" stroke-width="5"/></g>
  <g transform="translate(700 400)" fill="${TXT}"><path d="M0 -70 L-34 -10 L-14 -10 L-44 30 L-12 30 L-12 52 L12 52 L12 30 L44 30 L14 -10 L34 -10Z"/></g>
  <path d="M520 470 Q600 520 700 495 Q790 470 880 520" fill="none" stroke="${TXT}" stroke-opacity=".55" stroke-width="5" stroke-dasharray="14 10"/>
  <text x="170" y="185" fill="${ORANGE}" font-family="L,C" font-size="44" text-anchor="middle">الخيمة</text>
  <text x="700" y="312" fill="${TXT}" font-family="L,C" font-size="44" text-anchor="middle">شجرة الأرز</text>
  <text x="430" y="545" fill="${TXT}" fill-opacity=".75" font-family="L,C" font-size="40" text-anchor="middle">الوادي</text>
  <text x="430" y="238" fill="${TXT}" font-family="C" font-weight="800" font-size="34" text-anchor="middle" transform="rotate(18 430 238)">تقريباً 1.5 كم</text>
</svg>`;
const slab = `<svg viewBox="0 0 900 460" width="900">
  <defs><marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="${ORANGE}"/></marker></defs>
  <path d="M0 60 L380 216 L380 245 L500 245 L500 266 L900 430 L900 460 L0 460Z" fill="#161622"/>
  <path d="M0 60 L380 216 L380 245 L500 245 L500 266 L900 430" fill="none" stroke="${TXT}" stroke-width="4"/>
  <path d="M400 245 L440 196 L480 245Z" fill="${ORANGE}"/>
  <path d="M120 105 L350 200 L350 168 L120 73Z" fill="${TXT}" fill-opacity=".16" stroke="${ORANGE}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M230 58 L345 105" stroke="${ORANGE}" stroke-width="8" stroke-linecap="round" marker-end="url(#ar)"/>
  ${[0, 1, 2].map(i => `<path d="M${590 + i * 18} ${40 + i * 30} q35 -12 70 0 t70 0" fill="none" stroke="${TXT}" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>`).join('')}
  <text x="190" y="40" fill="${ORANGE}" font-family="L,C" font-size="46" text-anchor="middle">لوح ثلجي</text>
  <text x="690" y="165" fill="${TXT}" font-family="C" font-weight="800" font-size="32" text-anchor="middle">الريح تكدّس الثلج</text>
  <text x="300" y="345" fill="${TXT}" fill-opacity=".85" font-family="C" font-weight="800" font-size="32" text-anchor="middle">الحفرة اللي نصبوا فيها الخيمة</text>
  <path d="M380 312 L425 252" stroke="${TXT}" stroke-opacity=".6" stroke-width="3"/>
</svg>`;
const th = (e, t, d, ok) => `<div class="th ${ok ? 'ok' : ''}"><span class="em">${e}</span><div><div class="tt">${t}</div><div class="td">${d}</div></div><span class="mk">${ok ? '✔' : '؟'}</span></div>`;

// ---------- slides ----------
const tag = `<div class="tag">👁 وقت الرعب والغموض</div>`;
const foot = `<div class="foot"><img src="${B('logo-wordmark.png')}"></div>`;
const num = (i, t) => `<div class="num">${i} / ${t}</div>`;
const T = 12;
const slides = [
 // 1 HOOK
 `<div class="photo top" style="background-image:url(${IMG('tent.jpg')});background-position:64% 50%"></div><div class="shade"></div>
  <div class="stack">${tag}<div class="sp"></div>
    <div class="hook">9 شباب قطعوا خيمتهم <span class="o">من الداخل</span>${EL}</div>
    <div class="sub">وهربوا بلا صبابط، في برد تقريباً 30 تحت الصفر</div>
    <div class="swipe">زلّق إذا عندك القلب ←</div></div>`,
 // 2 STORY
 `<div class="photo faint" style="background-image:url(${IMG('tent.jpg')});background-position:30% 40%"></div>${num(2, T)}<div class="stack">${tag}
    <div class="h1">روسيا، شتاء ${bdi('1959')}</div>
    <div class="p">10 طلبة متمرّسين في التسلّق، يقودهم <b class="o">إيغور دياتلوف</b>،<br>رايحين لجبال الأورال الشمالية</div>
    ${tl([['جانفي 1959', '10 طلبة يبداو الرحلة'], ['28 جانفي', 'واحد منهم يمرض ويرجع'], ['ليلة 1 فيفري', 'ينصبوا الخيمة على الجبل', 1], ['أواخر فيفري', 'المنقذين يلقاو الخيمة… فارغة']])}
    ${foot}</div>`,
 // 3 SURVIVOR
 `${num(3, T)}<div class="stack">${tag}
    <div class="h1">الناجي الوحيد</div>
    ${people}
    <div class="p"><b class="o">يوري يودين</b> مرض في الطريق ورجع${EL}<br>الفريق كمّل بـ 9</div>
    <div class="note">عاش حتى ${bdi('2013')}… وما عرفش واش صرا لصحابو</div>
    ${foot}</div>`,
 // 4 MOUNTAIN
 `${num(4, T)}<div class="stack">${tag}
    <div class="h1">الليلة الأخيرة</div>
    <div class="vis">${mountain}</div>
    <div class="p">نصبوا الخيمة على منحدر جبل اسمو<br><b class="o">«خولات سياخل»</b></div>
    <div class="card"><span>بلغة سكان المنطقة يترجموه:</span><span class="big">الجبل الميت</span></div>
    ${foot}</div>`,
 // 5 FOUND (photo)
 `<div class="photo top" style="background-image:url(${IMG('steps.jpg')});background-position:47% 60%"></div><div class="shade"></div>
  ${num(5, T)}<div class="stack">${tag}<div class="sp"></div>
    <div class="h1 big">واش لقاو المنقذين؟</div>
    <div class="lst">
      <div><span>🔪</span><p>الخيمة مقطوعة <b class="o">من الداخل</b></p></div>
      <div><span>🥾</span><p>الصبابط والحوايج… خلّاوهم داخل</p></div>
      <div><span>👣</span><p>آثار رجلين، بالتقاشر ولا حفيانين، نازلة للغابة</p></div>
    </div></div>`,
 // 6 MAP
 `${num(6, T)}<div class="stack">${tag}
    <div class="h1">أول 5 جثث</div>
    <div class="vis map">${map}</div>
    <div class="p">لقاوهم بين الخيمة وشجرة أرز،<br><b class="o">بحوايج خفاف</b>${EL} ماتوا بالبرد 🥶</div>
    ${foot}</div>`,
 // 7 MAY FILE
 `<div class="photo faint" style="background-image:url(${IMG('steps.jpg')});background-position:80% 40%"></div>${num(7, T)}<div class="stack">${tag}
    <div class="h1">ماي ${bdi('1959')}: الأغرب</div>
    <div class="file"><div class="fh"><span>ملف القضية</span><span class="stamp">سرّي</span></div>
      <div class="fn">الـ 4 الباقيين: تحت الثلج في وادي</div>
      <ul><li>كسور في الراس والضلوع</li><li>بلا جروح من برّا… كيما حادث سيارة</li><li>بعضهم لابس حوايج صحابو</li><li>آثار إشعاع في بعض الحوايج ☢️</li></ul></div>
    <div class="note">وهنا بدات النظريات${EL}</div>
    ${foot}</div>`,
 // 8 THEORIES
 `${num(8, T)}<div class="stack">${tag}
    <div class="h1">الناس قالوا بزاف حوايج</div>
    <div class="ths">
      ${th('👽', 'كائنات فضائية', 'ما كان حتى دليل')}
      ${th('🦶', 'اليتي (الإنسان الثلجي)', 'خرافة')}
      ${th('☢️', 'تجربة سلاح سرّية', 'الإشعاع خلّى الناس تشكّ… بلا دليل')}
      ${th('🏔', 'انهيار ثلجي', 'الأقرب علمياً', 1)}
    </div>
    ${foot}</div>`,
 // 9 SCIENCE
 `${num(9, T)}<div class="stack">${tag}
    <div class="h1">واش يقول العلم؟</div>
    <div class="vis slab">${slab}</div>
    <div class="p">دراسة سويسرية في ${bdi('2021')}:<br>حفروا في المنحدر باش ينصبوا الخيمة، والريح كدّست الثلج فوقهم${EL}<br>حتى طاح عليهم <b class="o">«لوح ثلجي»</b></div>
    <div class="note">وحاكاو الإصابات ببيانات اختبارات حوادث السيارات 🚗</div>
    ${foot}</div>`,
 // 10 BUT
 `${num(10, T)}<div class="stack">${tag}
    <div class="h1">بصح${EL} اللغز مازال</div>
    <div class="quote">«ما ندّعيوش بلي حلّينا اللغز،<br>حتى واحد ما نجا باش يحكي»<span>يوهان غوم، صاحب الدراسة</span></div>
    <div class="lst q">
      <div><span>❓</span><p>علاش هربوا تقريباً 1.5 كم في الظلام؟</p></div>
      <div><span>❓</span><p>والإشعاع، منين جا؟</p></div>
      <div><span>❓</span><p>النيابة الروسية عاودت فتحت القضية في ${bdi('2019')} وقالت: انهيار ثلجي وبرد، بصح ما نشرتش البيانات</p></div>
    </div>
    ${foot}</div>`,
 // 11 QUESTION
 `<div class="photo top" style="background-image:url(${IMG('inside.jpg')});background-position:84% 50%"></div><div class="shade"></div>
  ${num(11, T)}<div class="stack">${tag}<div class="sp"></div>
    <div class="sub pre">العلم يقول: انهيار ثلجي.<br>بصح 9 متسلّقين متمرّسين هربوا <span class="o">بلا صبابط</span> للظلام${EL}</div>
    <div class="hook q">لو كنت داخل هاد الخيمة${EL} واش اللي يخلّيك تقطعها وتهرب؟</div>
    <div class="swipe">اكتب نظريتك 👇</div></div>`,
 // 12 CTA
 `<div class="photo faint cl" style="background-image:url(${'file://' + path.join(__dirname, '../deja-vu/img/cloak.jpg')})"></div><div class="stack cta">${tag}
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

.tl{display:flex;flex-direction:column;gap:${ig ? 14 : 22}px;width:${ig ? 820 : 880}px}
.tlr{display:flex;align-items:center;gap:22px;text-align:right;font:600 ${ig ? 34 : 38}px/1.3 C;opacity:.8}
.tlr i{flex:none;width:26px;height:26px;border-radius:50%;border:4px solid ${TXT};order:2}
.tld{order:1;min-width:${ig ? 250 : 270}px;font:400 ${ig ? 42 : 46}px/1.1 L,C;color:${TXT}}
.tlx{order:3;flex:1}
.tlr.hl{opacity:1}.tlr.hl i{background:${ORANGE};border-color:${ORANGE};box-shadow:0 0 24px ${ORANGE}}.tlr.hl .tld,.tlr.hl .tlx{color:${ORANGE};font-weight:800}
.ppl{display:grid;grid-template-columns:repeat(5,90px);gap:${ig ? 20 : 34}px 40px;direction:ltr}
.pp{display:flex;flex-direction:column;align-items:center}.pp span{font:800 26px C;color:${ORANGE};margin-top:2px}
.vis.map svg,.vis.slab svg{max-height:${ig ? 420 : 560}px;filter:none}
.h1.big{font-size:${ig ? 96 : 110}px}
.lst{display:flex;flex-direction:column;gap:${ig ? 12 : 18}px;width:100%;text-align:right;font:600 ${ig ? 38 : 42}px/1.45 C}
.lst div{display:flex;gap:18px;align-items:flex-start;background:rgba(7,7,13,.55);border-right:5px solid ${ORANGE};padding:10px 24px;border-radius:14px}
.lst span{flex:none}.lst p{margin:0;flex:1}
.lst.q{font-size:${ig ? 32 : 36}px}
.th .em{font-size:${ig ? 64 : 76}px;line-height:1;flex:none}
.th>div{flex:1}.th .mk{font:400 70px L,C;opacity:.5;flex:none}
.th .tt{font-size:${ig ? 48 : 54}px}.th .td{font-size:${ig ? 30 : 32}px}
.th.ok{border-color:${ORANGE};background:rgba(255,107,26,.1);box-shadow:0 0 50px rgba(255,107,26,.2)}.th.ok .mk,.th.ok .tt{color:${ORANGE};opacity:1}
.quote{font:400 ${ig ? 54 : 62}px/1.35 L,C;border:3px solid rgba(236,234,242,.25);border-radius:30px;padding:24px 40px 20px;background:rgba(255,255,255,.03);text-wrap:balance}
.quote span{display:block;font:800 30px C;color:${ORANGE};margin-top:10px}
.card{flex-direction:column;gap:0}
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
