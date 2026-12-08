(function(){
const p=progressSummary(),d=p.d,bank=buildBank();
const done=k=>d['exp_'+k];
const MODS=[
 ['lectures.html','📘','Lectures','Every prescription, scaled table, ingredient role, method timeline and common mistakes.','شرح كل تركيبة بالعربي: الأدوار، الخطوات، والأخطاء الشائعة.',null],
 ['lab.html','⚗','Suspension Lab','Prepare 3 suspensions step by step on a virtual bench, then watch sedimentation live.','حضّر ٣ معلقات خطوة بخطوة وشوف الترسيب قدامك.',Object.keys(LAB).every(done)],
 ['emulsion.html','💧','Emulsion Lab','Build the primary emulsion with 4:2:1 and 3:2:1 ratios and see the parts.','احسب الـ primary emulsion بنسب 4:2:1 و 3:2:1.',!!d.emul],
 ['calc.html','🧮','Calculations','Lecture prescriptions plus unlimited random practice with step-by-step solutions.','تدريب لا نهائي على الـ factor والكميات والـ vehicle.',!!d.calc],
 ['quiz.html','❓',`Quizzes`,`${bank.length} questions by topic: roles, methods, labels, ratios and calculations.`,'كويز لكل موضوع مع شرح كل إجابة.',null],
 ['exam.html','🎓','Final Exam','25 random questions, 25 minutes, full review and grade at the end.','امتحان نهائي بتوقيت وتصحيح ومراجعة.',!!(d.exam&&d.exam.best>=60)],
 ['progress.html','📈','My Progress','Scores, best results and achievements saved in this browser.','تابع تقدمك وإنجازاتك.',null]
];
document.getElementById('page').innerHTML=`
<section class="hero">
 <div class="reveal">
  <span class="eyebrow">● Practical Dosage Forms 1 · Horus University</span>
  <h1>The virtual <span class="grad">pharmaceutical lab</span> in your pocket.</h1>
  <p class="lead">Prepare suspensions on a virtual bench, build emulsions, master every calculation, then test yourself with quizzes and a timed final exam. All quantities come from the lecture slides.</p>
  <p class="lead ar" dir="rtl">معمل صيدلة افتراضي كامل: حضّر، احسب، واختبر نفسك قبل الامتحان العملي.</p>
  <div class="cta"><a class="btn p" href="lab.html">⚗ Start the lab</a><a class="btn g" href="lectures.html">📘 Read the lectures</a><a class="btn g" href="exam.html">🎓 Final exam</a></div>
 </div>
 <div class="hero-art reveal">${heroSVG()}</div>
</section>
<div class="stats reveal">
 <div class="stat"><b class="grad">${Object.keys(LAB).length}</b><span>Suspensions</span></div>
 <div class="stat"><b class="grad">${Object.keys(EMUL).length}</b><span>Emulsions</span></div>
 <div class="stat"><b class="grad">${bank.length}</b><span>Questions in the bank</span></div>
 <div class="stat"><b class="grad">${p.pct}%</b><span>Your progress (${p.done}/${p.total})</span></div>
</div>
<h2 class="reveal">Modules</h2>
<div class="cards">${MODS.map(m=>`<a class="card reveal" href="${m[0]}">${m[5]===null?'':`<span class="tag ${m[5]?'':'no'}">${m[5]?'✓ Done':'To do'}</span>`}<div class="ic">${m[1]}</div><h3>${m[2]}</h3><p>${m[3]}</p><span class="ar" dir="rtl">${m[4]}</span></a>`).join('')}</div>
<h2 class="reveal">Study path</h2>
<div class="panel reveal"><ol class="tl">
 <li><b>Read the lecture</b><span class="why">Ingredients, roles and the scaled quantities for each prescription.</span></li>
 <li><b>Do the experiment</b><span class="why">Put the method steps in the right order, avoid the trap steps.</span></li>
 <li><b>Practise the calculations</b><span class="why">Factor, new quantities and vehicle volume until they are automatic.</span></li>
 <li><b>Take the topic quizzes</b><span class="why">Score 70% or more on each topic.</span></li>
 <li><b>Sit the final exam</b><span class="why">Pass with 60% or more, then review every mistake.</span></li>
</ol></div>`;
observeReveal();
function heroSVG(){return `<svg viewBox="0 0 420 300" role="img" aria-label="Lab bench with mortar, beaker and cylinder">
<defs><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5eead4"/><stop offset="1" stop-color="#0ea5b7"/></linearGradient>
<linearGradient id="hp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fda4af"/><stop offset="1" stop-color="#e88a94"/></linearGradient>
<clipPath id="hb"><rect x="160" y="110" width="110" height="140" rx="6"/></clipPath><clipPath id="hc"><rect x="315" y="40" width="44" height="210" rx="4"/></clipPath></defs>
<rect x="10" y="250" width="400" height="14" rx="7" fill="#1e3a5f"/>
<path d="M30 170h110q-6 78-55 82q-49-4-55-82z" fill="#e8eef5" stroke="#9fb4c9" stroke-width="3"/>
<ellipse cx="85" cy="200" rx="40" ry="10" fill="#f4f1ea"/>
<g><rect x="78" y="70" width="14" height="120" rx="7" fill="#d9c6a0" stroke="#8a7650" stroke-width="2"><animateTransform attributeName="transform" type="rotate" values="-12 85 190;12 85 190;-12 85 190" dur="1.6s" repeatCount="indefinite"/></rect></g>
<g clip-path="url(#hb)"><rect x="160" y="160" width="110" height="90" fill="url(#hl)" opacity=".8"><animate attributeName="y" values="175;160;175" dur="4s" repeatCount="indefinite"/></rect>
${Array.from({length:14},(_,i)=>`<circle cx="${172+(i*37)%92}" cy="245" r="${2+(i%3)}" fill="#fff" opacity=".7"><animate attributeName="cy" values="245;${170+(i*13)%40}" dur="${2+(i%4)*.6}s" begin="${(i%5)*.4}s" repeatCount="indefinite"/></circle>`).join('')}</g>
<rect x="160" y="110" width="110" height="140" rx="6" fill="rgba(255,255,255,.08)" stroke="#9fb4c9" stroke-width="3"/>
<g clip-path="url(#hc)"><rect x="315" y="120" width="44" height="130" fill="url(#hp)"/></g>
<rect x="315" y="40" width="44" height="210" rx="4" fill="rgba(255,255,255,.06)" stroke="#9fb4c9" stroke-width="3"/>
${[0,1,2,3,4,5,6].map(i=>`<line x1="315" x2="${i%2?327:333}" y1="${70+i*25}" y2="${70+i*25}" stroke="#9fb4c9" stroke-width="2"/>`).join('')}
<text x="85" y="285" fill="#93a9c4" font-size="12" text-anchor="middle" font-family="Plus Jakarta Sans">Mortar</text>
<text x="215" y="285" fill="#93a9c4" font-size="12" text-anchor="middle" font-family="Plus Jakarta Sans">Beaker</text>
<text x="337" y="285" fill="#93a9c4" font-size="12" text-anchor="middle" font-family="Plus Jakarta Sans">Cylinder</text></svg>`}
})();
