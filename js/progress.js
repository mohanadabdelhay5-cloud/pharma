(function(){
const el=document.getElementById('page');
function render(){const p=progressSummary(),d=p.d,q=d.quiz||{},c=2*Math.PI*70;
 const row=(name,ok,detail,href)=>`<div class="prow"><span><b>${ok?'✅':'⬜'} ${name}</b><br><span class="sub">${detail}</span></span><a class="btn ${ok?'g':'p'} s" href="${href}">${ok?'Redo':'Start'}</a></div>`;
 const labs=Object.keys(LAB),qt=QTOPICS;
 const A=[
  ['🧪','First experiment','Finish any preparation',labs.some(k=>d['exp_'+k])],
  ['⚗','Lab master','Finish all 3 suspensions',labs.every(k=>d['exp_'+k])],
  ['🎯','Perfect bench','100% in a preparation',labs.some(k=>d['exp_'+k]&&d['exp_'+k].score===100)],
  ['💧','Emulsifier','Both emulsions correct',!!d.emul],
  ['🧮','Calculator','Lecture calculations correct',!!d.calc],
  ['🔥','Drill machine','Solve 10 practice problems',!!(d.practice&&d.practice.solved>=10)],
  ['❓','Quiz champion','70%+ in every topic',qt.every(t=>q[t[0]]&&q[t[0]].best>=70)],
  ['🎓','Graduate','Pass the final exam',!!(d.exam&&d.exam.best>=60)],
  ['🌟','Top of the class','90%+ in the final exam',!!(d.exam&&d.exam.best>=90)]
 ];
 el.innerHTML=`<span class="eyebrow">📈 Saved in this browser</span><h1>Student Progress</h1>
 <div class="grid2"><div class="panel center"><svg class="ring" viewBox="0 0 170 170"><circle cx="85" cy="85" r="70" fill="none" stroke="#223b5e" stroke-width="14"/><circle cx="85" cy="85" r="70" fill="none" stroke="url(#pg)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p.pct/100)}" transform="rotate(-90 85 85)"/><defs><linearGradient id="pg"><stop offset="0" stop-color="#2dd4bf"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs><text x="85" y="95" text-anchor="middle" fill="#eaf2fb" font-size="32" font-weight="800">${p.pct}%</text></svg>
  <h3>${p.done} of ${p.total} goals complete</h3><p class="muted">${A.filter(a=>a[3]).length} / ${A.length} achievements</p></div>
  <div class="panel"><h3>Achievements</h3><div class="ach">${A.map(a=>`<div class="${a[3]?'got':''}"><i>${a[0]}</i><b>${a[1]}</b><span>${a[2]}</span></div>`).join('')}</div></div></div>
 <div class="panel"><h3>Laboratory</h3>${labs.map(k=>{const e=d['exp_'+k];return row(LAB[k].name,!!e,e?`Best ${e.score}% · last ${e.last??e.score}% · ${e.mist} mistakes`:'Not completed','lab.html#'+k)}).join('')}
  ${row('Emulsions',!!d.emul,d.emul?'Both emulsions correct':'Castor oil and liquid paraffin','emulsion.html')}</div>
 <div class="panel"><h3>Calculations</h3>${row('Lecture prescriptions',!!d.calc,d.calc?'All answers correct once':'Not completed','calc.html')}${row('Practice generator',!!d.practice,d.practice?`${d.practice.solved} problems solved`:'Not started','calc.html')}</div>
 <div class="panel"><h3>Quizzes</h3>${qt.map(t=>{const s=q[t[0]];return row(t[1],!!(s&&s.best>=70),s?`Best ${s.best}% · last ${s.last}% · ${s.attempts} rounds`:'Not attempted (70% to complete)','quiz.html#'+t[0])}).join('')}</div>
 <div class="panel"><h3>Final exam</h3>${row('Final exam',!!(d.exam&&d.exam.best>=60),d.exam?`Best ${d.exam.best}% · ${d.exam.hist.length} attempts`:'Not attempted (60% to pass)','exam.html')}</div>
 <p class="center"><button class="btn g s" id="rs">🗑 Reset all progress</button></p>`;
 el.querySelector('#rs').onclick=()=>{if(confirm('Delete all saved progress?')){S.reset();render();toast('Progress reset')}}}
render();
})();
