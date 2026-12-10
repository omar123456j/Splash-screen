// AI & Quran tafsir — a tool, not a mufassir. Fusha, main brand (orange / navy / white).
// No verse or hadith text anywhere (user rule). Only user-supplied photos + code visuals.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const IMG = p => 'file://' + path.join(__dirname, 'img', p);
const OR = '#FF6B1A', NV = '#1B1B3A', WH = '#FFFFFF';
const EL = '<span class="el">…</span>';
const bdi = t => `<bdi dir="ltr">${t}</bdi>`;

const net = `<svg viewBox="0 0 900 360" width="900">${(() => {
  const P = [...Array(26)].map((_, i) => [60 + (i * 211) % 780, 40 + (i * 97) % 280]);
  let s = '';
  P.forEach((a, i) => P.slice(i + 1).forEach(b => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < 190) s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${WH}" stroke-opacity=".25" stroke-width="2"/>`; }));
  P.forEach((a, i) => s += `<circle cx="${a[0]}" cy="${a[1]}" r="${i % 5 ? 9 : 16}" fill="${i % 5 ? WH : OR}"/>`);
  return s;
})()}</svg>`;
const card3 = `<div class="three">
  <div><span class="ic">🩺</span><b>الطبيب</b><i>يقرأ التحليل ويقرّر</i></div>
  <div><span class="ic">📐</span><b>الرياضي</b><i>يوجّه ويتحقّق</i></div>
  <div class="hl"><span class="ic">📚</span><b>العالِم</b><i>يفسّر بعلم وأدوات</i></div>
</div><div class="tool">🤖 والذكاء الاصطناعي؟ <b>أداة في يد كلّ واحد منهم</b></div>`;
const phone = `<div class="phone"><div class="bar">🤖 المساعد الذكي</div>
  <div class="msg">اذكر لي تفسير الآية <span class="ph">[رقمها]</span> من سورة <span class="ph">[اسمها]</span> عند <b>الطبري وابن كثير والقرطبي والسعدي</b>، واشرح لي أوجه الاختلاف بينهم، مع ذكر المصدر.</div></div>`;

const tag = `<div class="tag">🤖 الذكاء الاصطناعي والدين</div>`;
const foot = `<div class="foot"><img src="${B('logo-wordmark.png')}"></div>`;
const T = 8;
const num = i => `<div class="num">${i} / ${T}</div>`;
const slides = [
 // 1 HOOK
 `<div class="photo top" style="background-image:url(${IMG('reader.jpg')});background-position:58% 50%"></div><div class="shade"></div>
  <div class="stack">${tag}<div class="sp"></div>
    <div class="hook">سألتُ الذكاء الاصطناعي عن <span class="o">تفسير آية</span>${EL}</div>
    <div class="sub">وهذا ما يجب أن تعرفه قبل أن تفعل</div>
    <div class="swipe">اسحب ←</div></div>`,
 // 2 POWER
 `${num(2)}<div class="stack">${tag}
    <div class="h1">قوّةٌ هائلة</div>
    <div class="vis">${net}</div>
    <div class="p">يقرأ ملايين الصفحات، ويربط بينها، ويحلّلها في ثوانٍ${EL}<br><span class="u">قدرةٌ لا يملكها أيّ إنسان</span></div>
    ${foot}</div>`,
 // 3 DOCTOR
 `${num(3)}<div class="stack">${tag}
    <div class="h1">لكن${EL} مَن يُشخِّص المرض؟</div>
    <div class="big-ic">🩺</div>
    <div class="p">قد يحلّل الذكاء الاصطناعي صور الأشعّة بدقّة مذهلة،<br>لكنّ <span class="u">الطبيب</span> هو مَن يقرأ النتيجة ويتّخذ القرار</div>
    ${foot}</div>`,
 // 4 RIEMANN
 `${num(4)}<div class="stack">${tag}
    <div class="h1">وماذا عن فرضيّة ريمان؟</div>
    <div class="eq">${bdi('ζ(s) = 0')}</div>
    <div class="p">${bdi('167')} عامًا بلا حلّ${EL}<br>في نوفمبر ${bdi('2026')} اقترح عالِم رياضيّات برهانًا <b>بمساعدة الذكاء الاصطناعي</b>.<br>لكن مَن وجّه الأداة وتحقّق من كلّ خطوة؟ <span class="u">الرياضيّ نفسه</span></div>
    <div class="note">ولا يزال الخبراء يراجعون البرهان</div>
    ${foot}</div>`,
 // 5 SAME IN RELIGION
 `${num(5)}<div class="stack">${tag}
    <div class="h1">والأمر نفسه في الدين</div>
    ${card3}
    <div class="p">التفسير علمٌ له أدواته: اللغة، وأسباب النزول، والناسخ والمنسوخ${EL}<br><span class="u">والأداة لا تُغني عن العالِم</span></div>
    ${foot}</div>`,
 // 6 THE SECRET
 `${num(6)}<div class="stack">${tag}
    <div class="h1">إذن${EL} أين الفائدة؟</div>
    <div class="p">لا تطلب منه أن يفسّر برأيه${EL}<br>اطلب منه: <span class="u">ماذا قال العلماء؟</span></div>
    ${phone}
    <div class="lib"><img src="${IMG('tafsir.jpg')}"><span>مكتبة التفاسير كلّها${EL}<br>بين يديك</span></div>
    ${foot}</div>`,
 // 7 WARNING
 `${num(7)}<div class="stack">${tag}
    <div class="h1">⚠️ شرطٌ واحد</div>
    <div class="stamp">تحقَّق من المصدر</div>
    <div class="p">قد يخطئ الذكاء الاصطناعي،<br>بل قد <span class="u">ينسب إلى عالِم قولًا لم يقله</span>.</div>
    <div class="p sm">ارجع دائمًا إلى الكتاب الأصلي، أو اسأل أهل العلم</div>
    ${foot}</div>`,
 // 8 NO EXCUSE + CTA
 `<div class="photo faint" style="background-image:url(${IMG('reader.jpg')});background-position:58% 50%"></div><div class="stack">${tag}
    <div class="hook c2">لم يعد لديك عذر</div>
    <div class="sub">آراء العلماء بين يديك بضغطة زر${EL}<br>هل تستخدمه لهذا؟ اكتب لنا 👇</div>
    <div class="logo"><img src="${B('logo-full.png')}"></div>
    <div class="pill">تابِع ${bdi('@claash.ai')}</div></div>`,
];

const css = (W, H) => {
  const ig = H === 1350;
  return `
