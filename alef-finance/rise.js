/* נתוני ההירו: הספרות מתגלגלות כלפי מעלה מתוך מסכה רכה, נתון אחרי נתון. בסוף חוזר הטקסט המקורי */
(()=>{
const b=document.querySelector('.strip .board');if(!b||matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
const E=(c,t)=>{const e=document.createElement('span');e.className=c;if(t!=null)e.textContent=t;return e},A=[...b.children];
A.forEach((a,i)=>{const v=a.querySelector('bdi'),raw=v.textContent;let j=0;a.style.setProperty('--i',i);
 const w=E('rl-w');w.setAttribute('aria-hidden','true');
 [...raw.replace(/[\u200e\u200f]/g,'')].forEach(c=>{const s=E('rl');s.style.setProperty('--j',j++);
  if(/\d/.test(c)){s.append(E('rl-g',c));const k=E('rl-c'),n=5+j;for(let q=n;q>=0;q--)k.append(E('',(+c-q+100)%10));k.style.setProperty('--n',n);s.append(k)}else{s.classList.add('rl-x');s.append(E('',c))}
  w.append(s)});
 v.setAttribute('aria-label',raw);v.textContent='';v.append(w);
 a._done=()=>{v.textContent=raw;v.removeAttribute('aria-label')}});
b.classList.add('rl-wait');
const go=a=>{o.unobserve(a);if(a.classList.contains('rl-on'))return;a.classList.add('rl-on');setTimeout(()=>{a._done();a.classList.add('rl-end')},2900+A.indexOf(a)*110)};
/* בטלפון הנתונים בשורה שמחליקים: כולם מתחילים יחד, כדי שלא יופיעו ריקים בהחלקה */
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)(b.scrollWidth>b.clientWidth+1?A:[e.target]).forEach(go)}),{threshold:.35});
A.forEach(a=>o.observe(a));
})();
