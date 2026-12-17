// Instagram carousel (social media, light theme): 8 slides at 1080x1350 (4:5). Drawn as one wide canvas, then cut into slides,
// so the gradient thread and "next pixel" squares run across slide edges and pull people to swipe.
// Run: node generate-carousel.js   (needs Playwright)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const D=__dirname, F=path.join(D,'../fonts/');
const b64=f=>'data:font/ttf;base64,'+fs.readFileSync(F+f).toString('base64');
const W=1080,H=1350,N=8,INK='#0D0D12',PAPER='#F5F2EB',SUB='#6A6873',BG=PAPER,FG=INK,A1='#FF4D2E',A2='#FF2E7E';
const mark=(id,size)=>`<svg viewBox="0 0 120 120" width="${size}" height="${size}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient></defs><rect x="8" y="8" width="24" height="104" fill="${FG}"/><path d="M60 8 A52 52 0 0 1 60 112 L60 88 A28 28 0 0 0 60 32 Z" fill="${FG}"/><path d="M8 8 H34 L74 112 H48 Z" fill="url(#${id})"/><rect x="94" y="8" width="18" height="18" fill="url(#${id})"/></svg>`;

const tips=[
 ['Posting with no plan.','Random posts whenever you remember make it hard for people to know why they should follow you.','Pick 3 topics you always post about and a simple weekly schedule you can stick to.'],
 ['Only posting sales pitches.','If every post says “buy now”, people tune out and scroll past.','Mix it up: tips, behind the scenes, your team, and happy customers.'],
 ['Every post looks different.','Clashing colours and fonts make your business look less professional.','Use the same colours, fonts and logo on every post so people know it’s you.'],
 ['Ignoring comments and DMs.','Every comment is someone raising their hand. Silence sends them elsewhere.','Reply within a day. Conversations are how followers turn into customers.'],
 ['Hitting “Boost” and hoping.','A quick boost often reaches people who will never buy from you.','Run proper ads aimed at people near you who match your ideal customer.'],
];
const top=(i)=>`<div class="top"><div class="brand">${mark('m'+i,48)}<span>next</span></div><div class="count">${String(i+1).padStart(2,'0')} / ${String(N).padStart(2,'0')}</div></div>`;
const swipe=`<div class="swipe">Swipe <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${FG}" stroke-width="2.4" stroke-linecap="square"><path d="M4 12h15M13 6l6 6-6 6"/></svg></div>`;

const slides=[
`${top(0)}<div class="tag">Social media check</div>
 <h1 style="font-size:104px;margin-top:40px"><span class="g">5 mistakes</span><br>keeping your<br>business<br>invisible online</h1>
 <p class="lead" style="margin-top:40px">…and the simple fix for each one.</p>
 <div class="save">🔖 Save this for later</div>${swipe}`,
...tips.map(([t,why,fix],k)=>`${top(k+1)}
 <div class="num g">0${k+1}</div>
 <h1 style="font-size:84px;margin-top:10px">${t}</h1>
 <p class="lead" style="margin-top:34px">${why}</p>
 <div class="fix"><div class="fl">THE FIX</div><div class="ft">${fix}</div></div>${swipe}`),
`${top(6)}<div class="tag">Too busy to do it all?</div>
 <h1 style="font-size:84px;margin-top:26px">We’ve got<br><span class="g">you covered.</span></h1>
 <div class="svc">${[['Social media management','We plan, post and reply for you'],['Content &amp; graphics','Scroll-stopping posts in your brand style'],['Instagram &amp; Facebook ads','Targeted at the people near you'],['Profile setup &amp; branding','Bio, logo and a look that builds trust']].map(([t,d],i)=>`<div class="si"><span class="sn g">0${i+1}</span><div><div class="st">${t}</div><div class="sd">${d}</div></div></div>`).join('')}</div>${swipe}`,
`${top(7)}
 <div style="margin-top:110px;display:flex;justify-content:center">${mark('big',230)}</div>
 <h1 style="font-size:96px;margin-top:60px;text-align:center">Want more tips<br>like this?</h1>
 <div class="follow"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/><path d="M19 8v6M16 11h6"/></svg>Follow for more</div>
 <p class="lead" style="text-align:center;margin-top:44px">Want us to run your social media?<br><b style="color:${FG}">DM “NEXT” for a free quote.</b></p>
 <p class="share">Know a business owner who needs this? Send it to them ↗</p>`,
];

