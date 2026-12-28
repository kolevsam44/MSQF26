/* MSQF26, експериментална версия: избор на изложение (по изнесени лекции / по теми). Ползва мястото на екрана от site.js. */
(()=>{'use strict';
const $$=(s,e=document)=>[...e.querySelectorAll(s)],B=document.body,id=x=>document.getElementById(x),M=window.MSQF;
const LS={g(k){try{return localStorage.getItem('msqf26.'+k)}catch(_){return null}},s(k,v){try{localStorage.setItem('msqf26.'+k,v)}catch(_){}}};
const lec=B.dataset.lec,part=B.dataset.them,here=lec?'lec':part?'them':null,hs=()=>/^#(ch|part)-/.test(location.hash);
/* страницата на лекция е изложение по лекции, страницата на част – по теми; другаде важи последният избор */
let ex=here||(LS.g('expo')==='them'?'them':'lec');if(here)LS.s('expo',here);
function apply(){B.classList.toggle('them',ex==='them');$$('[data-expo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.expo===ex)));M.points();M.where()}
function set(v){ex=v;LS.s('expo',v);apply()}
/* същото място в другото изложение: блокът под лентата (абзац или формула), иначе разделът, в който сме -> [страница, място] */
function other(o=M.spot()){const T=window.MSQF_TMAP,home=['index'];if(!T)return home;const c=[],top=o.y!==undefined;
 if(!top){const x=id(o.i);if(x)for(let e=x;e;e=e.parentElement&&e.parentElement.closest('section[id^="sec-"]'))c.push([e.id,e===x?o:{d:4}])}
 let F;if(lec){const m=T[lec]||{};F=k=>m[k]&&['t'+m[k][0],m[k][1]]}
 else{const R={};for(const l in T)for(const k in T[l]){const v=T[l][k];if(String(v[0])===part&&!(v[1] in R))R[v[1]]=[l,k]}F=k=>R[k]}
 if(top){const f=$$('main section[id^="sec-"],main p[id]').map(x=>F(x.id)).find(Boolean);return f?[f[0]]:home}
 for(const[k,p]of c){const f=F(k);if(f)return[f[0],{...p,i:f[1]}]}return home}
function go(v,w){const[p,o]=other(w);LS.s('expo',v);const ok=o&&M.pass(p,o);location.href=p+'.html'+(o&&!ok?'#'+o.i:'')}
document.addEventListener('click',e=>{const t=e.target.closest('[data-expo]');if(!t)return;M.shut();const v=t.dataset.expo;if(v===ex)return;
 if(here){go(v);return}
 const a=id('tf')&&M.spot();set(v);if(id('q')){location.reload();return}if(a){M.put(a);return}   // понятия: остава същото понятие
 const m=$$('main').find(x=>x.offsetParent),d=m?m.getBoundingClientRect().top-M.line():0;if(d<0)scrollBy(0,d-6)});
addEventListener('hashchange',()=>{if(hs()&&!here&&ex!=='them'){set('them');M.hold({i:location.hash.slice(1),d:4})}});
if(!here&&hs()&&ex!=='them')set('them');else apply();
/* връщане от друга страница (кеш на браузъра): изложението е това на страницата */
/* ако изложението е сменено в търсенето, то след скриването му се отваря същото място в избраното изложение */
const want=()=>{try{const v=sessionStorage.getItem('msqf26.sx');sessionStorage.removeItem('msqf26.sx');return v}catch(_){return null}};
addEventListener('pageshow',e=>{const w=want();if(here&&w&&w!==here){go(w,e.persisted?undefined:M.at||undefined);return}
 if(here&&LS.g('expo')!==here){LS.s('expo',here)}else if(!here){const v=LS.g('expo')==='them'?'them':'lec';if(v!==ex){ex=v;apply()}}});
})();
