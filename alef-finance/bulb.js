/* הנורה של המעבר לטופס: הצורה, והמסלול שלה דרך שלוש תחנות (התחלה, אמצע, סוף). משמש את ask.js ואת העורך bulb-edit.html
   x,y = מרכז הראש ביחס למסך, s = רדיוס הראש ביחס לאלכסון המסך, r = זווית במעלות. d = מחשב, m = טלפון וטאבלט
   pin = רק גדילה: הפינה השמאלית התחתונה היא נקודת העיגון, והמיקום היחסי אליה לא משתנה */
window.Bulb=(()=>{
const KEY='alef-bulb-path',base={d:{pin:false,mid:true,p:[{x:.0267,y:.9288,s:.0363,r:16},{x:.1072,y:.6734,s:.264,r:17},{x:.49,y:.51,s:.55,r:17}]},m:{pin:true,mid:true,p:[{x:.0612,y:.9385,s:.05,r:24.7},{x:.2665,y:.7326,s:.2574,r:24.7},{x:.49,y:.51,s:.55,r:25}]}};
const path=(cx,cy,k,t)=>{const c=Math.cos(t)*k,n=Math.sin(t)*k,g=(t*180/Math.PI).toFixed(2),p=(x,y)=>(cx+(x-100)*c-(y-96)*n).toFixed(1)+' '+(cy+(x-100)*n+(y-96)*c).toFixed(1),r=v=>(v*k).toFixed(1),bar=(x,y,w)=>`M${p(x+6,y)}L${p(x+w-6,y)}A${r(6)} ${r(6)} 0 0 1 ${p(x+w-6,y+12)}L${p(x+6,y+12)}A${r(6)} ${r(6)} 0 0 1 ${p(x+6,y)}Z`;
 return`M${p(100,4)}A${r(92)} ${r(92)} 0 0 1 ${p(159.1,166.5)}C${p(146,177.5)} ${p(140,192)} ${p(140,206)}Q${p(140,214)} ${p(132,214)}L${p(68,214)}Q${p(60,214)} ${p(60,206)}C${p(60,192)} ${p(54,177.5)} ${p(40.9,166.5)}A${r(92)} ${r(92)} 0 0 1 ${p(100,4)}Z`+bar(62,222,76)+bar(68,241,64)+`M${p(82,260)}L${p(118,260)}A${r(18)} ${r(14)} ${g} 0 1 ${p(82,260)}Z`};
const copy=o=>JSON.parse(JSON.stringify(o)),good=o=>o&&['d','m'].every(k=>o[k]&&o[k].p&&o[k].p.length==3&&o[k].p.every(q=>['x','y','s','r'].every(z=>Number.isFinite(q[z]))));
const load=()=>{try{const o=JSON.parse(localStorage.getItem(KEY));if(good(o)){if(o.d.pin===undefined)o.d.pin=false;if(o.m.pin===undefined)o.m=copy(base.m);return o}}catch(e){}return copy(base)},save=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
/* עקומה חלקה דרך שלוש הנקודות, בלי לחרוג מהן */
const mix=(a,b,c,t)=>{const u=b-a,v=c-b,m=u*v>0?2*u*v/(u+v):0,h=(p,q,x,y,z)=>{const z2=z*z,z3=z2*z;return p*(2*z3-3*z2+1)+x*(z3-2*z2+z)+q*(3*z2-2*z3)+y*(z3-z2)};return t<.5?h(a,b,u,m,t*2):h(b,c,m,v,t*2-1)};
const REF={d:[1440,900],m:[390,844]},memo={},pen=document.createElement('canvas').getContext('2d');
const covers=(d,w,h)=>{const p=new Path2D(d);for(let i=0;i<=20;i++)for(const q of[[i/20*w,0],[i/20*w,h],[0,i/20*h],[w,i/20*h]])if(!pen.isPointInPath(p,...q))return false;return true};
/* הגודל שבו נורה שגדלה מהפינה מכסה את כל המסך */
const full=(f,w,h,key)=>{if(memo.key==key)return memo.s;let lo=.2,hi=6;for(let i=0;i<14;i++){const m=(lo+hi)/2;covers(draw(f(m),w,h),w,h)?hi=m:lo=m}memo.key=key;return memo.s=hi*1.03};
const pose=(set,t,w,h)=>{const[a,b,c]=set.p;
 if(set.pin){const[W,H]=REF[w>900?'d':'m'],g=Math.hypot(w,h),R=a.s*Math.hypot(W,H),dx=a.x*W/R,dy=(1-a.y)*H/R,f=s=>({x:dx*s*g/w,y:1-dy*s*g/h,s,r:a.r}),e=full(f,w,h,[w,h,dx,dy,a.r].join());return f(a.s*(e/a.s)**t)}
 const f=(k,on=v=>v,off=v=>v)=>off(set.mid?mix(on(a[k]),on(b[k]),on(c[k]),t):on(a[k])+(on(c[k])-on(a[k]))*t);return{x:f('x'),y:f('y'),s:f('s',Math.log,Math.exp),r:f('r')}};
const draw=(q,w,h,ox=0,oy=0)=>path(q.x*w-ox,q.y*h-oy,q.s*Math.hypot(w,h)/92,q.r*Math.PI/180);
/* עובי המסגרת הוורודה: גדל עם הנורה. חצי מהקו מוסתר מאחורי המילוי, לכן כפול */
const line=(q,w,h)=>2*Math.max(4,Math.min(w>900?14:10,q.s*Math.hypot(w,h)*.05));
return{line,covers,KEY,load,save,pose,draw,reset:()=>copy(base)}})();