@font-face{font-family:L;src:url(${B('fonts/Lalezar.ttf')})}
@font-face{font-family:C;font-weight:600;src:url(${B('fonts/Cairo600.ttf')})}
@font-face{font-family:C;font-weight:800;src:url(${B('fonts/Cairo800.ttf')})}
*{box-sizing:border-box;margin:0}
html,body{width:${W}px;height:${H}px;direction:rtl;overflow:hidden;font-family:C,sans-serif;color:${WH};
  background:radial-gradient(ellipse at 50% 35%, #2A2A55 0, ${NV} 70%)}
.photo{position:absolute;inset:0;background-size:cover}
.photo.top{bottom:auto;height:${ig ? 70 : 66}%;-webkit-mask-image:linear-gradient(#000 60%,transparent)}
.photo.faint{opacity:.13;filter:grayscale(1)}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(27,27,58,.55) 0,rgba(27,27,58,0) 22%,rgba(27,27,58,0) 42%,rgba(27,27,58,.9) 64%,${NV} 78%)}
.stack{position:absolute;inset:0;z-index:3;padding:${ig ? '52px 70px 44px' : '170px 80px 290px'};display:flex;flex-direction:column;align-items:center;justify-content:${ig ? 'space-between' : 'space-evenly'};text-align:center}
.sp{flex:1}
.num{position:absolute;z-index:4;top:${ig ? 28 : 100}px;left:60px;font:800 30px C;color:rgba(255,255,255,.55);direction:ltr}
.tag{font:800 28px C;border:2px solid ${OR};color:${OR};padding:4px 26px 8px;border-radius:40px;background:rgba(27,27,58,.6)}
.hook{font:400 ${ig ? 92 : 112}px/1.2 L,C;text-wrap:balance;text-shadow:0 6px 30px rgba(0,0,0,.5)}
.hook.c2{font-size:${ig ? 110 : 130}px;color:${OR}}
.o{color:${OR};white-space:nowrap}
.h1{font:400 ${ig ? 76 : 88}px/1.2 L,C;text-wrap:balance}
.u{white-space:nowrap;background:${OR};color:${WH};padding:0 14px 4px;border-radius:10px}
.sub{font:800 ${ig ? 36 : 42}px/1.55 C;text-wrap:balance;margin-top:14px}
.swipe{font:800 36px C;background:${OR};padding:10px 50px 14px;border-radius:40px;margin-top:24px}
.p{font:600 ${ig ? 36 : 44}px/1.6 C;text-wrap:balance}.p b{font-weight:800;color:${OR};white-space:nowrap}
.p.sm{font-size:${ig ? 32 : 38}px;color:rgba(255,255,255,.8)}
.note{font:600 ${ig ? 27 : 30}px C;color:rgba(255,255,255,.6)}
.el{font-family:C;font-weight:800}
.vis svg{max-height:${ig ? 300 : 380}px;width:auto}
.big-ic{font-size:${ig ? 200 : 260}px;line-height:1;background:rgba(255,255,255,.06);border:3px solid rgba(255,107,26,.6);border-radius:50%;width:${ig ? 340 : 420}px;height:${ig ? 340 : 420}px;display:grid;place-items:center}
.eq{font:800 ${ig ? 110 : 140}px/1 C;color:${OR};font-style:italic;letter-spacing:4px;border-top:3px solid rgba(255,255,255,.2);border-bottom:3px solid rgba(255,255,255,.2);padding:26px 60px}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;width:100%}
.three div{display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.18);border-radius:26px;padding:${ig ? '20px 10px' : '34px 12px'}}
.three .hl{border-color:${OR};background:rgba(255,107,26,.12)}
.ic{font-size:${ig ? 64 : 84}px;line-height:1.1}.three b{font:400 ${ig ? 46 : 54}px L,C}.three i{font:600 ${ig ? 24 : 28}px/1.35 C;font-style:normal;color:rgba(255,255,255,.75)}
.tool{font:600 ${ig ? 30 : 36}px/1.5 C;background:rgba(255,255,255,.08);border-radius:20px;padding:12px 30px}.tool b{color:${OR}}
.phone{width:${ig ? 820 : 880}px;background:#F4F4F8;color:${NV};border-radius:40px;padding:0 0 30px;box-shadow:0 30px 80px rgba(0,0,0,.45);overflow:hidden;text-align:right}
.bar{font:800 28px C;background:${NV};color:${WH};padding:16px 34px;border-bottom:4px solid ${OR}}
.msg{margin:28px 30px 0 70px;background:${OR};color:${WH};border-radius:30px 30px 30px 6px;padding:22px 30px;font:600 ${ig ? 32 : 37}px/1.6 C}
.msg b{font-weight:800}.ph{background:rgba(255,255,255,.25);border-radius:8px;padding:0 8px;white-space:nowrap}
.lib{display:flex;align-items:center;gap:24px;font:800 ${ig ? 30 : 36}px/1.4 C;text-align:right}
.lib img{width:${ig ? 100 : 130}px;border-radius:24px;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.stamp{font:400 ${ig ? 66 : 82}px L,C;color:${OR};border:8px solid ${OR};border-radius:20px;padding:6px 44px 16px;transform:rotate(-6deg)}
.foot{background:${OR};border-radius:22px;padding:6px 18px;line-height:0}.foot img{width:${ig ? 140 : 170}px}
.logo{background:${OR};border-radius:60px;padding:26px 46px;line-height:0}.logo img{width:${ig ? 320 : 440}px}
.pill{font:400 62px L,C;background:${WH};color:${NV};padding:6px 70px 16px;border-radius:70px}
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
