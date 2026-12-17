const {chromium}=require('playwright');const fs=require('fs');
const OUT=process.argv[2], F=__dirname+'/../fonts/';
const b64=f=>'data:font/ttf;base64,'+fs.readFileSync(F+f).toString('base64');
const INK='#0D0D12',PAPER='#F5F2EB',A1='#FF4D2E',A2='#FF2E7E';
const mark=(ink,id,size)=>`<svg viewBox="0 0 120 120" width="${size}" height="${size}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient></defs><rect x="8" y="8" width="24" height="104" fill="${ink}"/><path d="M60 8 A52 52 0 0 1 60 112 L60 88 A28 28 0 0 0 60 32 Z" fill="${ink}"/><path d="M8 8 H34 L74 112 H48 Z" fill="url(#${id})"/><rect x="94" y="8" width="18" height="18" fill="url(#${id})"/></svg>`;
const brand=(ink,sub,id)=>`<div class="brand">${mark(ink,id,64)}<div><div class="bn" style="color:${ink}">next</div><div class="bs" style="color:${sub}">DESIGN COMPANY</div></div></div>`;
const css=`@font-face{font-family:Syne;font-weight:800;src:url(file://${F}Syne-ExtraBold.ttf)}
@font-face{font-family:Grot;font-weight:500;src:url(file://${F}SpaceGrotesk-Medium.ttf)}@font-face{font-family:Grot;font-weight:600;src:url(file://${F}SpaceGrotesk-SemiBold.ttf)}
*{box-sizing:border-box;margin:0}body{font-family:Grot;font-weight:500}
.ad{position:relative;overflow:hidden;padding:90px;display:flex;flex-direction:column}
.ink{background:${INK};color:${PAPER}}.paper{background:${PAPER};color:${INK}}
h1{font-family:Syne;font-weight:800;letter-spacing:-2px;line-height:.98}
.g{background:linear-gradient(120deg,${A1},${A2});-webkit-background-clip:text;color:transparent}
.brand{display:flex;align-items:center;gap:18px}.bn{font-family:Syne;font-weight:800;font-size:44px;line-height:.9;letter-spacing:-1px}.bs{font-weight:600;font-size:13px;letter-spacing:.32em;margin-top:6px}
.cta{display:inline-flex;align-items:center;gap:14px;background:linear-gradient(120deg,${A1},${A2});color:#fff;font-weight:600;font-size:34px;padding:24px 38px;border-radius:999px}
.px{position:absolute;background:linear-gradient(135deg,${A1},${A2})}
.tag{font-weight:600;font-size:24px;letter-spacing:.3em;text-transform:uppercase}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end}`;
const arrow=`<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="square"><path d="M4 12h15M13 6l6 6-6 6"/></svg>`;

