(function(){
const el=document.getElementById('page');const BANK=buildBank(),N=25,MIN=25,L='ABCDE';let qs,ans,cur,end,tk;
function intro(){const d=S.get().exam;
 el.innerHTML=`<div class="qbox"><span class="eyebrow">🎓 Final exam</span><h1>Final Exam</h1>
 <div class="panel"><div class="kv"><div>Questions<b>${N}</b></div><div>Time<b>${MIN} min</b></div><div>Pass mark<b>60%</b></div><div>Best score<b>${d?d.best+'%':'—'}</b></div></div>
 <ul class="muted"><li>Questions are drawn from every topic: the three suspensions, emulsions and calculations.</li><li>No answers are shown until you submit. You can jump between questions and change answers.</li><li>When the time runs out, the exam is submitted automatically.</li></ul>
 <div class="ar-box" dir="rtl">امتحان نهائي: ${N} سؤال في ${MIN} دقيقة من كل المواضيع. تقدر تتنقل بين الأسئلة وتغيّر إجابتك، والتصحيح والشرح بيظهروا بعد التسليم.</div>
 <p class="center"><button class="btn p" id="go">Start the exam →</button></p></div>
 ${d&&d.hist?`<div class="panel"><h3>Previous attempts</h3>${d.hist.slice(-5).reverse().map(h=>`<div class="prow"><span>${new Date(h.at).toLocaleString()}</span><b class="${h.p>=60?'ok':'bad'}">${h.p}%</b></div>`).join('')}</div>`:''}</div>`;
 el.querySelector('#go').onclick=start}
function start(){const by={};BANK.forEach(q=>(by[q.topic]=by[q.topic]||[]).push(q));const T=Object.keys(by),per=Math.floor(N/T.length);
 let sel=[];T.forEach(t=>sel.push(...pickN(by[t],per)));sel.push(...pickN(BANK.filter(q=>!sel.includes(q)),N-sel.length));
 qs=shuffle(sel).map(q=>{const o=q.opts.length>2?shuffle(q.opts.map((x,j)=>({x,c:j===q.a}))):q.opts.map((x,j)=>({x,c:j===q.a}));return {...q,opts:o.map(z=>z.x),a:o.findIndex(z=>z.c)}});
 ans=Array(qs.length).fill(null);cur=0;end=Date.now()+MIN*60000;clearInterval(tk);tk=setInterval(timer,500);
 onbeforeunload=()=>'Exam in progress';show()}
function timer(){const s=Math.max(0,Math.round((end-Date.now())/1000)),t=el.querySelector('.timer');if(t){t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');t.classList.toggle('low',s<120)}if(!s)submit(true)}
function show(){const q=qs[cur];
 el.innerHTML=`<div class="qbox"><div class="lhead"><h2 style="margin:0">Final Exam</h2><span class="timer">--:--</span></div>
 <div class="dots">${qs.map((_,k)=>`<button data-k="${k}" class="${ans[k]!==null?'ans':''} ${k===cur?'cur':''}">${k+1}</button>`).join('')}</div>
 <div class="panel"><div class="qnum"><span>Question ${cur+1} / ${qs.length} · <span class="badge">${q.type}</span></span><span>${ans.filter(a=>a!==null).length} answered</span></div>
 <div class="qtext">${esc(q.q)}</div>
 ${q.opts.map((o,j)=>`<button class="opt ${ans[cur]===j?'sel':''}" data-j="${j}"><span class="k">${L[j]}</span><span>${esc(o)}</span></button>`).join('')}
 <p style="display:flex;justify-content:space-between;gap:8px;margin-top:14px"><button class="btn g s" id="pv" ${cur?'':'disabled'}>← Previous</button><button class="btn g s" id="sb">Submit exam</button><button class="btn p s" id="nx" ${cur<qs.length-1?'':'disabled'}>Next →</button></p></div></div>`;
 timer();
 el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ans[cur]=+b.dataset.j;if(cur<qs.length-1){cur++}show()});
 el.querySelector('.dots').onclick=e=>{const b=e.target.closest('[data-k]');if(b){cur=+b.dataset.k;show()}};
 el.querySelector('#pv').onclick=()=>{cur--;show()};el.querySelector('#nx').onclick=()=>{cur++;show()};
 el.querySelector('#sb').onclick=()=>{const left=ans.filter(a=>a===null).length;if(!left||confirm(`${left} question(s) unanswered. Submit anyway?`))submit(false)}}
function submit(auto){clearInterval(tk);onbeforeunload=null;const sc=qs.filter((q,k)=>ans[k]===q.a).length,p=Math.round(sc/qs.length*100),used=Math.round((MIN*60000-(end-Date.now()))/1000);
 const d=S.get().exam||{best:0,hist:[]};d.best=Math.max(d.best,p);d.hist=(d.hist||[]).concat({p,at:Date.now()}).slice(-20);S.set('exam',d);
 const byT={};qs.forEach((q,k)=>{const t=byT[q.topic]=byT[q.topic]||[0,0];t[1]++;if(ans[k]===q.a)t[0]++});
 const name=t=>(QTOPICS.find(x=>x[0]===t)||[t,t])[1];
 const c=2*Math.PI*70,col=p>=60?'#4ade80':'#fb7185';
 el.innerHTML=`<div class="qbox"><div class="panel result">${auto?'<p class="bad"><b>⏱ Time is up: the exam was submitted automatically.</b></p>':''}
 <svg class="ring" viewBox="0 0 170 170"><circle cx="85" cy="85" r="70" fill="none" stroke="#223b5e" stroke-width="14"/><circle cx="85" cy="85" r="70" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}" transform="rotate(-90 85 85)"/><text x="85" y="95" text-anchor="middle" fill="#eaf2fb" font-size="32" font-weight="800">${p}%</text></svg>
 <h2>${p>=60?'Passed ✓':'Not passed yet'}</h2><p class="muted">${sc} / ${qs.length} correct · ${Math.floor(used/60)} min ${used%60} s · best ${d.best}%</p>
 <p><button class="btn p" id="again">↺ New exam</button> <a class="btn g" href="progress.html">📈 Progress</a></p></div>
 <div class="panel"><h3>Score by topic</h3>${Object.entries(byT).map(([t,v])=>`<div class="prow"><span>${name(t)}</span><span style="width:40%" class="pbar"><i style="width:${v[0]/v[1]*100}%"></i></span><b>${v[0]}/${v[1]}</b></div>`).join('')}</div>
 <h3>Full review</h3><div class="dots">${qs.map((q,k)=>`<button class="${ans[k]===q.a?'r':'w'}" data-k="${k}">${k+1}</button>`).join('')}</div>
 ${qs.map((q,k)=>`<div class="panel" id="rv${k}"><b>${k+1}. ${esc(q.q)}</b>${q.opts.map((o,j)=>`<div class="opt ${j===q.a?'right':j===ans[k]?'wrongp':''}" style="cursor:default"><span class="k">${L[j]}</span><span>${esc(o)}</span></div>`).join('')}${ans[k]===null?'<p class="bad">Not answered.</p>':''}<div class="explain">${esc(q.ex)}</div></div>`).join('')}</div>`;
 el.querySelector('#again').onclick=start;el.querySelectorAll('.dots [data-k]').forEach(b=>b.onclick=()=>el.querySelector('#rv'+b.dataset.k).scrollIntoView({behavior:'smooth'}));
 scrollTo(0,0);toast('Result saved ✓')}
intro();
})();
