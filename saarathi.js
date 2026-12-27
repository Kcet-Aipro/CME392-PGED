/* Saarathi: the course mentor. Four inline-SVG expressions, no network needed. */
(function(){
var SK='#c58a5c',SKD='#a96f45',HR='#1d1a1a',IN='#2c3a8f',IND='#222d70',SF='#ff9933',SFD='#e07b12',GL='#2a2a3a';
function eyes(m){
 var lens='<circle cx="46" cy="52" r="10" fill="#fff" fill-opacity=".85" stroke="'+GL+'" stroke-width="2"/><circle cx="74" cy="52" r="10" fill="#fff" fill-opacity=".85" stroke="'+GL+'" stroke-width="2"/><path d="M56 51h8" stroke="'+GL+'" stroke-width="2"/>';
 var cm='<g transform="translate(38.5 45.5) scale(1.1)"><circle r="3.6" fill="#fff" stroke="'+SF+'" stroke-width="1"/><path d="M0-3.4l1.2 3.4-1.2 3.4-1.2-3.4z" fill="'+SF+'"/></g>';
 var e;
 if(m==='cheer')e='<path d="M69 54q5-6 10 0M41 54q5-6 10 0" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>';
 else e='<g class="sa-e"><circle cx="'+(m==='think'?49:48)+'" cy="'+(m==='think'?50:52)+'" r="2.6" fill="#111"/><circle cx="'+(m==='think'?77:72)+'" cy="'+(m==='think'?50:52)+'" r="2.6" fill="#111"/></g>';
 return lens+e+cm;
}
function brows(m){
 if(m==='think')return '<path d="M38 38q8-5 16-1M68 33q8-4 15 1" fill="none" stroke="'+HR+'" stroke-width="2.6" stroke-linecap="round"/>';
 if(m==='care')return '<path d="M38 37q8 3 16 0M68 37q8 3 16 0" fill="none" stroke="'+HR+'" stroke-width="2.6" stroke-linecap="round" transform="rotate(-3 60 37)"/>';
 if(m==='cheer')return '<path d="M38 36q8-6 16 0M68 36q8-6 16 0" fill="none" stroke="'+HR+'" stroke-width="2.6" stroke-linecap="round"/>';
 return '<path d="M38 37q8-4 16 0M68 37q8-4 16 0" fill="none" stroke="'+HR+'" stroke-width="2.6" stroke-linecap="round"/>';
}
function mouth(m){
 if(m==='welcome')return '<path d="M50 70q10 9 20 0" fill="none" stroke="#6b2c1c" stroke-width="2.6" stroke-linecap="round"/>';
 if(m==='cheer')return '<path d="M48 67q12 16 24 0z" fill="#6b2c1c"/><path d="M52 68h16" stroke="#fff" stroke-width="2"/>';
 if(m==='think')return '<path d="M52 71q7-3 14 1" fill="none" stroke="#6b2c1c" stroke-width="2.6" stroke-linecap="round"/>';
 return '<path d="M52 72q8-4 16 0" fill="none" stroke="#6b2c1c" stroke-width="2.6" stroke-linecap="round"/>';
}
function arms(m){
 var hand=function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+SK+'"/>'};
 if(m==='welcome')return '<path d="M30 112q-10 12 14 22M90 112q10 12-14 22" fill="'+IN+'" stroke="'+IND+'" stroke-width="2"/><path d="M52 118l8-12 8 12z" fill="'+SK+'"/><path d="M52 118h16" stroke="'+SKD+'" stroke-width="2"/>';
 if(m==='think')return '<path d="M30 112q-12 14 8 24" fill="'+IN+'" stroke="'+IND+'" stroke-width="2"/><path d="M90 112q14-2 2-30l-10-8" fill="none" stroke="'+IN+'" stroke-width="12" stroke-linecap="round"/>'+hand(78,76);
 if(m==='cheer')return '<path d="M30 112q-12 14 8 24" fill="'+IN+'" stroke="'+IND+'" stroke-width="2"/><path d="M92 112q18-8 16-36" fill="none" stroke="'+IN+'" stroke-width="12" stroke-linecap="round"/>'+hand(108,68);
 return '<path d="M30 112q-12 14 8 24" fill="'+IN+'" stroke="'+IND+'" stroke-width="2"/><path d="M92 112q16 4 20-12" fill="none" stroke="'+IN+'" stroke-width="12" stroke-linecap="round"/>'+hand(112,96);
}
function face(m){
 return '<svg class="sa-svg sa-'+m+'" viewBox="0 0 130 140" role="img" aria-label="Saarathi, your course mentor, looking '+({welcome:'happy to see you',think:'thoughtful',cheer:'delighted',care:'kind and encouraging'}[m])+'" xmlns="http://www.w3.org/2000/svg">'
 +'<g class="sa-b">'
 +'<path d="M24 140q2-34 22-40h28q20 6 22 40z" fill="'+IN+'"/>'
 +'<path d="M52 100l8 14 8-14" fill="'+IND+'"/>'
 +'<path d="M30 108q30 22 62-4l4 12q-34 26-70 2z" fill="'+SF+'" stroke="'+SFD+'" stroke-width="1.5"/>'
 +arms(m)
 +'<rect x="53" y="82" width="14" height="20" rx="6" fill="'+SKD+'"/>'
 +'<ellipse cx="60" cy="54" rx="30" ry="33" fill="'+SK+'"/>'
 +'<path d="M28 50q-2-30 32-30t32 28q-8-14-30-14-22 0-34 16z" fill="'+HR+'"/>'
 +'<path d="M28 44q4-4 6 2M92 44q-4-4-6 2" fill="'+HR+'"/>'
 +'<ellipse cx="29" cy="58" rx="4" ry="7" fill="'+SKD+'"/><ellipse cx="91" cy="58" rx="4" ry="7" fill="'+SKD+'"/>'
 +brows(m)+eyes(m)
 +'<path d="M60 56l-2 9h5" fill="none" stroke="'+SKD+'" stroke-width="2" stroke-linecap="round"/>'
 +mouth(m)
 +'<circle cx="40" cy="64" r="4" fill="#e0866a" fill-opacity=".35"/><circle cx="80" cy="64" r="4" fill="#e0866a" fill-opacity=".35"/>'
 +'</g></svg>';
}
var css='.sa-box{display:flex;gap:12px;align-items:center;background:#eef0fb;border:2px solid #2c3a8f;border-left:8px solid #ff9933;border-radius:12px;padding:10px 12px;margin:12px 0}.sa-box .sa-fig{flex:0 0 112px}.sa-box .sa-svg{width:112px;height:auto;display:block}.sa-box h3{margin:0 0 4px;font-size:1rem;color:#2c3a8f}.sa-box p{margin:0 0 6px}.sa-box .ta{color:#7a3b00}'
+'@media(max-width:480px){.sa-box{flex-direction:column;text-align:center}.sa-box .sa-fig{flex-basis:auto}}'
+'@keyframes sa-bl{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}@keyframes sa-nd{0%,100%{transform:translateY(0)}50%{transform:translateY(2px)}}'
+'.sa-e{transform-box:fill-box;transform-origin:center;animation:sa-bl 5s infinite}.sa-cheer .sa-b,.sa-welcome .sa-b{animation:sa-nd 2.4s ease-in-out 2}'
+'@media(prefers-reduced-motion:reduce){.sa-e,.sa-b{animation:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
window.SAARATHI={face:face,
 box:function(m,en,ta,title){var h='<div class="sa-box" role="note"><div class="sa-fig">'+face(m)+'</div><div><h3>'+CME.esc(title||'Saarathi says')+'</h3><p>'+CME.esc(en)+'</p>'+(ta?'<p class="ta tm">'+CME.esc(ta)+'</p>':'')+CME.lisBtn(en,ta)+'</div></div>';return h},
 put:function(el,m,en,ta,title){if(el)el.innerHTML=this.box(m,en,ta,title)}};
})();
