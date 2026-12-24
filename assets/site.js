/* MSQF26: менюта, съдържание, режими, формули, бележки, търсене. Работи и при локално отваряне. */
(()=>{'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],R=document.documentElement,B=document.body;
const LS={g(k){try{return localStorage.getItem('msqf26.'+k)}catch(_){return null}},s(k,v){try{localStorage.setItem('msqf26.'+k,v)}catch(_){}}};
/* ---- надписи ---- */
const EN=R.lang==='en',T=EN?{outline:'outline',full:'full text',start:'beginning',close:'Close',left:'left',right:'right',scroll:'Scroll the formula',hint:'The search is in the text of all lectures. One can also search by a part of a word.',found:'Places found: ',first:' (the first 150 are shown)',none:'No places found.',author:'Author: '}:{outline:'по точки',full:'пълен текст',start:'начало',close:'Затвори',left:'наляво',right:'надясно',scroll:'Превъртане на формулата',hint:'Търсенето е в текста на всички лекции. Може да се търси и по част от дума.',found:'Намерени места: ',first:' (показани са първите 150)',none:'Няма намерени места.',author:'Автор: '};
/* ---- изглед ---- */
const st={theme:LS.g('theme')||'auto',fs:+(LS.g('fs')||17),mode:LS.g('mode')||'full',ed:LS.g('ed')==='1'};
const mq=matchMedia('(prefers-color-scheme:dark)');
function apply(){R.dataset.theme=st.theme==='auto'?(mq.matches?'dark':'light'):st.theme;R.style.setProperty('--fs',st.fs+'px');B.classList.toggle('show-ed',st.ed);B.classList.toggle('outline',st.mode==='outline'&&!!$('.s1'));
 $$('[data-set]').forEach(b=>{const[k,v]=b.dataset.set.split(':');b.setAttribute('aria-pressed',String(String(st[k]===true?1:st[k]===false?0:st[k])===v))});where()}
mq.addEventListener&&mq.addEventListener('change',apply);
document.addEventListener('click',e=>{const t=e.target.closest('button,a,h2,h3');
 if(!e.target.closest('.dd'))$$('.pop').forEach(p=>p.hidden=true);
 if(!t)return;
 if(t.dataset.menu){const p=$('#'+t.dataset.menu),h=p.hidden;$$('.pop').forEach(q=>q.hidden=true);p.hidden=!h;t.setAttribute('aria-expanded',String(h));return}
 if(t.dataset.set){const[k,v]=t.dataset.set.split(':');st[k]=k==='ed'?v==='1':v;LS.s(k,v);keep(apply);return}
 if(t.dataset.fs){st.fs=Math.max(14,Math.min(24,st.fs+ +t.dataset.fs));LS.s('fs',st.fs);keep(()=>{apply();refit()});return}
 if(t.dataset.toc!==undefined){drawer($('#toc').hidden);return}
 if(t.dataset.go){t.dataset.go==='b'?history.back():history.forward();return}
 if((t.tagName==='H2'||t.tagName==='H3')&&B.classList.contains('outline')&&!e.target.closest('a')){t.parentNode.classList.toggle('open');lazy();return}
 if(t.matches('.fn a')){e.preventDefault();note(t.getAttribute('href').slice(1));return}
 if(t.matches('.fnp .x')){$('.fnp').hidden=true;return}
 const h=t.getAttribute&&t.getAttribute('href');if(h&&h[0]==='#'&&h.length>1){drawer(false);reveal(decodeURIComponent(h.slice(1)))}
});
function keep(f){const y0=72,a=$$('.card p,.card .eq,.pg').find(x=>x.getBoundingClientRect().bottom>y0),t=a&&a.getBoundingClientRect().top;f();if(a&&a.offsetParent)scrollBy(0,a.getBoundingClientRect().top-t)}
function reveal(id){const x=document.getElementById(id);if(!x)return;let s=x.closest('section');while(s){s.classList.add('open');s=s.parentElement.closest('section')}}
const sb=$('#q');
/* ---- език: бутонът води до същото място на другия език (същия абзац или същия раздел) ---- */
function spot(){if(scrollY<260||!$('.where'))return'';let x=null;
 if(B.dataset.same!==undefined)x=$$('main p[id],main .eq[id]').find(x=>x.offsetParent&&x.getBoundingClientRect().bottom>200);
 else $$('main section[id^="sec-"],#bib').forEach(s=>{if(s.getBoundingClientRect().top<140)x=s});
 return x&&x.id?'#'+x.id:''}
document.addEventListener('click',e=>{const t=e.target.closest('a[data-lang]');if(t)t.href=t.getAttribute('href').split('#')[0].split('?')[0]+(sb&&sb.value?'?q='+encodeURIComponent(sb.value):'')+spot()},true);
/* ---- съдържание и текущ раздел ---- */
function drawer(o){const d=$('#toc');if(!d)return;d.hidden=!o;$('.dim').hidden=!o;if(o){const c=$('#toc a.on');c&&c.scrollIntoView({block:'center'})}}
const dim=$('.dim');dim&&dim.addEventListener('click',()=>drawer(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'){drawer(false);$$('.pop').forEach(p=>p.hidden=true);const f=$('.fnp');if(f)f.hidden=true}});
const heads=$$('section.s1,section.s2,.pg[data-h]');let wl=null;
function where(){const w=$('.where');if(!w)return;let c=null;for(const s of heads){if(s.getBoundingClientRect().top<120)c=s;else if(!s.matches('.s1'))break}
 const m=st.mode==='outline'?T.outline:T.full,t=c?(c.dataset.h||(($('.hn',c).textContent?'§\u202f'+$('.hn',c).textContent+' ':'')+$('h2>span,h3>span',c).textContent.replace(/\s+/g,' '))):T.start;const k=(w.dataset.p||'')+t;if(k!==wl){w.textContent=k;wl=k}
 const id=c&&c.id;$$('#toc a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id))}
let tk=0;addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;where()})}},{passive:true});
/* ---- бележки под линия ---- */
function note(id){const n=document.getElementById(id);if(!n)return;let f=$('.fnp');if(!f){f=document.createElement('div');f.className='fnp';f.innerHTML='<button class="x" aria-label="'+T.close+'">✕</button><p></p>';B.append(f)}const p=$('p',f);p.innerHTML='';const s=$('div',n);tex([s]).then(()=>{p.innerHTML='<b>'+n.dataset.k+'.</b> '+s.innerHTML});f.hidden=false}
/* ---- формули: MathJax, когато наближат екрана; без него остава MathML ---- */
let ready=null;function mj(){return ready||(ready=new Promise(r=>{const t=()=>window.MathJax&&MathJax.startup&&MathJax.startup.promise?MathJax.startup.promise.then(()=>r(true)):setTimeout(t,60);t()}))}
let chain=Promise.resolve();const done=new WeakSet();
function tex(els){const e=els.filter(x=>x&&!done.has(x)&&x.querySelector('math'));e.forEach(x=>done.add(x));if(!e.length)return chain;return chain=chain.then(mj).then(()=>MathJax.typesetPromise(e)).then(()=>e.forEach(fit)).catch(()=>{})}
const blocks=$$('.card p,.card .eq,.card h2,.card h3,.card h4,figcaption,td,.bi,.note>div,.lc li,.toc a,.tm,.res').filter(x=>x.querySelector('math'));
let io=null;if('IntersectionObserver'in window){let q=[],w=0;io=new IntersectionObserver(es=>{es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);q.push(x.target)}});if(q.length&&!w){w=1;setTimeout(()=>{const a=q.splice(0);w=0;for(let i=0;i<a.length;i+=8)tex(a.slice(i,i+8))},20)}},{rootMargin:'1100px 0px'});blocks.forEach(b=>io.observe(b))}else tex(blocks);
function lazy(){if(io)blocks.forEach(b=>{if(!done.has(b)){io.unobserve(b);io.observe(b)}})}
/* широките формули: номерът отдолу -> леко свиване -> плъзгач */
function fit(b){$$('mjx-container',b).forEach(c=>{if(c.closest('.eqs'))return;c.classList.remove('ws');const p=c.closest('p,li,td,.bi,figcaption');if(p&&p.clientWidth&&c.getBoundingClientRect().width>p.clientWidth+1)c.classList.add('ws')});const E=b.matches('.eq')?[b]:$$('.eq',b);E.forEach(e=>{const s=$('.eqs',e),v=$('mjx-container>svg',s);if(!v)return;const c=v.parentNode;c.style.fontSize='';e.classList.remove('below');const o=$('.sld',e);if(o)o.remove();if(!e.clientWidth)return;
 const need=()=>v.getBoundingClientRect().width+($('.fg,.tk',s)?70:0);let w=need();if(w<=s.clientWidth+1)return;e.classList.add('below');if(w<=s.clientWidth+1)return;const k=s.clientWidth/w;if(k>=.8){c.style.fontSize=(k*99.4).toFixed(1)+'%';return}c.style.fontSize='88%';w=need();if(w<=s.clientWidth+1)return;
 const d=document.createElement('div');d.className='sld';d.innerHTML='<button aria-label="'+T.left+'">←</button><input type="range" min="0" max="1000" value="0" aria-label="'+T.scroll+'"><button aria-label="'+T.right+'">→</button>';e.append(d);const r=$('input',d),m=()=>s.scrollWidth-s.clientWidth;r.oninput=()=>{s.scrollLeft=m()*r.value/1000};s.onscroll=()=>{r.value=1000*s.scrollLeft/(m()||1)};const[l,g]=$$('button',d);l.onclick=()=>s.scrollBy({left:-160,behavior:'smooth'});g.onclick=()=>s.scrollBy({left:160,behavior:'smooth'})})}
