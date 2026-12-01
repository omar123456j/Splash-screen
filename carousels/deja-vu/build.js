// "وقت الرعب والغموض" — dark series variant of the Claash AI identity (approved by user).
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const IMG = p => 'file://' + path.join(__dirname, 'img', p);
const NAVY = '#1B1B3A', ORANGE = '#FF6B1A', INK = '#07070D', TXT = '#ECEAF2';

// ---------- code-drawn visuals ----------
const eye = `<svg viewBox="0 0 600 340" width="640">
  <defs><radialGradient id="ir" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000"/><stop offset=".35" stop-color="#2a0e02"/><stop offset=".8" stop-color="${ORANGE}"/><stop offset="1" stop-color="#7a2a00"/></radialGradient></defs>
  <g opacity=".22" transform="translate(26 -10)"><path d="M20 170 Q300 -40 580 170 Q300 380 20 170Z" fill="none" stroke="${TXT}" stroke-width="5"/><circle cx="300" cy="170" r="92" fill="none" stroke="${ORANGE}" stroke-width="5"/></g>
  <path d="M20 170 Q300 -40 580 170 Q300 380 20 170Z" fill="#d9d4cf"/>
  <g stroke="#9b2b1a" stroke-width="2" fill="none" opacity=".6"><path d="M40 168 q60 -10 110 6 q20 6 40 -4"/><path d="M560 172 q-60 12 -110 -4 q-24 -8 -46 6"/><path d="M90 120 q40 20 70 18"/><path d="M520 222 q-50 -16 -80 -10"/></g>
  <circle cx="300" cy="170" r="98" fill="url(#ir)"/><circle cx="300" cy="170" r="40" fill="#000"/><circle cx="326" cy="140" r="14" fill="#fff" opacity=".85"/>
  <path d="M20 170 Q300 -40 580 170 Q300 380 20 170Z" fill="none" stroke="${INK}" stroke-width="14"/></svg>`;

const brain = `<svg viewBox="0 0 620 440" width="600">
  <path d="M120 250 C60 240 40 170 90 130 C100 70 170 40 230 60 C270 20 360 20 400 55 C460 40 530 80 535 140 C585 170 580 250 520 270 C500 300 450 300 420 290 L300 300 C260 330 190 320 170 290 C140 290 125 275 120 250Z" fill="#1c1c2e" stroke="${TXT}" stroke-opacity=".5" stroke-width="4"/>
  <g fill="none" stroke="${TXT}" stroke-opacity=".28" stroke-width="5" stroke-linecap="round"><path d="M180 90 q30 40 0 80"/><path d="M260 70 q-20 50 20 90 q30 30 0 70"/><path d="M350 60 q30 50 -10 100"/><path d="M430 80 q-20 40 20 80"/><path d="M500 150 q-40 20 -20 60"/><path d="M110 170 q40 0 60 30"/></g>
  <path d="M170 290 C190 320 260 330 300 300 L420 290 C430 250 390 225 330 228 C270 228 200 240 170 290Z" fill="${ORANGE}" opacity=".95"/>
  <path d="M170 290 C190 320 260 330 300 300 L420 290 C430 250 390 225 330 228 C270 228 200 240 170 290Z" fill="none" stroke="${ORANGE}" stroke-width="14" opacity=".25"/>
  <path d="M440 292 C470 300 520 300 530 330 C535 370 470 380 440 360 Z" fill="#14141f" stroke="${TXT}" stroke-opacity=".4" stroke-width="4"/>
  <path d="M400 300 L410 410" stroke="${TXT}" stroke-opacity=".4" stroke-width="22" stroke-linecap="round"/></svg>`;

const figure = (x, o) => `<g transform="translate(${x} 0)" opacity="${o}"><rect x="40" y="20" width="220" height="400" rx="6" fill="none" stroke="${TXT}" stroke-width="6"/><rect x="52" y="32" width="196" height="376" fill="${o > .9 ? '#0e0e18' : 'none'}"/>
  <g fill="${o > .9 ? '#000' : TXT}"><circle cx="150" cy="150" r="30"/><path d="M95 410 L100 250 Q102 200 150 196 Q198 200 200 250 L205 410Z"/></g>
  ${o > .9 ? `<circle cx="141" cy="148" r="4" fill="${ORANGE}"/><circle cx="160" cy="148" r="4" fill="${ORANGE}"/>` : ''}</g>`;
