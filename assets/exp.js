/* MSQF26, експериментална версия: избор на изложение (по изнесени лекции / тематично изложение), съдържание на текста по теми
   и “свий”/“развий” при изглед “по точки”. Не зависи от site.js. */
(()=>{'use strict';
const $$=(s,e=document)=>[...e.querySelectorAll(s)],B=document.body,id=x=>document.getElementById(x);
const LS={g(k){try{return localStorage.getItem('msqf26.'+k)}catch(_){return null}},s(k,v){try{localStorage.setItem('msqf26.'+k,v)}catch(_){}}};
const lec=B.dataset.lec,part=B.dataset.them,here=lec?'lec':part?'them':null,hs=()=>/^#(ch|part)-/.test(location.hash);
/* страницата на лекция е изложение по лекции, страницата на част – тематично; другаде важи последният избор */
let ex=here||(LS.g('expo')==='them'?'them':'lec');if(here)LS.s('expo',here);
function go(){if(!hs())return;const x=id(location.hash.slice(1));if(!x)return;if(x.tagName==='DETAILS')x.open=true;x.scrollIntoView()}
function apply(){B.classList.toggle('them',ex==='them');$$('[data-expo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.expo===ex)))}
function set(v){ex=v;LS.s('expo',v);apply()}
/* същото място в другото изложение: първият видим абзац (или формула), иначе разделът, в който сме */
function other(){const M=window.MSQF_TMAP;if(!M)return'index.html';
 const top=scrollY<220,c=[];
 if(!top){const b=document.querySelector('.bar').getBoundingClientRect().bottom+20,p=$$('main p[id],main .eq[id]').find(x=>x.offsetParent&&x.getBoundingClientRect().bottom>b);if(p)c.push(p.id);
  let s=null;$$('main section[id^="sec-"]').forEach(x=>{if(x.getBoundingClientRect().top<140)s=x});for(;s;s=s.parentElement.closest('section[id^="sec-"]'))c.push(s.id)}
 if(lec){const m=M[lec]||{};if(top){const f=$$('main section[id^="sec-"],main p[id]').map(x=>m[x.id]).find(Boolean);return f?'t'+f[0]+'.html':'index.html'}
  for(const k of c)if(m[k])return't'+m[k][0]+'.html#'+m[k][1];return'index.html'}
 const R={};for(const l in M)for(const k in M[l]){const v=M[l][k];if(String(v[0])===part&&!(v[1] in R))R[v[1]]=[l,k]}
 if(top){const f=$$('main section[id^="sec-"],main p[id]').map(x=>R[x.id]).find(Boolean);return f?f[0]+'.html':'index.html'}
 for(const k of c)if(R[k])return R[k][0]+'.html#'+R[k][1];return'index.html'}
/* изглед “по точки”: “свий” и “развий” за всички точки наведнъж */
const secs=()=>$$('main .s1,main .s2');
function bulk(){const s=secs(),n=s.filter(x=>x.classList.contains('open')).length;$$('[data-all="0"]').forEach(b=>b.disabled=!n);$$('[data-all="1"]').forEach(b=>b.disabled=n===s.length)}
function all(on){const c=secs().filter(x=>x.getBoundingClientRect().top<130).pop(),h=c&&c.querySelector('h2,h3'),y=h&&h.getBoundingClientRect().top;
 secs().forEach(x=>x.classList.toggle('open',on));if(h)scrollBy(0,h.getBoundingClientRect().top-Math.max(y,104));bulk();dispatchEvent(new Event('scroll'))}
document.addEventListener('click',e=>{setTimeout(bulk,0);const t=e.target.closest('[data-expo],[data-thx],[data-all]');if(!t)return;
 if(t.dataset.all!==undefined){all(t.dataset.all==='1');return}
 if(t.dataset.thx!==undefined){$$('details.thc').forEach(d=>d.open=t.dataset.thx==='1');return}
 if(t.dataset.expo===ex)return;
 if(here){const u=other();LS.s('expo',t.dataset.expo);location.href=u;return}
 set(t.dataset.expo);if(id('q'))location.reload()});
addEventListener('hashchange',()=>{if(hs()){if(!here&&ex!=='them')set('them');go()}});
if(!here&&hs()&&ex!=='them')set('them');else apply();go();bulk();addEventListener('hashchange',()=>setTimeout(bulk,60));
/* връщане от друга страница (кеш на браузъра): изложението е това на страницата */
addEventListener('pageshow',()=>{if(here&&LS.g('expo')!==here){LS.s('expo',here)}else if(!here){const v=LS.g('expo')==='them'?'them':'lec';if(v!==ex){ex=v;apply()}}});
})();
