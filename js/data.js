/* Source: uploaded lecture PDFs. ing = [name, original qty, unit, role, type s=solid/l=liquid]. Steps = [text, why, fx]. */
const LAB={
cc:{name:"Calcium Carbonate Mixture",kind:"Diffusible solids",present:150,req:90,v0:.25,visc0:0,col:"#8a9aa0",
 ings:[["Calcium carbonate",1.6,"g","Insoluble diffusible solid (lecture example). Rx uses 'aa' = 1.6 g of each of the three powders.","s"],
 ["Light magnesium carbonate",1.6,"g","Insoluble diffusible solid.","s"],
 ["Sodium bicarbonate",1.6,"g","Dissolved in ¾ of the vehicle (step 1). Its role is not stated on the slide: verify.","s"],
 ["Aromatic cardamom tincture",2,"mL","Carminative and flavoring agent.","l"],["Syrup",15,"mL","Sweetening agent.","l"]],
 vehicle:["Chloroform water","Vehicle and preservative."],
 flags:["Calculation slide says 'Orange syrup' but the Rx says 'Syrup': verify the syrup type.","Method step 7 says 'comp. cardamom tr.' but the Rx says 'Aromatic cardamom tincture': verify.","Slide gives 'Sig. 5 ml' but the label says 'one teaspoonful'."],
 steps:[["Dissolve sodium bicarbonate in ¾ of the vehicle","The soluble salt goes into solution first. (الملح الذائب يتذاب الأول)",{b:.7,bc:"#9fe3ee"}],
 ["Put calcium carbonate + light magnesium carbonate in a porcelain mortar and mix well","The two diffusible solids are mixed dry first.",{m:.15,mc:"#f4f4f4"}],
 ["Levigate the powders with the syrup","Syrup wets the powder to start a paste.",{m:.3,mix:1}],
 ["Add the step-1 solution to the powders portion by portion","Portion-wise addition avoids lumps.",{m:.6,b:.3}],
 ["Triturate until a smooth paste forms","A smooth paste means no coarse particles are left.",{m:.6,mix:1,mc:"#efe9df"}],
 ["Add the remaining solution with continuous stirring","",{m:.9,b:0}],
 ["Transfer to a beaker; rinse the mortar with 10 mL chloroform water","Rinsing recovers all the powder.",{m:0,b:.8,bc:"#eeeeea"}],
 ["Add the cardamom tincture and mix","",{mix:1,b:.85}],
 ["Transfer to the measuring cylinder, rinse the beaker, complete to 90 mL","Final volume is adjusted in the cylinder.",{b:0,c:1,cc:"#eeeeea"}],
 ["Transfer to a clean bottle, close and label (white, internal use)","Add: shake before use; keep out of reach of children.",{}]],
 decoys:[["Grind the powders in a glass mortar","The lecture uses a porcelain mortar for this mixture."],["Dissolve calcium carbonate in the vehicle","CaCO₃ is insoluble: it is a diffusible solid, not a solute."],["Add all the solution to the dry powders at once","Add portion by portion and triturate to a smooth paste."]]},
kaolin:{name:"Kaolin Mixture",kind:"Diffusible solids",present:100,req:60,v0:.2,visc0:0,col:"#c9c2b0",
 ings:[["Light kaolin",20,"g","Adsorbent (used in food poisoning); diffusible solid.","s"],["Light magnesium carbonate",5,"g","Adsorbent and antacid; diffusible solid.","s"],["Sodium bicarbonate",5,"g","Antacid.","s"],
 ["Concentrated peppermint",2.5,"mL","Flavouring agent.","l"],["Chloroform water",50,"mL","Preservative and flavouring agent.","l"]],
 vehicle:["Water","Added to reach the final volume."],
 flags:["Calculation slide labels the 20 g × 0.6 = 12 g line 'Calcium carbonate': it is light kaolin (typo in the slide).","Slide gives 'Sig. 5 ml q.i.d' but the label says one teaspoonful four times a day."],
 steps:[["Dissolve sodium bicarbonate in ¾ of the vehicle","",{b:.7,bc:"#9fe3ee"}],
 ["Put light kaolin + light magnesium carbonate in a porcelain mortar and mix well","",{m:.2,mc:"#f1ede4"}],
 ["Add the solution to the powders portion by portion","",{m:.6,b:.3}],
 ["Triturate until a smooth paste forms","",{m:.6,mix:1}],
 ["Add the chloroform water with continuous stirring","",{m:.8,mix:1,b:0}],
 ["Transfer to the cylinder; rinse the mortar with 10 mL water","",{m:0,c:.8,cc:"#ece8de"}],
 ["Add the concentrated peppermint and mix","",{c:.85}],["Complete to the final volume with water","",{c:1}],
 ["Transfer to a clean bottle, close and label","",{}]],
 decoys:[["Dissolve light kaolin in water","Kaolin is insoluble: it stays as diffusible particles."],["Add the sodium bicarbonate dry into the paste","The lecture dissolves it in ¾ of the vehicle first."]]},
calamine:{name:"Calamine Lotion",kind:"Indiffusible solids",present:60,req:30,v0:.9,visc0:70,col:"#e9a9a0",
 ings:[["Calamine",4.8,"g","Mild astringent, soothing, protective; indiffusible solid.","s"],["Zinc oxide",4.8,"g","Mild astringent, soothing, protective; indiffusible solid.","s"],
 ["Microcrystalline cellulose gel 45% w/v",1.2,"g","Added after the smooth paste forms. Role not stated on the slide: verify.","s"],
 ["Sodium carboxymethylcellulose",1.2,"g","Suspending agent: increases the viscosity of the vehicle.","s"],["Glycerin",12,"mL","Added to levigate the powders into a smooth paste.","l"]],
 vehicle:["Calcium hydroxide solution","Vehicle."],
 flags:["Rx lists 'to 60 ml' but 'send 30 ml': the lecture scales by 30/60 = 0.5."],
 steps:[["Mix calamine, zinc oxide and sodium CMC; grind in a glass mortar to a fine powder","Suspending agent is mixed in with the indiffusible solids.",{m:.2,mc:"#f3c9c2"}],
 ["Add glycerin and levigate to a smooth paste","",{m:.4,mix:1}],["Add the microcrystalline cellulose gel","",{m:.5,mix:1}],
 ["Add part of the vehicle to get a milky liquid; transfer to the cylinder; rinse the mortar","",{m:0,c:.8,cc:"#f6dcd7"}],
 ["Adjust to volume with the vehicle","",{c:1}],["Transfer to a clean bottle; stick the RED label (external use only)","Also: shake before use.",{}]],
 decoys:[["Skip the suspending agent","Calamine and zinc oxide are indiffusible: without a suspending agent they will not stay evenly distributed long enough for a uniform dose."],["Stick a white label (internal use)","This lotion is for external use only: red label."],["Add the calcium hydroxide solution before grinding the powders","Powders are ground fine first, then levigated with glycerin."]]}
};

