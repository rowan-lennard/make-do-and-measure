/* Make Do & Measure: the sums behind every tool.
   Each page holds one tool; the code for the others is skipped. */
{
const $=id=>document.getElementById(id);
const PAGE=document.body.dataset,CRO=PAGE.craft=='crochet';            // data-craft="knit|crochet", data-tool="enough-yarn" ...
let S={};try{S=JSON.parse(localStorage.getItem('mdm')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('mdm',JSON.stringify(S))}catch(e){}};
const fmt=n=>Math.round(n).toLocaleString('en-GB');
const plural=(n,w)=>n+' '+w+(n==1?'':'s');

/* tape measure */
const tape=$('tape');
if(tape){const drawTape=()=>{const W=tape.clientWidth,H=tape.clientHeight,cm=Math.max(36,Math.min(50,W/28));let t='';
  for(let i=0,x=0;x<W;i++,x=i*cm/10){const big=i%10==0,mid=i%5==0;t+=`<line x1="${x}" y1="0" x2="${x}" y2="${big?14:mid?10:6}" stroke="#22202A" stroke-width="${big?1.5:1}"/>`;if(big&&i>0)t+=`<text x="${x-4}" y="27" text-anchor="end" font-size="11" font-family="Nunito Sans,sans-serif" font-weight="700" fill="#22202A">${i/10}</text>`}
  tape.innerHTML=`<rect width="${W}" height="${H}" fill="#F2C230"/>${t}`};
  new ResizeObserver(drawTape).observe(tape)}

/* segmented buttons and inputs that remember their values */
const seg=(id,key,def,cb)=>{const el=$(id);const set=v=>{S[key]=v;el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));cb()};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(b){set(b.dataset.v);save()}});set(S[key]||def)};
const bind=(ids,cb)=>ids.forEach(id=>{const el=$(id);if(S[id]!=null)el.value=S[id];el.addEventListener('input',()=>{S[id]=el.value;save();cb()})});
const copyBtn=(id,label,get)=>$(id).addEventListener('click',()=>{const b=$(id);navigator.clipboard.writeText(get()).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent=label,1500)},()=>{b.textContent='Copy blocked here';setTimeout(()=>b.textContent=label,1500)})});

/* enough yarn */
if($('enough-yarn')){
// Yarn weights, thinnest first. The option values are names, so a saved choice stays right if weights are added.
const WK=['lace','4ply','dk','aran','chunky','superchunky'],W=['Lace','4 ply (fingering)','DK (light worsted)','Aran (worsted)','Chunky (bulky)','Super chunky (super bulky)'];
if(/^[0-3]$/.test(S['y-weight']||''))S['y-weight']=WK[+S['y-weight']+1];
// Metres for each weight: lace is about 1.3 times 4 ply, super chunky about 0.6 times chunky.
const P=[['hat','Hat, adult',[330,250,200,160,110,70]],['mitts','Mittens, adult',[330,250,200,160,110,70]],['socks','Socks, adult',[520,400,320,250,180,110]],['cowl','Cowl',[390,300,230,180,130,80]],['scarf','Scarf, 20 × 160 cm',[780,600,450,350,250,150]],['shawl','Shawl, 180 × 90 cm',[900,700,550,430,300,180]],['bj','Baby jumper, 6 to 12 months',[590,450,350,280,200,120]],['bb','Baby blanket, 75 × 90 cm',[1430,1100,850,650,450,270]],['jumper','Jumper, adult',[2350,1800,1400,1100,750,450],1],['cardi','Cardigan, adult',[2550,1950,1500,1200,820,500],1]];
const SZ=[['S, 86 to 91 cm',.88],['M, 97 to 102 cm',1],['L, 107 to 112 cm',1.12],['XL, 117 to 122 cm',1.25],['2XL, 127 to 132 cm',1.38]];
$('y-project').innerHTML=P.map(p=>`<option value="${p[0]}">${p[1]}</option>`).join('');
$('y-weight').innerHTML=W.map((w,i)=>`<option value="${WK[i]}">${w}</option>`).join('');
$('y-size').innerHTML=SZ.map((s,i)=>`<option value="${i}">${s[0]}</option>`).join('');
$('y-project').value='jumper';$('y-weight').value='dk';$('y-size').value='1';
const yarn=()=>{const p=P.find(x=>x[0]==$('y-project').value)||P[0],w=Math.max(0,WK.indexOf($('y-weight').value)),sz=SZ[+$('y-size').value]||SZ[1],own=S.ysrc=='pattern',u=S.yunit=='yd'?.9144:1,pu=S.ypunit=='yd'?.9144:1;
  $('y-pat-f').hidden=!own;$('y-project-f').hidden=own;$('y-weight').parentNode.hidden=own;$('y-size-f').hidden=own||!p[3];
  const need=own?Math.round((+$('y-pat').value||0)*pu):Math.round(p[2][w]*(p[3]?sz[1]:1)*(CRO?1.3:1)/10)*10;
  const per=(+$('y-per').value||0)*u,have=(+$('y-balls').value||0)*per,spare=have-need;
  let big,sub,cls;
  if(own&&!need){big='Add your pattern\'s figure';sub='Patterns usually give the total length, or a number of balls and their length, for each size.';cls=''}
  else if(!per){big='Add your ball length';sub='It\'s printed on the ball band, in metres or yards.';cls=''}
  else if(spare>=need*.1){big='Yes, you\'ve got enough';sub=`About <b class="hl">${fmt(spare)} m spare</b>.`;cls='good'}
  else if(spare>=0){big='Cutting it fine';sub=`Enough on paper, with only <b class="hl">${fmt(spare)} m spare</b>. One more ball from the same dye lot would be safer.`;cls='bad'}
  else{const more=Math.ceil(-spare/per);big='Not quite';sub=`You're about ${fmt(-spare)} m short. Get <b class="hl">${plural(more,'more ball')}</b>, ideally from the same dye lot.`;cls='bad'}
  $('y-big').textContent=big;$('y-big').className='big '+cls;$('y-sub').innerHTML=sub;
  const m=Math.max(need,have,1);$('y-need-b').style.width=need/m*100+'%';$('y-have-b').style.width=have/m*100+'%';$('y-have-b').style.background=need>0&&have>need?`linear-gradient(90deg,var(--teal) ${need/have*100}%,var(--pink) 0)`:'';
  $('y-need').textContent=(own?'':'≈ ')+fmt(need)+' m';$('y-have').textContent=fmt(have)+' m';
  $('y-note').textContent=own?`Using your pattern's figure of ${S.ypunit=='yd'?`${fmt(+$('y-pat').value)} yd, which is ${fmt(need)} m`:`${fmt(need)} m`}${S.yunit=='yd'?`. Your yarn comes to ${fmt(have)} m`:''}. If the pattern only gives balls, multiply the number of balls by the length of one.`:`A typical ${p[1].toLowerCase()}${p[3]?' in size '+sz[0].split(',')[0]:''} in ${W[w].split(' (')[0]} takes about ${fmt(need)} m in ${CRO?'plain crochet':'stocking stitch'}${have>need&&need>0?' (pink shows the spare)':''}. ${CRO?'Bobbles, puffs and clusters':'Cables and textured stitches'} use more, so your pattern's own figure wins if it has one.`};
bind(['y-project','y-weight','y-size','y-balls','y-per','y-pat'],yarn);seg('y-unit','yunit','m',yarn);seg('y-src','ysrc','typical',yarn);seg('y-pat-unit','ypunit','m',yarn);
yarn()}

/* tension */
if($('tension')){
const tens=()=>{const ps=+$('g-ps').value,pr=+$('g-pr').value,ys=+$('g-ys').value,yr=+$('g-yr').value,c=+$('g-cast').value,r=+$('g-rows').value;
  if(!(ps>0&&ys>0&&c>0)){$('g-big').textContent='Add both tensions';$('g-sub').textContent='Stitches per 10 cm from the pattern and from your swatch.';return}
  const w=c/ps*10,yc=Math.round(w*ys/10),yw=c/ys*10;
  $('g-big').textContent=CRO?`Work ${yc} stitches`:`Cast on ${yc}`;
  const rowsOK=pr>0&&yr>0&&r>0;
  $('g-sub').textContent=(yc==c?'Same as the pattern. ':`Instead of ${c}. `)+(rowsOK?`Work ${Math.round(r/pr*yr)} rows instead of ${r}.`:'');
  const m=Math.max(w,yw);$('g-pw-b').style.width=w/m*100+'%';$('g-yw-b').style.width=yw/m*100+'%';
  $('g-pw').textContent=w.toFixed(1)+' cm';$('g-yw').textContent=yw.toFixed(1)+' cm';
  const d=(ys-ps)/ps;
  $('g-note').textContent=Math.abs(d)<.03?'Your tension is close enough to follow the pattern as written.':d<0?`You ${CRO?'crochet':'knit'} looser than the pattern. Going down a ${CRO?'hook':'needle'} size might match it, and then nothing needs changing. Shaping in stitch counts will need the same adjustment.`:`You ${CRO?'crochet':'knit'} tighter than the pattern. Going up a ${CRO?'hook':'needle'} size might match it, and then nothing needs changing. Shaping in stitch counts will need the same adjustment.`};
bind(['g-ps','g-pr','g-ys','g-yr','g-cast','g-rows'],tens);
tens()}

