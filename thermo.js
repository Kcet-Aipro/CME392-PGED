/* Steam-cycle maths shared with sim1.html (IAPWS-IF97 tables in steam-data.js). */
(function(){var S=window.STEAM,TB=S.tab;
/* ---- steam table functions ---- */
function row(P){return TB[String(P)]}
function interp(a,b,x,xa,xb){return xb===xa?a:a+(b-a)*(x-xa)/(xb-xa)}
function TP(P,T){var r=row(P),i=0;if(T<=r.T[0])return{h:r.hg,s:r.sg,T:r.T[0]};
 while(i<r.T.length-2&&T>r.T[i+1])i++;return{h:interp(r.h[i],r.h[i+1],T,r.T[i],r.T[i+1]),s:interp(r.s[i],r.s[i+1],T,r.T[i],r.T[i+1]),T:T}}
function isen(P,s){var r=row(P);if(s<=r.sg){var x=(s-r.sf)/(r.sg-r.sf);return{h:r.hf+x*(r.hg-r.hf),x:x,T:r.Ts}}
 var i=0;while(i<r.s.length-2&&s>r.s[i+1])i++;var T=interp(r.T[i],r.T[i+1],s,r.s[i],r.s[i+1]);return{h:interp(r.h[i],r.h[i+1],s,r.s[i],r.s[i+1]),x:null,T:T}}
function HP(P,h){var r=row(P);if(h<=r.hg){var x=(h-r.hf)/(r.hg-r.hf);return{s:r.sf+x*(r.sg-r.sf),x:x,T:r.Ts}}
 var i=0;while(i<r.h.length-2&&h>r.h[i+1])i++;return{s:interp(r.s[i],r.s[i+1],h,r.h[i],r.h[i+1]),x:null,T:interp(r.T[i],r.T[i+1],h,r.h[i],r.h[i+1])}}
/* ---- cycle ---- */
function cyc(Pb,Tb,Pc,et,rh,Pr){
 var o={pts:[],Pb:Pb,Pc:Pc,rh:rh,Pr:Pr,Tb:Tb};var c=row(Pc),n1=TP(Pb,Tb);var pts=o.pts;
 pts.push({n:'1',d:'Turbine inlet',P:Pb,T:Tb,h:n1.h,s:n1.s,x:null,note:'h and s from the superheated table at '+Pb+' MPa, '+Tb+' °C'});
 var wt=0,qr=0,hEnd,sEnd,xEnd;
 if(rh){var a=isen(Pr,n1.s),h2=n1.h-et*(n1.h-a.h),b=HP(Pr,h2);
  pts.push({n:'2s',d:'HP exit, ideal',P:Pr,T:a.T,h:a.h,s:n1.s,x:a.x,note:'s2s = s1, read at '+Pr+' MPa'});
  pts.push({n:'2',d:'HP exit, actual',P:Pr,T:b.T,h:h2,s:b.s,x:b.x,note:'h2 = h1 − η(h1 − h2s)'});
  var n3=TP(Pr,Tb);pts.push({n:'3',d:'After reheat',P:Pr,T:Tb,h:n3.h,s:n3.s,x:null,note:'superheated table at '+Pr+' MPa, '+Tb+' °C'});
  var d=isen(Pc,n3.s),h4=n3.h-et*(n3.h-d.h),e=HP(Pc,h4);
  pts.push({n:'4s',d:'LP exit, ideal',P:Pc,T:d.T,h:d.h,s:n3.s,x:d.x,note:'s4s = s3, read at '+Pc*1000+' kPa'});
  pts.push({n:'4',d:'Turbine exit, actual',P:Pc,T:e.T,h:h4,s:e.s,x:e.x,note:'h4 = h3 − η(h3 − h4s)'});
  wt=(n1.h-h2)+(n3.h-h4);qr=n3.h-h2;hEnd=h4;xEnd=e.x;o.hp=h2;o.h3=n3;o.x2=b;o.n3=n3;o.e=e;o.d=d;o.a=a;o.b=b;
 }else{var a2=isen(Pc,n1.s),h2b=n1.h-et*(n1.h-a2.h),b2=HP(Pc,h2b);
  pts.push({n:'2s',d:'Turbine exit, ideal',P:Pc,T:a2.T,h:a2.h,s:n1.s,x:a2.x,note:'s2s = s1, read at '+Pc*1000+' kPa'});
  pts.push({n:'2',d:'Turbine exit, actual',P:Pc,T:b2.T,h:h2b,s:b2.s,x:b2.x,note:'h2 = h1 − η(h1 − h2s)'});
  wt=n1.h-h2b;hEnd=h2b;xEnd=b2.x;o.a=a2;o.e=b2}
 var wp=c.vf*(Pb-Pc)*1000,h3=c.hf,hb=h3+wp;
 pts.push({n:rh?'5':'3',d:'Condenser exit',P:Pc,T:c.Ts,h:h3,s:c.sf,x:0,note:'saturated liquid at '+Pc*1000+' kPa'});
 pts.push({n:rh?'6':'4',d:'Pump exit',P:Pb,T:c.Ts,h:hb,s:c.sf,x:null,note:'h = hf + vf(Pb − Pc)'});
 var qin=(n1.h-hb)+qr;o.wt=wt;o.wp=wp;o.wn=wt-wp;o.qin=qin;o.eff=o.wn/qin;o.bwr=wp/wt;o.ssc=3600/o.wn;o.x=xEnd;o.hb=hb;o.n1=n1;o.c=c;o.hEnd=hEnd;o.xEndSup=xEnd===null;
 return o}
window.THERMO={cyc:cyc,row:row,TP:TP,isen:isen,HP:HP};})();
