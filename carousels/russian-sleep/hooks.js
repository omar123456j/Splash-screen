// Hook options for the Russian Sleep Experiment (review only)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const RED = '#D61E1E', WHT = '#EDEDED', BLK = '#0A0A0A';
const tag = `<div class="tag">👁 وقت الرعب والغموض</div>`;
const swipe = `<div class="swipe">زلّق إذا عندك القلب ←</div>`;
const eye = `<svg viewBox="0 0 900 420" width="900">
  <defs><radialGradient id="ir" cx="50%" cy="50%"><stop offset="0" stop-color="#000"/><stop offset=".34" stop-color="#000"/><stop offset=".36" stop-color="#5a5a5a"/><stop offset=".9" stop-color="#1e1e1e"/><stop offset="1" stop-color="#000"/></radialGradient>
  <radialGradient id="wh" cx="50%" cy="50%"><stop offset="0" stop-color="#f2f2f2"/><stop offset=".75" stop-color="#d8d0d0"/><stop offset="1" stop-color="#8a5a5a"/></radialGradient>
  <clipPath id="lid"><path d="M40 210 Q450 -40 860 210 Q450 460 40 210Z"/></clipPath></defs>
  <path d="M40 210 Q450 -40 860 210 Q450 460 40 210Z" fill="url(#wh)"/>
  <g clip-path="url(#lid)" stroke="${RED}" fill="none" stroke-linecap="round">
   ${[[60,200,250,190,300,150],[70,240,220,250,290,280],[840,200,680,180,610,140],[830,250,700,260,620,300],[120,150,230,170,270,120],[780,160,690,170,650,110],[150,290,250,270,300,320],[760,280,660,270,600,330]].map(([a,b,c,d,e,f],i)=>`<path d="M${a} ${b} Q${c} ${d} ${e} ${f}" stroke-width="${3+i%3}" opacity=".85"/>`).join('')}
  </g>
  <circle cx="450" cy="210" r="150" fill="url(#ir)"/>
  <circle cx="450" cy="210" r="34" fill="#000"/>
  <circle cx="500" cy="160" r="22" fill="#fff" opacity=".9"/>
  <path d="M40 210 Q450 -40 860 210 Q450 460 40 210Z" fill="none" stroke="#000" stroke-width="10"/>
</svg>`;
const opts = {
  // 1 — day counter with blank last cell
  'A-days': `<div class="stack">${tag}
    <div class="days">
      <div><b>اليوم 1</b><span>عاديين</span></div>
      <div><b>اليوم 5</b><span>يوشوشو</span></div>
      <div><b>اليوم 9</b><span>يغوّتو</span></div>
      <div class="last"><b>اليوم 15</b><span class="q">؟</span></div>
    </div>
    <div class="sub">5 مساجين… 15 يوم بلا نوم</div>${swipe}</div>`,
  // 2 — redacted file, one red line
  'B-file': `<div class="stack">${tag}
    <div class="file"><div class="fh"><span>ملف رقم 47-ك · الاتحاد السوفياتي</span><span class="stamp">سرّي</span></div>
      ${[90,70,95,60,85].map(w=>`<i style="width:${w}%"></i>`).join('')}
      <p class="line">اليوم 15: ممنوع تحلّو الباب</p>
      ${[80,92,55,88,70,40].map(w=>`<i style="width:${w}%"></i>`).join('')}</div>
    <div class="sub">5 مساجين… 15 يوم بلا نوم</div>${swipe}</div>`,
  // 3 — the eye
  'C-eye': `<div class="stack">${tag}
    <div class="hook">15 يوم<br><span class="r">بلا ما يغمّضو</span></div>
    <div class="vis">${eye}</div>
    <div class="sub">واش شافو في اليوم الأخير… خلّاهم يسكّرو الباب</div>${swipe}</div>`,
};
const css = `
@font-face{font-family:L;src:url(${B('fonts/Lalezar.ttf')})}
@font-face{font-family:C;font-weight:600;src:url(${B('fonts/Cairo600.ttf')})}
@font-face{font-family:C;font-weight:800;src:url(${B('fonts/Cairo800.ttf')})}
*{box-sizing:border-box;margin:0}
html,body{width:1080px;height:1920px;direction:rtl;overflow:hidden;font-family:C;color:${WHT};background:radial-gradient(ellipse at 50% 45%,#1c1c1c 0,${BLK} 70%)}
body:after{content:"";position:absolute;inset:0;z-index:5;opacity:.14;mix-blend-mode:screen;pointer-events:none;
 background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.stack{position:absolute;inset:0;padding:170px 70px 290px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;text-align:center}
.tag{font:800 28px C;border:2px solid rgba(237,237,237,.55);padding:4px 26px 8px;border-radius:40px;background:rgba(0,0,0,.5)}
.hook{font:400 150px/1.1 L,C;color:#fff;text-shadow:0 8px 40px #000}
.r{color:${RED}}
.sub{font:800 44px/1.5 C;text-wrap:balance}
.swipe{font:800 36px C;color:${BLK};background:${WHT};padding:10px 40px 14px;border-radius:40px}
.days{display:grid;grid-template-columns:1fr 1fr;gap:26px;width:100%}
.days div{border:3px solid rgba(237,237,237,.4);border-radius:26px;padding:40px 20px;display:flex;flex-direction:column;gap:6px;background:rgba(255,255,255,.04)}
.days b{font:800 44px C;color:#9A9A9A}.days span{font:400 96px/1.1 L,C;color:#fff}
.days .last{background:#000;border-color:${RED};box-shadow:0 0 80px rgba(214,30,30,.45)}
.days .last b{color:${RED}}.days .q{font-size:170px;color:${RED};line-height:.9}
.file{background:#E6E4DF;color:#151515;width:920px;border-radius:8px;padding:34px 46px 44px;text-align:right;transform:rotate(-1.5deg);box-shadow:0 30px 80px rgba(0,0,0,.8)}
.fh{display:flex;justify-content:space-between;align-items:center;font:800 30px C;color:#666;border-bottom:3px dashed #aaa;padding-bottom:14px;margin-bottom:26px}
.stamp{color:${RED};border:6px solid ${RED};border-radius:10px;padding:0 18px 6px;transform:rotate(-10deg);font:400 54px L,C}
.file i{display:block;height:34px;background:#141414;margin:18px 0 18px auto;border-radius:3px}
.line{font:400 76px/1.25 L,C;color:${RED};margin:26px 0;text-wrap:balance}
.vis svg{width:940px;height:auto;filter:drop-shadow(0 0 60px rgba(214,30,30,.25))}
`;
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  const dir = path.join(__dirname, 'hooks'); fs.mkdirSync(dir, { recursive: true });
  for (const [k, h] of Object.entries(opts)) {
    const f = path.join(dir, k + '.html');
    fs.writeFileSync(f, `<html><head><meta charset="utf-8"><style>${css}</style></head><body>${h}</body></html>`);
    await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
    await pg.screenshot({ path: path.join(dir, k + '.png') }); fs.unlinkSync(f);
  }
  await br.close();
})();
