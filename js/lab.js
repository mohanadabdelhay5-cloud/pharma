(function(){
const el=document.getElementById('page');let key,ex,st,pool,visc,P=[],raf,tick;const $=s=>el.querySelector(s);
el.innerHTML=`<span class="eyebrow">⚗ Virtual bench</span><h1>Suspension Laboratory</h1>
<p class="lead">Pick the right step each time. Trap steps cost points; hints cost points too. Finish to unlock the sedimentation time-lapse.</p>
<div class="tabs" id="exTabs"></div>
<div class="grid2 labgrid">
 <div class="col">
  <div class="panel o1" id="bp" style="margin-top:8px">
   <div class="hud"><span>Step <b id="hs">0</b></span><span>Mistakes <b id="hm">0</b></span><span>Hints <b id="hh">0</b></span><span>⏱ <b id="ht">0:00</b></span><span id="hk"></span></div>
   <div class="pbar"><i id="pb"></i></div>
   <div class="bench-wrap" style="margin-top:10px"><svg id="bench" viewBox="0 0 700 250" aria-label="Lab bench">
    <defs><clipPath id="cm"><path d="M60 110H220Q215 200 140 205Q65 200 60 110Z"/></clipPath><clipPath id="cbt"><path d="M585 120v-25h30v25q20 8 20 30v68q0 6-6 6h-58q-6 0-6-6v-68q0-22 20-30z"/></clipPath></defs>
    <rect x="0" y="222" width="700" height="28" fill="#b6ccd8"/>
    <rect id="lm" class="liq" clip-path="url(#cm)" x="60" y="205" width="160" height="0"/>
    <path class="glass" d="M60 110H220Q215 200 140 205Q65 200 60 110Z"/>
    <g id="pestle"><rect x="133" y="30" width="14" height="120" rx="7" fill="#d9c6a0" stroke="#8a7650"/></g>
    <rect id="lb" class="liq" x="271" y="219" width="108" height="0"/><rect class="glass" x="270" y="100" width="110" height="120" rx="3"/>
    <rect id="lc" class="liq" x="451" y="219" width="48" height="0"/><rect class="glass" x="450" y="30" width="50" height="190" rx="3"/>
    ${[0,1,2,3,4,5,6,7].map(i=>`<line x1="450" x2="${i%2?460:466}" y1="${50+i*21}" y2="${50+i*21}" stroke="#3b5a74" stroke-width="1.5"/>`).join('')}
    <g id="bottle" opacity=".35"><rect id="lt" class="liq" clip-path="url(#cbt)" x="560" y="224" width="80" height="0"/>
     <path class="glass" d="M585 120v-25h30v25q20 8 20 30v68q0 6-6 6h-58q-6 0-6-6v-68q0-22 20-30z"/><rect x="582" y="84" width="36" height="12" rx="3" fill="#3b5a74"/>
     <rect id="lab" x="571" y="160" width="58" height="38" rx="4" fill="#fff" stroke="#3b5a74" opacity="0"/><text id="labt" x="600" y="183" style="font-size:9px" opacity="0"></text></g>
    <text x="140" y="240">Mortar &amp; pestle</text><text x="325" y="240">Beaker</text><text x="475" y="240" id="cl">Cylinder</text><text x="600" y="240">Bottle</text>
   </svg></div>
   <div class="msg" id="msg"></div>
   <p style="margin:10px 0 0;display:flex;gap:8px;flex-wrap:wrap"><button class="btn g s" id="hint">💡 Hint (−5)</button><button class="btn g s" id="restart">↺ Restart</button></p>
  </div>
  <div class="panel o4"><h3>My protocol</h3><ol class="log" id="log"></ol><p class="sub" id="logEmpty">Your correct steps will be written here, like a lab notebook.</p></div>
 </div>
 <div class="col">
  <div class="panel o3" style="margin-top:8px"><h3>Ingredients <span class="sub">(scaled · tap to read the role)</span></h3><div class="chips" id="ing"></div><div id="flags"></div></div>
  <div class="panel o2"><h3>Choose the next step</h3><p class="sub">Tap a step, or drag it onto the bench.</p><div id="pool"></div></div>
 </div>
</div>
<div class="panel" id="res" hidden>
 <div class="lhead"><h2 style="margin:0">Result: sedimentation time-lapse</h2><span id="score"></span></div>
 <div class="grid2" style="margin-top:12px">
  <div class="sim"><div class="tube"><canvas id="cv" width="150" height="240"></canvas><p>Your bottle</p></div><div class="tube"><canvas id="cv0" width="150" height="240"></canvas><p>No suspending agent</p></div></div>
  <div><label class="sub">Suspending agent (viscosity) <b id="vv"></b><input type="range" id="vs" min="0" max="100"></label>
   <p><button class="btn p s" id="shake">🫨 Shake the bottles</button> <button class="btn g s" id="next">Next preparation →</button></p>
   <p id="stat" style="font-weight:700"></p><p class="muted" id="why"></p><div class="ar-box" dir="rtl" id="whyAr"></div></div>
 </div>
</div>`;
function say(t,c){const m=$('#msg');m.textContent=t;m.className='msg '+(c||'');void m.offsetWidth}
function fill(id,bot,max,f,c){const r=$('#'+id);r.setAttribute('height',max*f);r.setAttribute('y',bot-max*f);if(c)r.setAttribute('fill',c)}
function fmt(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function load(k){key=k;ex=LAB[k];st={n:0,mist:0,hints:0,done:[],t0:Date.now()};const f=ex.req/ex.present;history.replaceState(null,'','#'+k);
 fill('lm',205,95,0,ex.col);fill('lb',219,118,0,ex.col);fill('lc',219,188,0,ex.col);fill('lt',224,104,0,ex.col);
 $('#bottle').setAttribute('opacity','.35');$('#lab').setAttribute('opacity',0);$('#labt').setAttribute('opacity',0);
 $('#bench').classList.remove('mix');$('#cl').textContent='Cylinder '+ex.req+' mL';
 $('#exTabs').innerHTML=Object.keys(LAB).map(x=>`<button data-k="${x}" class="${x===k?'on':''}">${LAB[x].name}${S.get()['exp_'+x]?' ✓':''}</button>`).join('');
 $('#hk').innerHTML=`<span class="badge ${ex.kind.startsWith('Indiff')?'rose':'green'}">${ex.kind}</span>`;
 $('#ing').innerHTML=ex.ings.map((i,n)=>`<button class="chip" data-n="${n}">${esc(i[0])} <b>${r2(i[1]*f)} ${i[2]}</b></button>`).join('')+`<button class="chip" data-n="v">${ex.vehicle[0]} <b>to ${ex.req} mL</b></button>`;
 $('#flags').innerHTML=ex.flags.map(t=>`<div class="flag">⚠ Verify: ${esc(t)}</div>`).join('');
 pool=shuffle(ex.steps.map((s,i)=>({t:s[0],w:s[1],fx:s[2],i})).concat(ex.decoys.map(d=>({t:d[0],w:d[1],i:-1}))));
 $('#pool').innerHTML=pool.map((p,n)=>`<button class="step" draggable="true" data-p="${n}">${esc(p.t)}</button>`).join('');
 $('#log').innerHTML='';$('#logEmpty').hidden=false;
 $('#res').hidden=true;visc=ex.visc0;hud();say('Start the experiment: what is the first action?');cancelAnimationFrame(raf);
 clearInterval(tick);tick=setInterval(()=>$('#ht').textContent=fmt(Math.round((Date.now()-st.t0)/1000)),1000);$('#ht').textContent='0:00'}
function hud(){$('#hs').textContent=`${st.n}/${ex.steps.length}`;$('#hm').textContent=st.mist;$('#hh').textContent=st.hints;$('#pb').style.width=(st.n/ex.steps.length*100)+'%'}
function pick(n){const p=pool[n];if(!p||st.done.includes(n))return;
 el.querySelectorAll('.step.hint').forEach(b=>b.classList.remove('hint'));
 if(p.i===st.n){st.done.push(n);st.n++;const x=p.fx||{};
  if(x.m!==undefined)fill('lm',205,95,x.m,x.mc);else if(x.mc)$('#lm').setAttribute('fill',x.mc);
  if(x.b!==undefined)fill('lb',219,118,x.b,x.bc);if(x.c!==undefined)fill('lc',219,188,x.c,x.cc);
  if(x.mix){const b=$('#bench');b.classList.add('mix');setTimeout(()=>b.classList.remove('mix'),1500)}
  if(st.n===ex.steps.length)bottle();
  $('#pool').children[n].classList.add('done');$('#logEmpty').hidden=true;
  $('#log').insertAdjacentHTML('beforeend',`<li>${esc(p.t)}${p.w?`<br><span class="sub">${esc(p.w)}</span>`:''}</li>`);
  say('✓ Correct. '+(p.w||''),'ok');hud();if(st.n===ex.steps.length)finish()}
 else{st.mist++;hud();say(p.i<0?'✗ Trap step: '+p.w:'✗ Out of order. Think about what must already be ready before this step.','bad')}}
function bottle(){fill('lc',219,188,0);fill('lt',224,104,.82,ex.col);$('#bottle').setAttribute('opacity','1');const L=LABEL[key];
 $('#lab').setAttribute('fill',L[0]==='Red'?'#ef4444':'#ffffff');$('#lab').setAttribute('opacity',1);
 const t=$('#labt');t.textContent=L[0]==='Red'?'EXTERNAL':'INTERNAL';t.style.fill=L[0]==='Red'?'#fff':'#3b5a74';t.setAttribute('opacity',1)}
function finish(){clearInterval(tick);const secs=Math.round((Date.now()-st.t0)/1000),score=Math.max(0,100-st.mist*10-st.hints*5);
 const prev=S.get()['exp_'+key];S.set('exp_'+key,{score:Math.max(score,prev?prev.score:0),mist:st.mist,last:score,time:secs});
 say(`🎉 Experiment complete in ${fmt(secs)}! Scroll down for the result.`,'ok');$('#res').hidden=false;
 $('#score').innerHTML=`<span class="badge ${score>=80?'green':score>=50?'amber':'rose'}" style="font-size:1rem">Score ${score}%</span> <span class="sub">${st.mist} mistakes · ${st.hints} hints · ${fmt(secs)}</span>`;
 $('#vs').value=visc;P=Array.from({length:120},()=>({}));shake();$('#exTabs').querySelector('.on').textContent=ex.name+' ✓';
 const ind=ex.kind==='Indiffusible solids';
 $('#why').textContent=ind?'Indiffusible solids settle fast. The suspending agent raises viscosity and slows settling. Slide it to 0 and shake to compare.':'Diffusible solids stay dispersed long enough to measure a dose, but they still settle: shake before use.';
 $('#whyAr').innerHTML=ind?'المواد <b>indiffusible</b> بتترسب بسرعة. حرّك الـ slider لـ 0 ورج الزجاجة وشوف الفرق: من غير suspending agent الجرعة مش هتبقى متساوية.':'المواد <b>diffusible</b> بتفضل منتشرة وقت كفاية بعد الرج، لكن في الآخر بتترسب، عشان كده نكتب <b>Shake before use</b>.';
 cancelAnimationFrame(raf);loop();setTimeout(()=>$('#res').scrollIntoView({behavior:'smooth'}),700);toast('Progress saved ✓')}
function shake(){P.forEach(p=>{p.x=6+Math.random()*136;p.y=Math.random()*228;p.f=236-Math.random()*16;p.s=.7+Math.random()*.6;p.y0=p.y})}
function draw(c,v){const g=c.getContext('2d');g.clearRect(0,0,150,240);g.fillStyle='rgba(56,189,248,.08)';g.fillRect(0,10,150,230);const sp=ex.v0/(1+v/12);let up=0;g.fillStyle=ex.col;
 P.forEach(p=>{const k=c.id==='cv'?'y':'y0';if(p[k]<p.f)p[k]=Math.min(p.f,p[k]+sp*p.s);if(p[k]<120)up++;g.beginPath();g.arc(p.x,p[k],1.8,0,7);g.fill()});
 g.strokeStyle='rgba(59,90,116,.35)';g.setLineDash([4,4]);g.beginPath();g.moveTo(0,120);g.lineTo(150,120);g.stroke();g.setLineDash([]);return Math.round(up/P.length*100)}
function loop(){const u=draw($('#cv'),visc);draw($('#cv0'),0);$('#vv').textContent=visc+'%';
 $('#stat').innerHTML=`Particles still in the upper half: ${u}% `+(u>70?'<span class="ok">· evenly suspended: a dose measured now is uniform.</span>':u<30?'<span class="bad">· sediment formed: shake before use!</span>':'<span class="muted">· settling…</span>');raf=requestAnimationFrame(loop)}
$('#exTabs').onclick=e=>{const b=e.target.closest('[data-k]');if(b)load(b.dataset.k)};
$('#ing').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n;say(n==='v'?ex.vehicle[0]+': '+ex.vehicle[1]:ex.ings[n][0]+': '+ex.ings[n][3])};
$('#pool').onclick=e=>{const b=e.target.closest('[data-p]');if(b)pick(+b.dataset.p)};
$('#pool').ondragstart=e=>{const b=e.target.closest('[data-p]');if(b)e.dataTransfer.setData('text',b.dataset.p)};
$('#bp').ondragover=e=>e.preventDefault();$('#bp').ondrop=e=>{e.preventDefault();const n=e.dataTransfer.getData('text');if(n!=='')pick(+n)};
$('#vs').oninput=e=>{visc=+e.target.value};$('#shake').onclick=shake;
$('#hint').onclick=()=>{if(st.n>=ex.steps.length)return;const n=pool.findIndex(p=>p.i===st.n);st.hints++;hud();const b=$('#pool').children[n];b.classList.add('hint');b.scrollIntoView({block:'nearest',behavior:'smooth'});say('💡 The highlighted step comes next.')};
$('#restart').onclick=()=>load(key);
$('#next').onclick=()=>{const ks=Object.keys(LAB);load(ks[(ks.indexOf(key)+1)%ks.length]);scrollTo({top:0,behavior:'smooth'})};
const h=location.hash.slice(1);load(LAB[h]?h:'cc');
})();