/* increase or decrease evenly */
if($('evenly')){
// Plain stitches: K7 in knitting, '1 dc in each of next 7 sts' in crochet (UK terms).
const run=len=>CRO?(len==1?'1 dc in next st':`1 dc in each of next ${len} sts`):`K${len}`;
const grp=(len,op,times)=>{if(times<=0)return'';const b=(len?run(len)+', ':'')+op;return times==1?b:`(${b}) ${times} times`};
const even=()=>{const n=Math.floor(+$('e-n').value),k=Math.floor(+$('e-k').value),inc=S.emode!='dec',flat=S.eway!='round',op=CRO?(inc?'2 dc in next st':'dc2tog'):(inc?'M1':'K2tog');
  $('e-keyl').textContent=inc?'increase':'decrease';
  const bad=t=>{$('e-big').textContent=t;$('e-sub').textContent='';$('e-code').textContent='';$('e-sts').innerHTML=''};
  if(!(n>=2&&k>=1))return bad('Add your stitch counts');
  if(!inc&&k>Math.floor(n/2))return bad(`You can take off at most ${Math.floor(n/2)}`);
  if(CRO&&inc&&k>n){bad(`At most ${n} increases fit`);$('e-sub').textContent=`That's 2 dc in every stitch. For more, work 3 dc into some stitches, or spread the increases over two rows.`;return}
  if(!CRO&&inc&&k>(flat?n-1:n)){bad(`At most ${flat?n-1:n} increases fit`);$('e-sub').textContent=`That's one between every pair of stitches. For more, knit into the front and back of each stitch (kfb), or spread the increases over two rows.`;return}
  const plain=inc?(CRO?n-k:n):n-2*k,segs=flat?k+1:k,b=Math.floor(plain/segs),e=plain%segs;
  const parts=[grp(b+1,op,e),grp(b,op,k-e)];if(flat&&b)parts.push(run(b));
  const txt=parts.filter(Boolean).join(', ')+'.';
  $('e-big').textContent=`${n} to ${inc?n+k:n-k} sts`;
  $('e-sub').textContent=`${inc?'Increase':'Decrease'} ${plural(k,'time')}, spaced as evenly as the numbers allow${flat?', with no shaping at the edges':''}.`;
  $('e-code').textContent=txt;
  let h='';for(let s=0;s<segs;s++){const len=s<e?b+1:b;h+='<i></i>'.repeat(len);if(s<k)h+=inc?'<i class="n"></i>':'<i class="n d"></i>'}
  $('e-sts').innerHTML=n+k<=400?h:''};
bind(['e-n','e-k'],even);seg('e-mode','emode','inc',even);seg('e-way','eway','flat',even);
copyBtn('e-copy','Copy instructions',()=>$('e-code').textContent);
even()}

/* row counter */
if($('counter')){
let n=Math.max(0,Math.floor(+S.rcount||0)),armed=0,lock=null;
const show=()=>{$('r-n').textContent=fmt(n);const rep=Math.floor(+$('r-rep').value||0),goal=Math.floor(+$('r-goal').value||0),t=[];
  if(rep>0&&n>0)t.push(`Row ${(n-1)%rep+1} of ${rep} in the repeat, repeat ${Math.floor((n-1)/rep)+1}`);
  if(goal>0)t.push(n>=goal?`All ${fmt(goal)} rows done`:`${plural(goal-n,'row')} to go`);
  $('r-sub').textContent=t.length?t.join('. ')+'.':n?'Tap the button at the end of each row.':'Tap the button when you finish a row.';
  $('r-less').disabled=n<=0};
const set=v=>{n=Math.max(0,v);S.rcount=n;save();show()};
$('r-add').addEventListener('click',()=>{set(n+1);if(navigator.vibrate)navigator.vibrate(15)});
$('r-less').addEventListener('click',()=>set(n-1));
// no pop-up to confirm: the first tap arms the button, a second tap within 3 seconds resets
$('r-reset').addEventListener('click',()=>{const b=$('r-reset');
  if(armed){clearTimeout(armed);armed=0;b.textContent='Start again';set(0);return}
  b.textContent='Tap again to reset';armed=setTimeout(()=>{armed=0;b.textContent='Start again'},3000)});
bind(['r-rep','r-goal'],show);
if('wakeLock' in navigator){$('r-wake-f').hidden=false;
  const grab=async()=>{if(S.rwake=='on'&&!lock&&document.visibilityState=='visible'){try{lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null})}catch(e){}}};
  seg('r-wake','rwake','off',()=>{if(S.rwake=='on')grab();else if(lock){lock.release();lock=null}});
  document.addEventListener('visibilitychange',grab)}
show()}

/* yarn weights: Craft Yarn Council categories, with UK, US and Australian names */
if($('weights')){
// short name, UK, US, Australia/NZ, category, needles, hooks, knitting tension (sts per 10 cm), length per 100 g, crochet tension (UK dc per 10 cm)
const YW=[['Lace','Lace, 1 ply, 2 ply','Lace','2 ply',0,'1.5 to 2.25 mm','1.5 to 2.25 mm','33 to 40','600 m or more','32 to 42 tr'],
 ['4 ply','4 ply','Fingering, sock','4 ply',1,'2.25 to 3.25 mm','2.25 to 3.5 mm','27 to 32','350 to 425 m','21 to 32 dc'],
 ['Sport','5 ply, sport','Sport','5 ply',2,'3.25 to 3.75 mm','3.5 to 4.5 mm','23 to 26','280 to 350 m','16 to 20 dc'],
 ['DK','DK (double knitting)','DK, light worsted','8 ply',3,'3.75 to 4.5 mm','4.5 to 5.5 mm','21 to 24','200 to 250 m','12 to 17 dc'],
 ['Aran','Aran','Worsted, Aran','10 ply',4,'4.5 to 5.5 mm','5.5 to 6.5 mm','16 to 20','160 to 200 m','11 to 14 dc'],
 ['Chunky','Chunky','Bulky','12 ply',5,'5.5 to 8 mm','6.5 to 9 mm','12 to 15','100 to 150 m','8 to 11 dc'],
 ['Super chunky','Super chunky','Super bulky','14 ply',6,'8 to 12.75 mm','9 to 15 mm','7 to 11','under 100 m','7 to 9 dc'],
 ['Jumbo','Jumbo','Jumbo','–',7,'12.75 mm or more','15 mm or more','6 or fewer','under 50 m','6 or fewer dc']];
$('w-pick').innerHTML=YW.map((r,i)=>`<option value="${i}">${r[0]}</option>`).join('');$('w-pick').value='3';
$('w-table').innerHTML='<thead><tr><th>UK</th><th>US</th><th>Australia</th><th>No.</th></tr></thead><tbody>'+YW.map((r,i)=>`<tr data-i="${i}"><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')+'</tbody>';
const draw=()=>{const i=+$('w-pick').value,r=YW[i]||YW[3];
  $('w-big').textContent=r[0];
  $('w-sub').textContent=`In the US: ${r[2].toLowerCase().replace('dk','DK').replace('aran','Aran')}. In Australia and New Zealand: ${r[3]=='–'?'no ply name':r[3]}. Yarn Council number ${r[4]}.`;
  const tool=CRO?[['Hooks',r[6]],['Needles',r[5]]]:[['Needles',r[5]],['Hooks',r[6]]];
  $('w-facts').innerHTML=tool.concat([['Tension',CRO?r[9]+' per 10 cm':r[7]+' sts per 10 cm'],['Length',r[8]+' per 100 g']]).map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join('');
  document.querySelectorAll('#w-table tr[data-i]').forEach(t=>t.classList.toggle('on',+t.dataset.i==i))};
bind(['w-pick'],draw);
$('w-table').addEventListener('click',e=>{const t=e.target.closest('tr[data-i]');if(t){$('w-pick').value=t.dataset.i;S['w-pick']=t.dataset.i;save();draw()}});
draw()}

/* needle and hook sizes */
const use=mm=>mm<=3.25?'4 ply, sock':mm<=4.5?'DK':mm<=5.5?'Aran':mm<=9?'chunky':'super chunky';
const sizeTool=(p,D,def)=>{
  $(p+'-pick').innerHTML=D.map((r,i)=>`<option value="${i}">${r[0]} mm</option>`).join('');$(p+'-pick').value=String(def);
  $(p+'-table').innerHTML='<thead><tr><th>Metric</th><th>US</th><th>Old UK</th><th>Usually for</th></tr></thead><tbody>'+D.map((r,i)=>`<tr data-i="${i}"><td>${r[0]} mm</td><td>${r[1]}</td><td>${r[2]}</td><td>${use(r[0])}</td></tr>`).join('')+'</tbody>';
  const draw=()=>{const i=+$(p+'-pick').value,r=D[i]||D[def];
    $(p+'-big').textContent=`${r[0]} mm`;
    $(p+'-sub').textContent=[r[1]!='–'?`US ${r[1]}`:'no exact US size',r[2]!='–'?`old UK ${r[2]}`:'no old UK size'].join(', ')+`. Usually for ${use(r[0])}.`;
    document.querySelectorAll(`#${p}-table tr[data-i]`).forEach(t=>t.classList.toggle('on',+t.dataset.i==i));
    const g=$(p+'-gauge'),Wd=g.clientWidth||300,s=Math.min(200/25,(Wd-20)/25),cx=Wd/2,cy=110;
    g.innerHTML=`<circle cx="${cx}" cy="${cy}" r="${25*s/2}" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${cx}" cy="${cy}" r="${Math.max(r[0]*s/2,2)}" fill="#F2C230" stroke="#22202A" stroke-width="2"/>`};
  bind([p+'-pick'],draw);
  $(p+'-table').addEventListener('click',e=>{const t=e.target.closest('tr[data-i]');if(t){$(p+'-pick').value=t.dataset.i;S[p+'-pick']=t.dataset.i;save();draw()}});
  new ResizeObserver(draw).observe($(p+'-gauge'));
  draw()};
if($('needles'))sizeTool('n',[[2,'0','14'],[2.25,'1','13'],[2.75,'2','12'],[3,'–','11'],[3.25,'3','10'],[3.5,'4','–'],[3.75,'5','9'],[4,'6','8'],[4.5,'7','7'],[5,'8','6'],[5.5,'9','5'],[6,'10','4'],[6.5,'10½','3'],[7,'–','2'],[7.5,'–','1'],[8,'11','0'],[9,'13','00'],[10,'15','000'],[12,'17','–'],[15,'19','–'],[20,'35','–'],[25,'50','–']],7);
if($('hooks'))sizeTool('h',[[2.25,'B/1','13'],[2.75,'C/2','11'],[3.25,'D/3','10'],[3.5,'E/4','9'],[3.75,'F/5','–'],[4,'G/6','8'],[4.5,'7','7'],[5,'H/8','6'],[5.5,'I/9','5'],[6,'J/10','4'],[6.5,'K/10½','3'],[7,'–','2'],[8,'L/11','0'],[9,'M/N-13','00'],[10,'N/P-15','000'],[12,'–','–'],[15,'P/Q','–'],[16,'Q','–'],[19,'S','–'],[25,'T/U/X','–']],5);

