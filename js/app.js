const S={get(){try{return JSON.parse(localStorage.getItem('pharmalab')||'{}')}catch(e){return{}}},
 set(k,v){const d=this.get();d[k]=v;try{localStorage.setItem('pharmalab',JSON.stringify(d))}catch(e){}},
 reset(){try{localStorage.removeItem('pharmalab')}catch(e){}}};
const TABS=[['home','Home'],['lectures','Lectures'],['lab','Laboratory'],['calc','Calculations'],['quiz','Quizzes'],['exam','Final Exam'],['progress','Progress']];
function go(id){document.querySelectorAll('main>section').forEach(s=>s.hidden=s.id!==id);
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.id===id));
 if(id==='progress')renderProgress();scrollTo(0,0)}
document.getElementById('nav').innerHTML=TABS.map(t=>`<button data-id="${t[0]}" data-go="${t[0]}">${t[1]}</button>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
document.getElementById('road').innerHTML="Done: Stage 1 (dashboard, navigation, progress) and Stage 2 (suspension lab, calculations). Next: Stage 3 emulsion lab (4:2:1 and 3:2:1), Stage 4 techniques lab, Stage 5 prescription lab, Stage 6 quizzes and final exam.";
document.getElementById('lectures').innerHTML='<h2>Lectures</h2><p class="note">Summaries from the uploaded PDFs. Yellow notes mark items to verify against the source.</p>'+
 Object.values(LAB).map(x=>{const f=x.req/x.present;return `<details class="panel"><summary>${x.name} (${x.kind})</summary>
 <table><tr><th>Ingredient</th><th>Original</th><th>×${+f.toFixed(2)}</th><th>Role</th></tr>${x.ings.map(i=>`<tr><td>${i[0]}</td><td>${i[1]} ${i[2]}</td><td>${+(i[1]*f).toFixed(2)} ${i[2]}</td><td>${i[3]}</td></tr>`).join('')}
 <tr><td>${x.vehicle[0]}</td><td>to ${x.present} mL</td><td>to ${x.req} mL</td><td>${x.vehicle[1]}</td></tr></table>
 <p>Factor = ${x.req} ÷ ${x.present} = ${+f.toFixed(2)}</p>${x.flags.map(t=>`<div class="flag">Verify: ${t}</div>`).join('')}</details>`}).join('')+
 '<details class="panel"><summary>Emulsions (preview of Stage 3)</summary><p>Primary emulsion ratio, oil : water : gum (oil and water by volume, gum by weight). Fixed oils such as castor oil 4:2:1; liquid paraffin 3:2:1. Castor oil example: factor 30/100 = 0.3, oil 12 mL, gum 3 g. Liquid paraffin example: factor 60/50 = 1.2, oil 6 mL, gum 2 g. Acacia is the emulsifying agent; o/w emulsion; wet method detects the primary emulsion by a cracking sound and white colour.</p></details>';
function renderProgress(){const d=S.get();const ex=Object.keys(LAB).filter(k=>d['exp_'+k]);const pct=Math.round((ex.length+(d.calc?1:0))/(Object.keys(LAB).length+1)*100);
 document.getElementById('progress').innerHTML=`<h2>Student Progress</h2><div class="panel"><h3>Overall: ${pct}%</h3><progress max="100" value="${pct}" style="width:100%"></progress>
 <table>${Object.keys(LAB).map(k=>`<tr><td>${LAB[k].name}</td><td>${d['exp_'+k]?`Done · score ${d['exp_'+k].score}% · mistakes ${d['exp_'+k].mist}`:'Not completed'}</td></tr>`).join('')}
 <tr><td>Calculations</td><td>${d.calc?'All answers correct once':'Not completed'}</td></tr></table><button class="go" id="rs">Reset progress</button></div>`;
 document.getElementById('rs').onclick=()=>{if(confirm('Delete all saved progress?')){S.reset();renderProgress()}}}
go('home');
