/* פוטר בטלפון: כל נושא נפתח ונסגר בלחיצה. בלי הסקריפט כל הקישורים פתוחים */
document.querySelectorAll('.ft-t').forEach((c,i)=>{
const u=c.querySelector('ul'),b=document.createElement('button');u.id='ft-'+i;b.type='button';b.className='ft-x';
b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',u.id);b.setAttribute('aria-label','הקישורים של '+c.querySelector('strong').textContent.trim());
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
c.querySelector('strong').after(b);c.classList.add('ft-js');b.onclick=()=>b.setAttribute('aria-expanded',c.classList.toggle('ft-on'))});