/* UK / US converter */
if($('terms')){
const TERMS={
 crochet:{
  uk:[['double crochet','single crochet'],['dc','sc'],['half treble crochet','half double crochet'],['half treble','half double crochet'],['htr','hdc'],['treble crochet','double crochet'],['treble','double crochet'],['tr','dc'],['double treble crochet','treble crochet'],['double treble','treble crochet'],['dtr','tr'],['triple treble crochet','double treble crochet'],['triple treble','double treble crochet'],['trtr','dtr'],['fphtr','fphdc'],['bphtr','bphdc'],['fptr','fpdc'],['bptr','bpdc'],['fpdtr','fptr'],['bpdtr','bptr'],['miss','skip'],['missed','skipped'],['ss','sl st'],['tension','gauge'],['yarn round hook','yarn over'],['yarn over hook','yarn over'],['yrh','yo'],['yoh','yo']],
  us:[['single crochet','double crochet'],['sc','dc'],['half double crochet','half treble'],['hdc','htr'],['double crochet','treble'],['dc','tr'],['treble crochet','double treble'],['treble','double treble'],['tr','dtr'],['double treble crochet','triple treble'],['double treble','triple treble'],['dtr','trtr'],['fphdc','fphtr'],['bphdc','bphtr'],['fpsc','fpdc'],['bpsc','bpdc'],['fpdc','fptr'],['bpdc','bptr'],['fptr','fpdtr'],['bptr','bpdtr'],['skip','miss'],['skipped','missed'],['sk','miss'],['gauge','tension'],['yarn over','yarn round hook'],['yo','yrh']]},
 knit:{
  uk:[['double moss stitch','moss stitch'],['moss stitch','seed stitch'],['reverse stocking stitch','reverse stockinette stitch'],['stocking stitch','stockinette stitch'],['cast off','bind off'],['cast-off','bind-off'],['casting off','binding off'],['tension','gauge'],['work straight','work even'],['yarn forward','yarn over'],['yarn round needle','yarn over'],['yarn over needle','yarn over'],['yfwd','yo'],['yf','yo'],['yrn','yo'],['yon','yo']],
  us:[['seed stitch','moss stitch'],['moss stitch','double moss stitch'],['reverse stockinette stitch','reverse stocking stitch'],['stockinette stitch','stocking stitch'],['stockinette','stocking stitch'],['bind off','cast off'],['bind-off','cast-off'],['binding off','casting off'],['bound off','cast off'],['gauge','tension'],['work even','work straight'],['yarn over','yarn forward'],['yo','yfwd']]}};
const SAMPLE={crochet:'Round 1: 6 dc into a magic ring, sl st to join. (6 sts)\nRound 2: 3 ch (counts as 1 tr), 1 tr in same st, 2 tr in each st around, sl st to top of 3-ch. (12 sts)\nRound 3: 2 ch, *htr2tog, 1 htr in next st, miss 1 st; rep from * to end.\nTension: 16 tr and 9 rows to 10 cm on a 4 mm hook.',
 knit:'Cast on 40 sts. Work 6 rows in moss stitch, then change to stocking stitch.\nNext row (RS): K2, yfwd, K2tog, knit to end.\nWork straight until piece measures 20 cm, ending with a WS row. Cast off.\nTension: 22 sts and 30 rows to 10 cm over stocking stitch.'};
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const caseLike=(o,r)=>o.length>1&&o==o.toUpperCase()?r.toUpperCase():o[0]!=o[0].toLowerCase()?r[0].toUpperCase()+r.slice(1):r;
const ccraft=PAGE.craft=='knit'?'knit':'crochet';
const conv=()=>{const dir=S.cdir||'uk',L=TERMS[ccraft][dir],map=new Map(L.map(([a,b])=>[a,b]));
  const alts=[...map.keys()].sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/[ -]/g,'[ -]')).join('|');
  const re=new RegExp(`(?<![A-Za-z])(${alts})(?![A-Za-z])`,'gi');
  const src=$('c-in').value;let html='',plain='',last=0,n=0;
  for(const m of src.matchAll(re)){const key=m[0].toLowerCase(),r=caseLike(m[0],map.get(key)||map.get(key.replace(/-/g,' '))||map.get(key.replace(/ /g,'-'))||m[0]);
    html+=esc(src.slice(last,m.index))+'<mark>'+esc(r)+'</mark>';plain+=src.slice(last,m.index)+r;last=m.index+m[0].length;n++}
  html+=esc(src.slice(last));plain+=src.slice(last);
  const from=dir=='uk'?'UK':'US',to=dir=='uk'?'US':'UK';
  $('c-big').textContent=src.trim()?`${plural(n,'term')} changed`:'Paste a pattern';
  $('c-sub').textContent=src.trim()?`Now in ${to} terms, with each change highlighted.`:`Anything from a single row to a whole page works.`;
  $('c-out').innerHTML=html||'<span class="hint">Your converted pattern will appear here.</span>';$('c-out').dataset.plain=plain;
  const t=src.toLowerCase(),looksUS=ccraft=='crochet'?/(^|[^a-z])(sc|hdc|single crochet|half double)([^a-z]|$)/.test(t):/(stockinette|bind off|bound off|seed stitch)/.test(t),looksUK=ccraft=='crochet'?/(^|[^a-z])(htr|half treble|miss)([^a-z]|$)/.test(t):/(stocking stitch|cast off|yfwd|work straight)/.test(t);
  const guess=looksUS&&!looksUK?'us':looksUK&&!looksUS?'uk':null;
  $('c-hint').textContent=guess?(guess==dir?`This looks like a ${from} pattern, so you're converting the right way.`:`This looks like a ${guess.toUpperCase()} pattern. Want to switch direction?`):'';
  $('c-switch').hidden=!guess||guess==dir;
  const seen=new Set();$('c-ref').innerHTML=`<thead><tr><th>${from}</th><th>${to}</th></tr></thead><tbody>`+L.filter(([a,b])=>{const k=a+b;if(seen.has(k))return false;seen.add(k);return true}).map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')+'</tbody>'};
$('c-in').value=S['c-in-'+ccraft]??SAMPLE[ccraft];
$('c-in').addEventListener('input',()=>{S['c-in-'+ccraft]=$('c-in').value;save();conv()});
seg('c-dir','cdir','uk',conv);
$('c-switch').addEventListener('click',()=>{const v=(S.cdir||'uk')=='uk'?'us':'uk';$('c-dir').querySelector(`[data-v="${v}"]`).click()});
copyBtn('c-copy','Copy converted pattern',()=>$('c-out').dataset.plain||'');
conv()}