function refit(){$$('.eq').forEach(e=>{if(done.has(e))fit(e)})}let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;clearTimeout(refit.t);refit.t=setTimeout(refit,150)}});
/* ---- търсене ---- */
if(sb&&window.MSQF_INDEX){const N=s=>s.toLowerCase().replace(/[\u00ad]/g,'').replace(/ѝ/g,'и').replace(/[’‘]/g,"'").normalize('NFC'),I=window.MSQF_INDEX,L=window.MSQF_LECT,out=$('#out'),cn=$('#cn'),E=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));let tm=0;
 I.forEach(x=>x.n=N(x.h+' '+x.t));
 const go=()=>{const w=N(sb.value).split(/\s+/).filter(x=>x.length>1);out.innerHTML='';if(!w.length){cn.textContent=T.hint;return}
  const r=I.filter(x=>w.every(y=>x.n.includes(y)));cn.textContent=r.length?(T.found+r.length+(r.length>150?T.first:'')):T.none;
  out.innerHTML=r.slice(0,150).map(x=>{const t=x.t,n=N(t);let p=n.indexOf(w[0]);if(p<0)p=0;const a=Math.max(0,p-70);let s=E((a?'… ':'')+t.slice(a,p+170)+(p+170<t.length?' …':''));w.forEach(y=>{s=s.replace(new RegExp(y.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/'/g,"['’‘]"),'gi'),m=>'<mark>'+m+'</mark>')});return '<a class="res" href="'+x.l+'.html#'+x.a+'"><b>'+E(L[x.l])+(x.s?', §\u202f'+x.s:'')+(x.h?' '+E(x.h):'')+'</b>'+s+'</a>'}).join('');
  try{history.replaceState(null,'','?q='+encodeURIComponent(sb.value))}catch(_){}};
 sb.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(go,160)});const q=new URLSearchParams(location.search).get('q');if(q)sb.value=q;go()}
const tf=$('#tf');if(tf)tf.addEventListener('input',()=>{const v=tf.value.toLowerCase().trim();$$('.tm').forEach(a=>a.hidden=!!v&&!a.textContent.toLowerCase().includes(v));$$('.tm').forEach(a=>a.style.display=a.hidden?'none':'');$$('.al').forEach(h=>h.style.display=v?'none':'')});
/* ---- автор (variables.js) и проверка за нова версия ---- */
const A=window.MSQF_AUTHOR||{};if(A.name)$$('[data-author]').forEach(x=>{x.innerHTML='';x.append(T.author);const y=document.createElement(A.site?'a':'span');y.textContent=EN&&A.name_en||A.name;if(A.site){y.href=A.site;y.rel='author noopener'}x.append(y);x.hidden=false});
let last=0;async function upd(){if(!/^https?:$/.test(location.protocol)||Date.now()-last<20000)return;last=Date.now();try{const r=await fetch('build.json?_='+Date.now().toString(36),{cache:'no-store'});if(!r.ok)return;const b=(await r.json()).build,c=$('meta[name=site-build]').content;const u=new URL(location.href);if(b&&b!==c&&u.searchParams.get('v')!==b){u.searchParams.set('v',b);location.replace(u.href)}}catch(_){}}
addEventListener('pageshow',upd);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')upd()});
addEventListener('hashchange',()=>{reveal(decodeURIComponent(location.hash.slice(1)));const x=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(x&&B.classList.contains('outline'))x.scrollIntoView()});
apply();if(location.hash)reveal(decodeURIComponent(location.hash.slice(1)));
/* след преобразуването на формулите над целта позицията се коригира */
if(location.hash){const id=decodeURIComponent(location.hash.slice(1));let moved=false;['wheel','touchstart','keydown'].forEach(n=>addEventListener(n,()=>moved=true,{once:true,passive:true}));[250,700,1500].forEach(t=>setTimeout(()=>{const x=document.getElementById(id);if(x&&!moved)x.scrollIntoView()},t))}
window.MSQF={tex:()=>tex(blocks),pending:()=>blocks.filter(b=>!done.has(b)).length};
})();