const doors = `<svg viewBox="0 0 520 440" width="560">${figure(160, .14)}${figure(100, .3)}${figure(40, 1)}
  <g stroke="${ORANGE}" stroke-width="3" opacity=".7"><path d="M0 120 h520"/><path d="M0 300 h180"/><path d="M300 330 h220"/></g></svg>`;

const icMulti = `<svg viewBox="0 0 120 120" width="130"><g fill="none" stroke="${ORANGE}" stroke-width="6"><circle cx="45" cy="60" r="32"/><circle cx="75" cy="60" r="32" opacity=".6"/><circle cx="60" cy="40" r="32" opacity=".35"/></g></svg>`;
const icTime = `<svg viewBox="0 0 120 120" width="130"><g fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linejoin="round"><path d="M30 12 h60 M30 108 h60 M36 12 q0 34 24 48 q-24 14 -24 48 M84 12 q0 34 -24 48 q24 14 24 48"/></g><path d="M46 100 q14 -18 28 0z" fill="${ORANGE}"/></svg>`;
const icGlitch = `<svg viewBox="0 0 120 120" width="130">${[...Array(36)].map((_, i) => { const x = (i % 6) * 18 + 8, y = Math.floor(i / 6) * 18 + 8, on = [1, 4, 7, 9, 14, 15, 20, 22, 27, 29, 31, 34].includes(i); return `<rect x="${x + (on && i % 3 === 0 ? 6 : 0)}" y="${y}" width="14" height="14" fill="${on ? ORANGE : TXT}" opacity="${on ? 1 : .18}"/>`; }).join('')}</svg>`;


// ---------- code-drawn cinematic scenes (hook + question) ----------
const fig = (cx, by, h, fill, op) => { const r = h * .085; return `<g fill="${fill}" opacity="${op}"><circle cx="${cx}" cy="${by - h + r}" r="${r}"/><path d="M${cx - h * .17} ${by} L${cx - h * .15} ${by - h * .62} Q${cx - h * .14} ${by - h * .8} ${cx} ${by - h * .8} Q${cx + h * .14} ${by - h * .8} ${cx + h * .15} ${by - h * .62} L${cx + h * .17} ${by}Z"/></g>`; };
const hallway = `<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
 <defs>
  <linearGradient id="wl" x1="0" x2="1"><stop offset="0" stop-color="#050509"/><stop offset="1" stop-color="#262335"/></linearGradient>
  <linearGradient id="wr" x1="1" x2="0"><stop offset="0" stop-color="#050509"/><stop offset="1" stop-color="#262335"/></linearGradient>
  <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#030306"/><stop offset="1" stop-color="#2b2433"/></linearGradient>
  <linearGradient id="ce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020204"/><stop offset="1" stop-color="#1d1b28"/></linearGradient>
  <radialGradient id="dg" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="#ffb070"/><stop offset=".35" stop-color="${ORANGE}"/><stop offset="1" stop-color="${ORANGE}" stop-opacity="0"/></radialGradient>
  <radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8eaff" stop-opacity=".55"/><stop offset="1" stop-color="#e8eaff" stop-opacity="0"/></radialGradient>
  <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient>
  <filter id="bl"><feGaussianBlur stdDeviation="6"/></filter><filter id="bl2"><feGaussianBlur stdDeviation="30"/></filter>
 </defs>
 <rect width="1080" height="1920" fill="#08080c"/>
 <polygon points="0,0 1080,0 660,780 420,780" fill="url(#ce)"/>
 <polygon points="0,0 420,780 420,1120 0,1920" fill="url(#wl)"/>
 <polygon points="1080,0 660,780 660,1120 1080,1920" fill="url(#wr)"/>
 <polygon points="0,1920 1080,1920 660,1120 420,1120" fill="url(#fl)"/>
 <g stroke="#3a3548" stroke-width="3" opacity=".5">${[0.18, 0.4, 0.62].map(t => { const x = 420 * t, y1 = 780 * t, y2 = 1120 + (1920 - 1120) * (1 - t); return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${1920 - (1920 - 1120) * t}"/><line x1="${1080 - x}" y1="${y1}" x2="${1080 - x}" y2="${1920 - (1920 - 1120) * t}"/>`; }).join('')}</g>
 <g stroke="#2a2533" stroke-width="2" opacity=".6">${[-300, -150, 0, 150, 300].map(d => `<line x1="${540 + d * .4}" y1="1120" x2="${540 + d * 3.2}" y2="1920"/>`).join('')}</g>
 <rect x="420" y="780" width="240" height="340" fill="#16131d"/>
 <ellipse cx="540" cy="990" rx="260" ry="300" fill="url(#dg)" opacity=".55" filter="url(#bl2)"/>
 <rect x="478" y="850" width="124" height="270" fill="#ffb070"/><rect x="478" y="850" width="124" height="270" fill="url(#dg)"/>
 <polygon points="478,850 530,862 530,1110 478,1120" fill="#120f16"/>
 <polygon points="478,1120 602,1120 760,1920 330,1920" fill="${ORANGE}" opacity=".08"/>
 ${fig(574, 1120, 210, '#000', .35).replace('<g', '<g filter="url(#bl)" transform="translate(16 0)"')}
 ${fig(562, 1120, 210, '#000', 1)}
 <ellipse cx="540" cy="330" rx="330" ry="210" fill="url(#lamp)"/><rect x="490" y="300" width="100" height="16" rx="8" fill="#dfe3ff" opacity=".7"/>
 <rect width="1080" height="1920" fill="url(#vig)"/>