/* name chart */
if($('name-chart')){
const F={A:'.###. #...# #...# ##### #...# #...# #...#',B:'####. #...# #...# ####. #...# #...# ####.',C:'.###. #...# #.... #.... #.... #...# .###.',D:'####. #...# #...# #...# #...# #...# ####.',E:'##### #.... #.... ####. #.... #.... #####',F:'##### #.... #.... ####. #.... #.... #....',G:'.###. #...# #.... #.### #...# #...# .###.',H:'#...# #...# #...# ##### #...# #...# #...#',I:'### .#. .#. .#. .#. .#. ###',J:'..### ...#. ...#. ...#. #..#. #..#. .##..',K:'#...# #..#. #.#.. ##... #.#.. #..#. #...#',L:'#.... #.... #.... #.... #.... #.... #####',M:'#...# ##.## #.#.# #.#.# #...# #...# #...#',N:'#...# ##..# #.#.# #..## #...# #...# #...#',O:'.###. #...# #...# #...# #...# #...# .###.',P:'####. #...# #...# ####. #.... #.... #....',Q:'.###. #...# #...# #...# #.#.# #..#. .##.#',R:'####. #...# #...# ####. #.#.. #..#. #...#',S:'.#### #.... #.... .###. ....# ....# ####.',T:'##### ..#.. ..#.. ..#.. ..#.. ..#.. ..#..',U:'#...# #...# #...# #...# #...# #...# .###.',V:'#...# #...# #...# #...# #...# .#.#. ..#..',W:'#...# #...# #...# #.#.# #.#.# #.#.# .#.#.',X:'#...# #...# .#.#. ..#.. .#.#. #...# #...#',Y:'#...# #...# .#.#. ..#.. ..#.. ..#.. ..#..',Z:'##### ....# ...#. ..#.. .#... #.... #####',
 0:'.###. #...# #..## #.#.# ##..# #...# .###.',1:'.#. ##. .#. .#. .#. .#. ###',2:'.###. #...# ....# ...#. ..#.. .#... #####',3:'####. ....# ....# .###. ....# ....# ####.',4:'...#. ..##. .#.#. #..#. ##### ...#. ...#.',5:'##### #.... ####. ....# ....# #...# .###.',6:'.###. #.... #.... ####. #...# #...# .###.',7:'##### ....# ...#. ..#.. .#... .#... .#...',8:'.###. #...# #...# .###. #...# #...# .###.',9:'.###. #...# #...# .#### ....# ....# .###.',
 ' ':'... ... ... ... ... ... ...','-':'... ... ... ### ... ... ...','.':'. . . . . . #',"'":'# # . . . . .','&':'.##.. #..#. #.#.. .#... #.#.# #..#. .##.#','♥':'.#.#. ##### ##### ##### .###. ..#.. .....'};
const BORDER={none:[],dots:['#.'],checks:['#.','.#'],zig:['#...','.#.#','..#.']};
const PAL=[['#0E6E73','#F2C230','Teal and yellow'],['#22386b','#f2c14e','Indigo and weld'],['#f1e8d6','#b33a26','Oat and madder'],['#2f4a3a','#ece4cf','Moss and cream'],['#e7c9cf','#5a2a3c','Rose and plum'],['#1d1d1f','#f4f4f4','Black and white']];
$('m-pal').innerHTML=PAL.map((p,i)=>`<button type="button" data-i="${i}" aria-label="${p[2]}" title="${p[2]}"><span style="background:${p[0]}"></span><span style="background:${p[1]}"></span></button>`).join('');
let grid=[];
const build=()=>{const name=$('m-name').value.toUpperCase(),gl=[...name].filter(ch=>F[ch]).map(ch=>F[ch].split(' '));
  const text=gl.length?[0,1,2,3,4,5,6].map(r=>gl.map(g=>g[r]).join('.')):['.'.repeat(5)].concat(Array(6).fill('.'.repeat(5)));
  const cols=text[0].length+4,pad='..',blank='.'.repeat(cols),b=BORDER[S.mborder||'dots'];
  const brow=p=>Array.from({length:cols},(_,i)=>p[i%p.length]).join('');
  const body=text.map(t=>pad+t+pad);
  grid=b.length?[blank,...b.map(brow),blank,...body,blank,...b.slice().reverse().map(brow),blank]:[blank,blank,...body,blank,blank];
  return gl.length};
const runs=s=>{const out=[];let c=s[0],n=0;for(const ch of s){if(ch==c)n++;else{out.push([c,n]);c=ch;n=1}}out.push([c,n]);return out};
const nameChart=()=>{const ok=build(),rows=grid.length,cols=grid[0].length,bg=$('m-bg').value,fg=$('m-fg').value,knit=S.mview=='knit';
  $('m-pal').querySelectorAll('button').forEach(x=>{const p=PAL[x.dataset.i];x.setAttribute('aria-pressed',p[0]==bg&&p[1]==fg)});
  const ts=+$('m-ts').value||22,tr=+$('m-tr').value||30;
  $('m-big').textContent=`${cols} × ${rows}`;
  $('m-sub').textContent=ok?`${cols} stitches by ${rows} rows, about ${(cols/ts*10).toFixed(1)} × ${(rows/tr*10).toFixed(1)} cm at your tension.`:'Type a name using letters, numbers, spaces, hyphens, full stops, apostrophes or &.';
  let mx=0;grid.forEach(r=>{if(r.includes('#')&&r.includes('.'))runs(r).forEach(([,n])=>mx=Math.max(mx,n))});
  $('m-float').textContent=mx>5?`The longest float is ${mx} stitches. Catch it every 3 to 5 stitches so it doesn't snag.`:`The longest float is ${mx} stitches, short enough to carry without catching.`;
  $('m-rows').innerHTML=grid.slice().reverse().map((r,i)=>{const rs=i%2==0,line=rs?[...r].reverse().join(''):r;return`<li>${rs?'RS':'WS'}: ${runs(line).map(([c,n])=>`${n} ${c=='#'?'CC':'MC'}`).join(', ')}</li>`}).join('');
  const fig=$('m-fig'),svg=$('m-svg'),W=fig.clientWidth||320,lab=30,c=Math.max(9,Math.min(26,Math.floor((W-lab)/cols))),h=knit?c*.75:c,gw=cols*c,gh=rows*h;
  svg.setAttribute('width',gw+lab);svg.setAttribute('height',gh+(knit?4:26));
  let o=`<rect width="${gw}" height="${gh}" fill="${bg}"/>`;
  grid.forEach((r,y)=>[...r].forEach((ch,x)=>{const col=ch=='#'?fg:bg,X=x*c,Y=y*h;
    if(knit)o+=`<g fill="${col}" stroke="rgba(0,0,0,.22)" stroke-width="1"><ellipse cx="${X+c*.3}" cy="${Y+h*.5}" rx="${c*.24}" ry="${h*.62}" transform="rotate(-30 ${X+c*.3} ${Y+h*.5})"/><ellipse cx="${X+c*.7}" cy="${Y+h*.5}" rx="${c*.24}" ry="${h*.62}" transform="rotate(30 ${X+c*.7} ${Y+h*.5})"/></g>`;
    else if(ch=='#')o+=`<rect x="${X}" y="${Y}" width="${c}" height="${c}" fill="${fg}"/>`}));
  if(!knit){for(let x=0;x<=cols;x++){const k=(cols-x)%5==0;o+=`<line x1="${x*c}" y1="0" x2="${x*c}" y2="${gh}" stroke="rgba(127,127,127,${k?.9:.45})" stroke-width="${k?1.5:.75}"/>`}
    for(let y=0;y<=rows;y++){const k=(rows-y)%5==0;o+=`<line x1="0" y1="${y*c}" x2="${gw}" y2="${y*c}" stroke="rgba(127,127,127,${k?.9:.45})" stroke-width="${k?1.5:.75}"/>`}
    for(let y=0;y<rows;y++){const n=rows-y;if(n==1||n%5==0)o+=`<text x="${gw+6}" y="${y*c+c/2+5}" font-size="13" fill="currentColor">${n}</text>`}
    for(let x=0;x<cols;x++){const n=cols-x;if(n==1||n%5==0)o+=`<text x="${x*c+c/2}" y="${gh+18}" font-size="13" text-anchor="middle" fill="currentColor">${n}</text>`}}
  svg.innerHTML=o};
bind(['m-name','m-bg','m-fg','m-ts','m-tr'],nameChart);
seg('m-border','mborder','dots',nameChart);seg('m-view','mview','chart',nameChart);
$('m-pal').addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;const p=PAL[x.dataset.i];$('m-bg').value=p[0];$('m-fg').value=p[1];S['m-bg']=p[0];S['m-fg']=p[1];save();nameChart()});
$('m-heart').addEventListener('click',()=>{const el=$('m-name');if(el.value.length<12){el.value+=(el.value&&!el.value.endsWith(' ')?' ':'')+'♥';el.value=el.value.slice(0,12);S['m-name']=el.value;save();nameChart()}});
new ResizeObserver(nameChart).observe($('m-fig'))}

/* cast-on tail */
if($('cast-on')){
const KW=[['Lace',1.0],['4 ply (fingering)',1.4],['DK (light worsted)',1.9],['Aran (worsted)',2.4],['Chunky (bulky)',3.2],['Super chunky (super bulky)',4.5]];
$('k-w').innerHTML=KW.map((w,i)=>`<option value="${i}">${w[0]}</option>`).join('');$('k-w').value='2';
const klen=cm=>cm>=1000?(cm/100).toFixed(1).replace(/\.0$/,'')+' m':cm>=100?(cm/100).toFixed(2).replace(/0$/,'').replace(/\.0$/,'')+' m':Math.round(cm)+' cm';
const castOn=()=>{const n=Math.floor(+$('k-n').value),wi=+$('k-w').value,kw=KW[wi]||KW[2],wrap=+$('k-wrap').value,own=wrap>0,per=own?wrap/10:kw[1],end=Math.max(0,+$('k-end').value||0),sp=+(S.kspare||15)/100;
  if(!(n>=1)){$('k-big').textContent='Add your stitch count';$('k-sub').textContent='The number your pattern says to cast on.';$('k-note').textContent='';['k-st','k-sp','k-endn'].forEach(i=>$(i).textContent='');['k-st-b','k-sp-b','k-end-b'].forEach(i=>$(i).style.width='0');return}
  const sts=n*per,spare=sts*sp,total=Math.ceil((sts+spare+end)/5)*5,h=Math.round(total/160*2)/2,yd=total/91.44;
  $('k-big').textContent=`Leave ${klen(total)}`;
  $('k-sub').innerHTML=(h>=1?`That's about <b class="hl">${(Math.floor(h)||'')+(h%1?'½':'')} arm span${h>1?'s':''}</b>, fingertip to fingertip, or ${yd<10?yd.toFixed(1):Math.round(yd)} yd.`:`About <b class="hl">${yd.toFixed(1)} yd</b>.`)+` Measure it from the end of the yarn to your slip knot.`;
  const m=Math.max(sts,spare,end,1);$('k-st-b').style.width=sts/m*100+'%';$('k-sp-b').style.width=spare/m*100+'%';$('k-end-b').style.width=end/m*100+'%';
  $('k-st').textContent=klen(sts);$('k-sp').textContent=klen(spare);$('k-endn').textContent=klen(end);
  $('k-note').textContent=own?`Using your 10 wraps, that's ${per.toFixed(1)} cm a stitch, times ${n} stitches.`:`This allows about ${per} cm a stitch for ${kw[0].split(' (')[0]}, a typical figure on a needle that suits the yarn. Tight casters-on and big needles use more. For a figure that fits you, fill in your 10 wraps.`};
bind(['k-n','k-w','k-end','k-wrap'],castOn);seg('k-spare','kspare','15',castOn);
castOn()}

/* yarn swap */
if($('yarn-swap')){
const WT=[[500,'lace'],[350,'4 ply'],[270,'5 ply (sport)'],[200,'DK'],[150,'Aran'],[90,'chunky'],[0,'super chunky']];
const wtOf=v=>WT.find(w=>v>=w[0])[1];
const swap=()=>{const u=S.swunit=='yd'?.9144:1,pm=(+$('sw-pm').value||0)*u,pg=+$('sw-pg').value||0,pb=+$('sw-pb').value||0,ym=(+$('sw-ym').value||0)*u,yg=+$('sw-yg').value||0;
  const stop=(b,s)=>{$('sw-big').textContent=b;$('sw-sub').textContent=s;$('sw-pill').parentNode.hidden=true;$('sw-bars').hidden=true;$('sw-note').textContent=''};
  if(!(pm>0&&pb>0))return stop('Add the pattern\'s yarn','Its length per ball, and how many balls the pattern asks for in your size.');
  if(!(ym>0))return stop('Add your yarn','Its length per ball, from the ball band.');
  const total=pm*pb,balls=Math.ceil(total/ym-.001),left=balls*ym-total;
  $('sw-big').textContent=`Buy ${plural(balls,'ball')}`;
  $('sw-sub').innerHTML=`of your yarn, to cover the <b class="hl">${fmt(total)} m</b> the pattern uses${S.swunit=='yd'?` (${fmt(total/.9144)} yd)`:''}. You'd have about ${fmt(left)} m left over. Get them all from the same dye lot.`;
  const ok=pg>0&&yg>0;$('sw-pill').parentNode.hidden=!ok;$('sw-bars').hidden=!ok;
  if(!ok){$('sw-note').textContent='Add the ball weight in grams for both yarns to check they\'re the same thickness.';return}
  const pr=pm/pg*100,yr=ym/yg*100,d=(yr-pr)/pr,ad=Math.abs(d),pw=wtOf(pr),yw=wtOf(yr),thick=d<0?'thicker':'thinner',pc=Math.round(ad*100);
  $('sw-pill').textContent=ad<=.1?'Good match':ad<=.2?'Close match':'Not a like-for-like swap';
  const m=Math.max(pr,yr);$('sw-p-b').style.width=pr/m*100+'%';$('sw-y-b').style.width=yr/m*100+'%';
  $('sw-p').textContent=fmt(pr)+' m per 100 g';$('sw-y').textContent=fmt(yr)+' m per 100 g';
  $('sw-note').textContent=ad<=.1?`Both have about the same length per 100 g, so they're the same thickness (around ${pw}). Your tension should come out close to the pattern's.`
    :ad<=.2?`Yours is a little ${thick}, with ${pc}% ${d<0?'fewer':'more'} metres per 100 g. It can work, but knit a swatch first and be ready to go ${d<0?'down':'up'} a needle or hook size.`
    :pw==yw?`Both count as ${pw}, but yours is ${pc}% ${thick}, so your tension will probably differ. Swatch before you buy the lot.`
    :`The pattern's yarn looks like ${pw} and yours like ${yw}. Your tension and fabric will be quite different, so this is a rework rather than a straight swap.`};
bind(['sw-pm','sw-pg','sw-pb','sw-ym','sw-yg'],swap);seg('sw-unit','swunit','m',swap);
swap()}

