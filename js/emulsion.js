(function(){
const el=document.getElementById('page');const $=s=>el.querySelector(s);let key='castor';
el.innerHTML=`<span class="eyebrow">💧 Emulsions</span><h1>Emulsion Laboratory</h1>
<p class="lead">Work out the primary emulsion for each oil. Get every number right and the emulsion forms in the mortar: white colour and the cracking sound.</p>
<div class="tabs" id="et"></div>
<div class="grid2">
 <div class="panel"><div id="info"></div>
  <div class="row" style="margin-top:12px">
   <label>Factor<input type="number" step="any" id="a_f"></label>
   <label>Oil (mL)<input type="number" step="any" id="a_o"></label>
   <label>Water (mL)<input type="number" step="any" id="a_w"></label>
   <label>Gum (g)<input type="number" step="any" id="a_g"></label>
  </div>
  <p><button class="btn p s" id="chk">Check & emulsify</button> <button class="btn g s" id="sol">Show solution</button></p>
  <div id="out"></div>
 </div>
 <div class="panel center"><svg id="em" viewBox="0 0 320 230" style="width:100%;max-width:420px">
  <defs><clipPath id="emc"><path d="M60 90H260Q252 200 160 206Q68 200 60 90Z"/></clipPath></defs>
  <g clip-path="url(#emc)"><rect id="eW" x="60" y="206" width="200" height="0" fill="#7dd3fc" style="transition:.8s"/><rect id="eO" x="60" y="206" width="200" height="0" fill="#fcd34d" style="transition:.8s"/></g>
  <path d="M60 90H260Q252 200 160 206Q68 200 60 90Z" fill="rgba(255,255,255,.05)" stroke="#9fb4c9" stroke-width="3"/>
  <g id="pp"><rect x="152" y="10" width="16" height="130" rx="8" fill="#d9c6a0" stroke="#8a7650"/></g>
  <text id="crack" x="160" y="60" text-anchor="middle" fill="#fbbf24" font-weight="800" font-size="20" opacity="0">CRACK! ✨</text>
 </svg>
 <div id="bars"></div></div>
</div>
<div class="panel"><h3>Free calculator</h3><p class="sub">Any oil volume, any ratio: see one part, water and gum instantly.</p>
 <div class="row"><label>Oil (mL)<input type="number" step="any" id="fo" value="10"></label><label>Ratio<select id="fr"><option value="4,2,1">4 : 2 : 1 (fixed oils)</option><option value="3,2,1">3 : 2 : 1 (liquid paraffin)</option></select></label></div>
 <div class="formula" id="fout"></div></div>
<div class="ar-box" dir="rtl">النسبة = <b>زيت : مية : صمغ</b>. الزيت والمية بالـ mL والصمغ (acacia) بالـ g. أول حاجة احسب الـ Factor وطلع كمية الزيت، بعدين اقسم الزيت على رقم الزيت في النسبة عشان تطلع <b>الجزء الواحد</b>، واضرب الجزء الواحد في رقم المية ورقم الصمغ. في الـ wet method بنعرف إن الـ primary emulsion اتكونت من <b>صوت الطقطقة (cracking)</b> و<b>اللون الأبيض</b>.</div>
<div class="flag">⚠ The full emulsion method (order of adding gum, water and oil) is not in the uploaded files yet, so this lab checks the calculation and the end point only.</div>`;
function exp(){const e=EMUL[key],[o,w,g]=e.ratio,u=e.oilQ/o;return{f:e.req/e.present,o:e.oilQ,w:w*u,g:g*u,u}}
function load(k){key=k;const e=EMUL[k];
 $('#et').innerHTML=Object.keys(EMUL).map(x=>`<button data-k="${x}" class="${x===k?'on':''}">${EMUL[x].name}${(S.get().emulDone||{})[x]?' ✓':''}</button>`).join('');
 $('#info').innerHTML=`<h2 style="margin:0">${e.name}</h2><div class="kv"><div>Oil<b>${e.oil}</b></div><div>Type<b>${e.oilKind}</b></div><div>Ratio<b class="grad">${e.ratio.join(' : ')}</b></div><div>Present → Required<b>${e.present} → ${e.req} mL</b></div><div>Oil in the Rx<b>${r2(e.oilQ/(e.req/e.present))} mL</b></div></div>`;
 ['f','o','w','g'].forEach(i=>{const n=$('#a_'+i);n.value='';n.className=''});$('#out').innerHTML='';reset();bars(false)}
function reset(){['eW','eO'].forEach(i=>{$('#'+i).setAttribute('height',0);$('#'+i).setAttribute('y',206)});$('#eO').setAttribute('fill','#fcd34d');$('#crack').setAttribute('opacity',0)}
function bars(show){const x=exp(),e=EMUL[key],tot=x.o+x.w+x.g;
 $('#bars').innerHTML=show?`<p class="sub">Primary emulsion parts</p>${[['Oil',x.o,'mL','#fcd34d'],['Water',x.w,'mL','#7dd3fc'],['Gum',x.g,'g','#f8fafc']].map(b=>`<div style="display:flex;align-items:center;gap:8px;margin:6px 0"><span style="width:52px;text-align:left" class="sub">${b[0]}</span><div class="pbar" style="flex:1;height:14px"><i style="width:${b[1]/tot*100}%;background:${b[3]}"></i></div><b style="width:64px;text-align:right">${r2(b[1])} ${b[2]}</b></div>`).join('')}`:`<p class="sub">Enter your answers: the mortar shows the result.</p>`}
function check(){const x=exp(),m={f:x.f,o:x.o,w:x.w,g:x.g};let ok=true;
 Object.keys(m).forEach(i=>{const n=$('#a_'+i),good=n.value!==''&&Math.abs(+n.value-m[i])<=.011;n.className=good?'good':'wrong';ok=ok&&good});
 if(ok){$('#out').innerHTML='<p class="ok"><b>✓ All correct: primary emulsion formed (white colour, cracking sound).</b></p>';
  const W=$('#eW'),O=$('#eO');W.setAttribute('height',50);W.setAttribute('y',156);setTimeout(()=>{O.setAttribute('height',40);O.setAttribute('y',116)},500);
  setTimeout(()=>{W.setAttribute('fill','#f8fafc');O.setAttribute('fill','#f8fafc');$('#crack').setAttribute('opacity',1);$('#pp').style.animation='stir .3s 6 alternate';$('#pp').style.transformOrigin='160px 140px'},1300);
  const d=S.get(),dn=Object.assign({},d.emulDone||{});dn[key]=1;S.set('emulDone',dn);if(Object.keys(EMUL).every(k=>dn[k]))S.set('emul',{done:1});
  bars(true);$('#et').querySelector('.on').textContent=EMUL[key].name+' ✓';toast('Progress saved ✓')}
 else{$('#out').innerHTML='<p class="bad">Fix the red boxes. Tip: find one part first (oil ÷ oil number in the ratio).</p>';reset()}}
function sol(){const x=exp(),e=EMUL[key],[o,w,g]=e.ratio;
 $('#out').innerHTML=`<div class="formula">Factor = ${e.req} ÷ ${e.present} = ${r2(x.f)}<br>Oil = ${r2(e.oilQ/x.f)} × ${r2(x.f)} = ${x.o} mL<br>One part = ${x.o} ÷ ${o} = ${r2(x.u)}<br>Water = ${w} × ${r2(x.u)} = ${r2(x.w)} mL<br>Gum = ${g} × ${r2(x.u)} = ${r2(x.g)} g</div>`;bars(true)}
function free(){const o=+$('#fo').value,[a,b,c]=$('#fr').value.split(',').map(Number);
 $('#fout').innerHTML=o>0?`One part = ${o} ÷ ${a} = ${r2(o/a)}<br>Water = ${b} × ${r2(o/a)} = <b>${r2(b*o/a)} mL</b> · Gum = ${c} × ${r2(o/a)} = <b>${r2(c*o/a)} g</b>`:'Enter a positive oil volume.'}
$('#et').onclick=e=>{const b=e.target.closest('[data-k]');if(b)load(b.dataset.k)};
$('#chk').onclick=check;$('#sol').onclick=sol;$('#fo').oninput=free;$('#fr').onchange=free;
load('castor');free();
})();
