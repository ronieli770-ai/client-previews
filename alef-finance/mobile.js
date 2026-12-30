/* טלפון: מחשבון עם שדות לפני התוצאה, "לקרוא עוד" בנעים להכיר, ושורות החלקה שנגישות במקלדת */
(()=>{
const q=matchMedia('(max-width:900px)'),c=document.querySelector('.rcx'),n=c.querySelector('.rcx-n'),f=c.querySelector('.rcx-b'),v=c.querySelector('.rcx-v');
const t=document.querySelector('.me .tx2'),p=t.querySelectorAll('p'),b=document.createElement('button'),rows=document.querySelectorAll('main .grid3,main .s-learn .links.three');
b.type='button';b.className='more-t';b.textContent='לקרוא עוד';b.setAttribute('aria-expanded','false');
/* הטקסט נפתח במקום, והפסקה הראשונה לא זזה */
b.onclick=()=>{const M=t.closest('.me'),y=M.getBoundingClientRect().top;t.classList.remove('short');b.remove();p[1].tabIndex=-1;p[1].focus({preventScroll:true});scrollTo({top:M.parentNode.getBoundingClientRect().top+scrollY-y,behavior:'instant'})};
const set=()=>{const m=q.matches;
 m?n.insertBefore(f,v):n.after(f);
 if(m&&p.length>1&&!b.dataset.on){b.dataset.on=1;t.classList.add('short');p[0].after(b)}
 b.hidden=!m;
 rows.forEach(r=>{if(m){r.tabIndex=0;r.setAttribute('role','group');r.setAttribute('aria-label',r.closest('section').querySelector('h2').textContent)}else['tabindex','role','aria-label'].forEach(a=>r.removeAttribute(a))})};
q.addEventListener('change',set);set();
})();