/* stripes */
if($('stripes')){
const LET='ABCDEF',FIB=[1,1,2,3,5,8],SMORE=['#0E6E73','#F2C230','#FF8FA8','#F1E8D6','#22386b','#b33a26','#2f4a3a','#57535F'];
const hex=c=>/^#[0-9a-f]{6}$/i.test(c);
let SC=Array.isArray(S.scol)?S.scol.filter(hex).slice(0,6):[];if(SC.length<2)SC=SMORE.slice(0,3);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const sCols=()=>{$('s-cols').innerHTML=SC.map((c,i)=>`<label class="s-sw"><input type="color" value="${c}" data-i="${i}" aria-label="Colour ${LET[i]}"><span>${LET[i]}</span></label>`).join('');$('s-add').disabled=SC.length>=6;$('s-del').disabled=SC.length<=2};
let sText='';
const stripes=()=>{const mode=S.smode||'even',n=SC.length,w=Math.max(1,Math.floor(+$('s-w').value||1)),len=+$('s-len').value||0,rt=+$('s-rt').value||0,by=S.sby||'cm',R=Math.min(2000,by=='rows'?Math.floor(+$('s-nrows').value||0):Math.round(len*rt/10));
  $('s-byrows').hidden=by!='rows';$('s-bycm').hidden=by=='rows';
  $('s-w-f').hidden=mode=='random';$('s-rand').hidden=mode!='random';$('s-w-l').textContent=mode=='fib'?'Narrowest stripe, in rows':'Rows per stripe';
  if(!(R>0)){$('s-big').textContent=by=='rows'?'Add how many rows':'Add a length and your rows';$('s-sub').textContent=by=='rows'?'The number of rows your pattern says to stripe.':'How long the striped part is, and your rows per 10 cm.';['s-svg','s-share','s-rows'].forEach(i=>$(i).innerHTML='');$('s-note').textContent='';sText='';return}
  let seq=[];
  if(mode=='even')seq=SC.map((_,i)=>[i,w]);
  else if(mode=='fib'){const L=n*6/gcd(n,6);for(let k=0;k<L;k++)seq.push([k%n,FIB[k%6]*w])}
  else{const lo=Math.max(1,Math.floor(+$('s-min').value||1)),hi=Math.max(lo,Math.floor(+$('s-max').value||lo)),ev=S.seven!='no',opts=[];
    for(let x=lo;x<=hi&&x<=500;x++)if(!ev||x%2==0)opts.push(x);if(!opts.length)opts.push(ev?lo+1:lo);
    let s=(S.sseed||20261208)>>>0;const rnd=()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296;
    let prev=-1,sum=0;while(sum<R){let c=Math.floor(rnd()*n);if(c==prev)c=(c+1+Math.floor(rnd()*(n-1)))%n;const h=opts[Math.floor(rnd()*opts.length)];seq.push([c,h]);sum+=h;prev=c}}
  const full=[];for(let i=0,row=0;row<R;i++){const[c,h]=seq[i%seq.length],t=Math.min(h,R-row);full.push([c,t,row+1]);row+=t}
  const rep=mode=='random'?0:seq.reduce((a,x)=>a+x[1],0),cm=x=>(x/rt*10).toFixed(1).replace(/\.0$/,''),about=x=>by=='rows'?'':`, about ${cm(x)} cm`;
  $('s-big').textContent=rep?`Repeat every ${rep} rows`:`${full.length} stripes, no repeats`;
  $('s-sub').innerHTML=`<b class="hl">${R} rows</b> in all${about(R)}.`+(rep?(rep>R?` One repeat is ${rep} rows${about(rep)}, longer than your piece, so only part of it shows.`:` One repeat is ${rep} rows${about(rep)}, so it comes round ${R%rep?'about '+(R/rep).toFixed(1).replace(/\.0$/,''):R/rep} times.`):` Every stripe is different, so follow the list below.`);
  const fig=$('s-fig'),W=fig.clientWidth||320,rh=Math.min(12,420/R),H=R*rh,pw=rh*1.25,svg=$('s-svg');
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
  let o='';full.forEach(([c,t,r0])=>{o+=`<rect x="0" y="${H-(r0-1+t)*rh}" width="${W}" height="${t*rh+.4}" fill="${SC[c]}"/>`});
  // knitted look: each row is a line of solid Vs on a slightly darker gap, so stitches line up with the stripes
  const leg=f=>{const X=v=>f?pw-v*pw:v*pw,Y=v=>v*rh;return `M${X(.5)},${Y(.97)} C${X(.16)},${Y(.82)} ${X(.02)},${Y(.36)} ${X(.1)},${Y(.04)} C${X(.34)},${Y(.1)} ${X(.5)},${Y(.48)} ${X(.5)},${Y(.97)}Z`};
  if(rh>=3)o+=`<defs><pattern id="s-knit" width="${pw}" height="${rh}" patternUnits="userSpaceOnUse"><path d="M0,0H${pw}V${rh}H0Z${leg(0)}${leg(1)}" fill="rgba(0,0,0,.13)" fill-rule="evenodd"/><path d="${leg(0)}${leg(1)}" fill="rgba(255,255,255,.07)"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#s-knit)"/>`;
  svg.innerHTML=o;
  const cnt=SC.map(()=>0);full.forEach(([c,t])=>cnt[c]+=t);const mx=Math.max(...cnt,1);
  $('s-share').innerHTML=SC.map((c,i)=>`<div class="bar"><span><i class="chip" style="background:${c}"></i>Colour ${LET[i]}</span><div class="track"><div class="fill" style="width:${cnt[i]/mx*100}%;background:${c};box-shadow:inset 0 0 0 1.5px rgba(34,32,42,.35)"></div></div><span class="num">${Math.round(cnt[i]/R*100)}%</span></div>`).join('');
  let r=1;const lines=(rep?seq:full).map(([c,t])=>{const a=t==1?`Row ${r}`:`Rows ${r} to ${r+t-1}`;r+=t;return`${a}: colour ${LET[c]}`});
  const tail=rep&&rep<R?`Then start again from the top until you've worked ${R} rows.`:'';
  sText=lines.join('\n')+(tail?'\n'+tail:'');
  $('s-rows').innerHTML=lines.map(l=>`<li>${l}</li>`).join('')+(tail?`<li>${tail}</li>`:'');
  const odd=mode=='random'?S.seven=='no':w%2==1;
  $('s-note').textContent='The percentages show how to split your yarn: multiply them by the total your project needs. '+(mode=='fib'?'Fibonacci stripes grow 1, 1, 2, 3, 5 and 8 times the narrowest, so they look planned but never too regular. ':mode=='random'?'Not keen on this mix? Shuffle again for a new one. ':'')+(odd?'With odd numbers of rows, colour changes swap edges, so you\'ll cut the yarn more often. ':'Even numbers of rows put every colour change at the same edge, so you can carry the yarns up the side instead of cutting. ')+'In the round, slip the first stitch of the second round of each new colour to hide the jog.'};
sCols();
$('s-cols').addEventListener('input',e=>{const i=e.target.dataset.i;if(i!=null&&hex(e.target.value)){SC[i]=e.target.value;S.scol=SC;save();stripes()}});
$('s-add').addEventListener('click',()=>{if(SC.length<6){SC.push(SMORE.find(c=>!SC.includes(c))||'#888888');S.scol=SC;save();sCols();stripes()}});
$('s-del').addEventListener('click',()=>{if(SC.length>2){SC.pop();S.scol=SC;save();sCols();stripes()}});
$('s-shuffle').addEventListener('click',()=>{S.sseed=Math.floor(Math.random()*1e9);save();stripes()});
copyBtn('s-copy','Copy the sequence',()=>sText);
bind(['s-w','s-len','s-rt','s-min','s-max','s-nrows'],stripes);seg('s-by','sby','cm',stripes);
seg('s-mode','smode','even',stripes);seg('s-even','seven','yes',stripes);
new ResizeObserver(stripes).observe($('s-fig'))}

