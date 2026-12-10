// Renders Pinterest pins (1000x1500) and share images (1200x630) in the Make Do & Measure look.
// The words come from src/guides.py; the letters for name charts come from the site's own tools.js.
// Run from the repo folder (needs Node and Playwright):  node src/pins/make.js
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const ROOT=path.join(__dirname,'..','..'),OUT=path.join(ROOT,'docs');
const PINS=JSON.parse(execFileSync('python3',['-c','import json,sys;sys.path.insert(0,"src");from guides import GUIDES;print(json.dumps({k:v["pin"]+(v.get("ex",[]),) for k,v in GUIDES.items()}))'],{cwd:ROOT}));
const js=fs.readFileSync(path.join(OUT,'assets','tools.js'),'utf8'),fi=js.indexOf('const F={');
const F=Function(js.slice(fi,js.indexOf('}',fi)+1)+';return F')();
const INK='#22202A',TEAL='#0E6E73',YEL='#F2C230',PINK='#FF8FA8',SOFT='#F7F5F0',LINE='#E2DEDA',MUTED='#57535F';

const tape=(W,H=56)=>{const cm=W/22;let t='';for(let i=0;i*cm/10<=W;i++){const x=i*cm/10,big=i%10==0,mid=i%5==0;t+=`<line x1="${x}" y1="0" x2="${x}" y2="${big?24:mid?16:10}" stroke="${INK}" stroke-width="${big?2.5:1.5}"/>`;if(big&&i>0)t+=`<text x="${x-6}" y="${H-10}" text-anchor="end" font-size="18" font-family="Nunito Sans" font-weight="800" fill="${INK}">${i/10}</text>`}
  return `<svg width="${W}" height="${H}" style="display:block"><rect width="${W}" height="${H}" fill="${YEL}"/>${t}</svg>`};

const bars=(rows)=>`<div class="bars">${rows.map(([l,w,cls,n])=>`<div class="bar"><span>${l}</span><div class="track"><div class="fill ${cls||''}" style="width:${w}%"></div></div><b>${n}</b></div>`).join('')}</div>`;
const stitches=()=>{let h='';for(let s=0;s<9;s++){h+='<i></i>'.repeat(s<8?9:8);if(s<8)h+='<i class="n"></i>'}return `<div class="sts">${h}</div>`};
const STRIPE_SETS={sherbet:['#0E6E73','#F2C230','#FF8FA8','#F1E8D6'],sea:['#1F3B5A','#F1E8D6','#5FA8B8','#E8B04A'],berry:['#7A2348','#FF8FA8','#F7F5F0','#22202A']};
// Stripes as the generator draws them: whole rows of solid Vs on a slightly darker gap, lined up with every colour change.
const stripeSVG=(W,H,cols,widths)=>{const sum=widths.reduce((a,b)=>a+b,0),k=Math.max(1,Math.round(H/(sum*24))),rh=H/(sum*k),pw=rh*1.25;let y=0,o='';
  widths.forEach((w,i)=>{o+=`<rect x="0" y="${y}" width="${W}" height="${w*k*rh+.5}" fill="${cols[i%cols.length]}"/>`;y+=w*k*rh});
  const leg=f=>{const X=v=>f?pw-v*pw:v*pw,Y=v=>v*rh;return `M${X(.5)},${Y(.97)} C${X(.16)},${Y(.82)} ${X(.02)},${Y(.36)} ${X(.1)},${Y(.04)} C${X(.34)},${Y(.1)} ${X(.5)},${Y(.48)} ${X(.5)},${Y(.97)}Z`};
  const id='k'+Math.round(rh*100);
  return `<svg width="${W}" height="${H}" style="display:block;border-radius:14px"><defs><pattern id="${id}" width="${pw}" height="${rh}" patternUnits="userSpaceOnUse"><path d="M0,0H${pw}V${rh}H0Z${leg(0)}${leg(1)}" fill="rgba(0,0,0,.13)" fill-rule="evenodd"/><path d="${leg(0)}${leg(1)}" fill="rgba(255,255,255,.07)"/></pattern></defs>${o}<rect width="${W}" height="${H}" fill="url(#${id})"/></svg>`};
const nameChart=(word,cell)=>{const L=[...word].map(c=>F[c].split(' '));const cols=L.length*6+1,rows=9;let o='';
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const li=Math.floor((c-1)/6),lc=(c-1)%6,lr=r-1;const on=c>0&&lc<5&&lr>=0&&lr<7&&L[li]&&L[li][lr][lc]=='#';
    o+=`<rect x="${c*cell}" y="${r*cell}" width="${cell}" height="${cell}" fill="${on?INK:PINK}" stroke="rgba(34,32,42,.25)" stroke-width="1"/>`}
  return `<svg width="${cols*cell}" height="${rows*cell}" style="display:block;border-radius:8px">${o}</svg>`};
