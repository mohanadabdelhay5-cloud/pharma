(function(){const el=document.getElementById('calc');let key='cc';const $=s=>el.querySelector(s);
el.innerHTML=`<h2>Pharmaceutical Calculations</h2><p class="note">Factor = Required ÷ Present · New quantity = Original × Factor · Vehicle = Final volume − other liquids (solids ignored, as in the lecture).</p><div class="tabs" id="ct"></div>
<div class="panel"><div class="row"><label>Present volume (mL) <input type="number" id="pv" step="any"></label><label>Required volume (mL) <input type="number" id="rv" step="any"></label></div><div id="rows"></div><p><button class="go" id="chk">Check my answers</button></p><div id="out"></div></div>`;
function load(k){key=k;const x=LAB[k];$('#pv').value=x.present;$('#rv').value=x.req;$('#out').innerHTML='';
 $('#ct').innerHTML=Object.keys(LAB).map(n=>`<button data-k="${n}" class="${n===k?'on':''}">${LAB[n].name}</button>`).join('');
 $('#rows').innerHTML=`<table><tr><td>Factor</td><td><input type="number" step="any" id="a_f"></td><td id="r_f"></td></tr>${x.ings.map((i,n)=>`<tr><td>${i[0]} (original ${i[1]} ${i[2]})</td><td><input type="number" step="any" id="a_${n}"> ${i[2]}</td><td id="r_${n}"></td></tr>`).join('')}
 <tr><td>${x.vehicle[0]} (vehicle)</td><td><input type="number" step="any" id="a_v"> mL</td><td id="r_v"></td></tr></table>`}
function check(){const x=LAB[key],P=+$('#pv').value,R=+$('#rv').value;if(!(P>0&&R>0)){$('#out').textContent='Enter positive volumes.';return}
 const f=R/P,exp={f:[f,`${R} ÷ ${P} = ${+f.toFixed(2)}`]};let liq=0;
 x.ings.forEach((i,n)=>{const v=i[1]*f;if(i[4]==='l')liq+=v;exp[n]=[v,`${i[1]} × ${+f.toFixed(2)} = ${+v.toFixed(2)}`]});
 exp.v=[R-liq,`${R} − ${+liq.toFixed(2)} = ${+(R-liq).toFixed(2)}`];let all=true;
 Object.keys(exp).forEach(k=>{const a=$('#a_'+k).value,ok=a!==''&&Math.abs(+a-exp[k][0])<=0.011;all=all&&ok;$('#r_'+k).innerHTML=ok?'<span class="ok">✓ correct</span>':`<span class="bad">✗ ${exp[k][1]}</span>`});
 $('#out').innerHTML=all?'<b class="ok">All correct. Progress saved.</b>':'Fix the rows marked ✗ and check again.';if(all)S.set('calc',{done:1})}
$('#ct').onclick=e=>{const b=e.target.closest('[data-k]');if(b)load(b.dataset.k)};$('#chk').onclick=check;load('cc');})();