/* temperature blanket planner ("Starting now": plans the coming year from past weather) */
if($('temperature')){
const DAYMS=864e5,iso=d=>d.toISOString().slice(0,10),day=s=>new Date(s+'T00:00Z'),addD=(d,n)=>new Date(+d+n*DAYMS),addY=(d,n)=>{const m=d.getUTCMonth(),x=new Date(Date.UTC(d.getUTCFullYear()+n,m,d.getUTCDate()));return x.getUTCMonth()==m?x:new Date(Date.UTC(d.getUTCFullYear()+n,m+1,1))};
const when=(d,o)=>d.toLocaleDateString('en-GB',{timeZone:'UTC',...o}),long=d=>when(d,{day:'numeric',month:'long',year:'numeric'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FILES=new URL('weather/',document.querySelector('script[src*="assets/tools.js"]').src);
// Palettes run coldest to hottest. With fewer than 12 colours, evenly spaced ones are picked.
const PALS={
 rainbow:['Rainbow',['Plum','#4B2A63'],['Navy','#263A78'],['Royal blue','#2F62B5'],['Sky','#5AA5DC'],['Lagoon','#2A9C9C'],['Green','#3F9A57'],['Lime','#9CC24A'],['Yellow','#F5D547'],['Marigold','#F2A93B'],['Orange','#E9762F'],['Red','#CF3A34'],['Berry','#8C1F3F']],
 seaside:['Seaside',['Midnight','#1B2A41'],['Harbour','#28527A'],['Denim','#4A7FA8'],['Sea','#6FB1C4'],['Seafoam','#A9D6CF'],['Shell','#F0E9DA'],['Sand','#E6CFA0'],['Straw','#E9B872'],['Apricot','#EE9B6A'],['Coral','#E8735C'],['Lobster','#C94B45'],['Rust','#8F3330']],
 moorland:['Moorland',['Peat','#33303B'],['Slate','#51607A'],['Heather','#80719E'],['Thistle','#B096BC'],['Mist','#C9CDD0'],['Lichen','#B4BF9A'],['Moss','#7F8F52'],['Bracken','#B28A3E'],['Gorse','#E3B73C'],['Fox','#C96F33'],['Rowan berry','#AD3D2F'],['Bramble','#662236']],
 sherbet:['Sherbet',['Grape','#7C6BB0'],['Lavender','#A99BD6'],['Bluebell','#86A8E0'],['Ice','#A8D8EA'],['Mint','#A4DCC1'],['Apple','#C9E59B'],['Lemon','#FBEB8B'],['Honey','#F9CF6B'],['Peach','#F8B28B'],['Pink','#FF8FA8'],['Raspberry','#E45B82'],['Cherry','#B93763']]};
const paint=(id,n)=>Array.from({length:n},(_,i)=>PALS[id][1+Math.round(i*11/(n-1))].slice());
// [name, metres in a typical 100 g ball]
const WT={'4ply':['4 ply (fingering)',400],dk:['DK (light worsted)',295],aran:['Aran (worsted)',190],chunky:['Chunky (bulky)',140],superchunky:['Super chunky (super bulky)',80]},WTK=Object.keys(WT);
// Each stitch: name, yarn in a row as a multiple of the row's width, then typical stitches and rows per 10 cm for each weight above.
// The multiples are rounded up a little from published swatch tests; people can put in their own measurement instead.
const ST=CRO?{dc:['Double crochet (US single crochet)',7.5,[22,25],[17,20],[14,16],[11,13],[8,9]],htr:['Half treble (US half double)',9.5,[21,17],[16,13],[14,11],[11,9],[8,6]],tr:['Treble (US double crochet)',12,[21,11],[16,9],[14,7.5],[10,6],[8,4]]}
 :{garter:['Garter stitch',4,[26,52],[21,42],[17,34],[14,28],[9,18]],stocking:['Stocking stitch',4,[28,36],[22,30],[18,24],[14,20],[9,12]]};
const TAIL=.15,SPARE=.1,LONG=210,K=k=>k+'-'+(CRO?'c':'k');                    // 15 cm of yarn at each end, 10% spare; K() keeps knit and crochet choices apart
$('tb-stitch').innerHTML=Object.entries(ST).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');
$('tb-weight').innerHTML=WTK.map(k=>`<option value="${k}">${WT[k][0]}</option>`).join('');

/* what's been chosen */
const T=S.tb=S.tb||{};
let LOG={};try{LOG=JSON.parse(localStorage.getItem('mdm-tb-days')||'{}')}catch(e){}              // {'2027-01-01':[temperature in C or null, ticked]}
const saveLog=()=>{try{localStorage.setItem('mdm-tb-days',JSON.stringify(LOG))}catch(e){}};
if(!Array.isArray(T.cols)||T.cols.length<6||T.cols.length>12){T.pal='rainbow';T.cols=paint('rainbow',8)}
const now=new Date(),today=iso(new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())));
{const t=day(today),jan=new Date(Date.UTC(t.getUTCFullYear()+1,0,1)),next=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,1));
$('tb-start').value=/^\d{4}-\d\d-\d\d$/.test(T.start||'')?T.start:iso(jan-t<62*DAYMS?jan:next)}
$('tb-place').value=T.place||'london';if(!$('tb-place').value)$('tb-place').value='london';
$('tb-width').value=T.width||120;$('tb-meas').value=T[K('meas')]||'';
$('tb-stitch').value=T[K('stitch')]||Object.keys(ST)[0];$('tb-weight').value=T.weight||'dk';$('tb-rpd').value=T[K('rpd')]||(CRO?1:2);
const typical=(st,w)=>ST[st][2+WTK.indexOf(w)];
const fillTension=()=>{const t=typical($('tb-stitch').value,$('tb-weight').value);$('tb-sts').value=T[K('sts')]||t[0];$('tb-rows').value=T[K('rows')]||t[1]};
const fillBall=()=>{$('tb-ball').value=T.ball||Math.round(WT[$('tb-weight').value][1]/(S.tbballu=='yd'?.9144:1))};
fillTension();fillBall();

/* temperatures are kept in C, and only shown in F */
const F=()=>S.tbunit=='f',shown=c=>+(F()?c*9/5+32:c).toFixed(1),toC=v=>F()?(v-32)*5/9:v,deg=()=>F()?'°F':'°C',num=v=>String(v).replace('-','−');
const bandOf=t=>{let i=0;while(i<T.cuts.length&&t>=T.cuts[i]-1e-6)i++;return i};
const range=i=>{const c=T.cuts,lo=i&&shown(c[i-1]),hi=i<c.length&&shown(c[i]);
  return i==0?`below ${num(hi)}${deg()}`:i==c.length?`${num(lo)}${deg()} and over`:`${num(lo)} to ${num(+(hi-.1).toFixed(1))}${deg()}`};

let W=null,WK='',plan=null;
/* past years: each one is the same 12 months as the blanket, some years back */
const years=()=>{const st=day($('tb-start').value),end=addY(st,1),D=Math.round((end-st)/DAYMS),first=day(W.start),list=W[S.tbwhat||'max'],out=[];
  for(let k=1;k<60;k++){const a=addY(st,-k),z=addY(st,1-k),i=Math.round((a-first)/DAYMS),j=Math.round((z-first)/DAYMS);
    if(i<0)break;if(j>list.length)continue;
    out.push({a,z,days:list.slice(i,j).map(v=>v==null?null:v/10)})}
  return{st,end,D,past:out}};
/* suggested bands: even steps, in whole or half degrees, across all but the rarest 2% of days at each end */
const suggest=Y=>{const n=T.cols.length,v=Y.past.flatMap(y=>y.days).filter(x=>x!=null).map(shown).sort((a,b)=>a-b);if(!v.length)return;
  const q=p=>v[Math.round(p*(v.length-1))],lo=q(.02),hi=q(.98),raw=(hi-lo)/n,step=Math.max(.5,raw<2.25?Math.round(raw*2)/2:Math.round(raw)),r=step%1?.5:1;
  const c0=Math.round(((lo+hi)/2-step*(n-2)/2)/r)*r;T.cuts=Array.from({length:n-1},(_,i)=>toC(c0+i*step));T.own=0};
const tally=days=>{const n=T.cols.map(()=>0),runs=T.cols.map(()=>0);let prev=-1,ok=0;
  days.forEach(t=>{if(t==null){prev=-1;return}const b=bandOf(t);n[b]++;ok++;if(b!=prev)runs[b]++;prev=b});return{n,runs,ok}};
