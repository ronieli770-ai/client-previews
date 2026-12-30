/* בחירת נושא בטופס: רשימה בשפת האתר. שדה הבחירה המקורי נשאר מוסתר ושולח את הערך */
(()=>{
const S=document.getElementById('ld-topic');if(!S)return;
const L=document.querySelector('label[for="ld-topic"]'),I=window.topicIcons||{},E=(t,c,a)=>{const e=document.createElement(t);if(c)e.className=c;for(const k in a||{})e.setAttribute(k,a[k]);return e};
const none=new Option('','',true,true);S.prepend(none);S.value='';
const W=E('div','topic-pick'),B=E('button','sel-b',{type:'button',role:'combobox','aria-haspopup':'listbox','aria-expanded':'false','aria-controls':'sel-l','aria-labelledby':'sel-n sel-v',id:'sel-b'}),V=E('span','sel-v',{id:'sel-v'}),
U=E('div','sel-l',{id:'sel-l',role:'listbox','aria-labelledby':'sel-n'});
L.id='sel-n';B.append(V);B.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>');
const O=[...S.options].slice(1).map((o,i)=>{const e=E('div','sel-o',{role:'option',id:'sel-o'+i,'aria-selected':'false'}),t=E('span');t.textContent=o.text;e.insertAdjacentHTML('beforeend','<i aria-hidden="true">'+(I[o.text]||'')+'</i>');e.append(t);U.append(e);return e});
S.before(W);W.append(B,U,S);S.classList.add('sel-n');S.tabIndex=-1;S.setAttribute('aria-hidden','true');
let at=-1,open=false,buf='',bt=0;
const act=i=>{at=i;O.forEach((o,j)=>o.classList.toggle('at',j==i));i<0?B.removeAttribute('aria-activedescendant'):(B.setAttribute('aria-activedescendant','sel-o'+i),open&&O[i].scrollIntoView({block:'nearest'}))};
const sync=()=>{const i=S.selectedIndex-1;V.textContent=i<0?'בחרו נושא':S.options[i+1].text;W.classList.toggle('has',i>=0);O.forEach((o,j)=>o.setAttribute('aria-selected',j==i))};
const show=v=>{if(v==open)return;open=v;W.classList.toggle('picking',v);B.setAttribute('aria-expanded',v);act(v?Math.max(0,S.selectedIndex-1):-1);
 if(v){const r=U.getBoundingClientRect(),d=r.bottom+16-innerHeight;if(d>0)scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}};
const pick=i=>{S.selectedIndex=i+1;S.dispatchEvent(new Event('change',{bubbles:true}));show(false);B.focus()};
const cols=()=>getComputedStyle(U).gridTemplateColumns.split(' ').length;
B.onclick=()=>show(!open);L.onclick=e=>{e.preventDefault();B.focus()};
O.forEach((o,i)=>{o.onpointermove=()=>at!=i&&act(i);o.onclick=()=>pick(i)});U.onmousedown=e=>e.preventDefault();
B.onkeydown=e=>{const k=e.key,n=O.length,go=i=>{e.preventDefault();open?act(Math.max(0,Math.min(n-1,i))):show(true)};
 if(k=='ArrowDown')go(at+cols());else if(k=='ArrowUp')go(at-cols());else if(k=='ArrowLeft'&&open)go(at+1);else if(k=='ArrowRight'&&open)go(at-1);
 else if(k=='Home'&&open)go(0);else if(k=='End'&&open)go(n-1);else if((k=='Enter'||k==' ')&&open&&!buf){e.preventDefault();pick(at)}else if(k=='Escape'&&open){e.preventDefault();show(false)}
 else if(k.length==1&&k!=' '&&!e.metaKey&&!e.ctrlKey){clearTimeout(bt);buf+=k;bt=setTimeout(()=>buf='',500);const i=O.findIndex(o=>o.textContent.trim().startsWith(buf));if(i>=0){show(true);act(i)}}};
B.onblur=()=>show(false);S.addEventListener('change',sync);S.form.addEventListener('reset',()=>setTimeout(()=>{S.value='';sync()}));sync();
})();
