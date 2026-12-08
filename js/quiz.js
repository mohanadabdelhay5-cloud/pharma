(function(){
const el=document.getElementById('page');const BANK=buildBank();let qs,i,score,wrong,topic;
const L='ABCDE';
function ring(p){const c=2*Math.PI*70,col=p>=70?'#4ade80':p>=50?'#fbbf24':'#fb7185';return `<svg class="ring" viewBox="0 0 170 170"><circle cx="85" cy="85" r="70" fill="none" stroke="#223b5e" stroke-width="14"/><circle cx="85" cy="85" r="70" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}" transform="rotate(-90 85 85)" style="transition:1s"/><text x="85" y="95" text-anchor="middle" fill="#eaf2fb" font-size="32" font-weight="800">${p}%</text></svg>`}
function menu(){const d=S.get().quiz||{};
 const T=[...QTOPICS,['mixed','Mixed (all topics)']];
 el.innerHTML=`<span class="eyebrow">❓ Question bank · ${BANK.length} questions</span><h1>Quizzes</h1>
 <p class="lead">10 questions per round, with the explanation after every answer. Score 70% or more on each topic to complete it.</p>
 <div class="cards">${T.map(t=>{const n=t[0]==='mixed'?BANK.length:BANK.filter(q=>q.topic===t[0]).length,b=d[t[0]];
  return `<a class="card" href="#${t[0]}" data-t="${t[0]}">${b?`<span class="tag ${b.best>=70?'':'no'}">Best ${b.best}%</span>`:''}<div class="ic">${t[0]==='mixed'?'🎲':t[0]==='emul'?'💧':t[0]==='calc'?'🧮':'⚗'}</div><h3>${t[1]}</h3><p>${n} questions in the bank</p></a>`}).join('')}</div>
 <div class="ar-box" dir="rtl">كل كويز ١٠ أسئلة عشوائية من بنك الأسئلة، وبعد كل إجابة هتلاقي الشرح. الأسئلة بتتغير كل مرة، فعيد الكويز أكتر من مرة.</div>`}
function start(t){topic=t;const pool=t==='mixed'?BANK:BANK.filter(q=>q.topic===t);
 qs=pickN(pool,Math.min(10,pool.length)).map(q=>{const o=q.opts.length>2?shuffle(q.opts.map((x,j)=>({x,c:j===q.a}))):q.opts.map((x,j)=>({x,c:j===q.a}));return {...q,opts:o.map(z=>z.x),a:o.findIndex(z=>z.c)}});
 i=0;score=0;wrong=[];show()}
function show(){const q=qs[i];
 el.innerHTML=`<div class="qbox"><a href="quiz.html" class="sub">← All topics</a>
 <div class="panel"><div class="qnum"><span>Question ${i+1} / ${qs.length} · <span class="badge">${q.type}</span></span><span>Score <b>${score}</b></span></div>
 <div class="pbar"><i style="width:${i/qs.length*100}%"></i></div>
 <div class="qtext">${esc(q.q)}</div>
 ${q.opts.map((o,j)=>`<button class="opt" data-j="${j}"><span class="k">${L[j]}</span><span>${esc(o)}</span></button>`).join('')}
 <div id="fb"></div></div></div>`;
 el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.j))}
function answer(j){const q=qs[i],ok=j===q.a;if(ok)score++;else wrong.push({q,j});
 el.querySelectorAll('.opt').forEach((b,k)=>{b.disabled=true;if(k===q.a)b.classList.add('right');else if(k===j)b.classList.add('wrongp')});
 el.querySelector('#fb').innerHTML=`<div class="explain"><b class="${ok?'ok':'bad'}">${ok?'✓ Correct!':'✗ Not quite.'}</b> ${esc(q.ex)}</div><p style="text-align:right;margin-top:12px"><button class="btn p s" id="nx">${i+1<qs.length?'Next →':'See result'}</button></p>`;
 const nx=el.querySelector('#nx');nx.focus();nx.onclick=()=>{i++;i<qs.length?show():result()}}
function result(){const p=Math.round(score/qs.length*100),d=S.get().quiz||{},o=d[topic]||{best:0,attempts:0};
 d[topic]={best:Math.max(o.best,p),last:p,attempts:o.attempts+1};S.set('quiz',d);
 el.innerHTML=`<div class="qbox"><div class="panel result">${ring(p)}<h2>${p>=90?'Excellent! 🌟':p>=70?'Topic complete ✓':p>=50?'Good, keep going':'Review and try again'}</h2>
 <p class="muted">${score} / ${qs.length} correct · best ${d[topic].best}%</p>
 <p><button class="btn p" id="again">↺ New round</button> <a class="btn g" href="quiz.html">All topics</a> <a class="btn g" href="lectures.html">📘 Lectures</a></p></div>
 ${wrong.length?`<h3>Review your mistakes</h3>${wrong.map(w=>`<div class="panel"><b>${esc(w.q.q)}</b><p class="bad">Your answer: ${esc(w.q.opts[w.j])}</p><p class="ok">Correct: ${esc(w.q.opts[w.q.a])}</p><p class="muted">${esc(w.q.ex)}</p></div>`).join('')}`:''}</div>`;
 el.querySelector('#again').onclick=()=>start(topic);toast('Score saved ✓')}
function route(){const h=location.hash.slice(1);if(h&&(h==='mixed'||QTOPICS.some(t=>t[0]===h)))start(h);else menu();scrollTo(0,0)}
addEventListener('hashchange',route);route();
})();
