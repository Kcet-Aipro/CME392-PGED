/* Badges reward effort and growth, not only top scores. Everything is worked out on the student's own device. */
(function(){
function ks(o){return Object.keys(o||{})}
function streak(){var d=CME.rd('cme_days',[]).slice().sort(),best=0,run=0,prev=null;d.forEach(function(x){var t=new Date(x+'T00:00:00').getTime();run=(prev!==null&&Math.round((t-prev)/864e5)===1)?run+1:1;prev=t;if(run>best)best=run});return best}
function compute(){
 var QL=CME.rd('cme_qlog',{}),AP=CME.rd('cme_apply',{}),AN=CME.rd('cme_anim',{}),PR=CME.rd('cme_pred',{}),BD=CME.rd('cme_bridge',{}),PD=CME.rd('cme_path',{});
 var q=ks(QL).map(function(k){return QL[k]}),
  hintWise=q.filter(function(r){return r.h>0&&r.l===1}).length,
  comeback=q.filter(function(r){return r.a>r.c&&(r.k||0)>=2}).length,
  builder=ks(AP).filter(function(g){return AP[g].c>0}).length,
  pred=ks(PR).filter(function(k){return PR[k].ok}).length,
  bridge=ks(BD).filter(function(s){return (BD[s]||[]).filter(Boolean).length>=3}).length,
  anim=ks(AN).length,st=streak(),any=q.length+builder+anim+ks(PD).length+ks(BD).length;
 function B(id,icon,name,ta,how,have,need){return {id:id,icon:icon,name:name,ta:ta,how:how,have:Math.min(have,need),need:need,got:have>=need}}
 return [
  B('first','🌱','First step','முதல் அடி','Do anything on this site: a quiz question, an animation, a problem or a bridge item.',any?1:0,1),
  B('streak','🔥','3-day streak','3 நாள் தொடர்','Open the site on three days in a row.',st,3),
  B('hint','💡','Hint wise','Hint புத்திசாலி','Use a hint and still get the question right, 3 times. Asking for help is a strength.',hintWise,3),
  B('comeback','💪','Comeback','மீண்டு வந்தேன்','Clear 5 mistakes in My mistakes by answering them correctly twice without a hint.',comeback,5),
  B('explorer','🎬','Explorer','ஆய்வாளர்','Watch all 12 animations to the end.',anim,12),
  B('builder','🧩','Builder','உருவாக்குபவர்','Solve 5 different problems correctly in Apply it.',builder,5),
  B('predict','🔮','Sharp predictor','கணிப்பாளர்','Predict correctly before watching an animation, 3 times.',pred,3),
  B('bridge','🌉','Bridge builder','பாலம் அமைப்பவர்','Answer the Know step for 5 different sessions.',bridge,5)]}
window.BADGES={compute:compute,streak:streak};
})();