const ads={
// 1. Hook post
'01-next-customer':[1080,1080,`<div class="ad ink" style="width:1080px;height:1080px">
 <div class="px" style="width:84px;height:84px;right:90px;top:90px"></div>
 <div class="tag" style="color:#A9A6B2">For small businesses</div>
 <h1 style="font-size:88px;margin-top:60px">Your next<br>customer is<br><span class="g">scrolling<br>right now.</span></h1>
 <p style="font-size:34px;margin-top:40px;color:#C9C6D0;max-width:760px;line-height:1.35">Let's make sure they find you. Websites &amp; ads built to bring people through your door.</p>
 <div class="foot">${brand(PAPER,'#A9A6B2','a1')}<div class="cta">DM “NEXT” ${arrow}</div></div></div>`],
// 2. Website post with browser mockup
'02-websites':[1080,1080,`<div class="ad paper" style="width:1080px;height:1080px">
 <h1 style="font-size:76px">A website that<br>works as hard<br>as <span class="g">you do.</span></h1>
 <div style="margin-top:50px;margin-bottom:40px;background:${INK};border-radius:28px;padding:22px;box-shadow:0 30px 60px rgba(13,13,18,.18)">
  <div style="display:flex;gap:10px;margin-bottom:18px"><i style="width:16px;height:16px;border-radius:50%;background:${A1}"></i><i style="width:16px;height:16px;border-radius:50%;background:#55545C"></i><i style="width:16px;height:16px;border-radius:50%;background:#55545C"></i>
   <span style="margin-left:18px;flex:1;height:18px;border-radius:9px;background:#24242C"></span></div>
  <div style="background:${PAPER};border-radius:16px;padding:34px;display:grid;grid-template-columns:1.3fr 1fr;gap:28px;align-items:center">
   <div><div style="height:26px;width:85%;background:${INK};border-radius:6px"></div><div style="height:26px;width:60%;background:${INK};border-radius:6px;margin-top:12px"></div>
    <div style="height:12px;width:90%;background:#CFCBC2;border-radius:6px;margin-top:24px"></div><div style="height:12px;width:75%;background:#CFCBC2;border-radius:6px;margin-top:10px"></div>
    <div style="height:44px;width:180px;border-radius:22px;margin-top:26px;background:linear-gradient(120deg,${A1},${A2})"></div></div>
   <div style="height:170px;border-radius:14px;background:linear-gradient(135deg,${A1},${A2})"></div></div></div>
 <div class="foot">${brand(INK,'#55545C','a2')}<div style="text-align:right;font-size:28px;line-height:1.4;color:#55545C">Fast · Mobile-ready<br>Built to get you calls</div></div></div>`],
// 3. Services list
'03-services':[1080,1080,`<div class="ad ink" style="width:1080px;height:1080px">
 <h1 style="font-size:82px">Small business.<br><span class="g">Big presence.</span></h1>
 <div style="margin-top:50px;display:flex;flex-direction:column;gap:0">
 ${[['01','Websites','Designed, built and launched for you'],['02','Social ads','Instagram &amp; Facebook ads that bring in customers'],['03','Brand design','Logos, colours and graphics that look professional']].map(([n,t,d])=>`
  <div style="display:grid;grid-template-columns:110px 1fr;padding:24px 0;border-top:2px solid #26262E;align-items:baseline">
   <span class="g" style="font-family:Syne;font-weight:800;font-size:40px">${n}</span>
   <div><div style="font-family:Syne;font-weight:800;font-size:44px;letter-spacing:-1px">${t}</div><div style="font-size:28px;color:#A9A6B2;margin-top:6px">${d}</div></div></div>`).join('')}
 </div>
 <div class="foot">${brand(PAPER,'#A9A6B2','a3')}<div class="cta" style="font-size:30px">Free quote ${arrow}</div></div></div>`],
// 4. Claude AI + humans
'04-claude-ai':[1080,1080,`<div class="ad paper" style="width:1080px;height:1080px">
 <div class="px" style="width:90px;height:90px;left:90px;top:90px"></div>
 <h1 style="font-size:82px;margin-top:130px">Built with<br><span class="g">Claude AI.</span><br>Made by humans.</h1>
 <p style="font-size:34px;margin-top:44px;color:#55545C;max-width:820px;line-height:1.4">We use AI to move fast, and real people to make it feel like <b style="color:${INK}">your</b> business. Agency-quality work at small-business prices.</p>
 <div class="foot">${brand(INK,'#55545C','a4')}<div class="cta" style="font-size:30px">DM “NEXT” ${arrow}</div></div></div>`],
// 5. Story: question hook
'05-story-whats-next':[1080,1920,`<div class="ad ink" style="width:1080px;height:1920px;padding:120px 90px">
 ${brand(PAPER,'#A9A6B2','a5')}
 <div class="px" style="width:130px;height:130px;right:90px;top:110px"></div>
 <h1 style="font-size:116px;margin-top:300px">What's<br><span class="g">next</span><br>for your<br>business?</h1>
 <p style="font-size:42px;margin-top:60px;color:#C9C6D0;line-height:1.35">A website that gets found.<br>Ads that get clicked.<br>A brand people remember.</p>
 <div style="margin-top:auto;text-align:center"><div class="cta" style="font-size:44px;padding:34px 60px">DM “NEXT” for a free quote</div>
 <p style="margin-top:30px;font-size:28px;color:#A9A6B2;letter-spacing:.2em">WEBSITES · ADS · DESIGN</p></div></div>`],
// 6. Story: offer / steps
'06-story-how-it-works':[1080,1920,`<div class="ad paper" style="width:1080px;height:1920px;padding:120px 90px">
 ${brand(INK,'#55545C','a6')}
 <div class="tag" style="margin-top:150px;color:#55545C">How it works</div>
 <h1 style="font-size:96px;margin-top:30px">Three steps<br>to your<br><span class="g">next level.</span></h1>
 <div style="margin-top:70px;margin-bottom:60px;display:flex;flex-direction:column;gap:28px">
 ${[['Tell us about your business','A quick chat, no pressure.'],['We design &amp; build','Website, ads and graphics, made for you.'],['You grow','More eyes, more calls, more customers.']].map(([t,d],i)=>`
  <div style="display:flex;gap:34px;align-items:center;background:#fff;border-radius:28px;padding:38px 40px;border:1px solid #E4E0D6">
   <div style="flex:none;width:96px;height:96px;border-radius:24px;background:${i==2?`linear-gradient(135deg,${A1},${A2})`:INK};color:#fff;font-family:Syne;font-weight:800;font-size:48px;display:flex;align-items:center;justify-content:center">${i+1}</div>
   <div><div style="font-family:Syne;font-weight:800;font-size:36px;letter-spacing:-1px">${t}</div><div style="font-size:30px;color:#55545C;margin-top:6px">${d}</div></div></div>`).join('')}
 </div>
 <div style="margin-top:auto;text-align:center"><div class="cta" style="font-size:44px;padding:34px 60px">Start today: DM “NEXT”</div></div></div>`],
};
(async()=>{const b=await chromium.launch();
for(const [n,[w,h,html]] of Object.entries(ads)){
 const doc=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`;
 fs.writeFileSync(`${OUT}/${n}.html`,doc.replaceAll(`file://${F}`,'../fonts/'));
 const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(doc.replace(/url\(file:\/\/[^)]*?([\w-]+\.ttf)\)/g,(m,f)=>`url(${b64(f)})`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:`${OUT}/png/${n}.png`});await p.close();}
await b.close();})();
