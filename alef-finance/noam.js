(()=>{
const s=document.querySelector('section.me'),p=s&&s.querySelector('.me-p');if(!p)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,B=[...p.querySelectorAll('.npi')];
const shut=x=>B.forEach(b=>b!==x&&b.setAttribute('aria-expanded','false'));
B.forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();shut(b);b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')}));
document.addEventListener('click',()=>shut());
document.addEventListener('keydown',e=>e.key==='Escape'&&shut());
if(calm)return;
p.classList.add('wait');
const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();p.classList.add('pop');p.classList.remove('wait')},{threshold:.45});
o.observe(p);
if(!matchMedia('(hover:hover)').matches)return;
let t=0;
s.addEventListener('pointermove',e=>{if(t)return;t=requestAnimationFrame(()=>{t=0;const r=s.getBoundingClientRect();p.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));p.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))})});
s.addEventListener('pointerleave',()=>{p.style.setProperty('--mx',0);p.style.setProperty('--my',0)});
})();
