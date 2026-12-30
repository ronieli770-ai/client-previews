/* המעבר לטופס: "נעים להכיר" מתרומם ופינותיו מתעגלות, והטופס עולה מעט למקומו מתחתיו */
(()=>{
const D=document.documentElement,V=document.querySelector('.rv'),M=V.querySelector('.me'),S=V.querySelector('.st'),H=document.querySelector('.hdr'),still=matchMedia('(prefers-reduced-motion:reduce)');
let q=0,on=false;
const draw=()=>{q=0;const h=innerHeight,b=M.getBoundingClientRect().bottom,p=Math.max(0,Math.min(1,1-b/h)),hh=H.offsetHeight;
 if(on){M.style.setProperty('--cr',Math.min(1,p/.12)*(D.clientWidth>900?56:36)+'px');S.style.setProperty('--up',(70*(1-p)*(1-p)).toFixed(1)+'px')}
 D.toggleAttribute('data-hs',b<=hh+(on?parseFloat(M.style.getPropertyValue('--cr'))||2:2)&&S.getBoundingClientRect().bottom>hh)};
const size=()=>{on=!still.matches;V.classList.toggle('rv-on',on);if(!on)S.style.removeProperty('--up'),M.style.removeProperty('--cr');draw()};
const tick=()=>{q=q||requestAnimationFrame(draw)};
/* קישור לטופס, או מעבר אליו במקלדת, קודם מרים את הווילון */
const open=()=>scrollTo({top:M.getBoundingClientRect().bottom+scrollY});
const hash=()=>{if(on&&location.hash=='#ask')setTimeout(open,80)};
addEventListener('hashchange',hash);addEventListener('load',()=>{hash();setTimeout(hash,900)});
document.addEventListener('click',e=>{const a=e.target.closest('a[href$="#ask"]');if(a&&on&&a.pathname==location.pathname)setTimeout(open)});
S.addEventListener('focusin',()=>{if(on&&M.getBoundingClientRect().bottom>H.offsetHeight+40)open()});
addEventListener('scroll',tick,{passive:true});addEventListener('resize',size);still.addEventListener('change',size);new ResizeObserver(tick).observe(M);size();
})();