</svg>`;
const mirrorRoom = `<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
 <defs>
  <linearGradient id="mw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a3c"/><stop offset="1" stop-color="#0b0b12"/></linearGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfd6ff" stop-opacity=".22"/><stop offset="1" stop-color="#cfd6ff" stop-opacity="0"/></linearGradient>
  <radialGradient id="vg2" cx=".5" cy=".5" r=".75"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></radialGradient>
  <radialGradient id="og" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${ORANGE}" stop-opacity=".5"/><stop offset="1" stop-color="${ORANGE}" stop-opacity="0"/></radialGradient>
  <filter id="b3"><feGaussianBlur stdDeviation="4"/></filter><filter id="b4"><feGaussianBlur stdDeviation="14"/></filter>
 </defs>
 <rect width="1080" height="1920" fill="#0a0a10"/>
 <rect y="1350" width="1080" height="570" fill="#06060a"/><line x1="0" y1="1350" x2="1080" y2="1350" stroke="#24222e" stroke-width="4"/>
 <polygon points="40,0 300,0 900,1350 520,1350" fill="url(#beam)"/>
 <g transform="translate(250 560)"><circle r="150" fill="#14131c" stroke="#5b5468" stroke-width="12"/>
  ${[...Array(12)].map((_, i) => `<line x1="0" y1="-122" x2="0" y2="-100" stroke="#a9a3b8" stroke-width="7" transform="rotate(${i * 30})"/>`).join('')}
  <g filter="url(#b3)" stroke="#e8e4f0" stroke-linecap="round">${[0, 40, 80, 120, 160, 200, 240].map((a, i) => `<line x1="0" y1="0" x2="0" y2="-95" stroke-width="8" opacity="${.15 + i * .1}" transform="rotate(${a})"/>`).join('')}</g>
  <line x1="0" y1="0" x2="0" y2="-95" stroke="#fff" stroke-width="8" stroke-linecap="round" transform="rotate(250)"/><circle r="12" fill="${ORANGE}"/>
  <line x1="0" y1="150" x2="0" y2="330" stroke="#5b5468" stroke-width="6"/><circle cy="350" r="34" fill="#5b5468"/></g>
 <g transform="translate(560 520)">
  <rect width="380" height="830" rx="190" fill="#3d3424" stroke="#6b5a3a" stroke-width="18"/>
  <rect x="26" y="26" width="328" height="778" rx="164" fill="url(#mw)"/>
  <ellipse cx="190" cy="560" rx="170" ry="260" fill="url(#og)"/>
  <g filter="url(#b3)">${fig(190, 790, 420, '#000', .95)}</g>
  <circle cx="176" cy="438" r="6" fill="${ORANGE}"/><circle cx="204" cy="438" r="6" fill="${ORANGE}"/>
  <path d="M60 120 L330 680" stroke="#fff" stroke-width="10" opacity=".06"/>
 </g>
 <ellipse cx="750" cy="1365" rx="240" ry="26" fill="#000" opacity=".8" filter="url(#b4)"/>
 <rect width="1080" height="1920" fill="url(#vg2)"/>
