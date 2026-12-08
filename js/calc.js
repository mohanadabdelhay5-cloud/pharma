(function(){
const el=document.getElementById('page');const $=s=>el.querySelector(s);let mode='lec',key='cc',P,R;
const vols=[30,40,45,50,60,75,80,90,100,120,150,200];
el.innerHTML=`<span class="eyebrow">🧮 Pharmaceutical calculations</span><h1>Calculations</h1>
<div class="formula">Factor = Required ÷ Present · New quantity = Original × Factor · Vehicle = Final volume − other liquids (solids ignored, as in the lecture)</div>
<div class="tabs" id="mt"><button data-m="lec" class="on">📘 Lecture prescriptions</button><button data-m="prac">🎲 Practice generator</button></div>
<div class="tabs" id="ct"></div>
<div class="panel"><div class="lhead"><h2 style="margin:0" id="ttl"></h2><span id="streak"></span></div>
 <p class="sub" id="desc"></p><div id="rows" class="tbl"></div>
 <p style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn p s" id="chk">Check my answers</button><button class="btn g s" id="sol">Show solution</button><button class="btn g s" id="new" hidden>🎲 New problem</button></p><div id="out"></div></div>
<div class="ar-box" dir="rtl">الخطوات: <b>١)</b> Factor = المطلوب ÷ الموجود. <b>٢)</b> اضرب كل مادة في الـ Factor. <b>٣)</b> الـ vehicle = الحجم النهائي − مجموع السوائل التانية بعد الضرب (المواد الصلبة مش بتتحسب). قرّب لرقمين عشريين.</div>`;
function cur(){return mode==='lec'?{P:LAB[key].present,R:LAB[key].req}:{P,R}}
function load(){const x=LAB[key],v=cur();
 $('#ct').innerHTML=mode==='lec'?Object.keys(LAB).map(n=>`<button data-k="${n}" class="${n===key?'on':''}">${LAB[n].name}</button>`).join(''):'';
 $('#ttl').textContent=x.name;$('#new').hidden=mode!=='prac';
 $('#desc').innerHTML=`The prescription makes <b>${v.P} mL</b>. You must dispense <b>${v.R} mL</b>.`;
 const pr=S.get().practice;$('#streak').innerHTML=mode==='prac'?`<span class="badge amber">Solved: ${pr?pr.solved:0}</span>`:'';
 $('#rows').innerHTML=`<table><tr><th>Item</th><th>Your answer</th><th>Check</th></tr><tr><td>Factor</td><td><input type="number" step="any" id="a_f"></td><td id="r_f"></td></tr>${x.ings.map((i,n)=>`<tr><td>${esc(i[0])} <span class="sub">(Rx ${i[1]} ${i[2]})</span></td><td><input type="number" step="any" id="a_${n}"> ${i[2]}</td><td id="r_${n}"></td></tr>`).join('')}
 <tr><td>${x.vehicle[0]} <span class="sub">(vehicle)</span></td><td><input type="number" step="any" id="a_v"> mL</td><td id="r_v"></td></tr></table>`;$('#out').innerHTML=''}
function expect(){const x=LAB[key],{P,R}=cur(),f=R/P,e={f:[f,`${R} ÷ ${P} = ${r2(f)}`]};let liq=0;
 x.ings.forEach((i,n)=>{const v=i[1]*f;if(i[4]==='l')liq+=v;e[n]=[v,`${i[1]} × ${r2(f)} = ${r2(v)}`]});
 e.v=[R-liq,`${R} − ${r2(liq)} = ${r2(R-liq)}`];return e}
function check(show){const e=expect();let all=true;
 Object.keys(e).forEach(k=>{const inp=$('#a_'+k),a=inp.value,ok=a!==''&&Math.abs(+a-e[k][0])<=.011;all=all&&ok;
  if(show){$('#r_'+k).innerHTML=`<span class="muted">${e[k][1]}</span>`;return}
  inp.className=ok?'good':'wrong';$('#r_'+k).innerHTML=ok?'<span class="ok">✓</span>':`<span class="bad">✗</span>`});
 if(show){$('#out').innerHTML='<p class="muted">Solution shown. Try a new problem to practise.</p>';return}
 if(all){if(mode==='lec'){S.set('calc',{done:1});$('#out').innerHTML='<p class="ok"><b>✓ All correct. Progress saved.</b></p>'}
  else{const pr=S.get().practice||{solved:0};pr.solved++;S.set('practice',pr);$('#out').innerHTML=`<p class="ok"><b>✓ All correct! ${pr.solved} solved.</b> Next problem in a moment…</p>`;setTimeout(newP,1600)}
  toast('Progress saved ✓')}
 else $('#out').innerHTML='<p class="bad">Fix the rows marked ✗, or tap "Show solution".</p>'}
function newP(){key=pickN(Object.keys(LAB),1)[0];P=pickN(vols,1)[0];R=pickN(vols.filter(v=>v!==P),1)[0];load()}
$('#mt').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;mode=b.dataset.m;$('#mt').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));mode==='prac'?newP():load()};
$('#ct').onclick=e=>{const b=e.target.closest('[data-k]');if(b){key=b.dataset.k;load()}};
$('#chk').onclick=()=>check(false);$('#sol').onclick=()=>check(true);$('#new').onclick=newP;
load();
})();
