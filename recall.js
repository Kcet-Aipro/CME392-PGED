/* Recall helpers: ask one question from QDATA, log the result in cme_qlog. Used by Yesterday's 3 and My mistakes. */
(function(){
var CSS='.rq{background:#fff;border:2px solid #14877c;border-radius:12px;padding:10px 14px;margin:8px 0}.rq .qq{font-weight:700;font-size:18px}.rq .ro{display:block;width:100%;text-align:left;background:#fff;border:2px solid #c9d1e3;border-radius:10px;padding:10px 12px;margin:6px 0;font:inherit;cursor:pointer;min-height:44px}.rq .ro.right{border-color:#2f7d46;background:#e6f3ea}.rq .ro.wrong{border-color:#b3261e;background:#fdecea}.rq .fb{margin-top:8px}.rq .fb ul{padding-left:18px;margin:6px 0}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function log(id,ok,hint){var L=CME.rd('cme_qlog',{}),r=L[id]||{a:0,c:0,h:0};r.a++;if(ok)r.c++;r.l=ok?1:0;r.h+=hint?1:0;r.t=CME.today();r.k=(ok&&!hint)?(r.k||0)+1:0;L[id]=r;CME.wr('cme_qlog',L)}
function open_(r){return !!r&&(r.a>r.c||r.h>0)&&(r.k||0)<2}
function byId(id){return (window.QDATA||[]).filter(function(q){return q.id===id})[0]}
function ask(el,q,cb){var ord=shuf(q.o.map(function(_,i){return i})),done=false;
 el.innerHTML='<div class="rq"><p class="qq">'+CME.esc(q.q)+'</p>'+ord.map(function(i){return '<button type="button" class="ro" data-i="'+i+'">'+CME.esc(q.o[i])+'</button>'}).join('')+'<div class="fb" aria-live="polite"></div></div>';
 el.querySelectorAll('.ro').forEach(function(b){b.onclick=function(){if(done)return;done=true;var i=+b.dataset.i,ok=i===q.a;
  el.querySelectorAll('.ro').forEach(function(x){x.disabled=true;if(+x.dataset.i===q.a)x.classList.add('right')});if(!ok)b.classList.add('wrong');
  log(q.id,ok,false);var h='<b>'+(ok?'✅ Correct. ':'Not quite. ')+'</b>'+CME.esc(q.e||'');
  if(q.oe)h+='<ul>'+ord.map(function(k){return '<li>'+(k===q.a?'✔ ':'✖ ')+'<b>'+CME.esc(q.o[k])+'</b>: '+CME.esc(q.oe[k])+'</li>'}).join('')+'</ul>';
  el.querySelector('.fb').innerHTML=h;if(cb)cb(ok)}})}
window.RECALL={ask:ask,log:log,isOpen:open_,byId:byId,shuf:shuf};
})();