/* whole days that still add up to the year */
const whole=(x,total)=>{const f=x.map(Math.floor);let left=total-f.reduce((a,b)=>a+b,0);x.map((v,i)=>[v-f[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(left-->0)f[i]++});return f};

/* colours and bands */
const drawPals=()=>{$('tb-pals').innerHTML=Object.entries(PALS).map(([k,p])=>`<button type="button" data-p="${k}" aria-pressed="${T.pal==k}"><span>${paint(k,T.cols.length).map(c=>`<i style="background:${c[1]}"></i>`).join('')}</span>${p[0]}</button>`).join('')};
const drawBands=()=>{$('tb-bands').innerHTML=`<div class="tb-band head" aria-hidden="true"><span></span><span>Colour name</span><span>From ${deg()}</span></div>`+T.cols.map((c,i)=>`<div class="tb-band"><input type="color" data-c="${i}" value="${c[1]}" aria-label="Colour ${i+1}"><input type="text" data-n="${i}" maxlength="24" value="${esc(c[0])}" aria-label="Name of colour ${i+1}">${i?`<input type="number" step="any" data-t="${i-1}" value="${shown(T.cuts[i-1])}" aria-label="${esc(c[0])} starts at, ${deg()}">`:`<span class="lo">anything colder</span>`}</div>`).join('');
  $('tb-add').disabled=T.cols.length>=12;$('tb-del').disabled=T.cols.length<=6;$('tb-err').hidden=true;$('tb-reset').hidden=!T.own;drawPals()};

const kFor=st=>{const m=+$('tb-meas').value;return m>0?m/10:ST[st][1]};
const draw=()=>{if(!W)return;
  const Y=years();
  if(!Y.past.length){$('tb-big').textContent='No past weather for that date yet';return}
  const best=(T.cuts&&T.cuts.length==T.cols.length-1);if(!best||!T.own)suggest(Y);
  drawBands();sums(Y)};
const refresh=()=>{if(W)sums(years())};

function sums(Y){
  const width=+$('tb-width').value||0,rpd=+$('tb-rpd').value,rt=+$('tb-rows').value||0,sts=+$('tb-sts').value||0,ball=(+$('tb-ball').value||0)*(S.tbballu=='yd'?.9144:1),st=$('tb-stitch').value,k=kFor(st);
  const each=Y.past.map(y=>tally(y.days)),avg=key=>T.cols.map((_,i)=>each.reduce((a,t)=>a+(t.ok?t[key][i]/t.ok*Y.D:0),0)/each.filter(t=>t.ok).length);
  const days=whole(avg('n'),Y.D),runs=avg('runs').map((r,i)=>days[i]?Math.max(1,Math.round(r)):0),missing=Y.past.reduce((a,y)=>a+y.days.filter(d=>d==null).length,0);
  const row=width*k/100,yarnFor=(d,r)=>(d*rpd*row+r*TAIL*2)*(1+SPARE),balls=m=>m>0&&ball>0?Math.ceil(m/ball-1e-9):0;
  const L=T.cols.map((c,i)=>{const m=yarnFor(days[i],runs[i]),per=each.map(t=>t.ok?t.n[i]/t.ok*Y.D:0),most=Math.max(...per),j=per.indexOf(most);
    return{c,i,d:days[i],r:runs[i],m,b:balls(m),lo:Math.round(Math.min(...per)),hi:Math.round(most),bmax:Math.max(balls(m),balls(yarnFor(most,each[j].runs[i])))}});
  const total=L.reduce((a,x)=>a+x.m,0),nb=L.reduce((a,x)=>a+x.b,0),R=Y.D*rpd,len=rt>0?R/rt*10:0,ok=width>0&&rt>0&&ball>0;
  plan={Y,L,len,width,rpd,R,sts:Math.round(width*sts/10)};
  $('tb-bandnote').textContent=(T.own?'These are your own temperatures. ':`Suggested from ${Y.past.length} years of past weather in ${W.place}, so every colour should get used. `)+'Change any number, name or colour.';

  /* yarn and size */
  $('tb-big').textContent=ok?`About ${plural(nb,'ball')}`:'Add your width, rows and ball length';
  $('tb-sub').innerHTML=ok?`<b class="hl">${fmt(total)} m</b> in ${T.cols.length} colours, for a blanket about <b>${Math.round(width)} × ${Math.round(len)} cm</b>. ${CRO?'Work':'Cast on'} about ${plan.sts} stitches and ${CRO?'crochet':'knit'} ${plural(R,'row')}.`:'Then the yarn and finished size appear here.';
  $('tb-yarn').innerHTML=L.map(x=>`<li><i style="background:${x.c[1]}"></i><b>${esc(x.c[0])}</b><span class="num">${plural(x.b,'ball')}</span><small>${range(x.i).replace(/^b/,'B')}. ${x.d?`About ${plural(x.d,'day')}, ${plural(x.d*rpd,'row')}, ${fmt(x.m)} m.`:'Hardly ever this temperature.'} Past years had ${x.lo==x.hi?x.lo:`${x.lo} to ${x.hi}`} days${x.bmax>x.b?`, so you might need ${x.bmax}`:''}.</small></li>`).join('');
  const yr=y=>y.a.getUTCMonth()||y.a.getUTCDate()>1?`${y.a.getUTCFullYear()} to ${y.z.getUTCFullYear()}`:y.a.getUTCFullYear();
  $('tb-note').innerHTML=`An estimate, not a forecast: it's the average of ${Y.past.length} past years in ${esc(W.place)} (${Y.past.at(-1).a.getUTCFullYear()} to ${addD(Y.past[0].z,-1).getUTCFullYear()}), and next year's weather will differ. Buy the middle colours first and top up the hottest and coldest as you need them. A border isn't included.${missing?` ${plural(missing,'day')} had no figure and ${missing==1?'was':'were'} left out.`:''} Weather data: <a href="https://power.larc.nasa.gov/" target="_blank" rel="noopener">NASA POWER</a>, for areas about 50 km across. Against Met Office records its highs run 1 to 2°C cool in many towns, and its lows can be 2 to 3°C warm by the sea.`;
  const x=L.reduce((a,b)=>b.d>a.d?b:a),n1=v=>v.toLocaleString('en-GB',{maximumFractionDigits:1});
  $('tb-sums').innerHTML=ok?[`<b>${esc(x.c[0])}</b> is for ${range(x.i)}. In an average year that's ${x.d} days. ${x.d} days × ${plural(rpd,'row')} = <b>${x.d*rpd} rows</b>.`,
    `One row takes about ${n1(k)} times the blanket's width in yarn${+$('tb-meas').value>0?', from your own measurement':''}. ${width} cm × ${n1(k)} = ${n1(width*k)} cm, or <b>${n1(row)} m a row</b>.`,
    `${x.d*rpd} rows × ${n1(row)} m = <b>${fmt(x.d*rpd*row)} m</b>.`,
    `Ends to weave in: you'd join this colour about ${plural(x.r,'time')}, with 15 cm at each end. ${x.r} × 30 cm = <b>${n1(x.r*.3)} m</b>.`,
    `Add 10% spare: ${fmt(x.d*rpd*row+x.r*.3)} m becomes <b>${fmt(x.m)} m</b>.`,
    `${fmt(x.m)} m ÷ ${n1(ball)} m a ball = ${(x.m/ball).toFixed(2)}, so <b>${plural(x.b,'ball')}</b>.`,
    `Length: ${Y.D} days × ${plural(rpd,'row')} = ${R} rows. ${R} ÷ ${n1(rt)} rows per 10 cm × 10 = <b>${Math.round(len)} cm</b>.`].map(l=>`<li>${l}</li>`).join(''):'';

  /* too big? */
  const fixes=[];
  if(ok&&len>LONG){const f=(l,label,set)=>{if(l<=LONG-10&&l>=90)fixes.push([label+` (${Math.round(l)} cm)`,set,l])},w=WTK.indexOf($('tb-weight').value);
    for(let r=rpd-1;r>0;r--)f(Y.D*r/rt*10,plural(r,'row')+' a day',{rpd:r});
    Object.keys(ST).forEach(s=>{if(s!=st)f(R/typical(s,WTK[w])[1]*10,ST[s][0].split(' (')[0],{stitch:s})});
    for(let i=w-1;i>=0;i--)f(R/typical(st,WTK[i])[1]*10,WT[WTK[i]][0].split(' (')[0]+' yarn',{weight:WTK[i]});
    if(!fixes.length&&rpd>1)Object.keys(ST).forEach(s=>WTK.slice(0,w+1).forEach(q=>{const l=Y.D/typical(s,q)[1]*10;f(l,`1 row a day, ${ST[s][0].split(' (')[0].toLowerCase()}, ${WT[q][0].split(' (')[0]}`,{rpd:1,stitch:s,weight:q})}))}
  const wide=ok&&width>220;
  $('tb-warn').hidden=!(ok&&(len>LONG||wide));
  if(!$('tb-warn').hidden){$('tb-warn').innerHTML=(len>LONG?`<p><b>This will be enormous.</b> ${(len/100).toFixed(1)} m is longer than a double bed. ${fixes.length?'To shorten it, try:':'Try thinner yarn, or make two blankets of six months each.'}</p><div>${fixes.slice(0,3).map((f,i)=>`<button class="copy" type="button" data-fix="${i}">${f[0]}</button>`).join('')}</div>`:'')+(wide?`<p style="margin:${len>LONG?'12px':0} 0 0"><b>${(width/100).toFixed(1)} m is very wide.</b> Most throws are 100 to 150 cm across.</p>`:'');
    $('tb-warn').querySelectorAll('[data-fix]').forEach(b=>b.addEventListener('click',()=>{const s=fixes[b.dataset.fix][1];
      if(s.rpd){$('tb-rpd').value=s.rpd;T[K('rpd')]=String(s.rpd)}
      if(s.stitch){$('tb-stitch').value=s.stitch;T[K('stitch')]=s.stitch}
      if(s.weight){$('tb-weight').value=s.weight;T.weight=s.weight;T.ball=0;fillBall()}
      if(s.stitch||s.weight){T[K('sts')]=T[K('rows')]=0;fillTension()}
      save();refresh()}))}

  /* picture */
  const pick=$('tb-year'),was=pick.value;pick.innerHTML=Y.past.map(y=>`<option value="${y.a.getUTCFullYear()}">${yr(y)}</option>`).join('');pick.value=was;if(!pick.value)pick.selectedIndex=0;
  picture();drawDays()}

function picture(){const{Y,len,width}=plan,any=Object.keys(LOG).some(d=>LOG[d][0]!=null&&d>=iso(Y.st)&&d<iso(Y.end)),mine=any&&S.tbview=='mine';
  $('tb-view-f').hidden=!any;$('tb-year-f').hidden=mine;$('tb-pich').textContent=mine?'Your blanket so far':'What it could look like';$('tb-tag').textContent=mine?'Real days':'Example';
  const y=Y.past[$('tb-year').selectedIndex],from=mine?Y.st:y.a,list=mine?Array.from({length:Y.D},(_,i)=>(LOG[iso(addD(Y.st,i))]||[null])[0]):y.days,n=list.length;
  const lab=36,room=($('tb-fig').clientWidth||300)-lab,ratio=len>0&&width>0?len/width:1.4,H0=Math.min(560,room*ratio),w=H0/ratio>room?room:H0/ratio,H=w*ratio,h=H/n,svg=$('tb-svg');
  let o=`<rect x="${lab}" width="${w}" height="${H}" fill="var(--soft)"/>`,i=0;
  while(i<n){let j=i+1;const b=list[i]==null?-1:bandOf(list[i]);while(j<n&&(list[j]==null?-1:bandOf(list[j]))==b)j++;
    if(b>=0)o+=`<rect x="${lab}" y="${(H-j*h).toFixed(2)}" width="${w}" height="${((j-i)*h+(j<n&&list[j]==null?0:.35)).toFixed(2)}" fill="${T.cols[b][1]}"/>`;i=j}
  for(i=0;i<n;i++){const d=addD(from,i);if(d.getUTCDate()==1&&i*h<H-8)o+=`<text x="${lab-6}" y="${(H-i*h).toFixed(1)}" text-anchor="end">${when(d,{month:'short'})}</text>`}
  svg.setAttribute('viewBox',`0 -4 ${w+lab} ${H+8}`);svg.setAttribute('width',w+lab);svg.setAttribute('height',H+8);svg.innerHTML=o;
  svg.setAttribute('aria-label',mine?'Your blanket so far, first day at the bottom':'Example blanket, first day at the bottom');
  const gaps=list.filter(t=>t==null).length;
  $('tb-picnote').textContent=mine?`Only the days you've filled in. The first day is at the bottom.`:`This is real weather from ${long(from)} to ${long(addD(y.z,-1))} in ${W.place}. Yours will come out differently. The first day is at the bottom.${gaps?` ${plural(gaps,'day')} with no figure ${gaps==1?'is':'are'} left blank.`:''}`}

/* day by day */
const cell=d=>{const e=LOG[d],t=e&&e[0];if(t==null)return'<span class="hint">no temperature yet</span>';const c=T.cols[bandOf(t)];return`<i class="chip" style="background:${c[1]}"></i>${esc(c[0])}`};
const progress=()=>{const{Y}=plan;let done=0,behind=0;for(let i=0;i<Y.D;i++){const d=iso(addD(Y.st,i));if(LOG[d]&&LOG[d][1])done++;else if(d<today)behind++}
  $('tb-prog').textContent=`${done} of ${Y.D} days worked`+(behind?`, ${behind} to catch up`:'');$('tb-prog-b').style.width=done/Y.D*100+'%'};
const months=()=>{const{Y}=plan,out=[];for(let i=0;i<Y.D;i++){const d=addD(Y.st,i),k=iso(d).slice(0,7);if(!out.length||out.at(-1).k!=k)out.push({k,name:when(d,{month:'long',year:'numeric'}),d:[]});out.at(-1).d.push([d,i])}return out};
const count=m=>`${m.d.filter(([d])=>(LOG[iso(d)]||[])[1]).length} of ${m.d.length}`;
let MS=[];
const fillMonth=el=>{const m=MS[el.dataset.m],r=plan.rpd;el.querySelector('div').innerHTML=m.d.map(([d,i])=>{const k=iso(d),e=LOG[k]||[null,0],nm=when(d,{weekday:'long',day:'numeric',month:'long'});
  return`<div class="tb-day${k==today?' now':''}" data-d="${k}"><input type="checkbox"${e[1]?' checked':''} aria-label="${nm} worked"><span>${when(d,{weekday:'short',day:'numeric'})}<br><span class="hint">${r==1?`row ${i+1}`:`${i*r+1}–${i*r+r}`}</span></span><input type="number" step="any" placeholder="${deg()}" value="${e[0]==null?'':shown(e[0])}" aria-label="Temperature on ${nm}, ${deg()}"><span class="c">${cell(k)}</span></div>`}).join('')};
function drawDays(){const open=[...$('tb-days').querySelectorAll('details[open]')].map(d=>d.dataset.k);MS=months();
  const show=open.length?open:[MS.some(m=>m.k==today.slice(0,7))?today.slice(0,7):''];
  $('tb-days').innerHTML=MS.map((m,i)=>`<details class="tb-month" data-m="${i}" data-k="${m.k}"${show.includes(m.k)?' open':''}><summary><b>${m.name}</b><span>${count(m)}</span></summary><div></div></details>`).join('');
  $('tb-days').querySelectorAll('details').forEach(el=>{if(el.open)fillMonth(el);el.addEventListener('toggle',()=>{if(el.open&&!el.querySelector('.tb-day'))fillMonth(el)})});progress()}
$('tb-days').addEventListener('input',e=>{const r=e.target.closest('.tb-day');if(!r)return;const d=r.dataset.d,x=LOG[d]||[null,0];
  if(e.target.type=='checkbox')x[1]=e.target.checked?1:0;
  else{const v=e.target.value.trim();x[0]=v===''||isNaN(v)?null:+toC(+v).toFixed(4)}
  if(x[0]==null&&!x[1])delete LOG[d];else LOG[d]=x;saveLog();r.querySelector('.c').innerHTML=cell(d);
  const m=r.closest('details');m.querySelector('summary span').textContent=count(MS[m.dataset.m]);progress();picture()});

/* printable plan */
const printout=()=>{if(!plan)return;const{Y,L,len,width,rpd,R,sts}=plan;
  $('tb-print').innerHTML=`<h1>My temperature blanket</h1><p>${esc(W.place)}, daily ${{max:'high',min:'low',avg:'average'}[S.tbwhat||'max']}, ${long(Y.st)} to ${long(addD(Y.end,-1))}. ${plural(rpd,'row')} a day, ${sts} stitches, about ${Math.round(width)} × ${Math.round(len)} cm. Yarn figures are estimates from past weather.</p>
  <table><thead><tr><th></th><th>Colour</th><th>Temperature</th><th>Rows</th><th>Metres</th><th>Balls</th></tr></thead><tbody>${L.map(x=>`<tr><td><i class="chip" style="background:${x.c[1]}"></i></td><td>${esc(x.c[0])}</td><td>${range(x.i)}</td><td>${x.d*rpd}</td><td>${fmt(x.m)}</td><td>${x.b}</td></tr>`).join('')}</tbody></table>
  <div class="days">${months().map(m=>`<h2>${m.name}</h2>`+m.d.map(([d])=>{const e=LOG[iso(d)]||[null,0],c=e[0]==null?null:T.cols[bandOf(e[0])];return`<div${e[1]?' class="x"':''}><b>${when(d,{weekday:'short',day:'numeric'})}</b><i>${c?esc(c[0]):''}</i><span>${c?num(shown(e[0])):'____'}${deg()}</span></div>`}).join('')).join('')}</div><p>Make Do &amp; Measure, makedoandmeasure.co.uk. Weather data: NASA POWER.</p>`};
addEventListener('beforeprint',printout);
$('tb-print-b').addEventListener('click',()=>{printout();print()});

/* choices */
const load=()=>{const p=$('tb-place').value;WK=p;$('tb-big').textContent='Fetching past weather…';
  fetch(new URL(p+'.json',FILES)).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{if(WK==p){W=j;draw()}}).catch(()=>{if(WK==p){W=null;plan=null;$('tb-big').textContent='Couldn\'t load the weather';$('tb-sub').textContent='Check your connection, then pick your place again.'}})};
