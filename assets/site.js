/* MSQF26, експериментален строеж (основният ползва site.js): менюта, съдържание, режими, формули, бележки, търсене. Работи и при локално отваряне. */
(()=>{'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],R=document.documentElement,B=document.body;
const mem=S=>({g(k){try{return window[S].getItem('msqf26.'+k)}catch(_){return null}},s(k,v){try{window[S].setItem('msqf26.'+k,v);return true}catch(_){return false}},d(k){try{window[S].removeItem('msqf26.'+k)}catch(_){}}}),LS=mem('localStorage'),SS=mem('sessionStorage');
/* страницата: лекция (l07), част от текста по теми (t4), index, search, terms – еднакво на двата езика; ROOT – папката на сайта */
const BAR=$('.bar'),PAGE=B.dataset.lec||(B.dataset.them?'t'+B.dataset.them:B.dataset.page||''),ROOT=new URL('..',document.currentScript.src).href;
/* ---- надписи ---- */
const EN=R.lang==='en',T=EN?{start:'beginning',open:'Expand',shut:'Collapse',same:' (the same places as in the other language)',close:'Close',left:'left',right:'right',scroll:'Scroll the formula',hint:'The search is in the text of all lectures. One can also search by a part of a word.',hintT:'The search is in the thematic text. One can also search by a part of a word.',two:'Enter at least two characters.',found:'Places found: ',first:' (the first 150 are shown)',none:'No places found.',author:'Author: ',ph:'Word or phrase',hs:'Hide the search',clr:'Clear',wait:'Loading…',err:'The search text could not be loaded. Check the connection and try again.'}:{start:'начало',open:'Развий',shut:'Свий',same:' (същите места като на другия език)',close:'Затвори',left:'наляво',right:'надясно',scroll:'Превъртане на формулата',hint:'Търсенето е в текста на всички лекции. Може да се търси и по част от дума.',hintT:'Търсенето е в текста по теми. Може да се търси и по част от дума.',two:'Въведете поне два знака.',found:'Намерени места: ',first:' (показани са първите 150)',none:'Няма намерени места.',author:'Автор: ',ph:'Дума или израз',hs:'Скрий търсенето',clr:'Изчисти',wait:'Зарежда се…',err:'Текстът за търсене не се зареди. Проверете връзката и опитайте отново.'};
/* ---- изглед ---- */
const st={theme:LS.g('theme')||'auto',fs:+(LS.g('fs')||17),mode:LS.g('mode')||'full',ed:!EN&&LS.g('ed')==='1'};   /* на английски няма редакторски бележки и ключ за тях */
const mq=matchMedia('(prefers-color-scheme:dark)');
function apply(){R.dataset.theme=st.theme==='auto'?(mq.matches?'dark':'light'):st.theme;R.style.setProperty('--fs',st.fs+'px');B.classList.toggle('show-ed',st.ed);B.classList.toggle('outline',st.mode==='outline'&&!!$('.s1'));
 $$('[data-set]').forEach(b=>{const[k,v]=b.dataset.set.split(':');b.setAttribute('aria-pressed',String(String(st[k]===true?1:st[k]===false?0:st[k])===v))});const d=$('#toc');d&&d.classList.toggle('outline',st.mode==='outline');points();where()}
/* височината на двете ленти: от нея зависят менютата и мястото, на което застава целта на връзка */
const size=()=>R.style.setProperty('--sh',BAR.getBoundingClientRect().height.toFixed(2)+'px');if(BAR){size();if('ResizeObserver'in window)new ResizeObserver(size).observe(BAR);else addEventListener('resize',size)}
mq.addEventListener&&mq.addEventListener('change',apply);
const shut=()=>{$$('.pop').forEach(p=>p.hidden=true);$$('[data-menu]').forEach(b=>b.setAttribute('aria-expanded','false'))};
document.addEventListener('click',e=>{const t=e.target.closest('button,a,h2,h3'),out=B.classList.contains('outline');
 if(!e.target.closest('.dd'))shut();
 if(!t)return;
 if(t.dataset.menu){const p=$('#'+t.dataset.menu),h=p.hidden;shut();p.hidden=!h;t.setAttribute('aria-expanded',String(h));if(h){const r=p.getBoundingClientRect(),y=BAR.getBoundingClientRect().top;if(r.bottom>innerHeight&&y>4)scrollBy({top:Math.min(r.bottom-innerHeight+10,y),behavior:'smooth'})}return}
 if(t.dataset.set){const[k,v]=t.dataset.set.split(':');same(()=>{st[k]=k==='ed'?v==='1':v;LS.s(k,v);apply();lazy()});if(k==='mode')shut();return}
 if(t.dataset.fs){same(()=>{st.fs=Math.max(14,Math.min(24,st.fs+ +t.dataset.fs));LS.s('fs',st.fs);apply();refit()});return}
 if(t.dataset.toc!==undefined){drawer($('#toc').hidden);return}
 if(t.dataset.go){t.dataset.go==='f'?hi<hm&&history.forward():hi>0?history.back():scrollTo(0,0);return}
 if(t.dataset.all!==undefined){all(t.dataset.all==='1');return}
 if(t.matches('.pm')){fold(t.closest('.s1,.s2,.ti'));return}
 /* всяка препратка “Търсене” отваря менюто на място; в самостоятелната страница search.html лупата води към началото */
 if(t.matches('a[href]')&&base(t)==='search.html'&&!(e.ctrlKey||e.metaKey||e.shiftKey)){if(sb){if(t.matches('.sr')){e.preventDefault();if(hi>0)history.back();else location.href='index.html'}return}e.preventDefault();if(on)spClose();else{drawer(false);spOpen()}return}
 if(out&&(t.matches('main h2,main h3')||t.matches('main .hn'))&&t.closest('.s1')){const h=t.closest('h2,h3');if(h&&h.parentNode.matches('.s1,.s2')){e.preventDefault();fold(h.parentNode);return}}
 if(t.matches('.fn a')){e.preventDefault();note(t.getAttribute('href').slice(1));return}
 if(t.matches('.fnp .x')){$('.fnp').hidden=true;return}
 const h=t.getAttribute&&t.getAttribute('href');if(h&&h[0]==='#'&&h.length>1){const i=decodeURIComponent(h.slice(1)),z=i===decodeURIComponent(location.hash.slice(1));drawer(false);reveal(i);if(on&&!(e.ctrlKey||e.metaKey||e.shiftKey)){view(false);if(z){e.preventDefault();state({sp:undefined,o:undefined,q:undefined,l:undefined,y:undefined});hold({i,d:4})}}}
});
/* ---- изглед “по точки”: [+] и [−]; отворените точки се помнят за всяка страница (общо за двата езика) ---- */
let OP={};try{OP=JSON.parse(LS.g('open')||'{}')||{}}catch(_){}
const secs=()=>$$('main').filter(m=>m.offsetParent).flatMap(m=>$$('.s1,.s2',m));
function fold(s){s.classList.toggle('open');if(!s.matches('.ti'))saved();points();lazy()}
function saved(){OP[PAGE]=$$('main .open').map(s=>s.id);LS.s('open',JSON.stringify(OP))}
function points(){const o=B.classList.contains('outline'),S=secs(),n=S.filter(s=>s.classList.contains('open')).length;$$('[data-all="0"]').forEach(b=>b.disabled=!n);$$('[data-all="1"]').forEach(b=>b.disabled=n===S.length);
 $$('main.card section.s1>h2>span,main.card section.s2>h3>span').forEach(h=>{if(o){h.tabIndex=0;h.setAttribute('role','button');h.setAttribute('aria-expanded',String(h.parentNode.parentNode.classList.contains('open')))}else if(h.hasAttribute('role')){h.removeAttribute('tabindex');h.removeAttribute('role');h.removeAttribute('aria-expanded')}});
 $$('.pm').forEach(b=>{const p=b.closest('.s1,.s2,.ti'),w=p.classList.contains('open');b.setAttribute('aria-expanded',String(w));b.setAttribute('aria-label',(w?T.shut:T.open)+': '+(p.dataset.h||(b.nextElementSibling||p).textContent))})}
function all(on){const a=spot();$$('main').filter(m=>m.offsetParent).forEach(m=>$$('.s1,.s2',m).forEach(s=>s.classList.toggle('open',on)));saved();points();lazy();put(a);where()}
document.addEventListener('keydown',e=>{const t=e.target;if((e.key==='Enter'||e.key===' ')&&t.matches&&t.matches('h2>span[role=button],h3>span[role=button]')){e.preventDefault();fold(t.parentNode.parentNode)}});
function reveal(id){const x=document.getElementById(id);if(!x||!B.classList.contains('outline'))return;let s=x.closest('section'),c=0;while(s){if(s.matches('main .s1,main .s2')&&!s.classList.contains('open')){s.classList.add('open');c=1}s=s.parentElement.closest('section')}if(c){saved();points()}}
/* ---- мястото на екрана: блокът под лентата и каква част от него е минала (f) или колко под нея е (d); put връща същото място ---- */
const CAND='main p[id],main .eq[id],main .bi[id],main .note[id],main section[id]>h2,main section[id]>h3,main section[id]>h4,main.idx .toc a,main .tm,main .res',
 find=i=>document.getElementById(i)||$$('main [data-i]').find(x=>x.dataset.i===i)||$$('main.idx .toc a').find(x=>x.getAttribute('href')===i),line=()=>(BAR?BAR.getBoundingClientRect().height:0)+6;
function spot(){if(!BAR||BAR.getBoundingClientRect().top>1)return{y:Math.round(scrollY)};const y=line(),x=$$(CAND).find(e=>e.offsetParent&&e.getBoundingClientRect().bottom>y);if(!x)return{y:Math.round(scrollY)};
 const r=x.getBoundingClientRect(),h=/^H\d$/.test(x.tagName),o={i:h?x.parentNode.id:x.id||x.dataset.i||x.getAttribute('href')};if(h)o.h=1;else if(x.matches('p,.eq,.bi,.note'))o.o=1;if(r.top<y)o.f=+((y-r.top)/r.height).toFixed(4);else o.d=Math.round(r.top-y);return o}
function put(o){if(!o)return;if(o.y!==undefined){scrollTo(0,o.y);return}let x=find(o.i);if(!x)return;let s=x;while(s&&!s.offsetParent)s=s.parentElement&&s.parentElement.closest('section[id]');if(!s)return;const y=line();
 if(s!==x){scrollBy(0,$('h2,h3',s).getBoundingClientRect().top-y-2);return}if(o.h)x=$('h2,h3,h4',x)||x;const r=x.getBoundingClientRect();scrollBy(0,r.top-(o.f!==undefined?y-o.f*r.height:y+(o.d||0)))}
function same(f){const a=spot();f();put(a)}
/* след зареждането: мястото се пази, докато формулите над него се преобразуват, освен ако читателят вече превърта */
let hands=0;['wheel','touchstart','keydown','pointerdown'].forEach(n=>addEventListener(n,()=>hands++,{passive:true,capture:true}));
function hold(o){const h=hands,m=$$('main').find(x=>x.offsetParent);let q=null;const f=()=>{if(hands===h)put(o);else if(q){q.disconnect();q=null}};f();[0,60,250,700,1500,2600].forEach(t=>setTimeout(f,t));if(m&&'ResizeObserver'in window){q=new ResizeObserver(f);q.observe(m);setTimeout(()=>q&&q.disconnect(),2e4)}}
/* предаване на мястото на следващата страница (другият език, другото изложение, новата версия на страницата) */
const pass=(p,o)=>SS.s('at',JSON.stringify({p,o,t:Date.now()})),at=(()=>{const v=SS.g('at');SS.d('at');try{const a=JSON.parse(v);return a&&a.p===PAGE&&Date.now()-a.t<6e4?a.o:null}catch(_){return null}})();
/* ---- “назад” и “напред”: местата, посетени в сайта; ако няма предишно, “назад” отива в началото на страницата ---- */
let hi=0,hm=0;
function hist(load){const s=history.state,p=SS.g('hi'),r=SS.g('hr');hi=+(p||0);hm=+(SS.g('hm')||0);if(s&&s.n!==undefined)hi=s.n;else{if(p===null||load&&!r&&/^http/.test(location.protocol)&&!document.referrer.startsWith(ROOT))hi=0;else if(!r)hi++;hm=hi;try{history.replaceState({...s,n:hi},'')}catch(_){}}
 SS.d('hr');SS.s('hi',hi);SS.s('hm',hm=Math.max(hi,hm));$$('[data-go=f]').forEach(b=>b.disabled=hi>=hm)}
addEventListener('popstate',()=>{hist();sync()});addEventListener('hashchange',()=>{hist();sync()});
const sb=$('#q');
/* ---- език: на другия език се показва същото, което е на екрана – същото място, същите отворени точки, същият изглед и изложение ---- */
const base=a=>a.getAttribute('href').split(/[?#]/)[0],lang=e=>e.target.closest&&e.target.closest('a[data-lang]'),
 list=()=>{const q=sb||tf;if(!q||!q.value.trim())return{};return{q:q.value,l:$$(sb?'.res':'.tm').filter(a=>!a.hidden).map(a=>a.dataset.i)}};
addEventListener('pointerdown',e=>{const t=lang(e);if(t){const o=spot();t.href=base(t)+(o.i&&/^[\w.\-]+$/.test(o.i)?'#'+o.i:'')}},true);   /* за отваряне в нов прозорец */
document.addEventListener('click',e=>{const t=lang(e);if(!t||e.ctrlKey||e.metaKey||e.shiftKey)return;if(pass(PAGE,{...spot(),...list(),...sps()}))t.href=base(t)},true);
/* ---- съдържание и текущ раздел ---- */
function toc(){const b=$('#tocb'),M=window.MSQF_TOC;if(!b||b.firstChild||!M)return;const A=(h,n,t)=>'<a href="'+h+'"><span class="n">'+n+'</span><span>'+t+'</span></a>';
 b.innerHTML=['lec','them'].map(k=>'<ul class="toc by-'+k+'">'+(M[k]||[]).map(([f,n,t,S])=>{const c=f===PAGE;let h='',v=0;S.forEach(([l,m,x,i])=>{l=Math.min(l,2);h+=!v?'<li>':l>v?'<ul><li>':l<v?'</li></ul></li><li>':'</li><li>';v=l;h+=A(c?'#'+i:f+'.html#'+i,m,x)});h+=v>1?'</li></ul></li>':v?'</li>':'';
  return'<li class="ti'+(c?' open':'')+'"'+(c?' data-c':'')+'><div class="tr"><button class="pm" type="button"></button>'+A(c?'#top':f+'.html',n,t)+'</div>'+(h?'<ul>'+h+'</ul>':'')+'</li>'}).join('')+'</ul>').join('');points();wl=null;where()}
function drawer(o){const d=$('#toc');if(!d)return;const w=!d.hidden;if(o)toc();d.hidden=!o;$('.dim').hidden=!o;$('.mb[data-toc]').setAttribute('aria-expanded',String(!!o));if(o){shut();const c=$$('#toc a.on,#toc .ti[data-c]>.tr a').find(a=>a.offsetParent&&a.matches('.on'))||$$('#toc .ti[data-c]>.tr a').find(a=>a.offsetParent);d.scrollTop=c?c.getBoundingClientRect().top+d.scrollTop-d.clientHeight/2:0;$('.dt button',d).focus({preventScroll:true})}else if(w&&(d.contains(document.activeElement)||document.activeElement===B))$('.mb').focus({preventScroll:true})}
const dim=$('.dim');dim&&dim.addEventListener('click',()=>drawer(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$('[data-menu][aria-expanded=true]'),d=$('#toc'),c=m||d&&!d.hidden;drawer(false);shut();m&&m.focus();const f=$('.fnp');if(f)f.hidden=true;if(on&&!c)spClose()}});
const heads=$$('section.s1,section.s2,main [data-h]');let wl=null;
const tx=e=>{const c=e.cloneNode(true);$$('mfrac',c).reverse().forEach(f=>{const [a,b]=[...f.children].map(x=>x.textContent.trim());f.replaceWith(a==='1'&&b==='2'?'½':a+'/'+b)});return c.textContent};   // (½, 0), а не (12, 0)
heads.forEach(s=>{if(s.dataset.h===undefined){const h=$('h2>span,h3>span',s),n=$('.hn',s);if(h&&n)s.dataset.h=(n.textContent?'§\u202f'+n.textContent+' ':'')+tx(h).replace(/[\u2061-\u2064]/g,'').replace(/\s+/g,' ').trim()}});
function where(){const w=$('.where');if(!w)return;const y=line()+38;let c=null;for(const s of heads){if(!s.offsetParent)continue;if(s.getBoundingClientRect().top<y)c=s;else break}
 const k=c?(w.dataset.p||'')+(c.dataset.h||''):(w.dataset[B.classList.contains('them')?'st':'sl']||(w.dataset.p||'')+T.start);if(k===wl)return;w.textContent=w.title=wl=k;const id=c&&c.id;$$('#toc a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id))}
let tk=0;addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;where();room()})}},{passive:true});
/* ---- бележки под линия ---- */
function note(id){const n=document.getElementById(id);if(!n)return;let f=$('.fnp');if(!f){f=document.createElement('div');f.className='fnp';f.innerHTML='<button class="x" aria-label="'+T.close+'">✕</button><p></p>';B.append(f)}const p=$('p',f);p.innerHTML='';const s=$('div',n);tex([s]).then(()=>{p.innerHTML='<b>'+n.dataset.k+'.</b> '+s.innerHTML});f.hidden=false}
/* ---- формули: MathJax, когато наближат екрана; без него остава MathML ---- */
let ready=null;function mj(){return ready||(ready=new Promise(r=>{const t=()=>window.MathJax&&MathJax.startup&&MathJax.startup.promise?MathJax.startup.promise.then(()=>{hook();r(true)}):setTimeout(t,60);t()}))}
let chain=Promise.resolve();const done=new WeakSet();
function tex(els){const e=els.filter(x=>x&&!done.has(x)&&x.querySelector('math'));e.forEach(x=>done.add(x));if(!e.length)return chain;return chain=chain.then(mj).then(()=>MathJax.typesetPromise(e)).then(()=>e.forEach(fit)).catch(()=>{})}
const blocks=$$('.card p,.card .eq,.card h2,.card h3,.card h4,figcaption,td,.bi,.note>div,.toc a,.tm,.res').filter(x=>x.querySelector('math'));
let io=null;if('IntersectionObserver'in window){let q=[],w=0;io=new IntersectionObserver(es=>{es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);q.push(x.target)}});if(q.length&&!w){w=1;setTimeout(()=>{const a=q.splice(0);w=0;for(let i=0;i<a.length;i+=8)tex(a.slice(i,i+8))},20)}},{rootMargin:'1100px 0px'});blocks.forEach(b=>io.observe(b))}else tex(blocks);
function lazy(){if(io)blocks.forEach(b=>{if(!done.has(b)){io.unobserve(b);io.observe(b)}})}
/* ---- пренасяне, както в LaTeX: в текста – след знак за отношение или действие, в изведените формули – преди него ---- */
/* мярка на формулите: при шрифт с високи малки букви (Noto Serif на телефона) формулите се намаляват, за да не са по-едри от текста */
{const x=document.createElement('span');x.style.cssText='position:absolute;visibility:hidden;height:0;width:100ex';B.append(x);const r=x.getBoundingClientRect().width/100/(parseFloat(getComputedStyle(x).fontSize)||16);x.remove();R.style.setProperty('--ms',r>.46?((1+.45/r)/2).toFixed(3):'1')}
const ms=p=>'calc(var(--ms,1)*'+p.toFixed(1)+'%)',IT=new WeakMap(),px=(e,k)=>parseFloat(getComputedStyle(e)[k])||0;
function hook(){const J=MathJax.startup.document.outputJax,P=J.processMath;if(J.msqf)return;J.msqf=1;if(window.MSQF_GLYPHS)try{window.MSQF_GLYPHS(J.font)}catch(_){};J.processMath=function(r,n){P.call(this,r,n);try{IT.set(n,scan(r,this.nodeMap))}catch(_){}}}
/* дървото на MathJax -> редове от знаци: g – изображение; w,h,d – размери (em); a – разстояние отляво, sp – празното място в него; c – клас; D – дълбочина на скобите; m – жълт фон; t – самият знак */
function scan(root,M){const rows=[];let cur=[],sp=0,ex=0,dp=0,al=0;
 const K=n=>{const c=(n.childNodes||[]).filter(Boolean);return c.length===1&&c[0].kind==='inferredMrow'?K(c[0]):c};
 const bx=n=>{const b=M.get(n).getOuterBBox(),r=b.rscale||1;return{w:b.w*r,h:b.h*r,d:b.d*r,L:b.L*r,R:b.R*r,r}};
 const spc=n=>n.kind==='mspace'||['mstyle','TeXAtom','mrow'].includes(n.kind)&&K(n).length===1&&spc(K(n)[0]);
 const bg=(n,m)=>n.attributes&&n.attributes.getExplicit('mathbackground')||m;
 const cols=t=>{const A=(t.attributes.get('columnalign')||'').trim().split(/\s+/),n=Math.max(...K(t).map(r=>K(r).length));return n<3||A[0]==='right'&&A[1]==='left'?n:0},end=()=>{if(cur.length)rows.push(cur);cur=[];sp=ex=dp=0};
 const bar=n=>{while(n&&n.kind!=='mo'){if(!['msup','msub','msubsup','TeXAtom','mrow','mstyle'].includes(n.kind))return 0;n=K(n)[0]}return n&&/^[|‖∥∣]$/.test(n.getText())?n.getText():0};
 const walk=(n,m)=>{const k=n.kind,c=K(n);if(!M.get(n)&&k!=='math')return;m=bg(n,m);
  if(k==='mtable'&&!dp&&(!cur.length||sp>=.9)&&cols(n)){al=al||(cols(n)>1?1:2);end();c.forEach(r=>{K(r).forEach((d,j)=>{if(j&&j%2===0)sp+=1.5;const q=bg(d,m);K(d).forEach(x=>walk(x,q))});end()});return}
  if(k==='math'){c.forEach(x=>walk(x,m));return}
  const b=bx(n);if(spc(n)){sp+=b.w;return}if(!b.w&&!c.length){ex+=b.L+b.R;return}
  if(b.r===1&&(k==='mstyle'||k==='mrow'||k==='TeXAtom'&&c.length>1&&b.w>5)&&!n.attributes.getExplicit('mathcolor')){ex+=b.L;c.forEach(x=>walk(x,m));ex+=b.R;return}
  if(n.texClass===4)dp++;if(n.texClass===5&&dp)dp--;cur.push({g:M.get(n).element,w:b.w,h:b.h,d:b.d,a:ex+b.L+sp,sp,c:n.texClass,k,m,t:k==='mo'?n.getText():c.length===1&&c[0].kind==='mo'?c[0].getText():'',B:bar(n)?1:0,b:bar(n)});sp=0;ex=b.R};
 let t=root,m=null,bo=0;while(K(t).length===1&&['math','mstyle','mrow','TeXAtom'].includes(t.kind)){m=bg(t,m);t=K(t)[0]}
 if(t.kind==='menclose'&&/box/.test(t.attributes.get('notation'))){bo=1;K(t).forEach(x=>walk(x,m))}else walk(root,null);end();
 rows.forEach(r=>{let d=0;const st=[];r.forEach(i=>{if(i.c===5){d=Math.max(0,d-1);st.pop()}i.D=d;i.E=st[st.length-1];if(i.c===4){d++;st.push(i.t)}});let g=0;const lv={};r.forEach(x=>{if(x.c===4||x.c===5)g++;if(x.B&&x.c!==3)(lv[x.D+'.'+(x.D?g:0)+x.b]??=[]).push(x)});for(const q of Object.values(lv))if(q.length%2===0)for(let k=0;k<q.length;k+=2){q[k].O=1;q[k+1].C=1;for(let n=r.indexOf(q[k])+1;r[n]!==q[k+1];n++)r[n].D++}r.forEach((x,n)=>{if(x.c!==4)return;let w=0;for(let k=n+1;k<r.length&&!(r[k].c===5&&r[k].D===x.D);k++)w+=r[k].a+r[k].w;x.G=w})});return{rows,al,bo}}
