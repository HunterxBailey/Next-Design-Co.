// Real estate office flyer, US Letter (8.5 x 11 in). Writes flyer-real-estate.pdf (for printing)
// and flyer-real-estate.png (for sharing). Run: node generate-flyer.js  (needs Playwright)
// To fill in your contact details, edit CONTACT below and run it again.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const D=__dirname, FONTS=path.join(D,'../../nextdesign-site/assets/fonts/');
const CONTACT={phone:'',email:'',instagram:'@nextdesigncompany',website:''}; // empty = a blank line to write on

const QR=fs.readFileSync(path.join(D,'instagram-qr.svg'),'utf8'); // links to instagram.com/nextdesigncompany
const f=n=>'data:font/woff2;base64,'+fs.readFileSync(FONTS+n).toString('base64');
const INK='#0D0D12',PAPER='#F5F2EB',A1='#FF4D2E',A2='#FF2E7E';
const mark=(ink,id,s)=>`<svg viewBox="0 0 120 120" width="${s}" height="${s}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient></defs><rect x="8" y="8" width="24" height="104" fill="${ink}"/><path d="M60 8 A52 52 0 0 1 60 112 L60 88 A28 28 0 0 0 60 32 Z" fill="${ink}"/><path d="M8 8 H34 L74 112 H48 Z" fill="url(#${id})"/><rect x="94" y="8" width="18" height="18" fill="url(#${id})"/></svg>`;
const ic={ // simple line icons
 web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
 ad:'<path d="M4 10v4h3l6 4V6L7 10H4z"/><path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/>',
 post:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M9 18h6M8 7l4-3 4 3v5H8z"/>',
 brand:'<path d="M12 2.8l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L3 9.4l6.2-.9z"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${ic[k]}</svg>`;
const services=[
 ['web','Agent websites','Your own site with listings, reviews and a contact form, so leads come to you, not a portal.'],
 ['ad','Listing &amp; open-house ads','Instagram and Facebook ads that put your listings in front of local buyers and sellers.'],
 ['post','Social media','“Just listed”, “Just sold” and open-house posts in your brand, ready to post.'],
 ['brand','Personal branding','A logo, colours and templates that make you the agent people remember.'],
];
const line=(label,val)=>`<div class="ci"><span class="cl">${label}</span>${val?`<span class="cv">${val}</span>`:'<span class="blank"></span>'}</div>`;

// phone mockup showing a sample "Just listed" post
const phone=`<div class="phone"><div class="screen">
 <div class="ph-top">${mark(INK,'pm',22)}<b>youragency</b><span>Sponsored</span></div>
 <div class="post">
  <svg viewBox="0 0 300 220" width="100%" style="display:block">
   <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB199"/><stop offset="1" stop-color="#FF7AA8"/></linearGradient></defs>
   <rect width="300" height="220" fill="url(#sky)"/><circle cx="238" cy="58" r="26" fill="#FFE3D6" opacity=".9"/>
   <rect y="170" width="300" height="50" fill="#2B2B33"/>
   <path d="M70 110 L150 52 L230 110 Z" fill="${INK}"/><rect x="84" y="108" width="132" height="64" fill="${PAPER}"/>
   <rect x="138" y="128" width="26" height="44" fill="${INK}"/><rect x="98" y="122" width="26" height="22" fill="#8FB8D8"/><rect x="178" y="122" width="26" height="22" fill="#8FB8D8"/>
   <rect x="24" y="130" width="10" height="42" fill="#3A2A22"/><circle cx="29" cy="118" r="22" fill="#2F6B4F"/><circle cx="275" cy="124" r="18" fill="#2F6B4F"/><rect x="271" y="134" width="8" height="38" fill="#3A2A22"/>
  </svg>
  <div class="tagjl">JUST LISTED</div>
  <div class="pcap"><b>4 bed · 3 bath</b><span>Open house Sat 1–3pm</span></div>
 </div>
 <div class="ph-cta">Book a showing <span>›</span></div>
</div></div>`;

const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@page{size:8.5in 11in;margin:0}
@font-face{font-family:S;font-weight:800;src:url(${f('Syne-ExtraBold.woff2')})}
@font-face{font-family:G;font-weight:500;src:url(${f('SpaceGrotesk-Medium.woff2')})}@font-face{font-family:G;font-weight:600;src:url(${f('SpaceGrotesk-SemiBold.woff2')})}
*{box-sizing:border-box;margin:0}
html,body{width:8.5in;height:11in}
body{background:#fff;color:${INK};font-family:G;font-weight:500;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;width:8.5in;height:11in;padding:.35in;display:flex;flex-direction:column;gap:.14in}
.page>*{flex-shrink:0}
.hero{position:relative;background:${INK};color:${PAPER};border-radius:.22in;padding:.36in .45in .42in;overflow:hidden;display:grid;grid-template-columns:1fr 2.35in;gap:.25in;align-items:center}
.brand{display:flex;align-items:center;gap:10px;margin-bottom:.22in}.brand b{font-family:S;font-size:25px;letter-spacing:-.5px;line-height:.9;display:block}.brand small{font-weight:600;font-size:8px;letter-spacing:.32em;opacity:.7}
.eye{display:inline-block;background:linear-gradient(120deg,${A1},${A2});color:#fff;font-weight:600;font-size:12px;letter-spacing:.14em;padding:6px 12px;border-radius:99px}
h1{font-family:S;font-size:40px;line-height:1;letter-spacing:-1.5px;margin-top:16px}
.g{background:linear-gradient(120deg,${A1},${A2});-webkit-background-clip:text;color:transparent}
.sub{font-size:14.5px;line-height:1.45;color:#C9C6D0;margin-top:14px;max-width:3.9in}
.thread{position:absolute;left:0;right:0;bottom:0;z-index:0}
.hero>div{position:relative;z-index:1}
.px{position:absolute;width:.42in;height:.42in;right:.45in;top:.42in;background:linear-gradient(135deg,${A1},${A2})}
.phone{position:relative;z-index:1;width:2.2in;background:#1E1E26;border-radius:30px;padding:9px;box-shadow:0 18px 40px rgba(0,0,0,.45);transform:rotate(3deg)}
.screen{background:#fff;color:${INK};border-radius:22px;overflow:hidden}
.ph-top{display:flex;align-items:center;gap:6px;padding:9px 10px;font-size:10px}.ph-top b{font-size:10.5px}.ph-top span{margin-left:auto;color:#888;font-size:8.5px}
.post{position:relative}.tagjl{position:absolute;left:10px;top:10px;background:${INK};color:#fff;font-family:S;font-size:12px;letter-spacing:.5px;padding:5px 9px;border-radius:4px}
.pcap{display:flex;justify-content:space-between;align-items:baseline;padding:8px 10px;font-size:9.5px}.pcap span{color:#666}
.ph-cta{display:flex;justify-content:space-between;margin:0 10px 12px;padding:8px 11px;border-radius:8px;background:linear-gradient(120deg,${A1},${A2});color:#fff;font-weight:600;font-size:10.5px}
h2{font-family:S;font-size:23px;letter-spacing:-.5px;line-height:1.05}
.svc{display:grid;grid-template-columns:1fr 1fr;gap:.16in}
.card{display:grid;grid-template-columns:.56in 1fr;gap:.15in;align-items:start;border:1.5px solid #E7E3DA;border-radius:.16in;padding:.17in .18in}
.ib{width:.56in;height:.56in;border-radius:.13in;background:${INK};display:grid;place-items:center}
.card:nth-child(2) .ib,.card:nth-child(3) .ib{background:linear-gradient(135deg,${A1},${A2})}
.card h3{font-family:S;font-size:17px;letter-spacing:-.3px;line-height:1.1}.card p{font-size:12.5px;line-height:1.42;color:#4A4952;margin-top:5px}
.why{display:grid;grid-template-columns:repeat(3,1fr);gap:.16in;background:${PAPER};border-radius:.16in;padding:.18in .24in}
.why b{display:block;font-family:S;font-size:15px;letter-spacing:-.2px}.why span{display:block;font-size:12px;line-height:1.4;color:#55545C;margin-top:4px}
.contact{margin-top:auto;display:grid;grid-template-columns:2.35in 1fr 1.12in;gap:.25in;align-items:center;border:2px solid ${INK};border-radius:.18in;padding:.2in .28in}
.contact h2{font-size:28px}.contact p{font-size:13px;color:#4A4952;margin-top:8px;line-height:1.4}
.cis{display:grid;gap:.13in}.ci{display:flex;align-items:flex-end;gap:10px;font-size:13.5px}
.cl{font-weight:600;white-space:nowrap;width:.95in}.cv{font-weight:600;flex:1;border-bottom:1.5px solid transparent;padding-bottom:1px}
.qr{text-align:center}.qr svg{width:1.12in;height:1.12in;display:block}.qr span{display:block;font-size:10px;font-weight:600;margin-top:6px;letter-spacing:.02em}.blank{flex:1;border-bottom:1.5px solid #9A98A2;height:18px}
.foot{display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#6A6873}
.foot .dm{font-weight:600;color:${INK}}
</style></head><body><div class="page">
 <section class="hero">
  <div>
   <div class="brand">${mark(PAPER,'m1',44)}<div><b>next</b><small>DESIGN COMPANY</small></div></div>
   <span class="eye">FOR REAL ESTATE AGENTS</span>
   <h1>Your listings<br>deserve to<br>be <span class="g">seen.</span></h1>
   <p class="sub">We build the websites, social media and ads that help agents get noticed, win more listings and sell them faster.</p>
  </div>
  ${phone}
  <svg class="thread" viewBox="0 0 800 120" preserveAspectRatio="none" height="60" width="100%"><defs><linearGradient id="t"><stop offset="0" stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient></defs><path d="M-10 100 C 200 60, 420 125, 810 70" stroke="url(#t)" stroke-width="4" fill="none"/></svg>
 </section>
 <h2>Marketing that works as hard as you do</h2>
 <div class="svc">${services.map(([k,t,d])=>`<div class="card"><div class="ib">${icon(k)}</div><div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div>
 <div class="why">
  <div><b>Fast turnaround</b><span>Built with Claude AI, so your marketing is ready in days, not weeks.</span></div>
  <div><b>Fair prices</b><span>Agency-quality work at prices that make sense for an independent agent.</span></div>
  <div><b>Made for you</b><span>Real people plan and check everything, so it looks and sounds like you.</span></div>
 </div>
 <section class="contact">
  <div><h2>Get a <span class="g">free quote.</span></h2><p>Tell us about your business and we’ll put together a plan and a clear price. No pressure.</p></div>
  <div class="cis">${line('Call or text',CONTACT.phone)}${line('Email',CONTACT.email)}${line('Instagram',CONTACT.instagram)}${line('Website',CONTACT.website)}</div>
  <div class="qr">${QR}<span>Scan for Instagram</span></div>
 </section>
 <div class="foot"><span>Websites · Listing ads · Social media · Branding</span><span class="dm">Instagram: @nextdesigncompany · DM us “NEXT”</span></div>
</div></body></html>`;

(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:816,height:1056},deviceScaleFactor:2});
await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.pdf({path:path.join(D,'flyer-real-estate.pdf'),width:'8.5in',height:'11in',printBackground:true,margin:{top:0,right:0,bottom:0,left:0}});
await p.screenshot({path:path.join(D,'flyer-real-estate.png')});
const over=await p.evaluate(()=>{const pg=document.querySelector('.page').getBoundingClientRect().bottom,f=document.querySelector('.foot').getBoundingClientRect().bottom,h=document.querySelector('.hero'),t=h.querySelector('.sub').getBoundingClientRect().bottom;return {footBottom:Math.round(f),limit:Math.round(pg-.3*96),subClipped:t>h.getBoundingClientRect().bottom-20}});
console.log('content overflows page:',over);await b.close();})();
