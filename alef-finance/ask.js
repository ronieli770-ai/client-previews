/* המעבר לטופס: הסקשן הכהה "נעים להכיר" נפתח דרך נורה בהירה שיוצאת מהפינה וגדלה באלכסון עד שהיא ממלאת את המסך. אחר כך הכותרת והטופס נכנסים */
(()=>{
const D=document.documentElement,V=document.querySelector('.rv'),M=V.querySelector('.me'),S=V.querySelector('.st'),H=document.querySelector('.hdr'),F=document.querySelector('main+footer'),still=matchMedia('(prefers-reduced-motion:reduce)');
const at=(v,a,b)=>Math.max(0,Math.min(1,(v-a)/(b-a)));
let track=Bulb.load();
/* המסגרת הוורודה יושבת בתוך הסקשן הכהה, מסביב לחור */
const NS='http://www.w3.org/2000/svg',R=document.createElementNS(NS,'svg'),RP=document.createElementNS(NS,'path');R.setAttribute('class','rim');R.setAttribute('aria-hidden','true');R.append(RP);M.append(R);
let q=0,was,on=false,start=0,len2=1;
const draw=()=>{q=0;const hh=H.offsetHeight,vb=V.getBoundingClientRect();
 if(!on){const t=S.getBoundingClientRect();D.toggleAttribute('data-hs',t.top<=hh&&t.bottom>hh);return}
 const w=D.clientWidth,h=innerHeight,u=(-vb.top-start)/len2,a=at(u,0,.66),done=a>=1;
 /* הפוטר כבר מונח מתחת לטופס מהרגע שהנורה נפתחת, ולא עולה בסוף */
 F.classList.toggle('ft-in',a>0);
 M.style.visibility=done?'hidden':'';S.classList.toggle('wait',u<.8);
 S.style.setProperty('--tx',at(u,.63,.77).toFixed(3));S.style.setProperty('--fm',at(u,.71,.9).toFixed(3));
 /* חור בצורת נורה בתוך הסקשן הכהה, ודרכו רואים את הרקע הבהיר של הטופס */
 /* המסלול עצמו נערך בעורך bulb-edit.html ונשמר ב-bulb.js */
 if(a>0&&!done){const b=M.getBoundingClientRect();const p=Bulb.pose(track[w>900?'d':'m'],a,w,h),d=Bulb.draw(p,w,h,b.left,b.top);M.style.clipPath=`path(evenodd,"M0 0H${b.width}V${b.height}H0Z${d}")`;RP.setAttribute('d',d);RP.setAttribute('stroke-width',Bulb.line(p,w,h).toFixed(1))}
 else{M.style.clipPath='';RP.setAttribute('d','')}
 /* ההדר דוגם את צבע הרקע בגלילה, אז בודקים שוב אחרי שהנורה מילאה את המסך */
 if(done!==was){was=done;requestAnimationFrame(()=>dispatchEvent(new Event('scroll')))}
 D.toggleAttribute('data-hs',a>.01&&vb.bottom>hh)};
const size=()=>{on=!still.matches;V.classList.toggle('rv-on',on);M.style.setProperty('--mt',Math.min(0,innerHeight-M.offsetHeight)+'px');
 const lap=-parseFloat(getComputedStyle(S).marginTop)||0;start=M.offsetHeight-lap;len2=Math.max(1,V.offsetHeight-start-S.offsetHeight);
 F.style.setProperty('--fb',`${S.offsetHeight+F.offsetHeight}px`);if(!on){F.classList.remove('ft-in');RP.setAttribute('d','');M.style.clipPath=M.style.visibility='';S.classList.remove('wait');S.style.removeProperty('--tx');S.style.removeProperty('--fm')}draw()};
/* קישור לטופס, או מעבר אליו במקלדת, מגיע לסוף המעבר */
window.askGlide=true;const open=()=>{const y=on?V.getBoundingClientRect().top+scrollY+start+len2:S.getBoundingClientRect().top+scrollY;window.glide?glide(y):scrollTo({top:y})},hash=()=>{if(location.hash=='#ask')setTimeout(open,80)};
addEventListener('hashchange',hash);addEventListener('load',()=>{hash();setTimeout(hash,900)});
document.addEventListener('click',e=>{const a=e.target.closest('a[href$="#ask"]');if(a&&a.pathname==location.pathname)setTimeout(open)});
S.addEventListener('focusin',()=>{if(on&&(-V.getBoundingClientRect().top-start)/len2<.94)open()});
addEventListener('storage',e=>{if(e.key==Bulb.KEY){track=Bulb.load();draw()}});addEventListener('scroll',()=>{q=q||requestAnimationFrame(draw)},{passive:true});addEventListener('resize',size);still.addEventListener('change',size);const o=new ResizeObserver(size);o.observe(M);o.observe(S);o.observe(F);size();
})();
