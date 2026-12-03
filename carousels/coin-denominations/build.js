const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const NAVY = '#1B1B3A', ORANGE = '#FF6B1A';

// ---------- math (all numbers below are computed, not typed) ----------
const minCoins = (sys, N = 100) => {
  const d = [0];
  for (let a = 1; a < N; a++) d[a] = Math.min(...sys.filter(c => c <= a).map(c => d[a - c] + 1));
  return d;
};
const avg = (sys, N = 100) => minCoins(sys, N).reduce((s, x) => s + x, 0) / N;
const dist = sys => { const h = Array(10).fill(0); minCoins(sys).forEach(k => h[k]++); return h; };
const US = [1, 5, 10, 25], S125 = [1, 2, 5, 10, 20, 50], SH = [1, 5, 18, 25];
const hUS = dist(US), h125 = dist(S125);
const tot = s => minCoins(s).reduce((a, b) => a + b, 0);
console.log('US', tot(US), avg(US), '125', tot(S125), avg(S125), 'SH', avg(SH));
const fmt = x => (+x.toFixed(2)).toString();

// ---------- visuals ----------
const coin = (v, s = 120, cls = '') => `<span class="coin ${cls}" style="--s:${s}px"><b>${v}</b></span>`;
const coins = (arr, s, hl = []) => `<div class="coins">${arr.map(v => coin(v, s, hl.includes(v) ? 'hl' : '')).join('')}</div>`;
const IMG = f => 'file://' + path.join(__dirname, 'img', f);
const REAL = [[5, 85], [10, 91], [20, 92], [50, 94], [100, 99]];
const realRow = ig => `<div class="realc">${REAL.map(([v, w], i) =>
  `<img src="${IMG('b' + v + '.png')}" style="width:${Math.round(w * (ig ? 1.95 : 2.35))}px;transform:rotate(${[-8, 6, -4, 7, -6][i]}deg) translateY(${i % 2 ? 14 : -14}px)">`).join('')}</div>`;
const EL = '<span class="el">…</span>';
const bdi = t => `<bdi dir="ltr">${t}</bdi>`;

function grid100() {
  const mark = new Set([7, 35, 99]);
  let o = '';
  for (let i = 0; i < 100; i++) o += `<span class="${mark.has(i) ? 'm' : ''}">${i}</span>`;
  return `<div class="g100">${o}</div>`;
}
function hist(h, ig) {
  const u = ig ? 17 : 24;
  return `<div class="hist">` + h.map((n, k) =>
    `<div class="hb"><div class="hv">${n}</div><div class="hc ${k >= 4 && k <= 6 ? 'hl' : ''}" style="height:${n * u}px"></div><div class="hk">${k}</div></div>`).join('') +
    `</div><div class="axis"><span>عدد القطع ←</span></div>`;
}
function hist2(a, b, ig) {
  const u = ig ? 12 : 16;
  return `<div class="hist two">` + a.map((n, k) =>
    `<div class="hb"><div class="pair"><div class="hc" style="height:${Math.max(n * u, 3)}px"></div><div class="hc w" style="height:${Math.max(b[k] * u, 3)}px"></div></div><div class="hk">${k}</div></div>`).join('') +
    `</div><div class="axis"><span>عدد القطع ←</span></div>`;
}
const ex = (amt, arr, s, n, extra = '') =>
  `<div class="exrow"><div class="exh"><span class="amt">${amt}</span><span class="cnt">= ${n} قطع ${extra}</span></div>${coins(arr, s)}</div>`;

// ---------- slides ----------
const foot = `<img class="foot" src="${B('logo-wordmark.png')}">`;
const T = 13;
const num = i => `<div class="num">${i} / ${T}</div>`;

