/* מעבר בין הפתיחה לכלים: הפתיחה נשארת במקום ומתעמעמת, והחלק הבהיר עולה עליה */
(()=>{
const R=document.documentElement,P=document.querySelector('.flow'),O=P.querySelector('.open'),T=P.querySelector('.s-tools'),H=document.querySelector('.hdr'),
still=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:900px)'); /* בטלפון הפתיחה נעצרת, הנתונים נשארים רגע גלויים, ורק אז אזור הכלים עולה (המרווח ב-mobile.css) */
let on=false,q=0,h=0,hh=0;
const draw=()=>{q=0;if(!on)return;const top=T.getBoundingClientRect().top,a=Math.min(h,hh+O.offsetHeight),p=Math.max(0,Math.min(1,(a-top)/(a-hh)*1.1));
 O.style.setProperty('--dim',1-.7*p*p*(3-2*p));O.classList.toggle('gone',top<=hh)};
const size=()=>{on=R.dataset.v=='5'&&!still.matches;P.classList.toggle('flowon',on);h=innerHeight;hh=H.offsetHeight;
 if(!on){O.classList.remove('gone');O.style.removeProperty('--dim')}O.style.top=!on?'':phone.matches?`min(${hh}px,calc(100svh - ${O.offsetHeight}px))`:Math.min(hh,h-O.offsetHeight)+'px';draw()};
const tick=()=>{q=q||requestAnimationFrame(draw)};
addEventListener('scroll',tick,{passive:true});addEventListener('resize',size);new ResizeObserver(size).observe(O);still.addEventListener('change',size);phone.addEventListener('change',size);
new MutationObserver(size).observe(R,{attributeFilter:['data-v']});size();
})();
