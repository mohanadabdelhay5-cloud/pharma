/* Shared layout, storage and helpers for every page. */
const S={
 get(){try{return JSON.parse(localStorage.getItem('pharmalab')||'{}')}catch(e){return{}}},
 set(k,v){const d=this.get();d[k]=v;try{localStorage.setItem('pharmalab',JSON.stringify(d))}catch(e){}},
 reset(){try{localStorage.removeItem('pharmalab')}catch(e){}}
};
const PAGES=[
 ['index.html','Home','⌂'],['lectures.html','Lectures','📘'],['lab.html','Suspension Lab','⚗'],
 ['emulsion.html','Emulsion Lab','💧'],['calc.html','Calculations','🧮'],['quiz.html','Quizzes','❓'],
 ['exam.html','Final Exam','🎓'],['progress.html','Progress','📈']
];
const r2=n=>+(+n).toFixed(2);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n)=>shuffle(a).slice(0,n);
function toast(t){let e=document.querySelector('.toast');if(!e){e=document.createElement('div');e.className='toast';document.body.appendChild(e)}
 e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2400)}

(function layout(){
 const cur=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 const top=document.getElementById('top');
 if(top){
  top.innerHTML=`<div class="verse"><div class="salla">صلِّ على النبي ﷺ</div><div class="ayah">﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾</div><div class="ref">طه ١١٤</div></div>
  <div class="top"><div class="bar"><a class="logo" href="index.html"><span class="mark">⚗</span><span>PHARMA LAB<small>DOSAGE FORMS · PRACTICAL</small></span></a>
  <button class="menu" aria-label="Menu" aria-expanded="false">☰</button>
  <nav class="nav">${PAGES.map(p=>`<a href="${p[0]}" class="${p[0]===cur?'on':''}">${p[2]} ${p[1]}</a>`).join('')}</nav></div></div>`;
  const m=top.querySelector('.menu'),n=top.querySelector('.nav');
  m.onclick=()=>{n.classList.toggle('open');m.setAttribute('aria-expanded',n.classList.contains('open'))};
 }
 const f=document.getElementById('foot');
 if(f)f.innerHTML=`PHARMA LAB · Virtual Pharmaceutical Laboratory · Practical Dosage Forms · Horus University in Egypt<br><span class="ar">نموذج تعليمي مبني على شرائح المحاضرات، مش بديل عن المعمل الحقيقي. راجع أي نقطة عليها علامة Verify مع المحاضرة.</span>`;
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08}):null;
 window.observeReveal=()=>document.querySelectorAll('.reveal:not(.in)').forEach(el=>io?io.observe(el):el.classList.add('in'));
 document.addEventListener('DOMContentLoaded',observeReveal);
 setTimeout(()=>document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in')),1800);
})();

/* Progress summary used by home and progress pages. */
function progressSummary(){
 const d=S.get(),labs=Object.keys(LAB),qt=QTOPICS.map(t=>t[0]);
 const items=[
  ...labs.map(k=>!!d['exp_'+k]),
  !!d.calc,!!d.practice,!!d.emul,
  ...qt.map(t=>!!(d.quiz&&d.quiz[t]&&d.quiz[t].best>=70)),
  !!(d.exam&&d.exam.best>=60)
 ];
 return {done:items.filter(Boolean).length,total:items.length,pct:Math.round(items.filter(Boolean).length/items.length*100),d};
}
const QTOPICS=[['cc','Calcium Carbonate'],['kaolin','Kaolin'],['calamine','Calamine'],['emul','Emulsions'],['calc','Calculations']];
