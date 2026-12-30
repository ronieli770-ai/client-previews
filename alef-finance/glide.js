/* גלילה רכה לכל העמוד: Lenis בהגדרה שרוני אישרה (0.08). קישורים פנימיים נוסעים עם האצה והאטה. בטלפון נשארת הגלילה הטבעית */
(()=>{
if(!window.Lenis||matchMedia('(prefers-reduced-motion:reduce)').matches||!matchMedia('(pointer:fine)').matches)return;
document.documentElement.style.scrollBehavior='auto';
const l=window.lenis=new Lenis({lerp:.08,allowNestedScroll:true}),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const raf=t=>{l.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
const glide=window.glide=(y,done)=>l.scrollTo(y,{duration:Math.min(2.6,1.1+Math.abs(y-scrollY)/5000),easing:ease,onComplete:()=>{done&&done();if(window.askDone){window.askDone();window.askDone=null}}});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.classList.contains('skip'))return;
 const x=document.getElementById(decodeURIComponent(a.hash.slice(1)));if(!x)return;e.preventDefault();
 const done=()=>{x.hasAttribute('tabindex')||x.setAttribute('tabindex','-1');x.focus({preventScroll:true})};
 /* לטופס יש מעבר משלו: ask.js יודע לאן להגיע וקורא ל-glide */
 if(x.id=='ask'&&window.askGlide)window.askDone=done;else glide(x.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(x).scrollMarginTop)||0),done);
 history.pushState(null,'',a.hash)});
})();
