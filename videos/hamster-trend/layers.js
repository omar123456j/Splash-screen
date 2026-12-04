// Renders the brand graphic layers (transparent PNGs) for the hamster trend video.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const B = p => 'file://' + path.join(ROOT, 'brand', p);
const NAVY = '#1B1B3A', ORANGE = '#FF6B1A';
const OUT = path.join(__dirname, 'layers'); fs.mkdirSync(OUT, { recursive: true });
const css = `
@font-face{font-family:L;src:url(${B('fonts/Lalezar.ttf')})}
@font-face{font-family:C;font-weight:600;src:url(${B('fonts/Cairo600.ttf')})}
@font-face{font-family:C;font-weight:800;src:url(${B('fonts/Cairo800.ttf')})}
*{margin:0;box-sizing:border-box}html,body{background:transparent;direction:rtl;font-family:C;color:#fff}
.h1{font:400 92px/1.15 L,C;text-shadow:6px 6px 0 ${NAVY};text-align:center}
.h2{font:800 46px/1.4 C;text-align:center;text-shadow:3px 3px 0 rgba(27,27,58,.45)}
.pill{display:inline-block;background:#fff;color:${NAVY};font:400 58px/1.25 L,C;padding:10px 54px 20px;border-radius:70px;box-shadow:10px 10px 0 ${NAVY};white-space:nowrap}
.el{font-family:C;font-weight:800}
`;
const EL = '<span class="el">…</span>';
const bdi = t => `<bdi dir="ltr">${t}</bdi>`;
const layers = {
  header: `<div style="padding:10px 30px 20px"><div class="h1">عندنا 12 متابع برك 😭</div><div class="h2">بصح شوفو واش عندنا 👇</div></div>`,
  pill1: `<div style="padding:4px 24px 24px 10px"><div class="pill">12 برك؟! 😳</div></div>`,
  pill2: `<div style="padding:4px 24px 24px 10px"><div class="pill">علاش ما كانش 30 دينار؟ 🪙</div></div>`,
  pill3: `<div style="padding:4px 24px 24px 10px"><div class="pill">صوت انفجار في راسك${EL} حقيقي؟ 👂</div></div>`,
  pill4: `<div style="padding:4px 24px 24px 10px"><div class="pill">علاش الخسارة تجي متتالية؟ ⚽</div></div>`,
  pill5: `<div style="padding:4px 24px 24px 10px"><div class="pill">الحاسوب ما يعرفش يجمع! 🤯</div></div>`,
  pill6: `<div style="padding:4px 24px 24px 10px"><div class="pill">وكل أسبوع لغز جديد ✨</div></div>`,
  // outro pieces
  logo: `<img src="${B('logo-full.png')}" style="width:640px;display:block">`,
  otext: `<div style="padding:10px 30px 20px;width:1000px"><div class="h1" style="font-size:96px">تابعونا باش<br>ما نبقاوش 12 😭</div></div>`,
  ofollow: `<div style="padding:4px 24px 24px 10px"><div class="pill" style="font-size:72px;color:${ORANGE}">تابِع ${bdi('@claash.ai')}</div></div>`,
  olabel: `<div style="padding:6px 20px"><div class="h2" style="font-size:44px">المتابعين</div></div>`,
  n12: `<div style="font:400 230px/1 L,C;color:#fff;text-shadow:10px 10px 0 ${NAVY};padding:20px 40px 30px 20px">12</div>`,
  n13: `<div style="font:400 230px/1 L,C;color:#fff;text-shadow:10px 10px 0 ${NAVY};padding:20px 40px 30px 20px">13</div>`,
};
(async () => {
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1080, height: 600 }, deviceScaleFactor: 1 });
  for (const [k, html] of Object.entries(layers)) {
    const f = path.join(OUT, k + '.html');
    fs.writeFileSync(f, `<html><head><meta charset="utf-8"><style>${css}</style></head><body><div id="x" style="display:inline-block">${html}</div></body></html>`);
    await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150);
    await pg.locator('#x').screenshot({ path: path.join(OUT, k + '.png'), omitBackground: true }); fs.unlinkSync(f);
  }
  // background
  const f = path.join(OUT, 'bg.html');
  await pg.setViewportSize({ width: 1080, height: 1920 });
  fs.writeFileSync(f, `<html><body style="margin:0;width:1080px;height:1920px;background:
    repeating-linear-gradient(135deg, rgba(255,255,255,.045) 0 40px, transparent 40px 80px),
    radial-gradient(ellipse at 50% 30%, #FF8A45 0, ${ORANGE} 55%, #F05E12 100%)"></body></html>`);
  await pg.goto('file://' + f); await pg.screenshot({ path: path.join(OUT, 'bg.png') }); fs.unlinkSync(f);
  await br.close();
})();