/* ново изображение от част от знаците; размерите са в мярката на първоначалното */
function draw(L,V){const q=V.viewBox.baseVal.width,u=parseFloat(V.getAttribute('width'))/q,f=x=>+x.toFixed(3),G=V.querySelector('g').cloneNode(false);let x=0,h=0,d=0,k=null;const R=[];
 L.forEach((i,n)=>{if(n)x+=i.a;if(i.m){if(k&&k.m===i.m)k.e=x+i.w;else R.push(k={m:i.m,b:x,e:x+i.w})}else k=null;const g=i.g.cloneNode(true),t=g.getAttribute('transform')||'';
  g.setAttribute('transform',/^translate\(/.test(t)?t.replace(/^translate\([-\d.]+/,'translate('+f(x*1e3)):'translate('+f(x*1e3)+',0) '+t);G.append(g);x+=i.w;h=Math.max(h,i.h);d=Math.max(d,i.d)});
 R.reverse().forEach(r=>{const e=document.createElementNS('http://www.w3.org/2000/svg','rect');for(const[a,b]of[['data-bgcolor','true'],['fill',r.m],['x',f(r.b*1e3)],['y',f(-d*1e3)],['width',f((r.e-r.b)*1e3)],['height',f((h+d)*1e3)]])e.setAttribute(a,b);G.prepend(e)});
 const s=V.cloneNode(false);s.append(G);x=Math.max(x,.001);s.setAttribute('viewBox',`0 ${f(-h*1e3)} ${f(x*1e3)} ${f((h+d)*1e3)}`);s.setAttribute('width',f(x*1e3*u)+'ex');s.setAttribute('height',f((h+d)*1e3*u)+'ex');s.style.cssText='vertical-align:'+f(-d*1e3*u)+'ex';s.w=x;s.h=h;s.d=d;return s}
const WK='∈∉⊂⊆⊃:|∣';
/* изведена формула: цена и вид на прехода преди знака i (q – отделна формула, r – отношение, o – друго) */
function cut(r,i){const x=r[i],p=r[i-1],D=x.D?12+6*x.D:0,X=x.k==='mtext'||x.c===4&&x.sp>.1&&r[i+1]&&r[i+1].k==='mtext',P=p.k==='mtext';if(p.c===4||x.c===5||x.c===6||(x.B&&x.c!==3||p.B&&p.c!==3)&&x.sp<=.1&&!(x.O&&(p.C||p.c===5))&&!(p.C&&(x.c===2||x.c===3))&&!(x.O&&p.c===2))return null;if(x.sp>=.9)return[D+(x.sp>=1.9?0:.5)+(P?4:0)+(p.c===3?3:0),'q'];
 if(x.c===3)return p.c===3?null:[D+(x.D?(':|∣'.includes(x.t)?0:WK.includes(x.t)?8:4):WK.includes(x.t)?8:'⟺⟹⟸⇔⇒'.includes(x.t||' ')||!x.t&&x.w>1.4?.5:3),'r'];if(p.c===3)return!x.D&&(x.w>6||r[i+1]&&r[i+1].k==='mtable')?[8,'a']:null;
 if(p.c===6)return[D+(x.D?x.sp>.2||x.E==='{'?1:9:4),'r'];if(x.B&&x.c!==3&&x.E==='{'&&x.sp>.1&&r[i+1]&&r[i+1].sp>.1)return[D,'r'];if(x.c===2)return[D+(x.D?x.E==='{'?9:3:5)+(x.t&&'⋅·∧∘×⊗'.includes(x.t)?4:0),'o'];if(p.c===2)return null;if(x.sp>.1&&(X||P))return[D+(P?X?7:8:2),'r'];
 if(x.O&&(p.C||p.c===5))return[D+17,'o'];if(p.c===5&&x.c===4&&x.sp<=.1&&x.G<4)return[D+28,'o'];if(p.c===5&&x.c!==4)return[D+16,'o'];if(p.c===5||x.sp>.1&&p.c!==1)return[D+17,'o'];if((p.c===0||p.c===7)&&(x.c===1||x.w>3||x.c===4&&x.G>5&&(x.t!=='('||p.k==='mn'||p.k==='mfrac')))return[D+18,'o'];return null}
const IN={q:0,a:0,r:1,o:1.7,c:1.7};
function lay(r,W,al){const n=r.length,Q=r.some((x,i)=>i&&x.sp>=.9&&!x.D)?8:0,b=[{c:0,k:al!==1?'q':r[0].c===3?'r':'+−×·⋅∧⊗±∘⊕'.includes(r[0].t||' ')?'o':'q'}];for(let i=0;i<n;i++){if(!b[i])continue;const cc=i&&al===1&&b[i].k==='q',I=IN[cc?'c':b[i].k]+(b[i].q&&!cc&&b[i].k!=='q'?1:0);let w=0;for(let j=i+1;j<=n;j++){w+=(j-1>i?r[j-1].a:0)+r[j-1].w;if(I+w>W+.02)break;const t=j<n?cut(r,j):[0,'q'];if(!t)continue;const c=b[i].c+5+t[0]+(t[1]!=='q'&&j<n?Q:0)+(j-i===1&&r[i].c===3&&n>2?7:0)+(j<n?4*((W-I-w)/W)**2:0);if(!b[j]||c<b[j].c)b[j]={c,k:t[1],f:i,I,q:b[i].q||cc,m:Math.max(b[i].m||0,t[0])}}}
 if(!b[n])return null;const L=[];for(let j=n;j>0;j=b[j].f)L.unshift({f:b[j].f,t:j,I:b[j].I,k:b[j].f&&al===1&&b[b[j].f].k==='q'?'c':b[b[j].f].k});L.c=b[n].c;L.m=b[n].m||0;return L}
/* формула в текста: ниво, при което е допустим преход преди знака i (0 – никога) */
function lev(r,i){const x=r[i],p=r[i-1],D=3*x.D;if(p.c===4||x.c===5||x.c===6||(x.B&&x.c!==3||p.B&&p.c!==3)&&x.sp<=.1&&!(x.O&&(p.c===2||p.c===3))&&!(p.C&&(x.c===2||x.c===3)))return 0;if(x.sp>=.9)return 1+D;if(x.c===3||x.c===2)return 0;if(p.c===3)return(WK.includes(p.t)?2:1)+D;if(p.c===6||p.c===2)return 2+D;if(x.sp>.1&&(x.k==='mtext'||p.k==='mtext'))return 1+D;if(p.c===5||x.sp>.1&&p.c!==1)return 3+D;return 0}
/* препинателните знаци, скобите и номерът на бележка остават на един ред с формулата */
function glue(c){const o=IT.get(c)||{};if(o.g)return o;o.g=1;IT.set(c,o);o.a=o.b='';const nx=(n,k)=>{while(!n[k]&&/^(INS|EM|STRONG|B|I)$/.test(n.parentElement.tagName))n=n.parentElement;return n[k]};
 let t=nx(c,'nextSibling'),m;if(t&&t.nodeType===3&&(m=/^(?:[,.;:!?)\]”’…]+[-‑]?|\u00a0?[-‑–—]|\u00a0[^\s\u00a0]{1,9})/.exec(t.data))){o.b=m[0];t.data=t.data.slice(m[0].length)}else if(t&&t.nodeType===1&&t.matches('sup.fn')){o.b=t}
 t=nx(c,'previousSibling');if(t&&t.nodeType===3&&(m=/(?:[(\[“‘]+|(?:^|(?<=\s))[^\s\u00a0]{1,9}\u00a0[(\[“‘]*)$/.exec(t.data))){o.a=m[0];t.data=t.data.slice(0,-m[0].length)}return o}
function inl(c){const o=glue(c),V=o.v=o.v||$('svg',c);if(!V)return;o.am=o.am||$('mjx-assistive-mml',c);inl1(c,o,V);if(o.am)c.append(o.am)}
function inl1(c,o,V){const nb=(a,v,b)=>{if(!a&&!b)return v;const x=document.createElement('span');x.className='nb';x.append(a,v,b);return x},one=()=>c.replaceChildren(nb(o.a,V,o.b));c.classList.remove('ws');c.style.fontSize='';if(V.parentNode!==c)c.replaceChildren(V);
 const w=V.getBoundingClientRect().width;if(w<96||!o.rows)return one();let p=c.parentElement;while(p&&/^inline/.test(getComputedStyle(p).display))p=p.parentElement;if(!p||!p.clientWidth)return one();
 const W=p.clientWidth-px(p,'paddingLeft')-px(p,'paddingRight'),fs=w/(V.viewBox.baseVal.width/1e3),r=o.rows[0];const big=()=>{one();if(w>W+1){if(W/w>=.62)c.style.fontSize=ms(W/w*99);else c.classList.add('ws')}};if(o.al||w<=Math.min(.6*W,12*fs))return big();
 const len=(a,b)=>r.slice(a,b).reduce((s,i,k)=>s+(k?i.a:0)+i.w,0);let B=null;for(let L=1;L<=(w<=W?1:12);L++){const q=[0];for(let i=1;i<r.length;i++){const t=lev(r,i);if(t&&t<=L&&(w>W||len(0,i)>1.6&&len(i,r.length)>2.4))q.push(i)}q.push(r.length);const P=q.slice(1).map((e,k)=>r.slice(q[k],e));if(P.length<2&&w<=W)return one();B=P;if(P.every(a=>a.reduce((s,i,k)=>s+(k?i.a:0)+i.w,0)*fs<=W+1))break}
 if(!B||B.length<2)return big();const S=B.map(a=>draw(a,V)),n=S.length-1;S.forEach((s,k)=>{if(k<n)s.style.marginRight=(Math.min(.6,B[k+1][0].a)*1e3*parseFloat(V.getAttribute('width'))/V.viewBox.baseVal.width).toFixed(3)+'ex'});const wide=Math.max(...S.map(s=>s.w*fs));S[0]=nb(o.a,S[0],'');S[n]=nb('',S[n],o.b);c.replaceChildren(...S);if(wide>W+1){if(W/wide>=.62)c.style.fontSize=ms(W/wide*99);else c.classList.add('ws')}}
/* изведените формули: номерът отдолу -> леко свиване (до 90%) -> няколко реда -> плъзгач */
function dis(e){const c=$('.eqs mjx-container',e);if(!c)return;const o=IT.get(c)||{};IT.set(c,o);o.am=o.am||$('mjx-assistive-mml',c);dis1(e);if(o.am)c.append(o.am)}
function dis1(e){const s=$('.eqs',e),c=$('mjx-container',s),no=$('.no',e);if(!c)return;const o=IT.get(c)||{};if(e.rn){no.replaceChildren(...e.rn);e.rn=null}if(no)no.style.bottom='';if(o.v&&o.v.parentNode!==c)c.replaceChildren(o.v);const V=o.v=o.v||$('svg',c);c.style.fontSize='';e.classList.remove('below','brk','last');const z=$('.sld',e);if(z)z.remove();if(!e.clientWidth||!V)return;
 const w=V.getBoundingClientRect().width,mu=e.classList.contains('multi')&&o.rows&&no.children.length===o.rows.length;if(w<=s.clientWidth+1)return;e.classList.add('below');const A=s.clientWidth;if(w<=A+1&&!mu)return;if(A/w>=.9&&!mu){c.style.fontSize=ms(A/w*99.4);return}
 const em=w/(V.viewBox.baseVal.width/1e3);let best=null;if(o.rows)for(const k of[1,.94,.88,.82,.76,.7,.65,.6]){if(k<.88&&best&&(k<.8||best.m<20))break;const W=A/(em*k)-(o.bo?1:.05),L=o.rows.map(r=>lay(r,W,o.al));if(L.every(Boolean)){const C=L.reduce((t,l)=>t+l.c,0)+(1-k)*75;if(!best||C<best.C)best={k,L,C,m:Math.max(...L.map(l=>l.m))}}}
 if(best){const u=1e3*parseFloat(V.getAttribute('width'))/V.viewBox.baseVal.width,D=(k)=>{const x=document.createElement('div');x.className=k;return x},F=[];let g=null,pd=0;if(mu)e.rn=[...no.children];
  o.rows.forEach((r,n)=>{const R=mu?D('rw'):null;best.L[n].forEach((l,k)=>{if(!g||(k?l.k==='q':o.al!==1||mu)){g=D('sg');R?R.append(g):F.push(g)}const v=draw(r.slice(l.f,l.t),V),I=l.I;if(I)v.style.marginLeft=(I*u).toFixed(3)+'ex';if(pd>.62&&v.h>1.12)(g.childElementCount?v:g).style.marginTop='.8em';pd=v.d;g.append(v)});if(mu){const y=D('no');y.append(e.rn[n]);R.append(y);F.push(R)}});
  if(o.bo){const y=D('bx');y.append(...F);F.splice(0,F.length,y)}c.replaceChildren(...F);if(mu)$$('.rw',c).forEach(x=>{const y=$('.no',x),l=x.children[x.children.length-2].lastElementChild.getBoundingClientRect();if(l.right+y.firstChild.getBoundingClientRect().width+8<=s.getBoundingClientRect().right)x.classList.add('in')});if(best.k<1)c.style.fontSize=ms(best.k*100);e.classList.add('brk');if(no){no.style.bottom='';if(!mu&&no.textContent&&!o.bo&&!$('.tk',s)){const l=[...c.querySelectorAll('.sg>svg')].pop().getBoundingClientRect(),q=no.getBoundingClientRect();if(l.right+q.width+10<=s.getBoundingClientRect().right){e.classList.add('last');no.style.bottom=(e.getBoundingClientRect().bottom-(l.top+l.bottom)/2-q.height/2).toFixed(1)+'px'}}}return}
 c.style.fontSize=ms(88);if(V.getBoundingClientRect().width<=A+1)return;
 const d=document.createElement('div');d.className='sld';d.innerHTML='<button aria-label="'+T.left+'">←</button><input type="range" min="0" max="1000" value="0" aria-label="'+T.scroll+'"><button aria-label="'+T.right+'">→</button>';e.append(d);const r=$('input',d),m=()=>s.scrollWidth-s.clientWidth;s.scrollLeft=0;r.oninput=()=>{s.scrollLeft=m()*r.value/1000};s.onscroll=()=>{r.value=1000*s.scrollLeft/(m()||1)};const[l,g]=$$('button',d);l.onclick=()=>s.scrollBy({left:-160,behavior:'smooth'});g.onclick=()=>s.scrollBy({left:160,behavior:'smooth'})}
function fit(b){$$('mjx-container',b).forEach(c=>{if(!c.closest('.eqs'))inl(c)});(b.matches('.eq')?[b]:$$('.eq',b)).forEach(dis)}
addEventListener('beforeprint',()=>{try{if(!(window.MathJax&&MathJax.typeset&&MathJax.startup.document))return;hook();const e=blocks.filter(b=>!done.has(b));e.forEach(b=>done.add(b));if(e.length){MathJax.typeset(e);e.forEach(fit)}}catch(_){}});
function refit(){blocks.forEach(e=>{if(done.has(e))fit(e)})}let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;clearTimeout(refit.t);refit.t=setTimeout(refit,150)}});
/* ---- търсене: общо за страницата search.html и за менюто под лентата; I – местата, L – имената на страниците, pg – отворената страница ---- */
const hint=()=>B.classList.contains('them')||LS.g('expo')==='them'?T.hintT:T.hint;
function finder(sb,cn,out,{I,L},pg){const MA=s=>s.replace(/[\u{1D400}-\u{1D7FF}ℂℍℕℙℚℝℤℬℰℱℋℐℒℳℛℭℌℑℜℨ]/gu,c=>c.normalize('NFKC')),N=s=>MA(s).toLowerCase().replace(/[\u00ad\u2060]/g,'').replace(/\u2011/g,'-').replace(/ѝ/g,'и').replace(/[’‘]/g,"'").normalize('NFD').replace(/([a-z])[\u0300-\u036f]+/g,'$1').normalize('NFC').replace(/[-–—]/g,' ').replace(/[∗⋆＊]/g,'*').replace(/½/g,'1/2'),DI={a:'àáâäãå',c:'çčℂ',e:'èéêëě',i:'ìíîï',n:'ñňℕ',o:'òóôöõ',s:'š',u:'ùúûü',y:'ýÿ',z:'žżℤ',r:'ℝ',q:'ℚ',h:'ℍℋ'},E=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 I.forEach(x=>{x.n??=N(x.h+' '+x.t)});
 const show=(r,w,rx,add='')=>{cn.textContent=r.length?(T.found+r.length+(r.length>150?T.first:'')+add):T.none;
  out.innerHTML=r.slice(0,150).map(x=>{const t=x.t,n=N(t);let p=w.length?n.indexOf(w[0]):0;if(p<0)p=0;const a=Math.max(0,p-70),c=(a?'… ':'')+t.slice(a,p+170)+(p+170<t.length?' …':''),s=(rx?c.split(rx):[c]).map((q,i)=>i%2?'<mark>'+E(q)+'</mark>':E(q)).join('');return '<a class="res" data-i="'+x.l+'#'+x.a+'" href="'+(x.l===pg?'':x.l+'.html')+'#'+x.a+'"><b>'+E(L[x.l])+(x.s?', §\u202f'+x.s:'')+(x.h?' '+E(x.h):'')+'</b>'+s+'</a>'}).join('')};
 const go=()=>{const w=N(sb.value).split(/\s+/).filter(x=>x.length>1);out.innerHTML='';if(!w.length){cn.textContent=N(sb.value).trim()?T.two:hint();return false}
  /* един общ израз върху необработения текст: оцветяването не засяга собствените си тагове; буквите се търсят и с диакритични знаци */
  const rx=new RegExp('('+w.map(y=>[...y].map(c=>/[a-z]/.test(c)?(DI[c]?'['+c+DI[c]+']':c):c==="'"?"['’‘]":c==='*'?'[*∗⋆]':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\u00ad?').replace('1\\u00ad?/\\u00ad?2',m=>'(?:'+m+'|½)')).join('|')+')','gi');
  show(I.filter(x=>w.every(y=>x.n.includes(y))),w,rx);
  return true};
 return{go,same:l=>{const m=new Set(l);show(I.filter(x=>m.has(x.l+'#'+x.a)),[],null,T.same)}}}
if(sb&&window.MSQF_INDEX){const f=finder(sb,$('#cn'),$('#out'),{I:window.MSQF_INDEX,L:window.MSQF_LECT}),go=()=>{if(f.go())try{history.replaceState(history.state,'','?q='+encodeURIComponent(sb.value))}catch(_){}};let tm=0;sb.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(go,160)});const q=new URLSearchParams(location.search).get('q');if(at&&at.l){sb.value=at.q;f.same(at.l)}else{if(q)sb.value=q;go()}}
/* ---- търсене на място: меню под двете ленти; отваря се там, където е натисната лупата, без да се мести текстът, а второто натискане го скрива (указания от 28.12.2026 г., 13:40 и 14:39) ----
   Отвореното меню е отделно място в “назад” и “напред”, затова го скрива и бутонът за връщане на телефона. В history.state: sp – менюто е отворено (1 – с лупата, 2 – заедно със страницата, напр. след смяна на езика),
   o – мястото на екрана, q, l, y – думата, намерените места (само ако са пренесени от другия език) и превъртането на списъка. */
const SR=sb?null:$('.ctx .sr'),SL=SR&&SR.title,VB=window.visualViewport,IX={},touch=()=>matchMedia('(pointer:coarse)').matches,kind=()=>B.dataset.them?'them':B.dataset.lec?'lec':LS.g('expo')==='them'?'them':'lec',
 state=o=>{try{history.replaceState({...history.state,...o},'')}catch(_){}},was=()=>{try{return JSON.parse(SS.g('sq.'+R.lang))||{}}catch(_){return{}}},ids=()=>$$('.res',lst).map(a=>a.dataset.i),
 index=k=>IX[k]||(IX[k]=new Promise((ok,no)=>{const s=document.createElement('script');s.src='search-index'+(k==='them'?'-t':'')+'.js?v='+$('meta[name=site-build]').content;s.onload=()=>ok({I:window.MSQF_INDEX,L:window.MSQF_LECT});s.onerror=()=>{IX[k]=null;s.remove();no()};document.head.append(s)}));
let sp=null,dm,inp,clr,cnt,lst,on=false,busy=0,F=null,alien=false;
function make(){sp=document.createElement('div');sp.id='sp';sp.className='sp';sp.hidden=true;sp.setAttribute('role','search');sp.setAttribute('aria-label',SL);
 sp.innerHTML='<div class="spf"><input class="sb" type="search" enterkeyhint="search" autocomplete="off" placeholder="'+T.ph+'" aria-label="'+T.ph+'"><button class="spx" type="button" aria-label="'+T.clr+'" title="'+T.clr+'" hidden>✕</button></div><p class="cntr" role="status"></p><div class="spl"></div>';
 dm=document.createElement('div');dm.className='dm';dm.hidden=true;BAR.append(sp);BAR.after(dm);inp=$('input',sp);clr=$('.spx',sp);cnt=$('.cntr',sp);lst=$('.spl',sp);SR.setAttribute('aria-controls','sp');
 let tm=0;const typed=()=>{clr.hidden=!inp.value;alien=false;clearTimeout(tm);tm=setTimeout(()=>{if(!on)return;if(F)F.go();else fill(inp.value);lst.scrollTop=0;keep();room()},160)};
 inp.addEventListener('input',typed);inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&touch())inp.blur()});clr.addEventListener('click',()=>{inp.value='';typed();inp.focus({preventScroll:true})});
 lst.addEventListener('touchmove',()=>inp.blur(),{passive:true});dm.addEventListener('click',spClose);dm.addEventListener('wheel',e=>e.preventDefault(),{passive:false});
 if(VB){VB.addEventListener('resize',room);VB.addEventListener('scroll',room)}addEventListener('resize',room)}