const gauge=(mm)=>`<svg width="260" height="260" style="display:block"><circle cx="130" cy="130" r="120" fill="none" stroke="${LINE}" stroke-width="3" stroke-dasharray="8 8"/><circle cx="130" cy="130" r="${mm*9.6/2*2.5}" fill="${YEL}" stroke="${INK}" stroke-width="4"/></svg>`;
const sizes=(rows,on)=>`<table class="sz"><tr><th>Metric</th><th>US</th><th>Old UK</th></tr>${rows.map(r=>`<tr${r[0]==on+' mm'?' class="on"':''}>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const terms=(pairs)=>`<div class="terms">${pairs.map(([a,b])=>`<div><s>${a}</s><span>→</span><mark>${b}</mark></div>`).join('')}</div>`;

// the picture on each card
const VIS={
 'enough-yarn':(w,k='')=>k.startsWith('crochet')?bars([["You'll need",100,'w','1,820 m'],['You have',88,'','1,600 m']]):bars([["You'll need",100,'w','1,400 m'],['You have',86,'','1,200 m']]),
 'yarn-swap':()=>bars([['Pattern, per 100 g',97,'w','224 m'],['Yours, per 100 g',100,'','230 m']]),
 'cast-on-tail':()=>bars([['For the stitches',100,'w','1.52 m'],['Spare',15,'','23 cm'],['To weave in',10,'','15 cm']]),
 'tension-converter':()=>bars([['Pattern width',91,'w','50 cm'],['At your tension',91,'','50 cm']]),
 'increase-decrease-evenly':()=>stitches(),
 'stripes':(w)=>stripeSVG(w,200,[TEAL,YEL,PINK],[6,6,6]),
 'name-chart':(w)=>nameChart('ROSE',Math.floor(w/27)),
 'needle-sizes':()=>sizes([['3.5 mm','4','–'],['4 mm','6','8'],['4.5 mm','7','7']],4),
 'hook-sizes':()=>sizes([['3.75 mm','F/5','–'],['4 mm','G/6','8'],['4.5 mm','7','7']],4),
 'uk-us-terms':()=>terms([['cast off','bind off'],['stocking stitch','stockinette'],['tension','gauge']]),
 'uk-us-converter':()=>terms([['double crochet','single crochet'],['treble','double crochet'],['miss','skip']]),
 'row-counter':()=>`<div style="display:grid;gap:16px"><div style="font:400 150px/1 'Young Serif';text-align:center">37</div><div style="background:${TEAL};color:#fff;border-radius:999px;text-align:center;font:800 40px/1 'Nunito Sans';padding:26px">Add a row</div></div>`,
 'yarn-weights':()=>`<table class="sz"><tr><th>UK</th><th>US</th><th>Australia</th></tr>${[['4 ply','Fingering','4 ply'],['DK','Light worsted','8 ply'],['Aran','Worsted','10 ply']].map(r=>`<tr${r[0]=='DK'?' class="on"':''}>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`,
};

const CSS=`<link href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Nunito+Sans:wght@400;600;700;800&display=block" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;font-family:'Nunito Sans',sans-serif;color:${INK};background:#fff}
.pg{display:flex;flex-direction:column;overflow:hidden;background:#fff}.pg>*{flex-shrink:0}
.top{background:${SOFT};font:400 38px 'Young Serif';padding:30px 56px}
.pill{display:inline-block;background:${PINK};color:${INK};font:800 22px/1 'Nunito Sans';letter-spacing:.08em;text-transform:uppercase;padding:12px 20px;border-radius:999px}
h1{font:400 112px/1.0 'Young Serif';letter-spacing:-.015em;margin:26px 0 0;text-wrap:balance}
.sub{font-size:44px;line-height:1.25;color:${MUTED};margin:22px 0 0;font-weight:600;text-wrap:balance}
.card{border:5px solid ${TEAL};border-radius:34px;padding:34px 40px;box-shadow:14px 14px 0 ${PINK};background:#fff}
.big{font:400 88px/1.05 'Young Serif';letter-spacing:-.01em}
.note{font-size:36px;margin:14px 0 32px;font-weight:600}
.note b{background:linear-gradient(transparent 55%,${PINK} 55%)}
.bars{display:grid;gap:18px}.bar{display:grid;grid-template-columns:270px 1fr auto;gap:18px;align-items:center;font-size:30px;font-weight:600}
.track{height:46px;background:${SOFT};border-radius:9px;overflow:hidden}.fill{height:100%;background:${TEAL};border-radius:9px}
.fill.w{background-color:${YEL};background-image:repeating-linear-gradient(90deg,${INK} 0,${INK} 2px,transparent 2px,transparent 12px);background-size:100% 9px;background-repeat:no-repeat}
.bar b{font-size:30px;font-weight:800}
.sz{width:100%;border-collapse:collapse;font-size:32px}.sz th{text-align:left;color:${MUTED};font-weight:700;font-size:26px;padding:8px 14px}.sz td{padding:12px 14px;border-top:2px solid ${LINE};font-weight:700}.sz tr.on td{background:${PINK}}
.small{font-size:22px;color:${MUTED};margin:12px 0 0}
.sts{display:flex;flex-wrap:wrap;gap:5px}.sts i{width:18px;height:28px;border-radius:7px 7px 3px 3px;background:${LINE}}.sts i.n{background:${PINK};box-shadow:inset 0 0 0 2.5px ${INK};height:36px;margin-top:-4px}
.terms{display:grid;gap:18px;font-size:38px;font-weight:700}.terms div{display:flex;gap:14px;align-items:baseline;flex-wrap:wrap}.terms s{color:${MUTED};text-decoration-thickness:2px}.terms span{color:${TEAL}}
.terms mark{background:${PINK};color:${INK};border-radius:8px;padding:2px 10px}
.exhead{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:18px}
.expill{background:${YEL};color:${INK};font:800 22px/1 'Nunito Sans';letter-spacing:.08em;text-transform:uppercase;padding:10px 16px;border-radius:999px}
.exhead small{font-size:24px;color:${MUTED};font-weight:700}
.lab{font:800 22px 'Nunito Sans';letter-spacing:.06em;text-transform:uppercase;color:${MUTED};margin:0 0 10px}
.ins{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:8px}
.in{border:2.5px solid ${LINE};border-radius:16px;padding:10px 16px;background:${SOFT}}
.in i{display:block;font-style:normal;font-size:20px;font-weight:700;color:${MUTED}}
.in b{font-size:28px;font-weight:800}
.arrow{display:flex;align-items:center;gap:14px;margin:14px 0 6px}.arrow:after{content:"";flex:1;height:2.5px;background:${LINE}}
.arrow svg{flex:none}
.foot{background:${INK};color:#fff;border-top:14px solid ${YEL};font:800 36px 'Nunito Sans';padding:30px 56px;display:flex;justify-content:space-between;align-items:center;margin-top:auto}
.foot span{font:400 30px 'Young Serif';color:#d9d5df}
.go{display:inline-block;background:${TEAL};color:#fff;font:800 30px 'Nunito Sans';border-radius:999px;padding:18px 34px}
</style>`;

const craftOf=k=>k.startsWith('knitting')?'knitting':'crochet';
const exBlock=ex=>`<div class="exhead"><span class="expill">Example</span><small>Try it with your own numbers</small></div>
  <div class="lab">You put in</div><div class="ins">${ex.map(([l,v])=>`<div class="in"><i>${l}</i><b>${v}</b></div>`).join('')}</div>
  <div class="arrow"><svg width="34" height="34" viewBox="0 0 34 34"><path d="M17 5v22M8 19l9 9 9-9" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="lab" style="margin:0">The tool tells you</span></div>`;
const pinHTML=(key,[h,sub,big,note,ex])=>{const tool=key.split('/')[1],W=1000,inner=W-112-84;
  return `${CSS}<div class="pg" style="width:${W}px;height:1500px"><div class="top">Make Do &amp; Measure</div>${tape(W)}
  <div style="padding:40px 56px 0;display:flex;flex-direction:column;flex:1">
   <div><span class="pill">Free ${craftOf(key)} tool</span></div><h1>${h}</h1><p class="sub">${sub}</p>
   <div style="flex:1;display:flex;align-items:center"><div class="card" style="width:100%">${exBlock(ex||[])}<div class="big"${big.length>16?' style="font-size:68px"':''}>${big}</div><p class="note">${note}</p>${VIS[tool](inner,key)}</div></div>
  </div><div class="foot">makedoandmeasure.co.uk<span>Try it free</span></div></div>`};
const shareHTML=(key,[h,sub,big,note])=>{const tool=key.split('/')[1];
  return `${CSS}<style>h1{font-size:62px}.sub{font-size:28px;margin-top:14px}.big{font-size:46px}.note{font-size:24px;margin:8px 0 18px}.bar{grid-template-columns:170px 1fr auto;font-size:20px}.bar b{font-size:20px}.track{height:26px}.terms{font-size:24px}.card{padding:26px 28px;box-shadow:10px 10px 0 ${PINK};border-width:4px}.pill{font-size:18px;padding:10px 16px}</style>
  <div class="pg" style="width:1200px;height:630px"><div class="top" style="font-size:30px;padding:20px 48px">Make Do &amp; Measure</div>${tape(1200,44)}
  <div style="display:grid;grid-template-columns:1fr 500px;gap:44px;padding:24px 48px;flex:1;align-items:center">
   <div><span class="pill">Free ${craftOf(key)} tool</span><h1 style="margin-top:20px">${h}</h1><p class="sub">${sub}</p></div>
   <div class="card"><div class="big"${big.length>16?' style="font-size:68px"':''}>${big}</div><p class="note">${note}</p>${['increase-decrease-evenly','stripes','needle-sizes','hook-sizes','name-chart','row-counter','yarn-weights'].includes(tool)?'':VIS[tool](440,key)}</div></div>
  <div class="foot" style="padding:16px 48px;font-size:26px;border-top-width:10px">makedoandmeasure.co.uk<span style="font-size:24px">Free tools for knitters and crocheters</span></div></div>`};
// home and craft hub share images
const hubHTML=(label,sub)=>`${CSS}<div class="pg" style="width:1200px;height:630px"><div class="top" style="font-size:30px;padding:20px 48px">Make Do &amp; Measure</div>${tape(1200,44)}
  <div style="display:grid;grid-template-columns:1fr 360px;gap:44px;padding:28px 48px;flex:1;align-items:center"><div><span class="pill">Free little tools</span><h1 style="font-size:64px;margin-top:18px">${label}</h1><p class="sub" style="font-size:32px">${sub}</p></div>
  ${stripeSVG(360,340,STRIPE_SETS.sherbet,[2,2,4,6,10])}</div>
  <div class="foot" style="padding:16px 48px;font-size:26px;border-top-width:10px">makedoandmeasure.co.uk<span style="font-size:24px">Metric first, UK and US side by side</span></div></div>`;
// extra stripe-inspiration pins
const stripePin=(name,cols,widths,title,sub)=>`${CSS}<div class="pg" style="width:1000px;height:1500px"><div class="top">Make Do &amp; Measure</div>${tape(1000)}
  <div style="padding:48px 56px 0"><span class="pill">${name}</span><h1 style="font-size:96px">${title}</h1><p class="sub" style="font-size:36px">${sub}</p></div>
  <div style="padding:36px 56px 40px;flex:1;display:flex">${stripeSVG(888,720,cols,widths)}</div>
  <div class="foot">makedoandmeasure.co.uk<span>Plan yours free</span></div></div>`;

(async()=>{const b=await chromium.launch();const ctx=await b.newContext({deviceScaleFactor:1});const p=await ctx.newPage();
 const shot=async(html,w,h,file)=>{await p.setViewportSize({width:w,height:h});await p.setContent(`<!doctype html><html><body>${html}</body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
   const fb=await p.evaluate(()=>{const f=document.querySelector('.foot');return f?f.getBoundingClientRect().bottom:0});if(fb>h+1)console.log('OVERFLOW',file,fb);
   fs.mkdirSync(path.dirname(file),{recursive:true});await p.screenshot({path:file,clip:{x:0,y:0,width:w,height:h}});console.log(file)};
 const only=process.argv.slice(2);  // e.g. node src/pins/make.js crochet/enough-yarn: just those pins, no hub or extra images
 for(const [k,v] of Object.entries(PINS)){if(only.length&&!only.includes(k))continue;const n=k.replace('/','-');
   await shot(pinHTML(k,v),1000,1500,`${OUT}/pins/${n}.png`);await shot(shareHTML(k,v),1200,630,`${OUT}/assets/share/${n}.png`)}
 if(only.length){await b.close();return}
 await shot(hubHTML('Free tools for knitters and crocheters','Quick sums, metric first, with UK and US side by side.'),1200,630,`${OUT}/assets/share/home.png`);
 await shot(hubHTML('Knitting tools','Enough yarn, tension, stripes, needle sizes and more.'),1200,630,`${OUT}/assets/share/knitting.png`);
 await shot(hubHTML('Crochet tools','UK and US terms, hook sizes, stripes, name charts and more.'),1200,630,`${OUT}/assets/share/crochet.png`);
 await shot(stripePin('Fibonacci stripes',STRIPE_SETS.sherbet,[1,1,2,3,5,8],'Fibonacci stripes','Stripes that grow 1, 1, 2, 3, 5, 8. Planned, never boring.'),1000,1500,`${OUT}/pins/extra-fibonacci-stripes.png`);
 await shot(stripePin('Stripe idea',STRIPE_SETS.sea,[6,2,6,2,3,8,2,4],'Seaside stripes','Navy, cream, sea blue and sand, for a blanket or a Breton jumper.'),1000,1500,`${OUT}/pins/extra-seaside-stripes.png`);
 await shot(stripePin('Stripe idea',STRIPE_SETS.berry,[4,4,4,4,4,4,4,4],'Even stripes in berry and pink','Four colours, four rows each. Classic and calm.'),1000,1500,`${OUT}/pins/extra-berry-stripes.png`);
 await b.close()})();
