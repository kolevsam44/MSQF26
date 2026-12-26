/* MSQF26, експериментална версия: избор на изложение (по изнесени лекции / тематично) и нишка по плана. Не зависи от site.js. */
(()=>{'use strict';
const $$=(s,e=document)=>[...e.querySelectorAll(s)],B=document.body,id=x=>document.getElementById(x);
const LS={g(k){try{return localStorage.getItem('msqf26.'+k)}catch(_){return null}},s(k,v){try{localStorage.setItem('msqf26.'+k,v)}catch(_){}}};
const hs=()=>/^#(ch|part)-/.test(location.hash),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let ex=LS.g('expo')==='them'?'them':'lec',made=false;
function go(){if(!hs())return;const x=id(location.hash.slice(1));if(!x)return;if(x.tagName==='DETAILS')x.open=true;x.scrollIntoView()}
function apply(){B.classList.toggle('them',ex==='them');$$('[data-expo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.expo===ex)));if(ex==='them')thread()}
function set(v){ex=v;LS.s('expo',v);apply()}
/* нишката: след всеки раздел – главата от плана и съседните раздели по плана */
function thread(){const D=window.MSQF_THR,lec=B.dataset.lec;if(made||!D||!lec)return;made=true;
 const T=D.T,U=D.u,toc=$$('#toc a[href^="#"]').map(a=>decodeURIComponent(a.getAttribute('href').slice(1))),cnt={},pos={};
 U.forEach(u=>{cnt[u[2]]=(cnt[u[2]]||0)+1;pos[u[0]+'#'+u[1]]=cnt[u[2]]});
 const hr=u=>(u[0]===lec?'':u[0]+'.html')+'#'+u[1];
 U.forEach((u,k)=>{if(u[0]!==lec)return;const e=id(u[1]);if(!e)return;
  const n=document.createElement('nav');n.className='thr';n.setAttribute('aria-label',T.thr);
  n.innerHTML=`<p class="c">${T.thr} · <a href="index.html#ch-${u[2]}">${T.chap}${u[2]}. ${esc(D.ch[u[2]-1])}</a> (${pos[u[0]+'#'+u[1]]}${T.of}${cnt[u[2]]})</p>`+(U[k+1]?`<a class="nx" href="${hr(U[k+1])}"><small>${T.next}</small><b>${U[k+1][3]}</b> ${U[k+1][4]}</a>`:`<span class="nx">${esc(T.end)}</span>`)+(U[k-1]?`<a class="pv" href="${hr(U[k-1])}">${T.prev}: ${U[k-1][3]} ${U[k-1][4]}</a>`:'');
  if(e.tagName==='SECTION'){const c=$$('section[id]',e).find(x=>toc.includes(x.id));c?c.before(n):e.append(n)}
  else{const j=toc.indexOf(u[1]),x=j>=0&&toc[j+1]&&id(toc[j+1]);if(!x)return;(x.tagName==='SECTION'?x:x.closest('p,li,div')||x).before(n)}})}
/* изглед “по точки”: “свий” и “развий” за всички точки наведнъж */
const secs=()=>$$('main .s1,main .s2');
function bulk(){const s=secs(),n=s.filter(x=>x.classList.contains('open')).length;$$('[data-all="0"]').forEach(b=>b.disabled=!n);$$('[data-all="1"]').forEach(b=>b.disabled=n===s.length)}
function all(on){const c=secs().filter(x=>x.getBoundingClientRect().top<130).pop(),h=c&&c.querySelector('h2,h3'),y=h&&h.getBoundingClientRect().top;
 secs().forEach(x=>x.classList.toggle('open',on));if(h)scrollBy(0,h.getBoundingClientRect().top-Math.max(y,104));bulk();dispatchEvent(new Event('scroll'))}
document.addEventListener('click',e=>{setTimeout(bulk,0);const t=e.target.closest('[data-expo],[data-thx],[data-all]');if(!t)return;
 if(t.dataset.all!==undefined){all(t.dataset.all==='1');return}
 if(t.dataset.thx!==undefined){$$('details.thc').forEach(d=>d.open=t.dataset.thx==='1');return}
 if(t.dataset.expo===ex)return;
 const a=B.dataset.lec&&$$('main p[id],main .eq[id]').find(x=>x.offsetParent&&x.getBoundingClientRect().bottom>72),y=a&&a.getBoundingClientRect().top;
 set(t.dataset.expo);if(a&&a.offsetParent)scrollBy(0,a.getBoundingClientRect().top-y)});
addEventListener('hashchange',()=>{if(hs()){if(ex!=='them')set('them');go()}});
if(hs()&&ex!=='them')set('them');else apply();go();bulk();addEventListener('hashchange',()=>setTimeout(bulk,60));
})();
