'use strict';
const $=id=>document.getElementById(id);
const Q=new URLSearchParams(location.search), STILL=Q.has('still');
const SEC=[['Welcome',0],['Building',3],['Infrastructure',11],['Journeys',20],['Scenarios',25],['Prepaid services',41],['Experience',62],['Delivery',77]];
const secOf=i=>SEC.reduce((a,s,k)=>i>=s[1]?k:a,0);
const stage=$('stage'), rows=[], tabs=[];
let cur=-1, step=0, api=null, paused=false, clock=0, last=0;

/* one slide at a time: build(slide) returns {el, steps, dur, show(step), frame(t)} */
function open(i,atEnd){
  i=(i+S.length)%S.length;
  const old=stage.lastElementChild;
  if(api&&api.stop)api.stop();
  api=build(S[i],i); cur=i; clock=0; step=0;
  api.steps=api.steps||1;
  stage.append(api.el);
  if(old){old.classList.add('out');setTimeout(()=>old.remove(),STILL?0:750)}
  setStep(STILL||atEnd?api.steps-1:0);
  mark(i);
}
function setStep(k){step=Math.max(0,Math.min(k,api.steps-1));clock=0;
  api.el.querySelectorAll('[data-k]').forEach(e=>{const j=+e.dataset.k;e.classList.toggle('on',j<=step);e.classList.toggle('now',j===step)});
  if(api.show)api.show(step);progress()}
function next(){if(step<api.steps-1)setStep(step+1);else open(cur+1)}
function back(){if(step>0)setStep(step-1);else open(cur-1,true)}
function pause(v){paused=v===undefined?!paused:v;stage.classList.toggle('paused',paused);$('play').textContent=paused?'Resume':'Pause';
  stage.querySelectorAll('img.walk').forEach(w=>w.src=paused?w.dataset.still:w.dataset.gif)}
function progress(){$('fill').style.width=(100*(cur+(step+1)/api.steps)/S.length)+'%';$('num').textContent=(cur+1)+' / '+S.length}
const stepMs=()=>api.dur||1900, holdMs=()=>api.hold||3200;
function tick(t){
  const dt=Math.min(100,t-last); last=t;
  if(!paused&&!STILL){clock+=dt;
    if(step<api.steps-1){if(clock>stepMs())setStep(step+1)}
    else if(clock>holdMs())open(cur+1);
    api.t=(api.t||0)+dt/1000}
  if(api.frame)api.frame(STILL?3.2:api.t||0);
  if(!STILL)requestAnimationFrame(tick)}

function fit(){const w=$('view').clientWidth,h=$('view').clientHeight,k=Math.min(w/1280,h/720);stage.style.transform=`translate(${(w-1280*k)/2}px,${(h-720*k)/2}px) scale(${k})`}
function mark(i){rows.forEach((r,k)=>r.classList.toggle('on',k===i));const c=secOf(i);
  tabs.forEach((t,k)=>t.classList.toggle('on',k===c));
  const tb=$('tabs'),t=tabs[c];tb.scrollTo({left:t.offsetLeft-tb.offsetLeft-(tb.clientWidth-t.offsetWidth)/2,behavior:'smooth'})}
function menu(o){const l=$('list');l.classList.toggle('open',o);if(o&&rows[cur])rows[cur].scrollIntoView({block:'center'})}
function jump(i){menu(false);pause(false);open(i)}
function el(tag,parent,fn){const e=document.createElement(tag);if(fn)e.onclick=()=>{e.blur();fn()};parent.append(e);return e}
SEC.forEach(([name,first],k)=>{const t=el('button',$('tabs'),()=>jump(first));t.textContent=name;tabs.push(t);
  el('h3',$('list')).textContent=name;const end=SEC[k+1]?SEC[k+1][1]:S.length;
  for(let i=first;i<end;i++){const r=el('button',$('list'),()=>jump(i));el('i',r).textContent=i+1;el('span',r).textContent=S[i].title;rows.push(r)}});

$('play').onclick=()=>pause();$('step').onclick=next;$('back').onclick=back;
$('skip').onclick=()=>open(cur+1);$('prev').onclick=()=>open(cur-1);
$('menu').onclick=()=>{$('menu').blur();menu(!$('list').classList.contains('open'))};$('close').onclick=()=>menu(false);
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
$('view').addEventListener('click',e=>{
  if($('list').classList.contains('open')){menu(false);return}
  if(!e.target.closest('[data-hot]'))pause()});
$('track').onclick=e=>{const r=$('track').getBoundingClientRect();open(Math.floor((e.clientX-r.left)/r.width*S.length))};
addEventListener('keydown',e=>{const act={Space:()=>pause(),KeyK:()=>pause(),ArrowRight:next,PageDown:next,Enter:next,ArrowLeft:back,PageUp:back,
  ArrowDown:()=>open(cur+1),ArrowUp:()=>open(cur-1),KeyF:()=>$('full').click(),KeyM:()=>$('menu').click(),Escape:()=>menu(false)}[e.code];
  if(act){e.preventDefault();act()}});
addEventListener('resize',fit);
if(STILL)document.body.classList.add('still');
fit();if(!STILL&&location.search)history.replaceState(null,'',location.pathname);
open(STILL?(+Q.get('s')||1)-1:0);requestAnimationFrame(t=>{last=t;tick(t)});