const on=(id,ev,fn)=>$(id).addEventListener(ev,()=>{fn($(id).value);save()});
on('tb-place','change',v=>{T.place=v;load()});
on('tb-start','change',v=>{if(!/^(19|20)\d\d-/.test(v))return;T.start=v;draw()});
on('tb-year','change',picture);
on('tb-stitch','change',v=>{T[K('stitch')]=v;T[K('sts')]=T[K('rows')]=0;fillTension();refresh()});
on('tb-weight','change',v=>{T.weight=v;T.ball=0;T['sts-k']=T['rows-k']=T['sts-c']=T['rows-c']=0;fillTension();fillBall();refresh()});
on('tb-rpd','change',v=>{T[K('rpd')]=v;refresh()});
[['tb-width','width'],['tb-ball','ball'],['tb-sts',K('sts')],['tb-rows',K('rows')],['tb-meas',K('meas')]].forEach(([id,k])=>on(id,'input',v=>{T[k]=v;refresh()}));
seg('tb-what','tbwhat','max',()=>{if(W){T.own=0;draw()}});
seg('tb-unit','tbunit','c',()=>{if(W)draw()});
seg('tb-ballu','tbballu','m',()=>{if(W){fillBall();refresh()}});
seg('tb-view','tbview','past',()=>{if(plan)picture()});
// knit and crochet are separate pages, so this switch goes to the other one; choices carry over
$('tb-craft').querySelectorAll('button').forEach(b=>{const here=b.dataset.v==(CRO?'crochet':'knit');b.setAttribute('aria-pressed',here);if(!here)b.addEventListener('click',()=>{location.href=`../../${CRO?'knitting':'crochet'}/temperature-blanket/`})});
$('tb-pals').addEventListener('click',e=>{const b=e.target.closest('button');if(b){T.pal=b.dataset.p;T.cols=paint(T.pal,T.cols.length);save();draw()}});
const resize=n=>{if(PALS[T.pal])T.cols=paint(T.pal,n);else if(n>T.cols.length)T.cols.push(['New colour','#888888']);else T.cols.pop();T.own=0;save();draw()};
$('tb-add').addEventListener('click',()=>resize(T.cols.length+1));
$('tb-del').addEventListener('click',()=>resize(T.cols.length-1));
$('tb-reset').addEventListener('click',()=>{T.own=0;save();draw()});
$('tb-bands').addEventListener('input',e=>{const t=e.target,d=t.dataset;
  if(d.c!=null){T.cols[d.c][1]=t.value;T.pal='';drawPals()}
  else if(d.n!=null){T.cols[d.n][0]=t.value||'Colour '+(+d.n+1);T.pal='';drawPals()}
  else{const v=[...$('tb-bands').querySelectorAll('[data-t]')].map(x=>x.value===''?NaN:+x.value),bad=v.some((x,i)=>isNaN(x)||(i&&x<=v[i-1]));$('tb-err').hidden=!bad;if(bad)return;T.cuts=v.map(toC);T.own=1;$('tb-reset').hidden=false}
  save();refresh()});
let lastW=0;new ResizeObserver(()=>{const w=$('tb-fig').clientWidth;if(plan&&w!=lastW){lastW=w;picture()}}).observe($('tb-fig'));
load()}

/* suggest a tool / feedback */
/* Web3Forms access key. Empty = nothing is sent. */
const FB_KEY='754cda16-0b06-46ad-8407-986f66534c06';
const fb=$('fb'),fbForm=$('fb-form');
if(fb){
const FBT={idea:['What would the tool do?','e.g. Work out how many stitches to pick up along a cardigan front.','Your idea is on the list. The most asked-for tools get made first.'],feedback:['Your feedback','What you liked, what was confusing, anything at all.','Thanks for taking the time. It helps make the tools better.'],bug:['What went wrong?','Which tool, what you typed in, and what it said.','Sorry about that. We\'ll look into it.']};
let fbt='idea';
const fbType=v=>{fbt=FBT[v]?v:'idea';$('fb-type').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==fbt));$('fb-msg-l').textContent=FBT[fbt][0];$('fb-msg').placeholder=FBT[fbt][1]};
$('fb-type').addEventListener('click',e=>{const b=e.target.closest('button');if(b)fbType(b.dataset.v)});
const crafts={knit:'Knitting',crochet:'Crochet'};
document.querySelectorAll('[data-fb]').forEach(b=>b.addEventListener('click',()=>{fbForm.reset();fbForm.hidden=false;$('fb-done').hidden=true;$('fb-err').hidden=true;fbType(b.dataset.fb);
  $('fb-craft').value=crafts[PAGE.craft]||'Knitting';fb.showModal();$('fb-msg').focus()}));
$('fb-msg').addEventListener('input',()=>{if($('fb-msg').value.trim())$('fb-err').hidden=true});
fbForm.addEventListener('submit',e=>{e.preventDefault();$('fb-err').textContent='Write a few words first, then send.';if(!$('fb-msg').value.trim()){$('fb-err').hidden=false;$('fb-msg').focus();return}
  const data={craft:$('fb-craft').value,message:$('fb-msg').value.trim(),email:$('fb-email').value.trim(),page:location.pathname};
  if($('fb-bot').checked)return;
  const done=()=>{$('fb-done-s').textContent=FBT[fbt][2]+(data.email?' We\'ll reply by email if there\'s a question.':'');fbForm.hidden=true;$('fb-done').hidden=false;$('fb-done').focus()};
  if(!FB_KEY){done();return}
  const send=$('fb-send');send.disabled=true;send.textContent='Sending…';
  const label={idea:'Tool idea',feedback:'Feedback',bug:'Problem'}[fbt];
  const body={access_key:FB_KEY,subject:`Make Do & Measure: ${label} (${data.craft})`,from_name:'Make Do & Measure site',type:label,craft:data.craft,message:data.message,page:data.page};
  if(data.email){body.email=data.email;body.replyto=data.email}
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)})
    .then(r=>r.json()).then(j=>{if(!j.success)throw 0;done()})
    .catch(()=>{$('fb-err').textContent='Sorry, that didn\'t send. Check your connection and try again.';$('fb-err').hidden=false})
    .finally(()=>{send.disabled=false;send.textContent='Send'})});
['fb-x','fb-cancel','fb-close'].forEach(id=>$(id).addEventListener('click',()=>fb.close()));
fb.addEventListener('click',e=>{if(e.target==fb)fb.close()});
}
}