/* менюто се побира над клавиатурата; ако лентата е под заглавието и няма място, тя отива горе, а при скриване текстът се връща */
function room(t){if(!on)return;const y=BAR.getBoundingClientRect().top,V=VB?VB.height:innerHeight,g=()=>(VB?VB.offsetTop:0)+V-BAR.getBoundingClientRect().bottom-14;
 if(y>1&&(t===true||g()<Math.min(lst.scrollHeight+sp.offsetHeight-lst.offsetHeight,.6*V))){hands++;scrollBy(0,y)}sp.style.maxHeight=Math.max(150,Math.round(g()))+'px'}
function view(w,f){if(w&&!sp)make();if(!sp||on===w)return;const c=sp.contains(document.activeElement);on=w;sp.hidden=dm.hidden=!w;SR.setAttribute('aria-expanded',String(w));SR.title=w?T.hs:SL;SR.setAttribute('aria-label',SR.title);
 if(w){const n=$('.fnp');if(n)n.hidden=true;room(f&&touch());if(f)inp.focus({preventScroll:true})}else if(c)SR.focus({preventScroll:true})}
function fill(q,l,y){const k=kind();F=null;inp.value=q||'';clr.hidden=!inp.value;alien=!!l;lst.innerHTML='';cnt.textContent=q?T.wait:hint();
 index(k).then(X=>{if(k!==kind())return;F=finder(inp,cnt,lst,X,PAGE);if(l&&alien)F.same(l);else F.go();if(y)lst.scrollTop=y;room()},()=>{cnt.textContent=T.err})}
