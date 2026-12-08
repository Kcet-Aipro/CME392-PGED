/* Present mode for the faculty: large text, no navigation, keyboard arrows. Press Esc to leave. */
(function(){
var css='html.pres{font-size:135%}html.pres .nav,html.pres .kb,html.pres #foot,html.pres .skip,html.pres .swipe,html.pres .note.hide-pres{display:none!important}html.pres main{max-width:1280px;margin:0 auto;padding:12px 28px}html.pres h1{font-size:2.2rem}html.pres h2{font-size:1.8rem}html.pres body,html.pres p,html.pres li,html.pres .narr,html.pres .read,html.pres label,html.pres button,html.pres select{font-size:1.15rem}html.pres .stage svg{min-width:0!important}html.pres .btn,html.pres .abar button,html.pres .chips button,html.pres .opt{min-height:56px;padding:12px 20px}html.pres .narr{font-size:1.5rem!important;min-height:4.5em}html.pres .tp{border-width:4px}'+
'#presbtn{position:fixed;right:14px;bottom:14px;z-index:60;border:0;background:#1f3864;color:#fff;border-radius:999px;padding:12px 18px;font:700 16px var(--body);box-shadow:0 4px 14px rgba(0,0,0,.3);cursor:pointer;min-height:48px}html.pres #presbtn{background:#b3261e}@media print{#presbtn{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var pg=location.pathname.split('/').pop()||'index.html',btn=document.createElement('button');btn.type='button';btn.id='presbtn';btn.textContent='🖥 Present';btn.setAttribute('aria-label','Present mode for the class');document.body.appendChild(btn);
var R=document.documentElement;
function isOn(){return R.classList.contains('pres')}
function on(){R.classList.add('pres');btn.textContent='✕ Exit (Esc)';try{if(R.requestFullscreen&&!document.fullscreenElement)R.requestFullscreen().catch(function(){})}catch(e){}window.scrollTo(0,0)}
function off(){R.classList.remove('pres');btn.textContent='🖥 Present';try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
btn.onclick=function(){isOn()?off():on()};
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&isOn())off()});
function $(i){return document.getElementById(i)}
function click(i){var e=$(i);if(e&&!e.disabled&&!e.hidden){e.click();return true}return false}
function hop(d){var hs=[].slice.call(document.querySelectorAll('main h1, main h2')).filter(function(h){return h.offsetParent!==null});var y=window.scrollY,t=null;
 if(d>0){for(var i=0;i<hs.length;i++)if(hs[i].getBoundingClientRect().top>40){t=hs[i];break}}else{for(var j=hs.length-1;j>=0;j--)if(hs[j].getBoundingClientRect().top<-40){t=hs[j];break}}
 if(t)t.scrollIntoView({behavior:'smooth',block:'start'});else window.scrollTo({top:d>0?document.body.scrollHeight:0,behavior:'smooth'})}
document.addEventListener('keydown',function(e){if(!isOn()||e.ctrlKey||e.metaKey||e.altKey)return;if(/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||'')))return;var k=e.key;
 if(k==='Escape'){off();return}
 if(pg==='animations.html'){if(k==='ArrowRight'){click('step');e.preventDefault()}else if(k==='ArrowLeft'){click('rst');e.preventDefault()}else if(k===' '){click('play');e.preventDefault()}
  else if(k==='ArrowDown'||k==='ArrowUp'){var ch=[].slice.call(document.querySelectorAll('#chips button')),c=ch.findIndex(function(x){return x.getAttribute('aria-pressed')==='true'}),n=c+(k==='ArrowDown'?1:-1);if(ch[n]){ch[n].click();var a=$('at');if(a)a.scrollIntoView({block:'start'})}e.preventDefault()}
  return}
 if(pg==='quiz.html'){if(/^[1-4]$/.test(k)){var o=document.querySelectorAll('#opts button')[+k-1];if(o&&!o.disabled)o.click()}else if(k==='ArrowRight'||k==='Enter'){if(!click('nx'))click('go')}return}
 if(k==='ArrowRight'||k==='ArrowDown'||k==='PageDown'){hop(1);e.preventDefault()}else if(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'){hop(-1);e.preventDefault()}});
})();