/* Arabic explanations (summaries of the lecture data above). */
const AR={
cc:"<b>معلق كربونات الكالسيوم</b> فيه مسحوقين <b>diffusible</b>: كربونات الكالسيوم وكربونات الماغنسيوم الخفيفة. مش بيدوبوا، بس لما نرج الزجاجة بيفضلوا منتشرين في السائل وقت كفاية نقيس فيه الجرعة. بيكربونات الصوديوم بتدوب الأول في ¾ الـ vehicle، والمساحيق بتتخلط ناشفة في هون بورسلين وبعدين تتعمل paste بالشراب. المحلول بيتضاف <b>جزء جزء</b> عشان ميعملش تكتلات.<br>الحساب: Factor = 90 ÷ 150 = <b>0.6</b>، وكل مادة تتضرب في 0.6.",
kaolin:"<b>معلق الكاولين</b>: الكاولين الخفيف <b>adsorbent</b> بيستخدم في التسمم الغذائي، ومعاه كربونات الماغنسيوم الخفيفة (adsorbent ومضاد حموضة). الاتنين <b>diffusible</b> ومش بيدوبوا. بيكربونات الصوديوم (مضاد حموضة) بتدوب الأول في ¾ الـ vehicle، والـ chloroform water هنا preservative ومكسب طعم.<br>الحساب: Factor = 60 ÷ 100 = <b>0.6</b>.",
calamine:"<b>لوشن الكالامين</b>: الكالامين وأكسيد الزنك مواد <b>indiffusible</b>، يعني بتترسب بسرعة، فلازم <b>suspending agent</b> (Sodium CMC) يزود لزوجة الـ vehicle ويبطّأ الترسيب. المساحيق بتتطحن في هون زجاج، وبعدين تتعمل paste بالجليسرين. اللوشن ده <b>للاستعمال الخارجي بس</b>، عشان كده الـ label <b>أحمر</b>.<br>الحساب: Factor = 30 ÷ 60 = <b>0.5</b>."
};
const LABEL={cc:["White","Internal use"],kaolin:["White","Internal use"],calamine:["Red","External use only"]};

/* Emulsions: primary emulsion ratio oil : water : gum (oil and water by volume, gum by weight). Values from the lecture preview. */
const EMUL={
castor:{name:"Castor Oil Emulsion",oil:"Castor oil",oilKind:"Fixed oil",ratio:[4,2,1],present:100,req:30,oilQ:12,gumQ:3},
paraffin:{name:"Liquid Paraffin Emulsion",oil:"Liquid paraffin",oilKind:"Mineral oil",ratio:[3,2,1],present:50,req:60,oilQ:6,gumQ:2}
};