module.exports = ig => {
  const cs = ig ? 0.8 : 1; // coin scale
  const S = n => Math.round(n * cs);
  return [
 // 1 HOOK
 `<div class="stack">
    <img class="mark" src="${B('logo-mark.png')}">
    <div class="kicker">علاه كاين${EL}</div>
    ${realRow(ig)}
    <div class="h2">${EL} وما كانش <span class="ghost">30</span> ولا <span class="ghost">40</span>؟</div>
    <div class="swipe">ماشي صدفة! زلّق باش تعرف السر ←</div>
  </div>`,
 // 2 PATTERN
 `${num(2)}<div class="stack">
    <div class="h1">شوف مليح 👀</div>
    <div class="ladder">
      <div class="lr"><span class="lx">${bdi('×1')}</span>${coins([1, 2, 5], S(150))}</div>
      <div class="lr"><span class="lx">${bdi('×10')}</span>${coins([10, 20, 50], S(150))}</div>
      <div class="lr"><span class="lx">${bdi('×100')}</span>${coins([100, 200, 500], S(150))}</div>
    </div>
    <div class="p">1، 2، 5… ومن بعد <b class="y">تتعاود ${bdi('×10')}</b><br>سميتها: سلسلة ${bdi('1-2-5')}</div>
    ${foot}</div>`,
 // 3 NOT ONLY ALGERIA
 `${num(3)}<div class="stack">
    <div class="h1">ماشي غير في الجزائر 🌍</div>
    <div class="card wide"><div class="cardt">الدينار الجزائري</div>${coins([5, 10, 20, 50, 100, 200], S(112))}<div class="unit">دج</div></div>
    <div class="card wide"><div class="cardt">الأورو</div>${coins([1, 2, 5, 10, 20, 50, '1€', '2€'], S(94))}<div class="unit">سنتيم… ومن بعد أورو</div></div>
    <div class="p">نفس القاعدة في بزاف دول.<br>علاه؟ 👇</div>
    ${foot}</div>`,
 // 4 FEWEST COINS
 `${num(4)}<div class="stack">
    <div class="h1">السبب الأول: أقل عدد قطع</div>
    <div class="g9">${[[1], [2], [2, 1], [2, 2], [5], [5, 1], [5, 2], [5, 2, 1], [5, 2, 2]].map((a, i) =>
      `<div class="c9"><div class="n9">${i + 1}</div>${coins(a, S(66))}</div>`).join('')}</div>
    <div class="p">بالقطع 1، 2، 5 تخلّص أي مبلغ من 1 حتى 9<br><b class="y">بـ 3 قطع على الأكثر</b></div>
    ${foot}</div>`,
 // 5 100 CUSTOMERS
 `${num(5)}<div class="stack">
    <div class="h1">كيفاش نقيسو «نظام مليح»؟</div>
    <div class="p">تخيّل <b class="y">100 زبون</b>، كل واحد يستنى صرف مختلف:<br>0، 1، 2… حتى 99 سنتيم</div>
    ${grid100()}
    <div class="p">وكل مبلغ عندو نفس الحظ: <b class="y">${bdi('1/100')}</b><br>هادي هي الاحتمالات 🎲</div>
    ${foot}</div>`,
 // 6 EXAMPLES (US)
 `${num(6)}<div class="stack">
    <div class="h1">نحسبو بقطع أمريكا</div>
    <div class="sub">القطع: 1، 5، 10، 25 سنت</div>
    <div class="exs">
      ${ex('7 سنت', [5, 1, 1], S(84), 3)}
      ${ex('35 سنت', [25, 10], S(84), 2)}
      ${ex('99 سنت', [25, 25, 25, 10, 10, 1, 1, 1, 1], S(84), 9, '😵')}
    </div>
    <div class="p">ولكل مبلغ ناخذو <b class="y">أقل عدد ممكن</b></div>
    ${foot}</div>`,
 // 7 SUM & AVERAGE
 `${num(7)}<div class="stack">
    <div class="h1">نجمعو ونقسمو</div>
    <div class="card chart"><div class="cardt sm">شحال من مبلغ يحتاج كل عدد من القطع (أمريكا)</div>${hist(hUS, ig)}</div>
    <div class="eq" dir="ltr">${tot(US)} ÷ 100 = ${fmt(avg(US))}</div>
    <div class="p">مجموع القطع للـ 100 مبلغ، قسمة 100<br>= <b class="y">المتوسط المتوقع (الأمل الرياضي)</b></div>
    ${foot}</div>`,
 // 8 SAME FOR 1-2-5
 `${num(8)}<div class="stack">
    <div class="h1">ونفس الحساب بـ ${bdi('1-2-5')}</div>
    <div class="card chart">${hist2(hUS, h125, ig)}
      <div class="leg"><span><i class="d"></i>أمريكا</span><span><i class="w"></i>${bdi('1-2-5')}</span></div></div>
    <div class="stats">
      <div class="stat"><div class="sl">أمريكا</div><div class="sv">${fmt(avg(US))}</div><div class="ss">أسوأ حالة 9 قطع</div></div>
      <div class="stat on"><div class="sl">${bdi('1-2-5')}</div><div class="sv">${fmt(avg(S125))}</div><div class="ss">أسوأ حالة 6 قطع</div></div>
    </div>
    ${foot}</div>`,
 // 9 SHALLIT'S QUESTION
 `${num(9)}<div class="stack">
    <div class="h1">سؤال جيفري شاليت</div>
    <div class="p sm">بروفيسور رياضيات في جامعة واترلو (كندا) سأل:<br><b class="y">لو عندنا 4 قطع برك، واش هي أحسن 4 أرقام؟</b></div>
    <div class="card machine">
      ${[[[1, 2, 3, 4], 0], [[1, 2, 5, 10], 0], [[1, 5, 10, 25], 0], [[1, 3, 11, 37], 0], ['…', 2], [[1, 5, 18, 25], 1]].map(([s, f]) =>
        f === 2 ? `<div class="mr dots">… أكثر من 150 ألف تركيبة …</div>` :
        `<div class="mr ${f ? 'win' : ''}"><span class="ms" dir="ltr">(${s.join(', ')})</span><span class="ma">${fmt(avg(s))}${f ? ' ✔' : ''}</span></div>`).join('')}
    </div>
    <div class="p sm">الطريقة: نجرّبو <b>كل</b> التركيبات، ولكل وحدة نحسبو المتوسط<br>كيما في الشريحة 7… ونختارو <b class="y">الأصغر</b></div>
    <div class="note">* بافتراض أن كل مبلغ عندو نفس الحظ</div>
    ${foot}</div>`,
 // 10 RESULT 18
 `${num(10)}<div class="stack">
    <div class="h1">النتيجة: 18 !</div>
    ${coins([25, 18, 5, 1], S(150), [18])}
    <div class="p">نبدّلو قطعة 10 بقطعة 18<br>المتوسط يهبط من ${fmt(avg(US))} لـ <b class="y">${fmt(avg(SH))}</b></div>
    <div class="card wide"><div class="cardt">مثال: 43 سنت</div>
      ${ex('قبل', [25, 10, 5, 1, 1, 1], S(76), 6)}
      ${ex('بعد', [25, 18], S(76), 2, 'برك! 🤯')}
    </div>
    ${foot}</div>`,
 // 11 THE TRAP
 `${num(11)}<div class="stack">
    <div class="h1">بصح كاين فخ${EL}</div>
    <div class="p sm">عادةً نعطيو أكبر قطعة، ومن بعد اللي موراها…<br>جرّب تصرف <b class="y">36 سنت</b>:</div>
    <div class="card wide">
      <div class="tr bad"><span class="mk">✗</span>${coins([25, 5, 5, 1], S(92))}<span class="tn">4 قطع</span></div>
      <div class="tr good"><span class="mk">✔</span>${coins([18, 18], S(92), [18])}<span class="tn">2 برك</span></div>
    </div>
    <div class="p sm">يعني لازم تخمّم في كل صرف! وشاليت بنفسو اعترف بها.<br>أما في ${bdi('1-2-5')}: <b class="y">الطريقة البسيطة دايماً صحيحة ✔</b></div>
    ${foot}</div>`,
 // 12 DINAR BONUS
 `${num(12)}<div class="stack">
    <div class="h1">ولو طبّقناها على الدينار؟</div>
    <div class="p sm">درنا نفس الحساب على قطعنا لصرف من 0 حتى 195 دج</div>
    ${coins([200, 100, 50, 20, 10, 5], S(112))}
    <div class="stats">
      <div class="stat"><div class="sl">اليوم</div><div class="sv">2.7</div><div class="ss">قطعة في المتوسط</div></div>
      <div class="stat on"><div class="sl">مع قطعة 85 دج</div><div class="sv">2.25</div><div class="ss">قطعة في المتوسط</div></div>
    </div>
    <div class="h2">قطعة 85 دينار… واش رايكم؟ 😂</div>
    <div class="note">* حسبناها بطريقة شاليت، بافتراض أن أصغر قطعة 5 دج</div>
    ${foot}</div>`,
 // 13 QUESTION + CTA
 `<div class="stack cta">
    <img class="full" src="${B('logo-full.png')}">
    <div class="p c">وحنا نزيدو نعقّدوها: نحسبو بالدورو والألف والمليون 😅</div>
    <div class="card qcard"><div class="qq">شحال من دورو<br>في دينار واحد؟</div></div>
    <div class="p c">جاوب في الكومنتار 👇</div>
    <div class="pill">Claash AI ← تابِع</div>
  </div>`,
  ];
};