// thread across all slides
let d=`M -20 1205`;for(let i=0;i<N;i++){const x=i*W;d+=` C ${x+300} ${i%2?1150:1260}, ${x+780} ${i%2?1260:1150}, ${x+W} 1205`;}
const pixels=Array.from({length:N-1},(_,i)=>`<div class="px" style="left:${(i+1)*W-36}px;top:1169px"></div>`).join('');

const css=`@font-face{font-family:Syne;font-weight:800;src:url(${b64('Syne-ExtraBold.ttf')})}
@font-face{font-family:Grot;font-weight:500;src:url(${b64('SpaceGrotesk-Medium.ttf')})}@font-face{font-family:Grot;font-weight:600;src:url(${b64('SpaceGrotesk-SemiBold.ttf')})}
*{box-sizing:border-box;margin:0}body{background:${BG};color:${FG};font-family:Grot;font-weight:500;width:${W*N}px;height:${H}px;position:relative;overflow:hidden}
.s{position:absolute;top:0;width:${W}px;height:${H}px;padding:80px 90px}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:90px}.brand{display:flex;align-items:center;gap:14px;font-family:Syne;font-weight:800;font-size:38px;letter-spacing:-1px}
.count{font-weight:600;font-size:24px;letter-spacing:.2em;color:${SUB}}
h1{font-family:Syne;font-weight:800;letter-spacing:-2px;line-height:1}
.g{background:linear-gradient(120deg,${A1},${A2});-webkit-background-clip:text;color:transparent}
.tag{font-weight:600;font-size:26px;letter-spacing:.28em;text-transform:uppercase;color:${SUB}}
.lead{font-size:38px;line-height:1.4;color:#45444C}
.num{font-family:Syne;font-weight:800;font-size:200px;line-height:.9;letter-spacing:-6px}
.fix{margin-top:50px;background:#fff;border:2px solid #E4E0D6;border-left:10px solid ${A1};border-radius:24px;padding:34px 40px}
.fl{font-weight:600;font-size:22px;letter-spacing:.3em;color:${A1}}.ft{font-size:36px;line-height:1.38;margin-top:12px}
.swipe{position:absolute;right:90px;bottom:60px;display:flex;align-items:center;gap:12px;font-weight:600;font-size:28px;letter-spacing:.1em;color:${FG}}
.save{position:absolute;left:90px;bottom:250px;font-size:30px;font-weight:600;color:${SUB}}
.list{margin-top:50px;display:flex;flex-direction:column;gap:22px}.li{display:flex;align-items:center;gap:26px;font-size:40px}
.box{width:52px;height:52px;border-radius:12px;border:4px solid ${A1}}
.follow{margin:56px auto 0;width:max-content;display:flex;align-items:center;gap:18px;background:linear-gradient(120deg,${A1},${A2});color:#fff;font-weight:600;font-size:46px;padding:30px 60px;border-radius:999px}
.share{position:absolute;left:0;right:0;bottom:60px;text-align:center;font-size:26px;color:${SUB}}
.svc{margin-top:36px;display:flex;flex-direction:column}.si{display:grid;grid-template-columns:76px 1fr;align-items:baseline;padding:18px 0;border-top:2px solid #E4E0D6}
.sn{font-family:Syne;font-weight:800;font-size:30px}.st{font-family:Syne;font-weight:800;font-size:32px;letter-spacing:-1px}.sd{font-size:27px;color:${SUB};margin-top:6px}
.px{position:absolute;width:72px;height:72px;background:linear-gradient(135deg,${A1},${A2})}`;
// last slide: no swipe arrow, share line instead
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<svg style="position:absolute;left:0;top:0" width="${W*N}" height="${H}"><defs><linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient></defs>
<path d="${d}" fill="none" stroke="url(#t)" stroke-width="8" opacity=".9"/></svg>${pixels}
${slides.map((s,i)=>`<section class="s" style="left:${i*W}px">${s}</section>`).join('')}</body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W*N,height:H}});
await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
for(let i=0;i<N;i++)await p.screenshot({path:`${D}/png/slide-${String(i+1).padStart(2,'0')}.png`,clip:{x:i*W,y:0,width:W,height:H}});
await p.screenshot({path:process.argv[2]||`${D}/strip-preview.png`,scale:'css'});await b.close();})();
