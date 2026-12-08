/* Shared helpers: navigation, learning mode (guided / self), progress. Everything stays on this device. */
(function(){
var S=window.SITE;
window.CME={
 rd:function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},
 wr:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
 mode:function(){return CME.rd('cme_mode','guided')},
 setMode:function(m){CME.wr('cme_mode',m)},
 ymd:function(d){var p=function(n){return(n<10?'0':'')+n};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())},
 today:function(){var q=new URLSearchParams(location.search).get('today');return q||CME.ymd(new Date())},
 fmt:function(iso){var d=new Date(iso+'T00:00:00');return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})},
 esc:function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')},
 prof:function(){return CME.rd('cme_prof',{reg:'',nick:'',code:''})},
 setProf:function(p){CME.wr('cme_prof',p)},
 api:function(action,data){var u=S.analytics&&S.analytics.endpoint;if(!u)return Promise.resolve({ok:false,error:'off'});var p=CME.prof();
  var body=Object.assign({action:action,reg:p.reg,code:p.code},data);
  return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}).then(function(r){return r.json()}).catch(function(){return{ok:false,error:'network'}})},
 lb:function(set){var u=S.analytics&&S.analytics.endpoint;if(!u)return Promise.resolve({ok:false});return fetch(u+(u.indexOf('?')<0?'?':'&')+'action=lb&set='+encodeURIComponent(set||'')).then(function(r){return r.json()}).catch(function(){return{ok:false}})},
 apiMsg:function(e){return({code:'The class code is not right. Ask your faculty for it.',reg:'This register number is not on the class list. Check the digits.',limit:'Too many sends in one hour. Try again later.',network:'No connection right now. Your score is safe on this device. Try again later.',off:'Not connected yet.'})[e]||'Could not send. Try again later.'},
 done:function(){return CME.rd('cme_done',{})},
 mark:function(k,v){var d=CME.done();if(v)d[k]=1;else delete d[k];CME.wr('cme_done',d)}
};
if(CME.rd('cme_ta',1)===0)document.documentElement.classList.add('no-ta');
var cur=(location.pathname.split('/').pop()||'index.html');
var links=[['index.html','Home'],['orientation.html','Start here'],['unit1.html','Unit I'],['unit2.html','II','soon'],['unit3.html','III','soon'],['unit4.html','IV','soon'],['unit5.html','V','soon'],['quiz.html','Practice and game'],['animations.html','Animations'],['apply1.html','Apply it'],['content1.html','Unit I content'],['glossary.html','Glossary'],['keyanswers.html','Key answers'],['tutor.html','AI coach'],['revise1.html','Revision'],['tests.html','Tests']];
var nav='<nav class="nav" aria-label="Sections">'+links.map(function(l){
 var u=/^unit(\d)/.exec(l[0]);var off=l[2]==='soon'&&!(S.units[u[1]-1]||{}).ready;
 return off?'<a class="soon" href="coming.html?u='+u[1]+'">'+l[1]+'</a>':'<a href="'+l[0]+'"'+(cur===l[0]?' aria-current="page"':'')+'>'+l[1]+'</a>'}).join('')+'<button type="button" class="tatog" id="tatog" aria-pressed="true" title="Show or hide Tamil (Thanglish) lines"></button></nav>';
document.addEventListener('DOMContentLoaded',function(){
 try{var dd=CME.rd('cme_days',[]),td=CME.ymd(new Date());if(dd.indexOf(td)<0){dd.push(td);CME.wr('cme_days',dd.slice(-60))}}catch(e){}
 var h=document.getElementById('top');if(h)h.innerHTML='<a class="skip" href="#main">Skip to content</a><div class="kb"><a href="index.html"><img src="kcet-banner.jpg" width="1045" height="205" alt="Krishnasamy College of Engineering and Technology, Cuddalore"></a></div>'+nav;
 var tb=document.getElementById('tatog');if(tb){var tp=function(){var on=!document.documentElement.classList.contains('no-ta');tb.setAttribute('aria-pressed',on);tb.textContent='தமிழ்: '+(on?'ON':'OFF')};tp();tb.onclick=function(){var off=document.documentElement.classList.toggle('no-ta');CME.wr('cme_ta',off?0:1);tp()}}
 var f=document.getElementById('foot');if(f)f.innerHTML='CME392 Power Generation Equipment Design · Department of Mechanical Engineering, KCET Cuddalore · Cohort '+S.cohort+' · Updated '+S.updated+'<br>Your progress and scores stay on this device unless you choose to join the leaderboard.'
});
})();
