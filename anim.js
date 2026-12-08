/* CME392 Unit I animations: one small engine (play, pause, step, speed, scrub) + original animations.
   Illustrative drawings: numbers use standard textbook relations; steam states use IAPWS-IF97 tables. */
(function(){
var $=function(i){return document.getElementById(i)};
var PI=Math.PI,sin=Math.sin,cos=Math.cos,sqrt=Math.sqrt,min=Math.min,max=Math.max;
function f(n,d){return Number(n).toFixed(d==null?1:d)}
function tx(x,y,s,o){return '<text x="'+f(x)+'" y="'+f(y)+'" '+(o||'')+'>'+s+'</text>'}
function rc(x,y,w,h,fill,st,o){return '<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" fill="'+fill+'" stroke="'+(st||'none')+'" '+(o||'')+'/>'}
function ci(x,y,r,fill,st,o){return '<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+fill+'" stroke="'+(st||'none')+'" '+(o||'')+'/>'}
function ln(x1,y1,x2,y2,c,w,o){return '<line x1="'+f(x1)+'" y1="'+f(y1)+'" x2="'+f(x2)+'" y2="'+f(y2)+'" stroke="'+c+'" stroke-width="'+(w||2)+'" '+(o||'')+'/>'}
function pg(pts,fill,st,o){return '<polygon points="'+pts.map(function(p){return f(p[0])+','+f(p[1])}).join(' ')+'" fill="'+fill+'" stroke="'+(st||'none')+'" '+(o||'')+'/>'}
function pl(pts,c,w,o){return '<polyline fill="none" points="'+pts.map(function(p){return f(p[0])+','+f(p[1])}).join(' ')+'" stroke="'+c+'" stroke-width="'+(w||3)+'" '+(o||'')+'/>'}
function arrow(x1,y1,x2,y2,c,w){var a=Math.atan2(y2-y1,x2-x1),h=9;return ln(x1,y1,x2,y2,c,w||3)+pg([[x2,y2],[x2-h*cos(a-.45),y2-h*sin(a-.45)],[x2-h*cos(a+.45),y2-h*sin(a+.45)]],c)}
function along(pts,t){var L=[],tot=0,i;for(i=1;i<pts.length;i++){var d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d}
 var s=((t%1)+1)%1*tot;for(i=0;i<L.length;i++){if(s<=L[i]||i==L.length-1){var u=L[i]?min(1,s/L[i]):0;return[pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]}s-=L[i]}return pts[0]}
function part(pts,fr){var L=[],tot=0,i;for(i=1;i<pts.length;i++){var d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d}
 var s=fr*tot,o=[pts[0]];for(i=0;i<L.length;i++){if(s>=L[i]){o.push(pts[i+1]);s-=L[i]}else{var u=L[i]?s/L[i]:0;o.push([pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]);break}}return o}
function dots(pts,n,p,col,r,rev){var s='';for(var i=0;i<n;i++){var q=along(pts,(rev?-p:p)+i/n);s+=ci(q[0],q[1],r||4,col)}return s}
function gear(cx,cy,r,ang,col){var s='';for(var i=0;i<4;i++){var a=ang+i*PI/4;s+=ln(cx-r*cos(a),cy-r*sin(a),cx+r*cos(a),cy+r*sin(a),col,5)}return s+ci(cx,cy,r*.22,'#fff',col,'stroke-width="3"')}
function blades(cx,cy,r,ang,n,col){var s='';for(var i=0;i<n;i++){var a=ang+i*2*PI/n;s+=ln(cx,cy,cx+r*cos(a),cy+r*sin(a),col,6,'stroke-linecap="round"')}return s+ci(cx,cy,r*.1,'#333')}
function bulb(x,y,pw){var o=max(.12,min(1,pw));return rc(x-6,y+13,12,9,'#8a8f98','#555')+ci(x,y,15,'rgba(255,214,10,'+o+')','#b88a00','stroke-width="2"')+(pw>.05?'<g stroke="rgba(255,190,0,'+o+')" stroke-width="3">'+[0,1,2,3,4,5,6,7].map(function(i){var a=i*PI/4;return ln(x+22*cos(a),y+22*sin(a),x+(22+10*o)*cos(a),y+(22+10*o)*sin(a),'rgba(255,190,0,'+o+')',3)}).join('')+'</g>':'')}

var A=[];

/* ---------- 1. Rankine and reheat on T-s ---------- */
(function(){var TH=window.THERMO,X0=62,X1=620,Y0=14,Y1=336,SM=9.2,TM=650;
function px(s){return X0+(X1-X0)*s/SM}function py(T){return Y1-(Y1-Y0)*T/TM}
function P2(a){return a.map(function(q){return[px(q[0]),py(q[1])]})}
function iso(P,T0,T1){var r=TH.row(P),a=[],h0=TH.TP(P,T0);a.push([h0.s,T0]);for(var i=0;i<r.T.length;i++){if(r.T[i]>T0+.5&&r.T[i]<T1-.5)a.push([r.s[i],r.T[i]])}var e=TH.TP(P,T1);a.push([e.s,T1]);return a}
A.push({id:'rankine',vh:380,icon:'🔥',title:'Rankine and reheat on a T-s diagram',session:'Sessions 4 to 6',
why:'Every steam plant in India runs on this loop. The T-s diagram shows in one picture where heat goes in, where work comes out, and why exhaust steam gets wet.',
ta:'Steam plant-ன் loop-ஐ T-s diagram-ல் ஒரே பார்வையில் பார்க்கலாம். Heat எங்கே உள்ளே போகிறது, work எங்கே வெளியே வருகிறது என்று பாருங்கள்.',
predict:'If we add reheat, will the steam leaving the last turbine stage become drier or wetter?',
answer:'Drier. The steam goes back to the boiler part-way, is heated again, and then expands from a higher temperature. Its exhaust point moves to the right on the diagram, away from the wet region. Move the Reheat switch and watch point 4.',
period:16,loop:1,
ctl:[{id:'rh',t:'sel',l:'Reheat',o:[[0,'No reheat'],[1,'With reheat']]},{id:'pb',t:'range',l:'Boiler pressure',min:2,max:20,step:2,val:8,u:' MPa'},{id:'tb',t:'range',l:'Steam temperature',min:400,max:600,step:50,val:500,u:' °C'},{id:'pc',t:'sel',l:'Condenser pressure',o:[[0.005,'5 kPa'],[0.01,'10 kPa'],[0.05,'50 kPa']],val:0.01},{id:'pr',t:'sel',l:'Reheat pressure',o:[[0.5,'0.5 MPa'],[1,'1 MPa'],[2,'2 MPa'],[3,'3 MPa']],val:2}],
calc:function(v){var rh=+v.rh,pr=min(+v.pr,v.pb-1);var c=TH.cyc(+v.pb,+v.tb,+v.pc,1,rh,pr),P=c.pts,cc=c.c,rb=TH.row(+v.pb),n1=c.n1,ex,st=[];
 var lift=22;st.push({n:'pump',c:'#444',p:[[cc.sf,cc.Ts],[cc.sf,cc.Ts+lift]]});
 var hp=[[cc.sf,cc.Ts+lift],[rb.sf,rb.Ts],[rb.sg,rb.Ts]].concat(iso(+v.pb,rb.Ts,+v.tb).slice(1));st.push({n:'boiler',c:'#c43d52',p:hp});
 if(rh){var p2=P[2],p3=P[3],p4=P[5];ex=p4;st.push({n:'hp',c:'#1f3864',p:[[n1.s,+v.tb],[p2.s,p2.T]]});st.push({n:'reheat',c:'#c98512',p:iso(pr,p2.T,+v.tb)});st.push({n:'lp',c:'#1f3864',p:[[p3.s,+v.tb],[p4.s,p4.T]]})}
 else{ex=P[2];st.push({n:'turb',c:'#1f3864',p:[[n1.s,+v.tb],[P[2].s,P[2].T]]})}
 st.push({n:'cond',c:'#14877c',p:[[ex.s,ex.T],[cc.sf,cc.Ts]]});
 var ideal=rh?[[[n1.s,+v.tb],[P[1].s,P[1].T]],[[P[3].s,+v.tb],[P[4].s,P[4].T]]]:[[[n1.s,+v.tb],[P[1].s,P[1].T]]];
 var caps=[],n=st.length,cap={pump:'Pump: water is squeezed up to boiler pressure. The line is drawn longer than true scale; the real pump work is tiny.',boiler:'Boiler: heat goes in at constant pressure. The water warms, boils on the flat part, then the steam is superheated. The area under this line is the heat added.',turb:'Turbine: steam expands and gives work. The line leans right because a real turbine is not perfect. The grey dashed line is the ideal.',hp:'High-pressure turbine: steam expands part-way and gives work.',reheat:'Reheat: the steam goes back to the boiler at lower pressure and is heated to the same temperature again.',lp:'Low-pressure turbine: the reheated steam expands to the condenser pressure. See where the point lands.',cond:'Condenser: steam gives up its heat to cooling water and turns back into water. The loop is closed.'};
 st.forEach(function(s,i){caps.push([i/n,cap[s.n]])});return{c:c,st:st,ideal:ideal,caps:caps,ex:ex,rh:rh}},
caps:function(c){return c.caps},
read:function(v,c){var x=c.c.x;return 'Efficiency <b>'+f(c.c.eff*100,1)+'%</b> · exhaust dryness <b>'+(x==null?'dry (superheated)':f(x,3))+'</b>'+(x!=null&&x<.88?' · <b style="color:#c43d52">wet: blades will erode</b>':'')+' · specific steam consumption '+f(c.c.ssc,2)+' kg/kWh'},
render:function(p,v,c){var g='',T,s,n=c.st.length;
 for(T=0;T<=600;T+=100)g+=ln(X0,py(T),X1,py(T),'#e3e8f2',1)+tx(X0-8,py(T)+5,T,'text-anchor="end" font-size="13" fill="#44506b"');
 for(s=0;s<=9;s++)g+=ln(px(s),Y0,px(s),Y1,'#eef1f7',1)+tx(px(s),Y1+18,s,'text-anchor="middle" font-size="13" fill="#44506b"');
 g+=tx((X0+X1)/2,Y1+38,'Entropy s (kJ/kg·K)','text-anchor="middle" font-size="14"')+'<text transform="translate(14,'+((Y0+Y1)/2)+') rotate(-90)" text-anchor="middle" font-size="14">Temperature (°C)</text>';
 var dm=window.STEAM.dome,L=dm.map(function(r){return[r[1],r[0]]}),R=dm.slice().reverse().map(function(r){return[r[2],r[0]]});
 g+='<polyline points="'+P2(L.concat(R)).map(function(q){return f(q[0])+','+f(q[1])}).join(' ')+'" fill="#e0f3f1" fill-opacity=".75" stroke="#14877c" stroke-width="3"/>'+tx(px(5.2),py(110),'wet steam','text-anchor="middle" fill="#14877c" font-size="14"');
 c.ideal.forEach(function(a){g+=pl(P2(a),'#9aa5bd',2,'stroke-dasharray="6 5"')});
 c.st.forEach(function(s,i){var fr=p*n-i;fr=fr>=1?1:fr<=0?0:fr;g+=pl(P2(s.p),s.c,2,'opacity=".25"');if(fr>0)g+=pl(P2(part(s.p,fr)),s.c,5)});
 var idx=min(n-1,Math.floor(p*n)),fr=p*n-idx,q=along(P2(c.st[idx].p),fr);
 g+=ci(q[0],q[1],9,'#fff','#14213d','stroke-width="4"');return g}});
})();

/* ---------- 2. Diesel four-stroke ---------- */
(function(){var CX=170,CY=330,CR=38,LR=118;
A.push({id:'diesel',icon:'⛽',title:'Diesel engine: four strokes',session:'Diesel power plant',
why:'A diesel engine lights its fuel by squeezing air until it is hot. Knowing the four strokes explains the compression ratio, the heavy build and why diesel sets are used for standby power.',
ta:'Diesel engine-ல் air-ஐ அழுத்தி சூடாக்கி, fuel தானாகவே எரிகிறது. Spark plug தேவையில்லை. நான்கு stroke-ஐயும் ஒவ்வொன்றாகப் பாருங்கள்.',
predict:'In a diesel engine, what enters the cylinder during the intake stroke: air, or air and fuel mixed?',
answer:'Only air. Fuel is injected near the end of compression, when the air is already very hot. That is why a diesel engine needs no spark plug.',
period:16,loop:1,
ctl:[{id:'cr',t:'range',l:'Compression ratio',min:14,max:25,step:1,val:18,u:' : 1'}],
caps:function(){return[[0,'1. Intake: the piston moves down, the inlet valve is open and only air is drawn in.'],[.25,'2. Compression: both valves closed, the piston rises and squeezes the air to a very high pressure and temperature.'],[.5,'3. Power: fuel sprays in, burns by itself in the hot air, pressure pushes the piston down. This is the only stroke that gives work.'],[.75,'4. Exhaust: the exhaust valve opens and the rising piston pushes the burnt gas out.']]},
calc:function(v){return{cr:+v.cr}},
read:function(v,c){var r=c.cr,rc2=2,g=1.4,e=1-(1/Math.pow(r,g-1))*((Math.pow(rc2,g)-1)/(g*(rc2-1)));return 'Ideal Diesel cycle efficiency (cut-off ratio 2) <b>'+f(e*100,0)+'%</b> at r = '+r+'. Higher compression ratio, higher efficiency. One power stroke every two turns of the crank.'},
render:function(p,v,c){var th=p*4*PI,deg=th*180/PI%720,ph=Math.floor(deg/180),pinx=CX+CR*sin(th),piny=CY-CR*cos(th),py=piny-sqrt(LR*LR-(CR*sin(th))*(CR*sin(th))),top=py-24;
 var HEAD=70,colors=['#bfe3f7','#ffc98a','#ff7a45','#b9b9b9'],col=colors[ph];if(ph==1){var tt=(deg-180)/180;col='rgb(255,'+Math.round(215-80*tt)+','+Math.round(140-100*tt)+')'}
 if(ph==2){var t2=(deg-360)/180;col='rgb(255,'+Math.round(90+110*t2)+','+Math.round(50+90*t2)+')'}
 var g=rc(CX-70,HEAD,140,top-HEAD,col,'none')+rc(CX-70,HEAD-14,140,14,'#778','none')+ln(CX-70,HEAD,CX-70,CY-20,'#334',6)+ln(CX+70,HEAD,CX+70,CY-20,'#334',6);
 var io=ph==0,eo=ph==3;
 g+=rc(CX-52,HEAD-34+(io?10:0),30,34,'#2e7bd6')+tx(CX-37,HEAD-40,'IN','text-anchor="middle" font-size="12" fill="#2e7bd6"')+rc(CX+22,HEAD-34+(eo?10:0),30,34,'#777')+tx(CX+37,HEAD-40,'OUT','text-anchor="middle" font-size="12" fill="#555"');
 g+=rc(CX-60,py-24,120,24,'#556','#222')+ln(CX-60,py-14,CX+60,py-14,'#99a',2)+ln(CX,py,pinx,piny,'#333',10,'stroke-linecap="round"')+ln(CX,CY,pinx,piny,'#888',8,'stroke-linecap="round"')+ci(CX,CY,CR,'none','#888','stroke-width="4"')+ci(pinx,piny,7,'#333');
 if(deg>350&&deg<420)g+=pg([[CX-5,HEAD],[CX+5,HEAD],[CX+30,HEAD+60],[CX-30,HEAD+60]],'rgba(255,230,120,.7)')+tx(CX,HEAD-4,'fuel injector','text-anchor="middle" font-size="12" fill="#a25a00"');
 g+=ln(CX,HEAD-14,CX,HEAD-40,'#a25a00',6);
 if(io)g+=arrow(CX-130,50,CX-40,HEAD-18,'#2e7bd6',4);if(eo)g+=arrow(CX+40,HEAD-18,CX+130,50,'#777',4);
 g+=tx(10,24,'Stroke '+(ph+1)+' of 4: '+['intake','compression','power','exhaust'][ph],'font-size="16" fill="#14213d"');
 /* P-V */
 var X=360,Y=40,W=240,H=240;g+=rc(X,Y,W,H,'#fff','#ccd');g+=tx(X+W/2,Y+H+22,'Volume V →','text-anchor="middle" font-size="13"')+'<text transform="translate('+(X-8)+','+(Y+H/2)+') rotate(-90)" text-anchor="middle" font-size="13">Pressure p →</text>';
 var Vm=top,Vcl=(Y1(c.cr)),pts=[];
 function Vof(t){var pp=CY-CR*cos(t)-sqrt(LR*LR-(CR*sin(t))*(CR*sin(t)))-24;return pp}
 var vb=Vof(PI)-HEAD,vt=Vof(0)-HEAD,Vc=vb/c.cr;function vol(tt){return(Vof(tt)-HEAD)*0+max(Vc,(Vof(tt)-HEAD)/vb*vb*(1-1/c.cr)+Vc)}
 function Y1(){return 0}
 function pres(d){var Vn=function(t){return(Vof(t)-HEAD)/vb*(1-1/c.cr)+1/c.cr};var tr=d*PI/180;if(d<180)return 1;if(d<360)return Math.pow(1/Vn(tr),1.35);var pm=Math.pow(c.cr,1.35)*1.0;if(d<390)return pm;if(d<540){var V3=Vn(390*PI/180);return pm*Math.pow(V3/Vn(tr),1.35)}if(d<560)return pm*Math.pow(Vn(390*PI/180)/1,1.35)*(1-(d-540)/20)+1*((d-540)/20);return 1}
 for(var d=0;d<=720;d+=6){var tr=d*PI/180,V=(Vof(tr)-HEAD)/vb*(1-1/c.cr)+1/c.cr;var pp=pres(d);pts.push([X+10+(W-20)*V,Y+H-10-(H-20)*min(1,pp/Math.pow(c.cr,1.35)/1.15)])}
 g+=pl(pts,'#c9ced8',2)+pl(pts.filter(function(_,i){return i*6<=deg}),'#c43d52',4);var cur=pts[min(pts.length-1,Math.round(deg/6))];g+=ci(cur[0],cur[1],7,'#fff','#14213d','stroke-width="3"');
 g+=tx(X+W/2,Y-8,'p-V diagram (ideal, schematic)','text-anchor="middle" font-size="13"');
 return g}});
})();

/* ---------- 3. Gas turbine (Brayton) ---------- */
A.push({id:'gas',icon:'🌀',title:'Gas turbine: compress, burn, expand',session:'Gas turbine plant',
why:'A gas turbine plant is light and starts fast. Its efficiency depends on one number: the pressure ratio. Move the slider and see the cycle grow on the T-s diagram.',
ta:'Gas turbine-ல் air-ஐ compressor அழுத்துகிறது, combustor-ல் fuel எரிகிறது, turbine-ல் gas விரிந்து work தருகிறது. Pressure ratio கூடினால் efficiency கூடும்.',
predict:'If we raise the pressure ratio, will the efficiency rise, fall, or stay the same?',
answer:'It rises: ideal efficiency = 1 − 1/rp^0.286. But a higher ratio also makes the compressor take a bigger share of the turbine work, and the fixed turbine inlet temperature limits the gain. Try raising the ratio at a low inlet temperature to see the net work shrink.',
period:14,loop:1,
ctl:[{id:'rp',t:'range',l:'Pressure ratio',min:4,max:24,step:1,val:10,u:' : 1'},{id:'t3',t:'range',l:'Turbine inlet temperature',min:900,max:1500,step:50,val:1300,u:' K'}],
caps:function(){return[[0,'1 to 2, compressor: air is drawn in and squeezed. Pressure and temperature rise. This takes work from the shaft.'],[.34,'2 to 3, combustor: fuel burns at constant pressure. The gas reaches the turbine inlet temperature.'],[.58,'3 to 4, turbine: hot gas expands and spins the turbine. It gives more work than the compressor takes. The extra is your power.'],[.82,'4 to 1, exhaust: the hot gas leaves. In a combined cycle, this heat is not wasted.']]},
calc:function(v){var k=.2857,T1=300,rp=+v.rp,T3=+v.t3,T2=T1*Math.pow(rp,k),T4=T3/Math.pow(rp,k),wc=T2-T1,wt=T3-T4;return{T1:T1,T2:T2,T3:T3,T4:T4,rp:rp,eta:1-1/Math.pow(rp,k),bwr:wc/wt,wn:(wt-wc)*1.005}},
read:function(v,c){return 'Ideal efficiency <b>'+f(c.eta*100,0)+'%</b> · net work <b>'+f(c.wn,0)+' kJ/kg</b> · compressor uses <b>'+f(c.bwr*100,0)+'%</b> of turbine work · exhaust '+f(c.T4-273,0)+' °C'+(c.wn<=0?' · <b style="color:#c43d52">no net work!</b>':'')},
render:function(p,v,c){var g='',cp=1.005,R=.287;function S(T,P){return cp*Math.log(T/300)-R*Math.log(P)}
 /* plant: textbook layout, one shaft on the axis, stations 1-2-3-4 */
 var y=84,AX=y;
 g+=ln(70,AX,430,AX,'#555',6)+rc(8,AX-24,62,48,'#fff3c4','#a06b00','rx="8" stroke-width="3"')+tx(39,AX+42,'Generator','text-anchor="middle" font-size="12"')+gear(39,AX,13,p*18,'#a06b00');
 g+=pg([[100,AX-14],[100,AX+14],[200,AX+34],[200,AX-34]],'#cfe3f7','#2e7bd6','stroke-width="3"')+tx(150,AX+52,'Compressor','text-anchor="middle" font-size="12"');
 g+=rc(205,AX-26,120,52,'#ffd9cc','#c43d52','rx="14" stroke-width="3"')+tx(265,AX+44,'Combustion chamber','text-anchor="middle" font-size="12"');
 g+=pg([[330,AX-22],[330,AX+22],[430,AX+36],[430,AX-36]],'#ffe8b8','#c98512','stroke-width="3"')+tx(380,AX+52,'Turbine','text-anchor="middle" font-size="12"');
 g+=ln(200,AX,205,AX,'#555',3)+ln(325,AX,330,AX,'#555',3);
 g+=arrow(135,8,135,AX-20,'#2e7bd6',4)+tx(145,16,'air in','font-size="12" fill="#2e7bd6"')+arrow(265,8,265,AX-28,'#e0643c',4)+tx(275,16,'fuel','font-size="12" fill="#a25a00"')+arrow(430,AX,520,AX,'#7a8089',5)+tx(480,AX-14,'exhaust','text-anchor="middle" font-size="12" fill="#555"');
 var N=22;for(var i=0;i<N;i++){var u=(p*2+i/N)%1,x=100+u*420,col=x<205?'#5aa9e6':x<330?'#ff7a45':x<430?'#e87b2a':'#999',sp2=x<200?6-(x-100)/20:x<330?10:x<430?(x-330)/6+4:14,yy=AX+((i%5)-2)*sp2*.6;g+=ci(x,yy,3.5,col)}
 [['1',100],['2',200],['3',330],['4',430]].forEach(function(q){g+=ci(q[1],AX,10,'#fff','#14213d','stroke-width="2"')+tx(q[1],AX+5,q[0],'text-anchor="middle" font-size="13" fill="#14213d"')});
 /* T-s */
 var X=70,Yt=170,W=520,H=170,smax=S(c.T3,1)+.3+R*Math.log(c.rp)*0+.9,s1=0,s2=S(c.T2,c.rp)+R*Math.log(c.rp),s3=s2+cp*Math.log(c.T3/c.T2);
 /* entropy measured from state 1 at P1: s = cp ln(T/T1) - R ln(P/P1) */
 function sE(T,P){return cp*Math.log(T/300)-R*Math.log(P)}
 var sA=sE(300,1),s2v=sE(c.T2,c.rp),s3v=sE(c.T3,c.rp),s4v=sE(c.T4,1),smin=-0.1,sM=max(s3v,s4v)+.15,Tm=1700;
 function sx(s){return X+W*(s-smin)/(sM-smin)}function ty(T){return Yt+H-H*(T-200)/(Tm-200)}
 g+=rc(X,Yt,W,H,'#fff','#ccd')+tx(X+W/2,Yt+H+22,'Entropy s →','text-anchor="middle" font-size="13"')+'<text transform="translate('+(X-10)+','+(Yt+H/2)+') rotate(-90)" text-anchor="middle" font-size="13">Temperature T →</text>';
 function curve(T0,T1,P,n){var a=[];for(var i=0;i<=n;i++){var T=T0+(T1-T0)*i/n;a.push([sx(sE(T,P)),ty(T)])}return a}
 var legs=[curve(300,c.T2,c.rp,1),curve(c.T2,c.T3,c.rp,24),curve(c.T3,c.T4,c.rp,1).map(function(_,i){return[sx(s3v),ty(i?c.T4:c.T3)]}),curve(c.T4,300,1,24).reverse()];
 var l1=[[sx(sA),ty(300)],[sx(sA),ty(c.T2)]],l2=curve(c.T2,c.T3,c.rp,24),l3=[[sx(s3v),ty(c.T3)],[sx(s3v),ty(c.T4)]].map(function(q,i){return i?[sx(s4v),ty(c.T4)]:q}),l4=curve(c.T4,300,1,24);
 var segs=[[[sx(sA),ty(300)],[sx(sA),ty(c.T2)]].map(function(q,i){return i?[sx(sE(c.T2,c.rp)),ty(c.T2)]:q}),l2,[[sx(s3v),ty(c.T3)],[sx(s4v),ty(c.T4)]],l4],cols=['#2e7bd6','#c43d52','#c98512','#777'],bs=[0,.34,.58,.82,1],labs=[['1',sx(sA),ty(300)],['2',sx(s2v),ty(c.T2)],['3',sx(s3v),ty(c.T3)],['4',sx(s4v),ty(c.T4)]];
 segs.forEach(function(sg,i){g+=pl(sg,cols[i],2,'opacity=".25"');var fr=(p-bs[i])/(bs[i+1]-bs[i]);fr=max(0,min(1,fr));if(fr>0)g+=pl(part(sg,fr),cols[i],5)});
 labs.forEach(function(l){g+=ci(l[1],l[2],4,'#14213d')+tx(l[1]+8,l[2]-6,l[0],'font-size="15" fill="#14213d"')});
 var k=p<.34?0:p<.58?1:p<.82?2:3,fr=(p-bs[k])/(bs[k+1]-bs[k]),q=along(segs[k],max(0,min(.999,fr)));g+=ci(q[0],q[1],8,'#fff','#14213d','stroke-width="4"');
 return g}});

/* ---------- 4. Combined cycle and cogeneration ---------- */
A.push({id:'combined',icon:'♻️',title:'Combined cycle and cogeneration: energy flow',session:'Sessions on combined and cogeneration plants',vh:300,
why:'A simple gas turbine throws away about two-thirds of the fuel energy in hot exhaust. Catching that heat is the cheapest way to raise plant efficiency.',
ta:'Gas turbine exhaust-ல் வீணாகும் வெப்பத்தை steam turbine-ல் அல்லது process heat-ஆகப் பயன்படுத்தினால் fuel-ன் பயன் அதிகமாகும்.',
predict:'Which uses the same fuel better: a combined cycle plant that makes only electricity, or a cogeneration plant that makes electricity and process heat?',
answer:'Cogeneration, if the heat is really used. Its energy utilisation factor (E + Q) / F can pass 80%. The combined cycle makes more electricity but ends up near 55%. Switch the mode and compare.',
period:10,loop:1,
ctl:[{id:'mode',t:'sel',l:'Use of recovered heat',o:[['cc','Steam turbine (combined cycle)'],['co','Process heat (cogeneration)']]},{id:'e1',t:'range',l:'Gas turbine efficiency η₁',min:25,max:40,step:1,val:35,u:' %'},{id:'ef',t:'range',l:'Heat recovery effectiveness ε',min:50,max:90,step:5,val:80,u:' %'},{id:'e2',t:'range',l:'Steam turbine efficiency η₂',min:25,max:38,step:1,val:33,u:' %'}],
caps:function(){return[[0,'100 units of fuel energy enter the gas turbine.'],[.34,'Only η₁ becomes electricity. The rest leaves as hot exhaust.'],[.67,'A heat recovery boiler catches part of the exhaust heat. What is left goes up the stack.']]},
calc:function(v){var e1=v.e1/100,ef=v.ef/100,e2=v.e2/100,rec=(1-e1)*ef,cc=v.mode=='cc';return{e1:e1,exh:(1-e1),rec:rec,stack:(1-e1)*(1-ef),el2:cc?rec*e2:0,loss2:cc?rec*(1-e2):0,q:cc?0:rec,cc:cc,eta:cc?e1+rec*e2:null,euf:cc?null:e1+rec}},
read:function(v,c){return c.cc?'Combined efficiency η = η₁ + (1 − η₁) ε η₂ = <b>'+f(c.eta*100,1)+'%</b>':'Energy utilisation factor (E + Q) / F = <b>'+f(c.euf*100,1)+'%</b> · electricity '+f(c.e1*100,0)+', process heat '+f(c.q*100,0)+' (per 100 of fuel)'},
render:function(p,v,c){var g='',K=.5,off=-p*44,y=150;
 function band(x1,y1,x2,y2,val,col){var w=max(2,val*100*K),m=(x1+x2)/2,d='M'+f(x1)+' '+f(y1)+'C'+f(m)+' '+f(y1)+' '+f(m)+' '+f(y2)+' '+f(x2)+' '+f(y2);return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-opacity=".25" stroke-width="'+f(w)+'"/><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+f(max(2,w*.3))+'" stroke-dasharray="9 12" stroke-dashoffset="'+f(off)+'"/>'}
 g+=band(40,y,170,y,1,'#c98512')+tx(40,y-32,'Fuel 100','font-size="14" fill="#a25a00"');
 g+=rc(170,y-40,100,80,'#ffe8b8','#c98512','rx="10" stroke-width="3"')+tx(220,y-2,'Gas','text-anchor="middle" font-size="14"')+tx(220,y+16,'turbine','text-anchor="middle" font-size="14"');
 g+=band(270,y-20,520,52,c.e1,'#2e9b4a')+tx(526,48,'Electricity '+f(c.e1*100,0),'font-size="14" fill="#2e7a3a"');
 g+=band(270,y+18,330,y+60,c.exh,'#e0643c')+tx(300,y+120,'Exhaust '+f(c.exh*100,0),'text-anchor="middle" font-size="12" fill="#c0392b"');
 g+=rc(330,y+30,100,66,'#ffd9cc','#c43d52','rx="10" stroke-width="3"')+tx(380,y+58,'Heat recovery','text-anchor="middle" font-size="12"')+tx(380,y+74,'boiler','text-anchor="middle" font-size="12"');
 g+=band(430,y+80,560,y+110,c.stack,'#999')+tx(566,y+130,'Stack loss '+f(c.stack*100,0),'text-anchor="end" font-size="13" fill="#666"');
 if(c.cc){g+=band(430,y+50,490,y+10,c.rec,'#c43d52')+rc(490,y-20,110,56,'#cfe3f7','#2e7bd6','rx="10" stroke-width="3"')+tx(545,y+12,'Steam turbine','text-anchor="middle" font-size="12"')+band(545,y-20,545,70,c.el2,'#2e9b4a')+tx(536,100,'+'+f(c.el2*100,1)+' electricity','text-anchor="end" font-size="13" fill="#2e7a3a"')+tx(620,y+54,'condenser loss '+f(c.loss2*100,0),'text-anchor="end" font-size="11" fill="#666"')}
 else{g+=band(430,y+50,490,y+10,c.q,'#c43d52')+rc(490,y-20,110,56,'#e8f7e8','#2e9b4a','rx="10" stroke-width="3"')+tx(545,y+6,'Process heat','text-anchor="middle" font-size="12"')+tx(545,y+24,'Q = '+f(c.q*100,0),'text-anchor="middle" font-size="13"')}
 return g}});

/* ---------- 5. Hydro plant, water to wire ---------- */
A.push({id:'hydro',vh:320,icon:'💧',title:'Hydro plant: water to wire',session:'Hydro power plant',
why:'Hydro needs no fuel. Its power depends on only two things you can measure: how high the water falls (head) and how much flows (discharge).',
ta:'Hydro plant-ல் water-ன் உயரம் (head), flow (Q) இரண்டும் power-ஐ முடிவு செய்கின்றன. P = ρ g Q H η.',
predict:'If the head doubles and the flow stays the same, what happens to the power?',
answer:'It doubles, because P = ρ g Q H η is linear in head. But the head also decides the turbine type: Pelton for high head, Francis for medium, Kaplan for low head.',
period:12,loop:1,
ctl:[{id:'H',t:'range',l:'Head H',min:5,max:500,step:5,val:120,u:' m'},{id:'Q',t:'range',l:'Flow Q',min:1,max:100,step:1,val:30,u:' m³/s'},{id:'eta',t:'range',l:'Overall efficiency η',min:70,max:95,step:1,val:88,u:' %'}],
caps:function(){return[[0,'Reservoir: water stored high up has potential energy m g H.'],[.34,'Penstock: the water falls and gains speed. Potential energy turns into kinetic and pressure energy.'],[.67,'Turbine and generator: the water spins the runner, the generator makes electricity, and the tailrace carries the water away.']]},
calc:function(v){var H=+v.H,Q=+v.Q,eta=v.eta/100,P=1000*9.81*Q*H*eta/1e6;return{P:P,H:H,Q:Q,type:H>300?'Pelton (impulse, high head)':H>=40?'Francis (reaction, medium head)':'Kaplan (reaction, low head)'}},
read:function(v,c){return 'Power P = ρ g Q H η = <b>'+f(c.P,1)+' MW</b> · suitable turbine: <b>'+c.type+'</b> (typical head ranges)'},
render:function(p,v,c){var g='',hh=40+110*c.H/500,base=250,lvl=base-hh,sp=.35+c.Q/100*.9,rot=p*PI*8*(.4+c.P/60);
 g+=rc(0,0,640,320,'#eaf6ff')+pg([[0,lvl+10],[200,lvl+10],[200,base+30],[0,base+30]],'#7ec3f2')+pg([[150,lvl-26],[210,lvl-26],[210,base+30],[110,base+30]],'#8a8f98','#555','stroke-width="2"')+tx(60,lvl+40,'Reservoir','font-size="14" fill="#fff"');
 g+=pg([[0,base+30],[640,base+30],[640,320],[0,320]],'#a98c6a')+pg([[430,base+14],[640,base+14],[640,base+30],[430,base+30]],'#7ec3f2')+tx(612,base+48,'Tailrace','text-anchor="end" font-size="13" fill="#fff"');
 var pen=[[205,lvl+2],[330,base-16],[400,base+6]];g+=pl(pen,'#6b717a',14,'stroke-linecap="round"')+pl(pen,'#4aa3e0',8)+tx(280,lvl+60,'Penstock','font-size="13" fill="#333"');
 g+=dots(pen,12,p*sp*2,'#fff',3)+ln(200,lvl+12,200,base+4,'#25608c',0);
 g+=ln(205,lvl-30,205,base+10,'#f2a900',2,'stroke-dasharray="4 4"')+arrow(176,lvl+8,176,base+4,'#f2a900',2)+tx(172,(lvl+base)/2,'H','text-anchor="end" font-size="16" fill="#a06b00"');
 g+=rc(395,base-24,70,48,'#d6d9de','#555','rx="8" stroke-width="3"')+blades(430,base,20,rot,6,'#333')+tx(430,base-30,'Turbine','text-anchor="middle" font-size="13"');
 g+=ln(465,base,520,base,'#555',5)+rc(520,base-28,60,56,'#fff3c4','#a06b00','rx="8" stroke-width="3"')+tx(550,base-34,'Generator','text-anchor="middle" font-size="13"')+gear(550,base,16,rot,'#a06b00');
 g+=ln(550,base-28,550,60,'#888',3)+bulb(550,44,min(1,c.P/100))+tx(550,100,f(c.P,0)+' MW','text-anchor="middle" font-size="14" fill="#333"');
 return g}});

/* ---------- 5b. Geothermal ---------- */
A.push({id:'geo',icon:'🌋',title:'Geothermal plant: the earth is the boiler',session:'Sessions on other power plants (geothermal in brief)',vh:330,
why:'Geothermal power runs day and night, whatever the weather, with no fuel. It needs the right geology, and the steam is cooler than in a coal plant.',
ta:'Geothermal-ல் பூமியே boiler. Fuel தேவையில்லை; இரவும் பகலும் power கிடைக்கும். ஆனால் steam temperature குறைவு என்பதால் efficiency குறைவு.',
predict:'A geothermal plant has no fuel to buy and no boiler to build. So why is its efficiency still low?',
answer:'Its steam is much cooler (150 to 300 °C) than boiler steam (500 °C or more). The Carnot limit 1 − Tc/Th is small, so even a perfect engine makes little work. Move the slider: a hotter resource gives a higher limit.',
period:14,loop:1,
ctl:[{id:'T',t:'range',l:'Underground temperature',min:120,max:300,step:20,val:220,u:' °C'}],
caps:function(){return[[0,'Cold water is sent down the injection well.'],[.3,'Deep hot rock heats the water. It comes up the production well as hot water or steam.'],[.62,'The steam spins the turbine and the generator.'],[.84,'The used steam is condensed and pumped back down, which keeps the pressure of the reservoir.']]},
calc:function(v){var Th=+v.T+273,cl=1-308/Th;return{T:+v.T,carnot:cl,type:+v.T>=180?'flash steam plant':'binary plant (a low-boiling fluid takes the heat)'}},
read:function(v,c){return 'Underground '+c.T+' °C · Carnot limit <b>'+f(c.carnot*100,0)+'%</b> (a real plant gets well below this) · suits a <b>'+c.type+'</b>'},
render:function(p,v,c){var g='',gy=150,path=[[170,132],[170,285],[520,285],[520,70],[420,70],[420,132],[170,132]],heat=(c.T-120)/180;
 g+=rc(0,0,640,gy,'#eaf4fc')+rc(0,gy,640,180,'#a98c6a')+'<ellipse cx="345" cy="300" rx="260" ry="46" fill="rgba(231,76,60,'+f(.3+.4*heat,2)+')"/>'+tx(345,312,'hot rock about '+c.T+' °C','text-anchor="middle" font-size="14" fill="#fff"');
 g+=pl([[170,gy],[170,285]],'#5aa9e6',10,'opacity=".5"')+pl([[520,gy],[520,285]],'#e0643c',10,'opacity=".5"')+pl([[170,285],[520,285]],'#e0643c',6,'opacity=".25"');
 g+=tx(150,200,'injection','text-anchor="end" font-size="12" fill="#fff"')+tx(150,216,'well','text-anchor="end" font-size="12" fill="#fff"')+tx(540,200,'production','font-size="12" fill="#fff"')+tx(540,216,'well','font-size="12" fill="#fff"');
 g+=pl([[520,gy],[520,70],[450,70]],'#e0643c',8,'opacity=".35"')+rc(380,118,90,28,'#e0f3f1','#14877c','rx="6" stroke-width="3"')+tx(425,137,'Condenser','text-anchor="middle" font-size="12"')+pl([[380,132],[170,132],[170,gy]],'#5aa9e6',6,'opacity=".35"');
 g+=pg([[450,50],[450,90],[390,104],[390,36]],'#cfe3f7','#2e7bd6','stroke-width="3"')+tx(420,28,'Turbine','text-anchor="middle" font-size="12"')+blades(420,70,13,p*40,4,'#2e7bd6')+ln(390,70,350,70,'#555',5)+rc(270,46,80,48,'#fff3c4','#a06b00','rx="8" stroke-width="3"')+tx(310,40,'Generator','text-anchor="middle" font-size="12"')+gear(310,70,13,p*40,'#a06b00')+ln(270,70,240,70,'#555',4)+bulb(222,70,.9);
 for(var i=0;i<14;i++){var q=along(path,p+i/14),col=q[1]>150?(q[0]<=175?'#5aa9e6':(q[1]>=280&&q[0]<345)?'#e08a3c':'#e0643c'):(q[0]>=420&&q[1]<=75?'#fff':'#7ec3f2');g+=ci(q[0],q[1],4,col,q[1]<=75?'#999':'none')}
 g+=tx(20,16,c.T>=180?'Flash: steam is separated and sent to the turbine':'Binary: heat goes to a low-boiling fluid in a second loop','font-size="12" fill="#333"');return g}});

/* ---------- 6. Nuclear chain reaction ---------- */
A.push({id:'chain',vh:330,icon:'⚛️',title:'Nuclear chain reaction and control rods',session:'Nuclear power plant',
why:'A reactor must make one new fission for each fission, no more and no less. The control rods are the dial that keeps this number at exactly one.',
ta:'ஒரு fission-ல் வரும் neutron அடுத்த fission-ஐ உண்டாக்குகிறது. Control rods neutron-ஐ உறிஞ்சி k = 1 ஆக வைக்கும்.',
predict:'If the control rods are pushed fully in, does the reactor power rise or fall?',
answer:'It falls. Rods are made of a neutron absorber (boron or cadmium). They remove neutrons, so k drops below 1 and the chain dies out. Pulling them out raises k. Slow neutrons from the moderator make fission more likely.',
period:12,loop:1,
ctl:[{id:'rod',t:'range',l:'Control rods inserted',min:0,max:100,step:5,val:30,u:' %'}],
caps:function(){return[[0,'Generation 0: a few neutrons start the chain by hitting U-235 nuclei.'],[.25,'The nucleus splits, releasing heat and 2 to 3 new neutrons. The moderator slows them down so they split more nuclei.'],[.55,'Each new neutron is absorbed by a rod, escapes, or splits another nucleus. k is the average number that cause new fission.'],[.8,'k > 1: the reaction grows. k = 1: steady power. k < 1: it dies out.']]},
calc:function(v){var k=1.3-.6*v.rod/100;return{k:k,state:k>1.02?'growing (supercritical)':k<.98?'dying out (subcritical)':'steady (critical)'}},
read:function(v,c){return 'Multiplication factor k = <b>'+f(c.k,2)+'</b> · the chain is <b>'+c.state+'</b>. Each row shows how many neutrons are active in that generation, starting from 3. About 50% rods gives k = 1 in this model.'},
render:function(p,v,c){var g='',ng=6,show=p*ng*1.05,rowh=48,x0=60;g+=tx(10,22,'Generation','font-size="12" fill="#666"');
 for(var n=0;n<ng;n++){var cnt=Math.max(0,Math.min(30,Math.round(3*Math.pow(c.k,n)))),yy=44+n*rowh;g+=tx(10,yy+6,n,'font-size="14" fill="#666"')+ln(40,yy+rowh/2,630,yy+rowh/2,'#eee',1);
  var vis=Math.max(0,Math.min(1,show-n));for(var i=0;i<cnt;i++){var xx=x0+(520-x0+60)*(i+.5)/Math.max(cnt,1);if(vis>0)g+=ci(xx,yy,7*vis,'#f2a900','#a06b00','stroke-width="2"')+(vis>.8&&n<ng-1?'<g opacity=".5">'+ln(xx,yy+8,xx+((i%2)?10:-10),yy+rowh-8,'#a06b00',1)+'</g>':'')}
  if(cnt>=30&&vis>0)g+=tx(626,yy+4,'…','text-anchor="end" font-size="20" fill="#a06b00"')}
 var rd=c.k;g+=rc(560,8,70,22,c.k>1.02?'#ffd9cc':c.k<.98?'#d9ecff':'#dff3e2','#999','rx="6"')+tx(595,24,'k = '+f(c.k,2),'text-anchor="middle" font-size="14"');return g}});

/* ---------- 7. PWR loop ---------- */
A.push({id:'pwr',icon:'🏭',title:'Nuclear plant: pressurised water reactor loop',session:'Nuclear power plant',vh:320,
why:'In a PWR the water that touches the fuel never boils and never reaches the turbine. A second loop carries the steam. This is a key safety idea.',
ta:'PWR-ல் reactor தண்ணீர் turbine வரை போகாது. Steam generator வழியாக வெப்பம் மட்டும் இரண்டாவது loop-க்கு செல்கிறது.',
predict:'Why is the primary loop kept at about 155 bar, far above the boiling pressure at 300 °C?',
answer:'So the primary water stays liquid at about 300 °C and can carry heat out of the core without boiling. The pressuriser holds that pressure. Steam is made only in the steam generator, in the secondary loop.',
period:12,loop:1,
ctl:[],caps:function(){return[[0,'Primary loop (red): the pump sends hot pressurised water through the core, where fission heats it.'],[.34,'The hot water passes through the steam generator tubes and gives its heat to the secondary water, then returns to the core.'],[.67,'Secondary loop (blue): steam drives the turbine and generator, is condensed, and is pumped back as feed water.']]},
calc:function(){return{}},read:function(){return 'Typical values (they differ from design to design): primary about 155 bar, 290 to 325 °C, stays liquid. Secondary about 65 bar steam. The two loops never mix.'},
render:function(p){var g='',pr=[[120,140],[240,140],[240,210],[120,210],[120,140]],sl=[[250,100],[250,56],[400,56]],ex=[[470,100],[470,165]],fw=[[470,225],[470,262],[250,262],[250,228]];
 g+=rc(30,100,90,130,'#fde1e1','#c43d52','rx="10" stroke-width="3"')+tx(75,92,'Reactor core','text-anchor="middle" font-size="13"')+[0,1,2].map(function(i){return rc(46+i*24,122,9,88,'#8a6d3b')}).join('')+[0,1].map(function(i){return rc(59+i*24,108,6,52,'#444')}).join('')+tx(75,248,'fuel + control rods','text-anchor="middle" font-size="11" fill="#555"');
 g+=rc(215,100,70,128,'#ffe1d0','#c43d52','rx="30" stroke-width="3"')+tx(250,248,'Steam generator','text-anchor="middle" font-size="12"');
 g+=rc(120,20,60,38,'#fff','#c43d52','rx="8" stroke-width="3"')+tx(150,14,'Pressuriser','text-anchor="middle" font-size="12"')+ln(150,58,150,140,'#c43d52',4);
 g+=pl(pr,'#c43d52',8,'opacity=".25"')+dots(pr,10,p*1.2,'#c43d52',4)+ci(180,210,12,'#fff','#c43d52','stroke-width="3"')+tx(180,215,'P','text-anchor="middle" font-size="12" fill="#c43d52"');
 g+=pl(sl,'#2e7bd6',6,'opacity=".3"')+pl(ex,'#2e7bd6',6,'opacity=".3"')+pl(fw,'#2e7bd6',6,'opacity=".3"')+dots(sl,6,p*1.2,'#2e7bd6',4)+dots(ex,3,p*1.2,'#2e7bd6',4)+dots(fw,8,p*1.2,'#2e7bd6',4);
 g+=pg([[400,34],[400,82],[470,100],[470,16]],'#cfe3f7','#2e7bd6','stroke-width="3"')+tx(435,10,'Turbine','text-anchor="middle" font-size="12"')+blades(435,58,15,p*40,4,'#2e7bd6');
 g+=ln(470,58,520,58,'#555',4)+rc(520,36,64,44,'#fff3c4','#a06b00','rx="8" stroke-width="3"')+tx(552,30,'Generator','text-anchor="middle" font-size="12"')+gear(552,58,13,p*40,'#a06b00')+bulb(612,58,.9);
 g+=rc(420,165,100,60,'#e0f3f1','#14877c','rx="8" stroke-width="3"')+tx(470,160,'Condenser','text-anchor="middle" font-size="12"')+tx(470,200,'cooling water','text-anchor="middle" font-size="11" fill="#14877c"');
 g+=tx(330,288,'Red: primary loop (radioactive, stays inside)','font-size="12" fill="#c43d52"')+tx(330,306,'Blue: secondary loop (steam and feed water)','font-size="12" fill="#2e7bd6"');return g}});

/* ---------- 8. MHD ---------- */
A.push({id:'mhd',icon:'⚡',title:'MHD generator: no moving parts',session:'MHD power generation',vh:300,
why:'An MHD generator takes electricity straight from a fast hot gas, with no turbine blades. The same hot exhaust can then run a steam plant behind it.',
ta:'MHD-ல் வெப்ப வாயு magnetic field-ஐ கடக்கும்போது நேரடியாக மின்சாரம் உருவாகிறது. சுழலும் பாகம் இல்லை.',
predict:'If the magnetic field is doubled and everything else stays the same, what happens to the open-circuit voltage?',
answer:'It doubles: V = B u d. And the power density grows as B², because it depends on σ u² B². That is why MHD magnets are superconducting and very strong.',
period:8,loop:1,
ctl:[{id:'B',t:'range',l:'Magnetic field B',min:.5,max:5,step:.5,val:3,u:' T'},{id:'u',t:'range',l:'Gas speed u',min:300,max:1000,step:50,val:800,u:' m/s'},{id:'d',t:'range',l:'Electrode gap d',min:.2,max:1,step:.1,val:.5,u:' m'},{id:'K',t:'range',l:'Load factor K',min:.3,max:.9,step:.1,val:.5}],
caps:function(){return[[0,'Fuel burns with a little potassium seed, so the gas becomes a plasma. The nozzle speeds it up and it enters the channel.'],[.4,'A magnetic field B acts at right angles. Positive and negative charges feel opposite forces (F = q u × B) and move to opposite electrodes.'],[.75,'The electrodes collect the charge. A current flows through the external load.']]},
calc:function(v){var B=+v.B,u=+v.u,d=+v.d,K=+v.K,V=B*u*d,sig=20,pw=sig*u*u*B*B*K*(1-K)/1e6;return{V:V,pw:pw,K:K}},
read:function(v,c){return 'Open-circuit voltage V = B u d = <b>'+f(c.V,0)+' V</b> · power density ≈ σu²B²K(1−K) = <b>'+f(c.pw,0)+' MW/m³</b> (with an assumed σ = 20 S/m, illustrative)'},
render:function(p,v,c){var g='',x0=110,x1=440,yc=165,W=x1-x0;
 function hh(x){return 45+30*(x-x0)/W}function yT(x){return yc-hh(x)}function yB(x){return yc+hh(x)}
 /* combustor, nozzle, diverging channel (textbook layout) */
 g+=rc(6,yc-40,54,80,'#ffd9cc','#c43d52','rx="8" stroke-width="3"')+tx(33,yc-46,'Combustor','text-anchor="middle" font-size="11"')+tx(33,yc+4,'fuel +','text-anchor="middle" font-size="10" fill="#555"')+tx(33,yc+18,'K seed','text-anchor="middle" font-size="10" fill="#555"')
  +pg([[60,yc-40],[60,yc+40],[x0,yc+45],[x0,yc-45]],'#ffe8d0','#c43d52','stroke-width="3"')+tx(85,yc+66,'Nozzle','text-anchor="middle" font-size="11" fill="#555"');
 g+=pg([[x0,yc-45],[x1,yc-75],[x1,yc+75],[x0,yc+45]],'#fff4e0','#555','stroke-width="3"');
 g+=pg([[x0,yc-45],[x1,yc-75],[x1,yc-87],[x0,yc-57]],'#c43d52','#8e2a3b','stroke-width="2"')+pg([[x0,yc+45],[x1,yc+75],[x1,yc+87],[x0,yc+57]],'#2e7bd6','#1d5aa0','stroke-width="2"');
 g+=tx(x0+40,yc-70,'+ electrode','font-size="12" fill="#c43d52"')+tx(x0+40,yc+92,'− electrode','font-size="12" fill="#2e7bd6"');
 g+=arrow(x1,yc,x1+62,yc,'#e0643c',5)+tx(x1+4,yc-14,'to steam plant','font-size="11" fill="#555"')+tx(x1+4,yc+26,'(heat recovery)','font-size="11" fill="#555"');
 for(var m=0;m<4;m++)for(var n=0;n<3;n++){var mx=x0+55+m*85;g+=tx(mx,yc-40+n*40+6,'⊗','text-anchor="middle" font-size="18" fill="#7a3ab8" opacity=".45"')}
 g+=tx(x1,yc+112,'B into the page ⊗ (poles in front and behind)','text-anchor="end" font-size="11" fill="#7a3ab8"');
 var N=6,defl=min(1,.4+c.V/2500*.7);
 for(var i=0;i<N;i++)for(var s=0;s<2;s++){var t=(p+i/N+s*.07)%1,e=max(0,min(1,(t-.2)/.5)),e2=e*e*(3-2*e)*defl,f0=.12+((i*2+s)%6)*.15,xx=x0+6+t*(W-12),fr=s==0?f0*(1-e2)+.04*e2:f0*(1-e2)+.96*e2,yy=yT(xx)+(yB(xx)-yT(xx))*fr;g+=ci(xx,yy,s==0?5:3.4,s==0?'#c43d52':'#2e7bd6');if(s==0)g+=tx(xx,yy+3,'+','text-anchor="middle" font-size="9" fill="#fff"')}
 g+=pl([[x0+30,yT(x0+30)-12],[x0+30,52],[572,52],[572,118]],'#555',3)+pl([[572,184],[572,290],[x0+30,290],[x0+30,yB(x0+30)+12]],'#555',3);
 g+=rc(540,118,64,66,'#fff3c4','#a06b00','rx="8" stroke-width="3"')+tx(572,146,'Load','text-anchor="middle" font-size="13"')+tx(572,166,f(c.V,0)+' V','text-anchor="middle" font-size="12"')+bulb(620,150,min(1,c.pw/300+.15))+tx(330,44,'current flows through the external load','text-anchor="middle" font-size="12" fill="#555"')+arrow(300,52,360,52,'#555',2);return g}});

/* ---------- 9. Solar tower ---------- */
A.push({id:'solar',vh:300,icon:'☀️',title:'Solar power tower: heliostats follow the sun',session:'Solar thermal power',
why:'Hundreds of mirrors aim sunlight at one receiver on a tower. The concentrated heat makes steam, and from there it is an ordinary steam plant.',
ta:'நூற்றுக்கணக்கான mirror (heliostat) சூரிய ஒளியை tower மேல் உள்ள receiver-க்குத் திருப்பும். அங்கே steam உருவாகும்.',
predict:'As the sun moves across the sky, must each mirror stay fixed or keep turning?',
answer:'Each mirror keeps turning (two-axis tracking). Its normal always bisects the sun direction and the direction to the receiver, so the reflected ray always hits the tower.',
period:14,loop:1,
ctl:[{id:'sun',t:'range',l:'Sun position (morning to evening)',min:15,max:165,step:5,val:70,u:'°'},{id:'auto',t:'sel',l:'Sun',o:[[1,'Moves by itself'],[0,'I set it']]}],
caps:function(){return[[0,'Sunlight reaches the heliostat field.'],[.4,'Each mirror tilts so its reflected ray hits the receiver at the top of the tower.'],[.75,'The receiver heats molten salt or water. That makes steam for the turbine.']]},
calc:function(v){return{}},read:function(v,c){return 'Mirrors tilt by half the change in sun angle. Each mirror is 25 to 150 m² and tracks the sun on two axes. Receiver surface 400 to 1000 °C; concentration ratio (mirror area ÷ receiver area) can reach about 1500.'},
render:function(p,v,c){var sunA=(v.auto==1?15+150*p:+v.sun)*PI/180,g='',gy=250,tx0=330,ty=70;
 g+=rc(0,0,640,300,'#e8f3fb')+rc(0,gy,640,50,'#c9b98f')+rc(tx0-9,ty,18,gy-ty,'#9aa0a8','#666')+rc(tx0-20,ty-26,40,30,'#ff9a3c','#c43d52','rx="6" stroke-width="3"')+tx(tx0,ty-34,'Receiver','text-anchor="middle" font-size="13"');
 var sx=330-300*cos(sunA),sy=gy-210*sin(sunA)-20;g+=ci(sx,sy,18,'#ffd23c','#d99a00','stroke-width="3"');
 var hx=[70,120,170,220,270,390,440,490,540,590];hx.forEach(function(x){var tdx=tx0-x,tdy=(ty-gy+10),ta=Math.atan2(-tdy,tdx),sa=Math.atan2(gy-sy,sx-x),bis=(ta+sa)/2,nx=cos(bis),ny=-sin(bis),mx=sin(bis)*16,my=cos(bis)*16;
  g+=ln(x,gy,x,gy-10,'#555',4)+ln(x-mx,gy-10+my,x+mx,gy-10-my,'#3b5b88',6,'stroke-linecap="round"')+ln(sx,sy,x,gy-10,'rgba(255,200,0,.5)',1.5)+ln(x,gy-10,tx0,ty,'rgba(255,120,0,.7)',2,'stroke-dasharray="5 4" stroke-dashoffset="'+f(-p*60)+'"')});
 g+=tx(20,gy+30,'Heliostats (tracking mirrors)','font-size="13" fill="#555"');
 g+=ci(tx0,ty-12,26+6*sin(p*30),'rgba(255,140,0,.25)')+tx(620,gy+30,'receiver heat → steam → turbine → generator','text-anchor="end" font-size="13" fill="#a25a00"');return g}});

/* ---------- 10. Wind ---------- */
A.push({id:'wind',vh:270,icon:'🌬️',title:'Wind turbine: why speed matters most',session:'Wind power',
why:'Wind power grows with the cube of wind speed. A site with 20% more wind gives about 70% more energy. This one idea decides where wind farms are built.',
ta:'Wind power, wind speed-ன் cube-க்கு ஏற்ப மாறும். Speed இரட்டிப்பானால் power எட்டு மடங்கு.',
predict:'If wind speed doubles, how many times does the power in the wind increase?',
answer:'Eight times, because P = ½ ρ A v³. But a turbine can capture at most 16/27 (59.3%) of it, the Betz limit, and it is limited to its rated power at high wind.',
period:10,loop:1,
ctl:[{id:'v',t:'range',l:'Wind speed',min:0,max:30,step:1,val:8,u:' m/s'},{id:'D',t:'range',l:'Rotor diameter',min:40,max:120,step:10,val:80,u:' m'},{id:'cp',t:'range',l:'Power coefficient Cp',min:.2,max:.5,step:.05,val:.4}],
caps:function(){return[[0,'Wind turns the blades. Below the cut-in speed (about 3 m/s) nothing happens.'],[.5,'Between cut-in and rated speed, power rises with v³.'],[.8,'Above rated speed the blades are pitched to hold the output steady; above cut-out (about 25 m/s) the turbine stops for safety.']]},
calc:function(v){var A0=PI*v.D*v.D/4,rho=1.225,pw=function(w){return w<3||w>25?0:min(.5*rho*A0*Math.pow(min(w,12),3)*v.cp,.5*rho*A0*1728*v.cp)/1000};return{pw:pw,P:pw(+v.v),rated:pw(12),wind:.5*rho*A0*Math.pow(+v.v,3)/1000}},
read:function(v,c){return 'Power in the wind <b>'+f(c.wind,0)+' kW</b> · electrical output <b>'+f(c.P,0)+' kW</b> · rated about '+f(c.rated,0)+' kW at 12 m/s · Betz limit 59.3%'},
render:function(p,v,c){var g='',rot=p*PI*2*(c.P>0?(.3+ +v.v/12):0)*3,hx=170,hy=110;
 g+=rc(0,0,640,300,'#eaf4fc')+pg([[hx-6,hy],[hx+6,hy],[hx+10,270],[hx-10,270]],'#d9dde3','#888','stroke-width="2"')+rc(hx-18,hy-10,34,20,'#cfd4da','#888','rx="5"')+blades(hx,hy,80,rot,3,'#4a5568')+rc(0,270,340,30,'#9ccf8f');
 for(var i=0;i<5;i++){var yy=40+i*46,x=((p*(+v.v/10+.2)*3+i*.23)%1)*120-20;g+=arrow(x,yy,x+40,yy,'rgba(46,123,214,.6)',3)}
 var X=370,Y=30,W=250,H=180;g+=rc(X,Y,W,H,'#fff','#ccd')+tx(X+W/2,Y+H+38,'Wind speed (m/s)','text-anchor="middle" font-size="13"')+'<text transform="translate('+(X-6)+','+(Y+H/2)+') rotate(-90)" text-anchor="middle" font-size="13">Output (kW)</text>';
 var mx=max(1,c.rated*1.1),cv=[];for(var w=0;w<=30;w+=.5)cv.push([X+W*w/30,Y+H-H*c.pw(w)/mx]);g+=pl(cv,'#2e7bd6',3);g+=ci(X+W*(+v.v)/30,Y+H-H*c.P/mx,7,'#fff','#c43d52','stroke-width="4"');
 [3,12,25].forEach(function(w){g+=ln(X+W*w/30,Y+H,X+W*w/30,Y+H+5,'#555',1)+tx(X+W*w/30,Y+H+14,w,'text-anchor="middle" font-size="10" fill="#555"')});
 g+=tx(X+W*3/30,Y+H-6,'cut-in','font-size="10" fill="#555"')+tx(X+W*12/30-8,Y+14,'rated','font-size="10" fill="#555"')+tx(X+W*25/30-12,Y+H-6,'cut-out','font-size="10" fill="#555"');return g}});

/* ---------- 11. Wave OWC ---------- */
A.push({id:'wave',icon:'🌊',title:'Ocean wave power: the oscillating water column',session:'Ocean energy',vh:336,
why:'A rising and falling wave pushes air in and out of a chamber. A special turbine spins the same way in both directions, so the air makes power both ways.',
ta:'Wave மேலே போகும்போது air வெளியே தள்ளப்படுகிறது, கீழே வரும்போது உள்ளே இழுக்கப்படுகிறது. Wells turbine இரண்டு திசையிலும் ஒரே திசையில் சுழலும்.',
predict:'The air moves out and then in through the turbine. Does the turbine reverse direction every wave?',
answer:'No. A Wells turbine keeps spinning in the same direction whichever way the air flows. That is why it is used in wave plants.',
period:8,loop:1,
ctl:[{id:'Hw',t:'range',l:'Wave height',min:.5,max:4,step:.5,val:2,u:' m'},{id:'Tw',t:'range',l:'Wave period',min:5,max:14,step:1,val:8,u:' s'}],
caps:function(){return[[0,'Wave rises: the water column pushes the air up and out through the turbine.'],[.5,'Wave falls: the water column drops and air is sucked in through the same turbine. The turbine keeps its direction.']]},
calc:function(v){return{P:.49*v.Hw*v.Hw*v.Tw}},
read:function(v,c){return 'Wave power per metre of wave front ≈ <b>'+f(c.P,0)+' kW/m</b> (deep water, P ≈ 0.49 H² T). Taller and longer waves carry far more.'},
render:function(p,v,c){var g='',s=sin(p*2*PI),A0=14+8*v.Hw,lvl=165-s*A0*.55,ang=p*PI*14,sea=function(x){return 165-sin(x/50-p*2*PI)*A0*.5};
 g+='<g transform="translate(0,36)">'+rc(0,-40,640,340,'#eaf4fc')+'<path d="M0 '+f(sea(0))+' '+Array.apply(null,Array(33)).map(function(_,i){var x=i*20;return'L'+x+' '+f(sea(x))}).join(' ')+' L640 300 L0 300Z" fill="#6bb6e8"/>'+rc(0,262,640,38,'#c9b98f');
 g+=rc(350,50,120,lvl-50,'#eaf4fc')+rc(350,lvl,120,262-lvl,'#6bb6e8')+rc(330,50,20,100,'#7a8089','#555')+rc(470,50,20,212,'#7a8089','#555')+rc(330,40,160,12,'#7a8089','#555')+tx(410,lvl+24,'water column','text-anchor="middle" font-size="12" fill="#fff"')+tx(310,150,'opening ▶','text-anchor="end" font-size="12" fill="#25608c"');
 g+=rc(400,16,20,26,'#c9ced6','#555')+pl([[410,16],[410,10],[500,10]],'#999',10,'opacity=".35"');
 g+=rc(500,0,70,46,'#d6d9de','#555','rx="8" stroke-width="3"')+blades(535,23,15,ang,4,'#333')+tx(535,62,'Wells turbine','text-anchor="middle" font-size="12"');
 g+=(s>0?arrow(410,38,450,12,'#2e9b4a',4)+tx(452,32,'air out','font-size="12" fill="#2e7a3a"'):arrow(450,12,412,38,'#c43d52',4)+tx(452,32,'air in','font-size="12" fill="#c43d52"'));
 g+=ln(570,23,600,23,'#555',4)+bulb(612,23,min(1,c.P/60+.1))+'</g>';return g}});


/* Predict-first choices: the first option is the correct one; the page shuffles them. */
var PO={rankine:['Drier','Wetter','No change'],diesel:['Only air','Air and fuel mixed','Only fuel'],gas:['It rises','It falls','It stays the same'],combined:['Cogeneration, if the heat is really used','The combined cycle, always','They use fuel equally well'],hydro:['It doubles','It becomes four times','It does not change'],geo:['Its steam is cooler than coal-plant steam','Its turbine is very small','It burns a cheap fuel'],chain:['It falls','It rises','It stays the same'],pwr:['To keep the primary water liquid at about 300 °C','To make more steam inside the reactor','To drive the turbine directly'],mhd:['It doubles','It becomes four times','It halves'],solar:['Each mirror keeps turning','The mirrors stay fixed','Only the tower moves'],wind:['Eight times','Two times','Four times'],wave:['No, it keeps the same direction','Yes, it reverses every wave','It stops half of the time']};
A.forEach(function(a){a.opts=PO[a.id]});
window.CMEANIM=A;
})();
