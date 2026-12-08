/* Question bank generated from LAB / EMUL data, so every answer matches the lecture data. */
function buildBank(){
 const Q=[];
 const uniq=a=>[...new Set(a.map(String))];
 function add(topic,type,q,correct,wrongs,ex,keepOrder){
  correct=String(correct);
  const w=uniq(wrongs).filter(x=>x!==correct&&x!=='NaN');
  const opts=keepOrder?[correct,...w]:shuffle([correct,...pickN(w,3)]);
  if(keepOrder)opts.sort((a,b)=>(a==='True'?-1:b==='True'?1:0));
  Q.push({topic,type,q,opts,a:opts.indexOf(correct),ex});
 }
 const clean=r=>r.split('. ')[0].replace(/\.$/,'').replace(/\s*\(lecture example\)/,'');
 const allRoles=[];Object.values(LAB).forEach(x=>x.ings.forEach(i=>{if(!/verify/i.test(i[3]))allRoles.push([i[0],clean(i[3])])}));
 const wrongRoles=(name,c)=>allRoles.filter(r=>r[0]!==name&&r[1]!==c&&!(/antacid/i.test(c)&&/antacid/i.test(r[1]))&&!(/diffusible/i.test(c)&&/diffusible|antacid|adsorbent/i.test(r[1]))).map(r=>r[1]);

 Object.keys(LAB).forEach(k=>{
  const x=LAB[k],f=x.req/x.present,n=x.name;
  add(k,'Calculation',`${n}: the Rx makes ${x.present} mL but you must dispense ${x.req} mL. What is the factor?`,r2(f),[r2(x.present/x.req),r2(1-f),r2(f*2),r2(f+.1)],`Factor = Required ÷ Present = ${x.req} ÷ ${x.present} = ${r2(f)}.`);
  x.ings.forEach(i=>{
   const v=r2(i[1]*f);
   add(k,'Calculation',`${n}: the Rx has ${i[1]} ${i[2]} ${i[0]} for ${x.present} mL. How much do you need for ${x.req} mL?`,`${v} ${i[2]}`,[`${i[1]} ${i[2]}`,`${r2(i[1]/f)} ${i[2]}`,`${r2(v/2)} ${i[2]}`,`${r2(v+1)} ${i[2]}`],`New quantity = ${i[1]} × ${r2(f)} = ${v} ${i[2]}.`);
   if(!/verify/i.test(i[3])){
    const c=clean(i[3]);
    add(k,'Role',`In ${n}, what is the role of ${i[0]}?`,c,wrongRoles(i[0],c),`${i[0]}: ${i[3]}`);
   }
  });
  add(k,'Formula',`What is the vehicle in ${n}?`,x.vehicle[0],uniq([...Object.values(LAB).map(y=>y.vehicle[0]),'Glycerin','Syrup']),`${x.vehicle[0]}: ${x.vehicle[1]}`);
  add(k,'Concept',`The insoluble powders in ${n} are classified as:`,x.kind,['Diffusible solids','Indiffusible solids','Soluble solids','Emulsified oils'],
   x.kind==='Indiffusible solids'?'Indiffusible solids settle fast, so a suspending agent is needed to keep them distributed long enough for a uniform dose.':'Diffusible solids stay evenly dispersed long enough after shaking to measure a dose, but they still settle: shake before use.');
  add(k,'Method',`What is the FIRST step when preparing ${n}?`,x.steps[0][0],[...x.decoys.map(d=>d[0]),...x.steps.slice(2).map(s=>s[0])],`The lecture starts with: "${x.steps[0][0]}". ${x.steps[0][1]||''}`);
  for(let i=0;i<x.steps.length-1;i++){
   const others=x.steps.filter((s,j)=>j!==i&&j!==i+1).map(s=>s[0]);
   add(k,'Method',`${n}. You just finished: “${x.steps[i][0]}”. What comes next?`,x.steps[i+1][0],[...others,...x.decoys.map(d=>d[0])],`Next step: "${x.steps[i+1][0]}". ${x.steps[i+1][1]||''}`);
  }
  x.decoys.forEach(d=>add(k,'True / False',`True or false? In ${n}, you should: “${d[0]}”.`,'False',['True'],d[1],true));
  x.steps.filter(s=>s[1]).forEach(s=>add(k,'True / False',`True or false? “${s[0]}” is a correct step in ${n}.`,'True',['False'],s[1],true));
  add(k,'Label',`Which label goes on the ${n} bottle?`,`${LABEL[k][0]} label (${LABEL[k][1]})`,['White label (Internal use)','Red label (External use only)'],
   `${n} is for ${LABEL[k][1].toLowerCase()}, so it takes a ${LABEL[k][0].toLowerCase()} label.`,true);
  const mortar=x.steps.some(s=>/glass mortar/i.test(s[0]))?'Glass mortar':'Porcelain mortar';
  add(k,'Equipment',`Which mortar does the lecture use for ${n}?`,mortar,['Porcelain mortar','Glass mortar'],`The lecture method uses a ${mortar.toLowerCase()} for ${n}.`,true);
 });

 /* Emulsions */
 Object.values(EMUL).forEach(e=>{
  const [o,w,g]=e.ratio,f=e.req/e.present,u=e.oilQ/o;
  add('emul','Concept',`What is the primary emulsion ratio (oil : water : gum) for ${e.oil}?`,`${o} : ${w} : ${g}`,['4 : 2 : 1','3 : 2 : 1','2 : 2 : 1','2 : 1 : 1'],`${e.oil} uses ${o}:${w}:${g}. Fixed oils such as castor oil use 4:2:1; liquid paraffin uses 3:2:1.`);
  add('emul','Calculation',`${e.name}: present ${e.present} mL, required ${e.req} mL. What is the factor?`,r2(f),[r2(e.present/e.req),r2(f/2),r2(f+.2)],`Factor = ${e.req} ÷ ${e.present} = ${r2(f)}.`);
  add('emul','Calculation',`${e.name}: the scaled oil is ${e.oilQ} mL. With the ${o}:${w}:${g} ratio, how much gum (acacia) is needed?`,`${r2(g*u)} g`,[`${r2(w*u)} g`,`${r2(e.oilQ/2)} g`,`${r2(g*u+1)} g`,`${r2(e.oilQ)} g`],`One part = ${e.oilQ} ÷ ${o} = ${r2(u)}. Gum = ${g} × ${r2(u)} = ${r2(g*u)} g.`);
  add('emul','Calculation',`${e.name}: the scaled oil is ${e.oilQ} mL. With the ${o}:${w}:${g} ratio, how much water goes into the primary emulsion?`,`${r2(w*u)} mL`,[`${r2(g*u)} mL`,`${r2(e.oilQ)} mL`,`${r2(w*u+2)} mL`,`${r2(o*u*2)} mL`],`One part = ${e.oilQ} ÷ ${o} = ${r2(u)}. Water = ${w} × ${r2(u)} = ${r2(w*u)} mL.`);
 });
 add('emul','Concept','Which emulsifying agent is used in the lecture emulsions?','Acacia (gum)',['Sodium carboxymethylcellulose','Glycerin','Light kaolin'],'Acacia is the emulsifying agent; it is the "gum" in the oil : water : gum ratio.');
 add('emul','Concept','What type of emulsion is formed with acacia in the lecture?','Oil-in-water (o/w)',['Water-in-oil (w/o)'],'The lecture emulsions are o/w.',true);
 add('emul','Concept','In the wet method, how do you know the primary emulsion has formed?','A cracking sound and a white colour',['The mixture turns clear','Large oil drops float on top','The mixture turns pink'],'The lecture: the primary emulsion is detected by a cracking sound and a white colour.');
 add('emul','Concept','In the primary emulsion ratio, how is the gum measured?','By weight (g)',['By volume (mL)'],'Oil and water are measured by volume; gum is measured by weight.',true);
 add('emul','Concept','Castor oil is a fixed oil. Which ratio do fixed oils use?','4 : 2 : 1',['3 : 2 : 1','2 : 2 : 1','1 : 2 : 4'],'Fixed oils such as castor oil: 4 : 2 : 1.');

 /* Calculation drills with random volumes (pure formula, always correct). */
 const vols=[30,40,45,50,60,75,80,90,100,120,150,200];
 for(let t=0;t<14;t++){
  const k=pickN(Object.keys(LAB),1)[0],x=LAB[k],P=pickN(vols,1)[0];let R=pickN(vols.filter(v=>v!==P),1)[0];const f=R/P;
  if(t%2===0)add('calc','Calculation',`A prescription for ${P} mL must be changed to ${R} mL. What is the factor?`,r2(f),[r2(P/R),r2(f*2),r2(Math.abs(1-f)),r2(f+.25)],`Factor = Required ÷ Present = ${R} ÷ ${P} = ${r2(f)}.`);
  else{const i=pickN(x.ings,1)[0],v=r2(i[1]*f);
   add('calc','Calculation',`${i[0]}: ${i[1]} ${i[2]} in a ${P} mL prescription. How much for ${R} mL?`,`${v} ${i[2]}`,[`${r2(i[1]*P/R)} ${i[2]}`,`${i[1]} ${i[2]}`,`${r2(v*2)} ${i[2]}`,`${r2(v+.5)} ${i[2]}`],`Factor = ${R} ÷ ${P} = ${r2(f)}. ${i[1]} × ${r2(f)} = ${v} ${i[2]}.`)}
 }
 Object.keys(LAB).forEach(k=>{const x=LAB[k],f=x.req/x.present;let liq=0;x.ings.forEach(i=>{if(i[4]==='l')liq+=i[1]*f});
  add('calc','Calculation',`${x.name}: final volume ${x.req} mL, scaled liquids = ${r2(liq)} mL. How much vehicle (${x.vehicle[0]})?`,`${r2(x.req-liq)} mL`,[`${x.req} mL`,`${r2(x.req+liq)} mL`,`${r2(x.req-liq-5)} mL`,`${r2(liq)} mL`],`Vehicle = Final volume − other liquids = ${x.req} − ${r2(liq)} = ${r2(x.req-liq)} mL (solids are ignored, as in the lecture).`)});
 return Q;
}