</svg>`;

// ---------- slides ----------
const tag = `<div class="tag">👁 وقت الرعب والغموض</div>`;
const foot = `<div class="foot"><img src="${B('logo-wordmark.png')}"></div>`;
const num = (i, t) => `<div class="num">${i} / ${t}</div>`;
const T = 7;
const theory = (ic, t, d) => `<div class="th">${ic}<div><div class="tt">${t}</div><div class="td">${d}</div></div></div>`;
const slides = [
 // 1 HOOK (photo)
 `<div class="photo top" style="background-image:url(${IMG('girls.jpg')});background-position:58% 40%"></div><div class="shade"></div>
  <div class="stack">${tag}<div class="sp"></div>
    <div class="hook">هل عشتَ هذه<br>اللحظة <span class="o">من قبل؟</span></div>
    <div class="sub">الديجا فو: الظاهرة التي لم يحسمها العلم بعد</div>
    <div class="swipe">اسحب إن كنت تجرؤ ←</div></div>`,
 // 2 WHAT
 `<div class="photo faint" style="background-image:url(${IMG('grave.jpg')})"></div>${num(2, T)}<div class="stack">${tag}
    <div class="h1">ما هي الديجا فو؟</div>
    <div class="vis">${eye}</div>
    <div class="p">كلمة فرنسية تعني <b class="o">«سبق أن رأيت»</b><br>شعور مفاجئ بأنك عشت اللحظة نفسها من قبل<br>بكل تفاصيلها… ثم يختفي خلال ثوانٍ</div>
    <div class="card"><span class="big">2 من كل 3</span><span>أشخاص تقريباً مرّوا بها</span></div>
    ${foot}</div>`,
 // 3 SCIENCE 1
 `${num(3, T)}<div class="stack">${tag}
    <div class="h1">هل يخدعك دماغك؟</div>
    <div class="vis">${brain}</div>
    <div class="p"><b class="o">الفص الصدغي</b> يمنحك الإحساس بأن الشيء «مألوف»<br>إذا أطلق هذه الإشارة بالخطأ<br>تشعر أنك تتذكر لحظة تعيشها لأول مرة</div>
    <div class="note">ولهذا يشعر بها بعض مرضى صرع الفص الصدغي قبل النوبة</div>
    ${foot}</div>`,
 // 4 SCIENCE 2
 `${num(4, T)}<div class="stack">${tag}
    <div class="h1">أم أنه يفحص ذاكرتك؟</div>
    <div class="vis">${doors}</div>
    <div class="p">دراسة في جامعة سانت أندروز <bdi dir="ltr">(2016)</bdi> تقترح<br>أن الدماغ <b class="o">يكتشف خطأً في ذاكرته</b> ويصححه<br>فتشعر بتلك اللحظة الغريبة</div>
    <div class="note">وهي أكثر شيوعاً من 15 إلى 25 سنة، وتقلّ مع التقدم في العمر</div>
    ${foot}</div>`,
 // 5 THEORIES
 `<div class="photo faint" style="background-image:url(${IMG('forest.jpg')})"></div>${num(5, T)}<div class="stack">${tag}
    <div class="h1">وما لا يفسره العلم</div>
    <div class="ths">${theory(icMulti, 'أكوان موازية', 'لمحة من نسخة أخرى منك تعيش اللحظة نفسها')}${theory(icTime, 'حياة سابقة', 'ذكرى من زمن لا تتذكر أنك عشته')}${theory(icGlitch, 'خلل في المصفوفة', 'كما في فيلم The Matrix: العالم «يعيد» مشهداً')}</div>
    <div class="note warn">⚠ نظريات شائعة، لكنها غير مثبتة علمياً</div>
    ${foot}</div>`,
 // 6 QUESTION (photo)
 `<div class="photo top" style="background-image:url(${IMG('woman.jpg')});background-position:50% 25%"></div><div class="shade"></div>
  ${num(6, T)}<div class="stack">${tag}<div class="sp"></div>
    <div class="hook q">متى شعرتَ بها<br><span class="o">آخر مرة؟</span></div>
    <div class="sub">احكِ لنا ماذا حدث بعدها…<br>نحن نقرأ كل التعليقات 👁</div>
    <div class="swipe">اكتب قصتك في التعليقات ↓</div></div>`,
 // 7 CTA
 `<div class="photo faint cl" style="background-image:url(${IMG('cloak.jpg')})"></div><div class="stack cta">${tag}
    <div class="logo"><img src="${B('logo-full.png')}"></div>
    <div><div class="h1 c">تابعنا</div><div class="sub">قبل أن تشعر أنك فعلتها من قبل 👁</div></div>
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