const css = (W, H) => {
  const ig = H === 1350;
  return `
@font-face{font-family:L;src:url(${B('fonts/Lalezar.ttf')})}
@font-face{font-family:C;font-weight:600;src:url(${B('fonts/Cairo600.ttf')})}
@font-face{font-family:C;font-weight:800;src:url(${B('fonts/Cairo800.ttf')})}
*{box-sizing:border-box;margin:0}
html,body{width:${W}px;height:${H}px;background:${ORANGE};direction:rtl;overflow:hidden;font-family:C,sans-serif;color:#fff}
.stack{position:absolute;inset:0;padding:${ig ? '64px 64px 44px' : '180px 80px 280px'};display:flex;flex-direction:column;align-items:center;justify-content:${ig ? 'space-between' : 'space-evenly'};text-align:center}
.num{position:absolute;top:${ig ? 36 : 110}px;left:60px;font:800 34px C;opacity:.85;direction:ltr}
.h1{text-wrap:balance;font:400 ${ig ? 80 : 96}px/1.15 L;text-shadow:5px 5px 0 ${NAVY}}
.h2{text-wrap:balance;font:400 ${ig ? 58 : 66}px/1.3 L;text-shadow:4px 4px 0 ${NAVY}}
.kicker{font:400 ${ig ? 80 : 96}px/1.2 L;text-shadow:5px 5px 0 ${NAVY}}
.sub{font:800 40px C;background:${NAVY};padding:6px 34px 10px;border-radius:40px}
.mark{width:${ig ? 300 : 460}px}
.swipe{font:800 ${ig ? 34 : 40}px C;background:${NAVY};padding:12px 36px;border-radius:40px}
.p{text-wrap:balance;font:600 ${ig ? 42 : 48}px/1.5 C;text-shadow:2px 2px 0 rgba(27,27,58,.35)}
.p.sm{font-size:${ig ? 36 : 42}px}
.p b{font-weight:800}.y{color:${NAVY};background:#fff;padding:0 16px;border-radius:14px;text-shadow:none}
.card{background:#fff;color:${NAVY};border-radius:44px;padding:${ig ? '22px 34px' : '30px 44px'};box-shadow:12px 12px 0 ${NAVY};text-align:center;max-width:940px}
.card.wide{width:940px;display:flex;flex-direction:column;align-items:center;gap:${ig ? 12 : 20}px}
.cardt{font:800 ${ig ? 38 : 44}px C}.cardt.sm{font-size:${ig ? 30 : 34}px;margin-bottom:10px}
.unit{font:600 30px C;color:#6b6b8a}
.foot{width:${ig ? 200 : 260}px}
.ghost{display:inline-block;border:6px dashed #fff;border-radius:50%;width:1.6em;height:1.6em;line-height:1.5em;font-size:.8em;vertical-align:middle}

/* coins: brand colours only */
.coins{display:flex;gap:${ig ? 10 : 14}px;justify-content:center;align-items:center;flex-wrap:nowrap;direction:rtl}
.coin{width:var(--s);height:var(--s);border-radius:50%;background:#fff;border:calc(var(--s)*.07) solid ${NAVY};box-shadow:inset 0 0 0 calc(var(--s)*.06) #fff, inset 0 0 0 calc(var(--s)*.085) rgba(27,27,58,.25), calc(var(--s)*.05) calc(var(--s)*.05) 0 ${NAVY};display:flex;align-items:center;justify-content:center;flex:none}
.coin b{font:800 calc(var(--s)*.36)/1 C;color:${NAVY};direction:ltr;letter-spacing:-1px}
.coin.hl{background:${NAVY};border-color:#fff;box-shadow:inset 0 0 0 calc(var(--s)*.06) ${NAVY}, inset 0 0 0 calc(var(--s)*.085) rgba(255,255,255,.35), calc(var(--s)*.05) calc(var(--s)*.05) 0 #fff}
.coin.hl b{color:#fff}
.card .coin{box-shadow:inset 0 0 0 calc(var(--s)*.06) #fff, inset 0 0 0 calc(var(--s)*.085) rgba(27,27,58,.25)}
.card .coin.hl{box-shadow:inset 0 0 0 calc(var(--s)*.06) ${NAVY}, inset 0 0 0 calc(var(--s)*.085) rgba(255,255,255,.35)}
.hookc .coin:nth-child(odd){transform:rotate(-6deg) translateY(-10px)}.hookc .coin:nth-child(even){transform:rotate(5deg) translateY(10px)}

.realc{display:flex;direction:rtl;align-items:center;justify-content:center;gap:0}
.realc img{margin:0 -18px;filter:drop-shadow(8px 10px 0 rgba(27,27,58,.85))}
.ladder{display:flex;flex-direction:column;gap:${ig ? 18 : 30}px}
.lr{display:flex;align-items:center;gap:30px}
.lx{font:400 60px L,C;width:170px;text-shadow:3px 3px 0 ${NAVY}}

.g9{display:grid;grid-template-columns:repeat(3,${ig ? 270 : 290}px);gap:${ig ? 16 : 22}px}
.c9{background:#fff;color:${NAVY};border-radius:30px;box-shadow:8px 8px 0 ${NAVY};padding:${ig ? '6px 0 14px' : '10px 0 22px'};display:flex;flex-direction:column;align-items:center;gap:6px}
.c9 .coin{box-shadow:inset 0 0 0 calc(var(--s)*.06) #fff, inset 0 0 0 calc(var(--s)*.085) rgba(27,27,58,.25)}
.n9{font:400 ${ig ? 64 : 76}px/1.1 L,C;color:${ORANGE}}

.g100{display:grid;grid-template-columns:repeat(10,${ig ? 64 : 80}px);gap:${ig ? 6 : 8}px;direction:ltr}
.g100 span{height:${ig ? 44 : 64}px;border-radius:12px;background:rgba(255,255,255,.88);color:${NAVY};font:800 ${ig ? 24 : 28}px/${ig ? 44 : 64}px C}
.g100 span.m{background:${NAVY};color:#fff;box-shadow:0 0 0 4px #fff}

.exs{display:flex;flex-direction:column;gap:${ig ? 16 : 26}px;width:940px}
.exrow{background:#fff;color:${NAVY};border-radius:36px;box-shadow:10px 10px 0 ${NAVY};padding:${ig ? '10px 24px 18px' : '14px 28px 26px'};display:flex;flex-direction:column;gap:8px}
.card .exrow{box-shadow:none;background:#f3f3f8;width:100%}
.exrow .coin{box-shadow:inset 0 0 0 calc(var(--s)*.06) #fff, inset 0 0 0 calc(var(--s)*.085) rgba(27,27,58,.25)}
.exh{display:flex;justify-content:space-between;align-items:baseline}
.amt{font:400 ${ig ? 54 : 62}px/1.1 L,C;color:${ORANGE}}.cnt{font:800 ${ig ? 38 : 42}px C}

.chart{width:940px}
.hist{display:flex;align-items:flex-end;justify-content:center;gap:14px;direction:ltr}
.hb{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;width:72px}
.hv{font:800 30px C;color:${NAVY}}
.hc{width:64px;background:${NAVY};border-radius:14px 14px 0 0;opacity:.55}.hc.hl{opacity:1;background:${ORANGE}}
.hk{font:400 44px/1.2 L,C;border-top:5px solid ${NAVY};width:72px;color:${NAVY}}
.axis{font:800 28px C;color:#6b6b8a;margin-top:4px}
.two .pair{display:flex;align-items:flex-end;gap:4px}.two .hc{width:32px;opacity:1}.two .hc.w{background:${ORANGE}}
.leg{display:flex;gap:40px;justify-content:center;font:800 32px C;margin-top:10px}
.leg i{display:inline-block;width:30px;height:30px;border-radius:8px;margin-left:10px;vertical-align:middle}
.leg .d{background:${NAVY}}.leg .w{background:${ORANGE}}
.eq{font:400 ${ig ? 72 : 84}px L,C;background:${NAVY};padding:2px 50px 12px;border-radius:30px}
.stats{display:flex;gap:40px}
.stat{background:${NAVY};border-radius:36px;padding:${ig ? '10px 40px 16px' : '16px 50px 22px'};min-width:${ig ? 340 : 380}px;box-shadow:10px 10px 0 rgba(27,27,58,.35)}
.stat.on{background:#fff;color:${NAVY};box-shadow:10px 10px 0 ${NAVY}}
.sl{font:800 36px C}.sv{font:400 ${ig ? 100 : 120}px/1.1 L,C}.stat.on .sv{color:${ORANGE}}.ss{font:600 28px C;opacity:.85}

.machine{width:860px;padding:${ig ? '14px 34px' : '24px 44px'};display:flex;flex-direction:column;gap:${ig ? 4 : 10}px}
.mr{display:flex;justify-content:space-between;align-items:center;font:800 ${ig ? 38 : 44}px/1.35 C;border-bottom:3px dashed #d4d4e2;padding:2px 10px}
.mr:last-child{border:0}.ms{font:700 ${ig ? 36 : 42}px 'DejaVu Sans Mono',monospace}
.mr .ma{color:#6b6b8a}.mr.dots{justify-content:center;color:#9a9ab8;font-size:${ig ? 28 : 32}px}
.mr.win{background:${NAVY};color:#fff;border-radius:20px}.mr.win .ma{color:${ORANGE};font-size:1.2em}
.el{font-family:C;font-weight:800}
.ghost{position:relative}.ghost:after{content:'✗';position:absolute;top:-.55em;right:-.35em;font:800 .7em C;color:${NAVY}}
.note{font:600 ${ig ? 24 : 28}px C;opacity:.9}

.tr{display:flex;align-items:center;gap:24px;width:100%;justify-content:space-between;padding:6px 10px;border-radius:24px}
.tr .coin{box-shadow:inset 0 0 0 calc(var(--s)*.06) #fff, inset 0 0 0 calc(var(--s)*.085) rgba(27,27,58,.25)}
.tr .coin.hl{box-shadow:inset 0 0 0 calc(var(--s)*.06) ${NAVY}, inset 0 0 0 calc(var(--s)*.085) rgba(255,255,255,.35)}
.mk{font:800 64px C;width:70px}.bad .mk{color:#b0b0c4}.good .mk{color:${ORANGE}}
.tn{font:400 ${ig ? 48 : 54}px L,C;width:190px;color:${NAVY}}.bad .tn{color:#9a9ab8}
.good{background:#f3f3f8}

.cta{justify-content:${ig ? 'space-between' : 'space-evenly'}}
.full{width:${ig ? 460 : 700}px}
.c{text-align:center}.pill{font:400 64px L,C;background:#fff;color:${ORANGE};padding:6px 70px 16px;border-radius:70px;box-shadow:10px 10px 0 ${NAVY}}
.qcard{transform:rotate(-2deg);padding:${ig ? '16px 60px 26px' : '26px 70px 36px'}}
.qq{font:400 ${ig ? 84 : 100}px/1.25 L,C;color:${ORANGE}}
`;
};

(async () => {
  const br = await chromium.launch();
  for (const [name, W, H] of [['tiktok', 1080, 1920], ['instagram', 1080, 1350]]) {
    const dir = path.join(__dirname, 'out', name); fs.mkdirSync(dir, { recursive: true });
    const pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    const slides = module.exports(H === 1350);
    for (let i = 0; i < slides.length; i++) {
      const f = path.join(dir, `slide-${i + 1}.html`);
      fs.writeFileSync(f, `<html><head><meta charset="utf-8"><style>${css(W, H).replace(/ L([;}])/g, ' L,C$1')}</style></head><body>${slides[i]}</body></html>`);
      await pg.goto('file://' + f);
      await pg.evaluate(() => document.fonts.ready);
      await pg.waitForTimeout(250);
      await pg.screenshot({ path: path.join(dir, `slide-${String(i + 1).padStart(2, '0')}.png`) }); fs.unlinkSync(f);
    }
  }
  await br.close();
})();