function keep(){if(!alien)SS.s('sq.'+R.lang,JSON.stringify({q:inp.value,y:Math.round(lst.scrollTop),k:kind()}))}
const sps=z=>on?{sp:{q:inp.value,l:z||!inp.value?null:ids()}}:{},again=()=>{if(on)fill(alien?was().q:inp.value)};
function spOpen(){if(busy||on)return;const w=was();state({o:spot(),sp:undefined});try{history.pushState({n:hi+1,sp:1},'');hm=++hi;SS.s('hi',hi);SS.s('hm',hm);$$('[data-go=f]').forEach(b=>b.disabled=true)}catch(_){}view(true,!w.q);fill(w.q,null,w.k===kind()?w.y:0)}
function spClose(){if(busy||!on)return;keep();const s=history.state||{};view(false);if(s.sp===1){busy=setTimeout(()=>busy=0,800);history.back()}else{state({sp:undefined,o:undefined,q:undefined,l:undefined,y:undefined});if(s.o)hold(s.o)}}
/* след “назад”, “напред” или препратка в страницата: менюто е както в това място, а текстът – там, където е бил */
function sync(){clearTimeout(busy);busy=0;const s=history.state||{};if(s.o){hold(s.o);if(s.sp!==2)state({o:undefined})}if(!SR)return;if(!s.sp)view(false);else if(!on){const w=was();view(true);fill(s.q??w.q,s.l,s.y??w.y)}}
document.addEventListener('click',e=>{const a=on&&e.target.closest&&e.target.closest('a[href]');if(a&&a!==SR&&!(e.ctrlKey||e.metaKey||e.shiftKey)){keep();state({q:inp.value,l:alien?ids():undefined,y:Math.round(lst.scrollTop),o:spot()})}},true);
if(SR){SR.setAttribute('role','button');SR.setAttribute('aria-expanded','false');SR.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();SR.click()}});SR.addEventListener('pointerdown',()=>{index(kind()).catch(()=>{})})}
const tf=$('#tf');if(tf){const no=document.createElement('p');no.className='cntr';no.setAttribute('role','status');no.hidden=true;no.textContent=T.none;tf.after(no);const F=s=>s.toLowerCase().normalize('NFD').replace(/([a-z])[\u0300-\u036f]+/g,'$1').normalize('NFC').replace(/[-–—\u2011]/g,' ').replace(/[∗⋆]/g,'*').trim();$$('.tm').forEach(a=>a.dataset.k=F($('div',a).textContent));tf.addEventListener('input',()=>{const v=F(tf.value),w=v.split(/\s+/).filter(Boolean);$$('.tm').forEach(a=>a.hidden=!w.every(y=>a.dataset.k.includes(y)));fin(v)});const fin=v=>{no.hidden=$$('.tm').some(a=>!a.hidden);$$('.tm').forEach(a=>a.style.display=a.hidden?'none':'');$$('.al').forEach(h=>h.style.display=v?'none':'')};if(at&&at.l){tf.value=at.q;const m=new Set(at.l);$$('.tm').forEach(a=>a.hidden=!m.has(a.dataset.i));fin(1)}}
/* ---- автор (variables.js) и проверка за нова версия ---- */
const A=window.MSQF_AUTHOR||{};if(A.name)$$('[data-author]').forEach(x=>{x.innerHTML='';x.append(T.author);const y=document.createElement(A.site?'a':'span');y.textContent=(EN&&A.name_en||A.name).replace(/-/g,'\u2011');if(A.site){y.href=A.site;y.rel='author noopener'}x.append(y);x.hidden=false});
let last=0;async function upd(){if(!/^https?:$/.test(location.protocol)||Date.now()-last<20000)return;last=Date.now();try{const r=await fetch('build.json?_='+Date.now().toString(36),{cache:'no-store'});if(!r.ok)return;const b=(await r.json()).build,c=$('meta[name=site-build]').content;const u=new URL(location.href);if(b&&b!==c&&u.searchParams.get('v')!==b){u.searchParams.set('v',b);pass(PAGE,{...spot(),...sps(1)});SS.s('hr','1');location.replace(u.href)}}catch(_){}}
addEventListener('pageshow',upd);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')upd()});
/* връщане от друга страница (кеш на браузъра): изгледът е последният избран */
addEventListener('pagehide',()=>$$('input.sb').forEach(i=>i.defaultValue=i.value)); // Safari изпразва полетата с autocomplete=off при връщане от кеша
addEventListener('pageshow',e=>{if(!e.persisted)return;SS.d('at');for(const k of['theme','fs','mode'])st[k]=k==='fs'?+(LS.g(k)||17):LS.g(k)||st[k];st.ed=!EN&&LS.g('ed')==='1';hist();apply();sync()});
addEventListener('hashchange',()=>{const i=decodeURIComponent(location.hash.slice(1));reveal(i);if(i&&B.classList.contains('outline'))put({i,d:4})});
(OP[PAGE]||[]).forEach(i=>{const x=document.getElementById(i);x&&x.matches('.s1,.s2')&&x.classList.add('open')});let ret=null;{const s=history.state;if(s&&s.o){if(!at)ret=s.o;if(at||s.sp!==2)state({o:undefined})}}
hist(true);apply();
if(at||ret){const a=at||ret;if(a.o)reveal(a.i);hold(a)}else if(location.hash){const i=decodeURIComponent(location.hash.slice(1));reveal(i);if(i!=='top')hold({i,d:4})}
if(SR){const s=history.state||{},w=was();if(at&&at.sp){const{sp:x,...o}=at;state({sp:2,o});view(true);fill(x.q,x.l)}else if(s.sp){view(true);fill(s.q??w.q,s.l,s.y??w.y)}}
window.MSQF={at,IT,cut,lay,tex:()=>tex(blocks),pending:()=>blocks.filter(b=>!done.has(b)).length,spot,put,hold,pass,reveal,shut,line,points,sps,again,where:()=>{wl=null;where()}};
if(window.SQ&&SR)spOpen();
})();
