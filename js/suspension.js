(function(){
const el=document.getElementById('lab');let key='cc',ex,st,pool,visc,P=[],raf;const $=s=>el.querySelector(s);
el.innerHTML=`<h2>Suspension Laboratory</h2><p class="note">Educational model only, not a real laboratory procedure. Quantities come from the lecture slides.</p><div class="tabs" id="exTabs"></div>
<div class="grid2"><div class="panel" id="bp"><svg id="bench" viewBox="0 0 600 250"><defs><clipPath id="cm"><path d="M60 110H220Q215 200 140 205Q65 200 60 110Z"/></clipPath></defs>
<rect id="lm" clip-path="url(#cm)" x="60" y="205" width="160" height="0"/><path class="glass" d="M60 110H220Q215 200 140 205Q65 200 60 110Z"/><g id="pestle"><rect x="133" y="30" width="14" height="120" rx="7" fill="#d9c6a0" stroke="#8a7650"/></g>
<rect id="lb" x="271" y="219" width="108" height="0"/><rect class="glass" x="270" y="100" width="110" height="120"/><rect id="lc" x="451" y="219" width="48" height="0"/><rect class="glass" x="450" y="30" width="50" height="190"/>
<text x="140" y="238">Mortar &amp; pestle</text><text x="325" y="238">Beaker</text><text x="475" y="238" id="cl">Cylinder</text></svg>
<div class="msg" id="msg">Drag a step onto the bench, or click it. Click an ingredient to read its role.</div></div>
<div class="panel"><h3>Ingredients (scaled to the required volume)</h3><div class="chips" id="ing"></div><div id="flags"></div><h3>Steps <span id="prog"></span></h3><div id="pool"></div></div></div>
<div class="panel" id="res" hidden><h3>Result: sedimentation time-lapse</h3><p id="score"></p><div class="sim"><canvas id="cv" width="180" height="260"></canvas><div>
<label>Suspending agent (viscosity) <b id="vv"></b><br><input type="range" id="vs" min="0" max="100"></label><p><button class="go" id="shake">Shake the bottle</button></p><p id="stat"></p><p class="note" id="why"></p></div></div></div>`;
function say(t,c){const m=$('#msg');m.textContent=t;m.className='msg '+(c||'')}
function fill(id,bot,max,f,c){const r=$('#'+id);r.setAttribute('height',max*f);r.setAttribute('y',bot-max*f);if(c)r.setAttribute('fill',c)}
function load(k){key=k;ex=LAB[k];st={n:0,mist:0,done:[]};const f=ex.req/ex.present;
 fill('lm',205,95,0);fill('lb',219,118,0);fill('lc',219,188,0);$('#bench').classList.remove('mix');$('#cl').textContent='Cylinder '+ex.req+' mL';
 $('#exTabs').innerHTML=Object.keys(LAB).map(x=>`<button data-k="${x}" class="${x===k?'on':''}">${LAB[x].name}${S.get()['exp_'+x]?' ✓':''}</button>`).join('');
 $('#ing').innerHTML=ex.ings.map((i,n)=>`<button class="chip" data-n="${n}">${i[0]}: ${+(i[1]*f).toFixed(2)} ${i[2]}</button>`).join('')+`<button class="chip" data-n="v">${ex.vehicle[0]}: to ${ex.req} mL</button>`;
 $('#flags').innerHTML=ex.flags.map(t=>`<div class="flag">Verify: ${t}</div>`).join('');
 pool=ex.steps.map((s,i)=>({t:s[0],w:s[1],fx:s[2],i})).concat(ex.decoys.map(d=>({t:d[0],w:d[1],i:-1}))).sort(()=>Math.random()-.5);
 $('#pool').innerHTML=pool.map((p,n)=>`<button class="step" draggable="true" data-p="${n}">${p.t}</button>`).join('');
 $('#res').hidden=true;visc=ex.visc0;prog();say('Start the experiment: what is the first action?');cancelAnimationFrame(raf)}
function prog(){$('#prog').textContent=`(${st.n}/${ex.steps.length} done · ${st.mist} mistakes)`}
function pick(n){const p=pool[n];if(st.done.includes(n))return;
 if(p.i===st.n){st.done.push(n);st.n++;const x=p.fx;
  if(x.m!==undefined)fill('lm',205,95,x.m,x.mc);else if(x.mc)$('#lm').setAttribute('fill',x.mc);
  if(x.b!==undefined)fill('lb',219,118,x.b,x.bc);if(x.c!==undefined)fill('lc',219,188,x.c,x.cc);
  if(x.mix){const b=$('#bench');b.classList.add('mix');setTimeout(()=>b.classList.remove('mix'),1500)}
  $('#pool').children[n].classList.add('done');say('Correct. '+(p.w||''),'ok');prog();if(st.n===ex.steps.length)finish()}
 else{st.mist++;prog();say(p.i<0?'Mistake: '+p.w:'Out of order. Think about what must already be ready before this step.','bad')}}
function finish(){const score=Math.max(0,100-st.mist*10);S.set('exp_'+key,{score,mist:st.mist});
 say('Experiment complete! Result unlocked below.','ok');$('#res').hidden=false;$('#score').innerHTML=`<b>Score: ${score}%</b> (${st.mist} mistakes)`;
 $('#vs').value=visc;P=Array.from({length:130},()=>({}));shake();$('#exTabs').querySelector('.on').textContent=ex.name+' ✓';
 $('#why').textContent=ex.kind==='Indiffusible solids'?'Indiffusible solids settle fast. The suspending agent raises viscosity and slows settling. Try sliding it to 0.':'Diffusible solids stay dispersed long enough to measure a dose, but they still settle: shake before use.';
 cancelAnimationFrame(raf);loop()}
function shake(){P.forEach(p=>{p.x=8+Math.random()*164;p.y=Math.random()*240;p.f=250-Math.random()*14;p.s=.7+Math.random()*.6})}
function loop(){const c=$('#cv'),g=c.getContext('2d');g.clearRect(0,0,180,260);const sp=ex.v0/(1+visc/12);let up=0;g.fillStyle=ex.col;
 P.forEach(p=>{if(p.y<p.f)p.y=Math.min(p.f,p.y+sp*p.s);if(p.y<130)up++;g.fillRect(p.x,p.y,3,3)});
 const u=Math.round(up/P.length*100);$('#vv').textContent=visc+'%';$('#stat').textContent=`Particles still in the upper half: ${u}%`+(u>70?' · evenly suspended: a dose measured now is uniform.':u<30?' · sediment formed: shake before use!':' · settling…');raf=requestAnimationFrame(loop)}
$('#exTabs').onclick=e=>{const b=e.target.closest('[data-k]');if(b)load(b.dataset.k)};
$('#ing').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n;say(n==='v'?ex.vehicle[0]+': '+ex.vehicle[1]:ex.ings[n][0]+': '+ex.ings[n][3])};
$('#pool').onclick=e=>{const b=e.target.closest('[data-p]');if(b)pick(+b.dataset.p)};
$('#pool').ondragstart=e=>{const b=e.target.closest('[data-p]');if(b)e.dataTransfer.setData('text',b.dataset.p)};
$('#bp').ondragover=e=>e.preventDefault();$('#bp').ondrop=e=>{e.preventDefault();const n=e.dataTransfer.getData('text');if(n!=='')pick(+n)};
$('#vs').oninput=e=>{visc=+e.target.value};$('#shake').onclick=shake;
load('cc');
})();
