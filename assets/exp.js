/* MSQF26: избор на изложение (по изнесени лекции / по теми). Ползва мястото на екрана от site.js. */
(()=>{'use strict';
const $$=(s,e=document)=>[...e.querySelectorAll(s)],B=document.body,id=x=>document.getElementById(x),M=window.MSQF;
const LS={g(k){try{return localStorage.getItem('msqf26.'+k)}catch(_){return null}},s(k,v){try{localStorage.setItem('msqf26.'+k,v)}catch(_){}}};
const lec=B.dataset.lec,part=B.dataset.them,here=lec?'lec':part?'them':null;
/* страницата на лекция е изложение по лекции, страницата на част – по теми; другаде важи последният избор */
let ex=here||(LS.g('expo')==='them'?'them':'lec');if(here)LS.s('expo',here);
function apply(){B.classList.toggle('them',ex==='them');$$('[data-expo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.expo===ex)));M.points();M.where();M.near()}
function set(v){ex=v;LS.s('expo',v);apply()}
/* същото място в другото изложение: блокът под лентата (абзац или формула), иначе разделът, в който сме -> [страница, място]; от началото и от съдържанието – началото на другия списък */
function other(o=M.spot()){const T=window.MSQF_TMAP,home=['index'],p=o.p,n=(/^t(\d+)$/.exec(p||'')||[])[1];if(!T||!p)return home;const c=[],x=M.el(p,o.i);
 let F;if(n){const R={};for(const l in T)for(const k in T[l]){const v=T[l][k];if(String(v[0])===n&&!(v[1] in R))R[v[1]]=[l,k]}F=k=>R[k]}else{const m=T[p]||{};F=k=>m[k]&&['t'+m[k][0],m[k][1]]}
 if(x&&!x.matches('.s0')){for(let e=x;e;e=e.parentElement&&e.parentElement.closest('section[id]'))c.push([M.ref(e).i,e===x?o:{d:4}])}
 for(const[k,q]of c){const f=F(k);if(f)return[f[0],{...q,p:f[0],i:f[1],r:1}]}
 const b=M.box(p),f=M.rows(M.MN()).filter(r=>r[0]===p).map(r=>F(r[1])).find(Boolean);return b&&f?[f[0],{p:f[0],i:f[1],d:4,h:1,r:1}]:home}
/* отвореното меню за търсене се отваря и в другото изложение, със същата дума */
function go(v){const[p,o]=other(),s=M.sps(1),a=o||s.sp?{...(o||{y:0}),...s}:null;LS.s('expo',v);const ok=a&&M.pass(p,a);location.href=p+'.html'+(o&&!ok?'#'+o.i:'')}
const hd=()=>{const o=M.spot();return o.p?o:null};
document.addEventListener('click',e=>{const t=e.target.closest('[data-expo]');if(!t)return;M.shut();const v=t.dataset.expo;if(v===ex)return;
 if(here||hd()){go(v);return}
 const a=id('tf')&&M.spot();set(v);M.again();if(id('q')){location.reload();return}if(a){M.put(a);return}   // понятия: остава същото понятие
 const m=$$('main').find(x=>x.offsetParent),d=m?m.getBoundingClientRect().top-M.line():0;if(d<0)scrollBy(0,d-6)});
apply();
/* връщане от друга страница (кеш на браузъра): изложението е това на страницата */
addEventListener('pageshow',()=>{if(here&&LS.g('expo')!==here){LS.s('expo',here)}else if(!here){const v=LS.g('expo')==='them'?'them':'lec';if(v!==ex){ex=v;apply();M.again()}}});
})();
