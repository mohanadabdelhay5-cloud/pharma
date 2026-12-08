(function(){
const keys=Object.keys(LAB);
const card=k=>{const x=LAB[k],f=x.req/x.present;let liq=0;x.ings.forEach(i=>{if(i[4]==='l')liq+=i[1]*f});
 return `<article class="panel lcard reveal" id="${k}">
 <div class="lhead"><h2 style="margin:0">${x.name}</h2><span><span class="badge ${x.kind.startsWith('Indiff')?'rose':'green'}">${x.kind}</span> <span class="badge ${LABEL[k][0]==='Red'?'rose':''}">${LABEL[k][0]} label · ${LABEL[k][1]}</span></span></div>
 <div class="kv"><div>Rx volume<b>${x.present} mL</b></div><div>Required<b>${x.req} mL</b></div><div>Factor<b class="grad">${r2(f)}</b></div><div>Vehicle<b>${x.vehicle[0]}</b></div></div>
 <div class="ar-box" dir="rtl">${AR[k]}</div>
 <h3>Prescription and scaled quantities</h3>
 <div class="tbl"><table><tr><th>Ingredient</th><th>Rx (${x.present} mL)</th><th>× ${r2(f)} (${x.req} mL)</th><th>Role</th></tr>
 ${x.ings.map(i=>`<tr><td><b>${esc(i[0])}</b></td><td class="num">${i[1]} ${i[2]}</td><td class="num hl">${r2(i[1]*f)} ${i[2]}</td><td>${esc(i[3])}</td></tr>`).join('')}
 <tr><td><b>${x.vehicle[0]}</b></td><td class="num">to ${x.present} mL</td><td class="num hl">to ${x.req} mL</td><td>${esc(x.vehicle[1])}</td></tr></table></div>
 <p class="sub">Factor = ${x.req} ÷ ${x.present} = ${r2(f)} · Vehicle to add ≈ ${x.req} − ${r2(liq)} (other liquids) = <b>${r2(x.req-liq)} mL</b> (solids ignored, as in the lecture).</p>
 <h3>Method</h3>
 <ol class="tl">${x.steps.map(s=>`<li>${esc(s[0])}${s[1]?`<span class="why">${esc(s[1])}</span>`:''}</li>`).join('')}</ol>
 <h3>Common mistakes</h3>
 ${x.decoys.map(d=>`<div class="err"><b>✗ ${esc(d[0])}</b><br>${esc(d[1])}</div>`).join('')}
 ${x.flags.length?`<h3>Check against the slides</h3>${x.flags.map(t=>`<div class="flag">⚠ Verify: ${esc(t)}</div>`).join('')}`:''}
 <p><a class="btn p s" href="lab.html#${k}">⚗ Prepare it in the lab</a> <a class="btn g s" href="quiz.html#${k}">❓ Quiz on this</a></p>
 </article>`};
const em=Object.entries(EMUL).map(([k,e])=>{const [o,w,g]=e.ratio,u=e.oilQ/o;return `<tr><td><b>${e.oil}</b><br><span class="sub">${e.oilKind}</span></td><td class="num">${o} : ${w} : ${g}</td><td class="num">${e.req} ÷ ${e.present} = ${r2(e.req/e.present)}</td><td class="num hl">${e.oilQ} mL</td><td class="num hl">${r2(w*u)} mL</td><td class="num hl">${r2(g*u)} g</td></tr>`}).join('');
document.getElementById('page').innerHTML=`
<span class="eyebrow">📘 Lecture notes</span><h1>Lectures</h1>
<p class="lead">Summaries built from the uploaded lecture slides. Yellow boxes mark points to check against the original slides.</p>
<div class="lec">
<aside class="side"><h4>Concepts</h4><a href="#concepts">Suspensions: the basics</a><a href="#calc">Scaling a prescription</a><h4>Suspensions</h4>${keys.map(k=>`<a href="#${k}">${LAB[k].name}</a>`).join('')}<h4>Emulsions</h4><a href="#emulsions">Primary emulsion ratios</a></aside>
<div>
<article class="panel lcard reveal" id="concepts"><h2>Suspensions: the basics</h2>
 <div class="grid2">
  <div class="panel" style="margin:0"><span class="badge green">Diffusible solids</span><h3>Calcium carbonate, light kaolin, light magnesium carbonate</h3><p class="muted">Insoluble, but after shaking they stay evenly dispersed long enough to measure a dose. They still settle: shake before use.</p></div>
  <div class="panel" style="margin:0"><span class="badge rose">Indiffusible solids</span><h3>Calamine, zinc oxide</h3><p class="muted">Settle fast. A suspending agent (sodium CMC) raises the viscosity of the vehicle so the particles stay distributed for a uniform dose.</p></div>
 </div>
 <div class="ar-box" dir="rtl">المعلق (suspension) = مادة صلبة <b>مش بتدوب</b> منتشرة في سائل.<br>• <b>Diffusible</b>: بعد الرج بتفضل منتشرة وقت كفاية عشان ناخد جرعة صح.<br>• <b>Indiffusible</b>: بتترسب بسرعة، فلازم <b>suspending agent</b> يزود اللزوجة.<br>وفي الحالتين لازم نكتب على الزجاجة <b>Shake before use</b>. الـ label <b>أبيض</b> للاستعمال الداخلي و<b>أحمر</b> للخارجي.</div>
</article>
<article class="panel lcard reveal" id="calc"><h2>Scaling a prescription</h2>
 <div class="formula">Factor = Required volume ÷ Present volume<br>New quantity = Original quantity × Factor<br>Vehicle = Final volume − other liquids (solids ignored)</div>
 <div class="ar-box" dir="rtl">لو الروشتة معمولة لـ <b>150 mL</b> وإحنا عاوزين <b>90 mL</b>: الـ Factor = 90 ÷ 150 = <b>0.6</b>، وكل مادة نضربها في 0.6. مثلًا 1.6 g × 0.6 = <b>0.96 g</b>.</div>
 <p><a class="btn g s" href="calc.html">🧮 Practise calculations</a></p>
</article>
${keys.map(card).join('')}
<article class="panel lcard reveal" id="emulsions"><h2>Emulsions: primary emulsion ratios</h2>
 <p class="muted">Ratio oil : water : gum, with oil and water by volume and gum by weight. Acacia is the emulsifying agent and the emulsion is o/w. In the wet method, the primary emulsion is detected by a cracking sound and a white colour.</p>
 <div class="tbl"><table><tr><th>Oil</th><th>Ratio</th><th>Factor</th><th>Oil</th><th>Water</th><th>Gum</th></tr>${em}</table></div>
 <div class="ar-box" dir="rtl">الزيوت الثابتة (fixed oils) زي زيت الخروع نسبتها <b>4 : 2 : 1</b>، والبرافين السائل <b>3 : 2 : 1</b>. الزيت والمية بالـ <b>mL</b> والصمغ (acacia) بالـ <b>g</b>.<br>مثال زيت الخروع: الزيت 12 mL، يبقى الجزء الواحد = 12 ÷ 4 = 3، فالمية = 6 mL والصمغ = <b>3 g</b>.</div>
 <div class="flag">⚠ Full method steps for the emulsions are not in the uploaded files yet. Upload the emulsion lecture to add them.</div>
 <p><a class="btn p s" href="emulsion.html">💧 Open the emulsion lab</a></p>
</article>
</div></div>`;
observeReveal();
if(location.hash){const t=document.querySelector(location.hash);if(t)setTimeout(()=>t.scrollIntoView(),50)}
})();
