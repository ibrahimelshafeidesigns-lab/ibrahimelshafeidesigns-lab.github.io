'use strict';
/* every slide design; build(d,i) -> {el, steps, dur, hold, show, frame, stop} */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const A='a/';
const PH=['photo_t1','photo_t3','photo_t4','photo_z1','photo_t5','photo_z3','photo_t6','photo_z2','photo_t2','photo_z5','photo_z6','photo_z4','photo_holo','photo_closing','photo_title'];
const ph=i=>A+PH[((i%PH.length)+PH.length)%PH.length]+'.jpg';
const d0=(s)=>`style="--d:${s}s"`;
function make(cls,html){const e=document.createElement('section');e.className='sl '+cls;e.innerHTML=html;return e}
const head=(kick,title,sub)=>`<div class="kick up">${esc(kick)}</div><h1 class="tt up" ${d0(.1)}>${esc(title)}</h1>${sub?`<p class="sub up" ${d0(.2)}>${esc(sub)}</p>`:''}`;
const chrome=(i,label)=>`<div class="brand">SECTOR</div><div class="pg">${esc(label||'')} &nbsp; ${String(i+1).padStart(2,'0')}</div>`;
const photoBg=(src,cls)=>`<div class="bg ${cls||''}" style="background-image:url(${src})"></div>`;
const walker=(style,dark)=>{const k=dark?'light':'walk';return `<img class="walk" src="${A}walk_${k}.gif" data-gif="${A}walk_${k}.gif" data-still="${A}happy_${k}.png" style="${style}" alt="">`};
const hot=(to,cls,style,inner)=>`<button data-hot class="${cls}" style="${style||''}" data-to="${to}">${inner}</button>`;
const wire=e=>e.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>{b.blur();jump(+b.dataset.to)});
const scenAt=n=>S.findIndex(x=>x.k==='scen'&&x.num===n);
function canvas(e,cls){const c=document.createElement('canvas');c.className=cls||'';c.width=2560;c.height=1440;e.prepend(c);const g=c.getContext('2d');g.scale(2,2);return g}
function dust(g,t,rgb){g.clearRect(0,0,1280,720);g.globalCompositeOperation='lighter';
  for(let i=0;i<120;i++){const x=(i*769)%1280+Math.sin(t*.6+i)*16,y=(((i*331)%720-t*(8+(i%9)*4))%720+720)%720;
    g.fillStyle=`rgba(${rgb||'127,233,255'},${.12+.35*Math.abs(Math.sin(t+i))})`;g.beginPath();g.arc(x,y,(i%5)/3+.5,0,7);g.fill()}}

const R={};
R.hero=(d,i)=>{const e=make('hero',`${photoBg(A+'photo_title.jpg','still')}<div class="bg still twin" style="background-image:url(${A}twin.jpg)"></div><div class="beam"></div><div class="shade left"></div>
  ${chrome(i,'LIVE DIGITAL TWIN')}<div class="kick up" style="top:150px">The building that understands you</div><h1 class="giant">SECTOR</h1>
  <p class="lede up" ${d0(.6)}>${esc(d.sub)}</p><div class="stats">${d.chips.map((c,j)=>`<div class="glass up" ${d0(.8+j*.1)}><span>${esc(c)}</span></div>`).join('')}</div>`);
  const g=canvas(e);e.querySelector('canvas').style.zIndex=2;
  return {el:e,hold:8000,frame:t=>{dust(g,t);e.style.setProperty('--x',(STILL?60:58+34*Math.sin(t*.55))+'%')}}};

R.zones=(d,i)=>{const at=z=>S.findIndex(x=>x.k==='divider'&&x.zone===z);
  const e=make('zones',`${photoBg(ph(3),'dim')}${chrome(i,'YOUR VISIT')}${head('Your visit',d.title,d.sub)}
  <div class="grid3">${d.z.map((z,j)=>{const [a,b]=z[0].split('|');return hot(at(j+1),'glass tile up','--d:'+(.3+j*.1)+'s',`<em>${String(j+1).padStart(2,'0')}</em><h3>${esc(b.trim())}</h3><p>${esc(z[1])}</p><small>${esc(a.trim())} &rarr;</small>`).replace('<button',`<button data-k="${j}"`)}).join('')}</div>${walker('left:16px;top:540px;height:140px',true)}`);
  wire(e);return {el:e,steps:6,dur:900}};

R.roles=(d,i)=>{const jr={'Tenant':23,'Client or visitor':22,'Facility team':24,'Developer':61};
  const to=t=>{const l=d.links.find(x=>x.t===t);return l?l.to:3};
  const e=make('roles',`${photoBg(ph(6),'dim')}${chrome(i,'CHOOSE YOUR PATH')}${head('Choose your path',d.title,d.sub)}
  <div class="cols4">${d.roles.map((r,j)=>`<div class="col up" data-k="${j}" ${d0(.3+j*.12)}>${hot(jr[r.h],'glass role','',`<em>0${j+1}</em><h3>${esc(r.h)}</h3><p>${esc(r.p)}</p><small>See my journey &rarr;</small>`)}${r.topics.map(t=>hot(to(t),'glass topic','',esc(t))).join('')}</div>`).join('')}</div>`);
  wire(e);return {el:e,steps:4,dur:1200}};

R.divider=(d,i)=>({el:make('divider',`${photoBg(A+d.ph)}<div class="shade left"></div>${chrome(i,'ZONE '+d.zone)}<div class="bignum">0${d.zone}</div>
  <div class="kick up" style="top:300px">Showroom &middot; Zone ${d.zone}</div><h1 class="huge up" ${d0(.15)}>${esc(d.title)}</h1><p class="lede up" style="top:460px;--d:.35s">${esc(d.sub)}</p>
  <div class="floorline"></div><div class="stroll">${walker('height:170px',true)}</div>`),hold:4600});

R.tour=(d,i)=>{const e=make('tour',`${d.shots.map((s,j)=>`<div class="shot" data-k="${j}">${photoBg(A+s[0])}<div class="caption glass"><small>0${j+1} / 0${d.shots.length}</small>${esc(s[1])}</div></div>`).join('')}<div class="shade bottom"></div>${chrome(i,'PHOTO TOUR')}${head('Zone 1 · Photo tour',d.title)}`);
  return {el:e,steps:d.shots.length,dur:2800,hold:2800}};

R.idea=(d,i)=>({el:make('idea',`${photoBg(ph(1),'dim')}${chrome(i,'THE IDEA')}${head('The idea',d.title,d.sub)}
  <svg class="nerve" viewBox="0 0 1180 80"><path d="M20 40 C 180 -10 260 90 420 40 S 660 -10 790 40 S 1040 90 1160 40"/></svg>
  <div class="cols5">${d.c.map((c,j)=>`<div class="glass pillar" data-k="${j}"><em>0${j+1}</em><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div>`).join('')}</div><div class="foot">${esc(d.foot)}</div>`),steps:5,dur:1500});

R.glance=(d,i)=>({el:make('glance',`${photoBg(A+'photo_z1.jpg','side')}<div class="shade right"></div>${chrome(i,'BUILDING')}${head('Building',d.title,d.sub)}
  <div class="rows">${d.rows.map((r,j)=>`<div class="glass frow" data-k="${j}"><div><h3>${esc(r[0][0])}</h3><small>${esc(r[0][1]||'')}</small></div><p>${esc(r[1])}</p></div>`).join('')}</div>`),steps:d.rows.length,dur:1600});

/* 3D holographic building, five tappable levels */
R.levels=(d,i)=>{const e=make('holo',`${chrome(i,'EXPLORE')}${head('Explore',d.title,d.sub)}
  <div class="lvlist">${d.lv.map((l,j)=>`<button data-hot class="glass lv" data-j="${j}"><b>${esc(l.h)}</b><small>${esc(l.s)}</small></button>`).join('')}</div><div class="glass card"></div>`);
  const g=canvas(e), card=e.querySelector('.card'), btn=[...e.querySelectorAll('.lv')], range=[[9,9],[3,8],[2,2],[1,1],[0,0]];
  let sel=0,ang=.62;
  const api={el:e,steps:5,dur:2600,show:k=>{sel=k;const l=d.lv[k];btn.forEach((b,j)=>b.classList.toggle('hot',j===k));
    card.innerHTML=`<h3>${esc(l.h)}</h3><small>${esc(l.s)}</small><ul>${l.b.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><label>How it earns</label><strong>${esc(l.e)}</strong>`;card.classList.remove('flash');void card.offsetWidth;card.classList.add('flash')}};
  btn.forEach(b=>b.onclick=()=>{pause(true);setStep(+b.dataset.j);b.blur()});
  const U=[[-170,-95],[-55,-95],[-55,5],[55,5],[55,-95],[170,-95],[170,100],[-170,100]];
  const prj=(x,y,z,a)=>{const c=Math.cos(a),s=Math.sin(a),X=x*c-z*s,Z=x*s+z*c,k=900/(900+Z);return[600+X*k,500-y*k+Z*k*.34]};
  const poly=(p,f,s,w)=>{g.beginPath();p.forEach((q,j)=>j?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=f;g.fill();g.strokeStyle=s;g.lineWidth=w;g.stroke()};
  api.frame=t=>{const a=ang+Math.sin(t*.3)*.35;g.globalCompositeOperation='source-over';g.clearRect(0,0,1280,720);g.globalCompositeOperation='lighter';
    const sw=(t*130)%500-220;
    for(let f=0;f<10;f++){const y=-160+f*34,on=f>=range[sel][0]&&f<=range[sel][1],rgb=on?'255,206,130':f<1?'90,130,255':'70,200,255',al=on?1:.45;
      const top=U.map(u=>prj(u[0],y+24,u[1],a)),bot=U.map(u=>prj(u[0],y,u[1],a));
      U.forEach((u,j)=>{const n=(j+1)%U.length;poly([bot[j],bot[n],top[n],top[j]],`rgba(${rgb},${on?.13:.04})`,`rgba(${rgb},${al*.65})`,1);
        const m=Math.floor(Math.hypot(U[n][0]-u[0],U[n][1]-u[1])/26);
        for(let w=1;w<m;w++){const q=w/m,x=u[0]+(U[n][0]-u[0])*q,z=u[1]+(U[n][1]-u[1])*q,lit=(w*7+f*3+j)%5===0;g.beginPath();g.moveTo(...prj(x,y+4,z,a));g.lineTo(...prj(x,y+20,z,a));g.strokeStyle=`rgba(${rgb},${al*(lit||on?.9:.18)})`;g.lineWidth=lit?3:1;g.stroke()}});
      poly(top,`rgba(${rgb},${on?.16:.04})`,`rgba(${rgb},${al})`,on?2.2:1);
      if(Math.abs(y-sw)<18)poly(top,'rgba(190,245,255,.14)','rgba(220,252,255,.9)',2)}
    [[-110,40],[110,40],[0,60],[-110,-60],[110,-60]].forEach(([x,z],j)=>{for(let q=0;q<3;q++){const v=(t*.28+q/3+j*.17)%1;g.fillStyle='#eaffff';g.shadowColor='#7fe9ff';g.shadowBlur=16;g.beginPath();g.arc(...prj(x,-170+330*v,z,a),3,0,7);g.fill();g.shadowBlur=0}})};
  return api};

R.stack=(d,i)=>{const col=['#ffd08a','#5fe3ff','#35a8ff','#6a7dff'];
  const e=make('stack',`<div class="gridfloor"></div>${chrome(i,'SYSTEMS')}<div class="kick up">Integration architecture</div><h1 class="tt up" ${d0(.1)}>Four layers.<br><b>One platform.</b></h1>
  ${[3,2,1,0].map((j,z)=>`<div class="iso" data-k="${z}" style="--c:${col[j]};top:${426-z*82}px"></div>`).join('')}
  ${d.layers.map((l,j)=>`<div class="glass layer" data-k="${3-j}" style="--c:${col[j]};top:${168+j*116}px"><em>0${4-j}</em><div><h3>${esc(l[0])}</h3><p>${esc(l[1])}</p></div></div>`).join('')}
  <div class="foot">${esc(d.side.join(' ').replace('Cyber security and data governance','Cyber security and data governance:'))}<br>${esc(d.foot)}</div>`);
  return {el:e,steps:4,dur:1700}};

R.table=(d,i)=>{const [h,...body]=d.rows, per=Math.max(1,Math.ceil(body.length/6)), n=Math.ceil(body.length/per);
  const cols=h[2]==='Medium'?'1.1fr 1.3fr .6fr 1.8fr':h.length===4?'1.15fr 1.25fr 1.15fr 1.4fr':h.length===3?'1fr 2.2fr 1.3fr':'1fr 1.8fr';
  const e=make('table',`${photoBg(ph(i),'dim heavy')}${chrome(i,d.kick)}${head(d.kick,d.title)}
  <div class="tbl ${body.length>11?'tight':body.length>8?'mid':''}" style="--cols:${cols}"><div class="tr th">${h.map(c=>`<span>${esc(c)}</span>`).join('')}</div>
  ${body.map((r,j)=>`<div class="tr" data-k="${Math.floor(j/per)}">${r.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`).join('')}</div>${d.foot?`<div class="foot">${esc(d.foot)}</div>`:''}`);
  return {el:e,steps:n,dur:1100,hold:4500}};

R.risers=(d,i)=>({el:make('risers',`${chrome(i,'INFRASTRUCTURE')}${head('Infrastructure',d.title)}
  <div class="floors"><div class="riser"></div><div class="riser r2"></div>${d.floors.map((f,j)=>`<div class="floor" data-k="${d.floors.length-1-j}"><b>${esc(f[0])}</b>${f[1].map(c=>`<span>${esc(c)}</span>`).join('')}</div>`).join('')}</div>
  <div class="notes">${d.notes.map((n,j)=>`<div class="glass up" ${d0(.3+j*.15)}>${esc(n)}</div>`).join('')}</div><div class="foot">${esc(d.legend)}</div>`),steps:d.floors.length,dur:650,hold:5000});

R.network=(d,i)=>{const pos=d.nodes.map((n,j)=>{const left=j<6,row=j%6;return [left?56:964,150+row*84]});
  const e=make('network',`${chrome(i,'INFRASTRUCTURE')}${head('Infrastructure',d.title)}
  <svg class="links" viewBox="0 0 1280 720">${pos.map((p,j)=>{const x=j<6?p[0]+260:p[0],y=p[1]+34,cx=j<6?490:790;return `<path data-k="${j%6}" d="M${x} ${y} C ${j<6?x+110:x-110} ${y} ${j<6?cx-110:cx+110} 390 ${cx} 390"/>`}).join('')}</svg>
  <div class="core"><i></i><i></i><h3>${esc(d.core[0])}</h3><p>${esc(d.core[1])}</p><small>${esc(d.core[2])}</small></div>
  ${d.nodes.map((n,j)=>`<div class="glass node" data-k="${j%6}" style="left:${pos[j][0]}px;top:${pos[j][1]}px"><b>${esc(n[0])}</b><small>${esc(n[1])}</small></div>`).join('')}<div class="foot">${esc(d.foot)}</div>`);
  return {el:e,steps:6,dur:900,hold:4500}};

R.day=(d,i)=>({el:make('day',`${photoBg(ph(4),'dim')}${chrome(i,'JOURNEYS')}${head('Journeys','A day at Sector',d.sub)}
  <div class="timeline">${d.ev.map((v,j)=>`<div class="ev" data-k="${j}"><time>${esc(v[0])}</time><div class="glass"><b>${esc(v[1])}</b><p>${esc(v[2])}</p></div></div>`).join('')}</div>`),steps:d.ev.length,dur:1900});

R.journey=(d,i)=>{const e=make('journey',`${photoBg(ph(i+2),'dim heavy')}${chrome(i,'JOURNEYS')}${head('Journeys',d.title)}
  <div class="path"><i></i></div>${d.heads.map((h,j)=>`<div class="stop" data-k="${j}" style="left:${190+j*176}px"><u>${j+1}</u><h3>${esc(h)}</h3></div>`).join('')}
  ${d.rows.map((r,k)=>`<div class="rl" style="top:${318+k*108}px">${esc(r[0])}</div>${r[1].map((c,j)=>`<div class="glass jc" data-k="${j}" style="left:${190+j*176}px;top:${318+k*108}px">${esc(c)}</div>`).join('')}`).join('')}
  <div class="foot">${esc(d.foot)}</div><div class="follow">${walker('height:112px',true)}</div>`);
  const w=e.querySelector('.follow'),bar=e.querySelector('.path i');
  return {el:e,steps:6,dur:2000,show:k=>{w.style.left=(232+k*176)+'px';bar.style.width=(k*20)+'%'}}};

/* thirty scenarios, five different stagings */
const SPOT=[[300,390],[430,330],[640,290],[330,280],[760,350],[520,380]];
const hudBits=s=>`<b>${esc(s.h)}</b><p>${esc(s.p)}</p><span class="chip">${esc(s.tag)}</span>`;
const SC=[
 (d,i)=>{ /* camera: the view moves to each step */
  const e=make('scen cam',`${photoBg(ph(d.num+1),'cam')}<div class="shade bottom"></div>${chrome(i,'SCENARIO '+d.num+' / 30')}${head(d.kick+' · '+d.num,d.name)}
  <div class="lock"><s></s><s></s><div class="glass call"><b></b><span></span></div></div>
  <div class="rail">${d.st.map((s,j)=>`<div class="glass rs" data-k="${j}"><small>0${j+1}</small><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></div>`).join('')}</div>`);
  const bg=e.querySelector('.cam'),lk=e.querySelector('.lock');
  return {el:e,show:k=>{const [x,y]=SPOT[(k+d.num)%6];lk.style.left=x+'px';lk.style.top=y+'px';bg.style.transformOrigin=`${x/12.8}% ${y/7.2}%`;bg.style.transform=`scale(${1.18+(k%3)*.14})`;
    lk.querySelector('b').textContent=d.st[k].h;lk.querySelector('span').textContent=d.st[k].tag}}},
 (d,i)=>({el:make('scen list',`${photoBg(ph(d.num+2))}<div class="shade right strong"></div>${chrome(i,'SCENARIO '+d.num+' / 30')}<div class="outline">${String(d.num).padStart(2,'0')}</div>
  <div class="panel">${head(d.kick,d.name)}<div class="flow">${d.st.map((s,j)=>`<div class="fs" data-k="${j}"><u>${j+1}</u><div class="glass">${hudBits(s)}</div></div>`).join('')}</div></div>`)}),
 (d,i)=>{ /* orbit around a live core */
  const P=[[640,185],[975,285],[975,500],[640,590],[305,500],[305,285]];
  const e=make('scen orbit',`${chrome(i,'SCENARIO '+d.num+' / 30')}${head(d.kick+' · '+d.num,d.name)}
  <svg class="links" viewBox="0 0 1280 720"><circle cx="640" cy="392" r="128"/><circle class="c2" cx="640" cy="392" r="166"/>${P.map((p,j)=>`<path data-k="${j}" d="M640 392 L${p[0]} ${p[1]}"/>`).join('')}</svg>
  <div class="core"><em></em><span></span></div>${d.st.map((s,j)=>`<div class="glass on6" data-k="${j}" style="left:${P[j][0]-135}px;top:${P[j][1]-52}px"><b>${j+1}. ${esc(s.h)}</b><p>${esc(s.p)}</p></div>`).join('')}`);
  const em=e.querySelector('.core em'),sp=e.querySelector('.core span');
  return {el:e,show:k=>{em.textContent='0'+(k+1);sp.textContent=d.st[k].tag}}},
 (d,i)=>({el:make('scen wave',`${photoBg(ph(d.num+5),'dim')}${chrome(i,'SCENARIO '+d.num+' / 30')}${head(d.kick+' · '+d.num,d.name)}
  <svg class="links" viewBox="0 0 1280 720">${[0,1,2,3,4].map(j=>{const x=140+j*200,a=j%2?470:310,b=j%2?310:470;return `<path data-k="${j+1}" d="M${x} ${a} C ${x+100} ${a} ${x+100} ${b} ${x+200} ${b}"/>`}).join('')}</svg>
  ${d.st.map((s,j)=>`<div class="pin" data-k="${j}" style="left:${140+j*200}px;top:${j%2?470:310}px"><u>${j+1}</u><div class="glass ${j%2?'below':'above'}">${hudBits(s)}</div></div>`).join('')}`)}),
 (d,i)=>({el:make('scen deck',`${photoBg(ph(d.num+7),'dim')}${chrome(i,'SCENARIO '+d.num+' / 30')}${head(d.kick+' · '+d.num,d.name)}
  <div class="grid3 six">${d.st.map((s,j)=>`<div class="glass dc" data-k="${j}"><em>0${j+1}</em>${hudBits(s)}</div>`).join('')}</div>`)})
];
R.scen=(d,i)=>{const api=SC[(d.num-1)%5](d,i);api.steps=6;api.dur=1900;api.hold=3400;
  api.el.insertAdjacentHTML('beforeend',`<div class="verdict" data-k="5">${esc(d.foot)}</div>${hot(2,'menu-hot','','&#9776; Menu')}`);wire(api.el);return api};

R.wallet=(d,i)=>({el:make('wallet',`${photoBg(ph(8),'dim heavy')}${chrome(i,'PREPAID SERVICES')}${head('Prepaid services',d.title,d.sub)}
  <div class="coin"><i></i><i></i><b>L.E.</b><span>one wallet</span></div>
  <div class="wl">${d.c.map((c,j)=>`<div class="glass wr" data-k="${j}"><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div>`).join('')}</div><div class="foot">${esc(d.foot)}</div>`),steps:5,dur:1500});

R.phone=(d,i)=>({el:make('phoneS',`${photoBg(ph(i),'dim heavy')}${chrome(i,'PREPAID SERVICES')}${head('Prepaid services',d.title)}
  <div class="device up" ${d0(.3)}><div class="island"></div><img src="${A+d.img}" alt=""></div>
  <div class="side2">${d.c.map((c,j)=>`<div class="glass" data-k="${j}"><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div>`).join('')}</div>`),steps:2,dur:2000,hold:4500});

R.tap=(d,i)=>{const e=make('tapS',`${photoBg(ph(9),'dim heavy')}${chrome(i,'TRY IT')}${head('Try it',d.title,d.sub)}
  <div class="btns">${d.btn.map((b,j)=>`<button data-hot class="glass" data-j="${j}">${esc(b)}</button>`).join('')}</div>
  <div class="glass wcard"><small>SECTOR Smart Wallet</small><strong>L.E. 250.00</strong><p>Available prepaid credit</p><span>Tap a service</span></div>`);
  const c=e.querySelector('.wcard'),btn=[...e.querySelectorAll('.btns button')];let raf;
  const pay=j=>{const r=d.res[j],low=j===5,to=parseFloat(r[1].match(/\d[\d.]*/)[0]);btn.forEach((b,x)=>b.classList.toggle('hot',x===j));
    c.classList.toggle('low',low);c.innerHTML=`<small>${esc(r[0])}</small><strong></strong><p>${esc(r[2])}</p><span>${esc(r[3])}</span>`;
    const st=c.querySelector('strong'),t0=performance.now();cancelAnimationFrame(raf);
    const up=t=>{const q=STILL?1:Math.min(1,(t-t0)/600);st.textContent='L.E. '+(250+(to-250)*q).toFixed(2);if(q<1)raf=requestAnimationFrame(up)};up(t0)};
  btn.forEach(b=>b.onclick=()=>{pause(true);pay(+b.dataset.j);b.blur()});
  return {el:e,steps:7,dur:1600,show:k=>{if(k>0)pay(k-1)}}};

R.earn=(d,i)=>({el:make('earn',`${photoBg(ph(10),'dim heavy')}${chrome(i,'FOR THE DEVELOPER')}${head('Prepaid services',d.title,d.sub)}
  <div class="bars">${d.c.map((c,j)=>`<div class="bar" data-k="${j}" style="--h:${210+j*42}px"><div class="glass"><em>0${j+1}</em><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div></div>`).join('')}</div><div class="foot">${esc(d.foot)}</div>`),steps:5,dur:1400});

R.screens=(d,i)=>({el:make('screens',`${photoBg(ph(11),'dim heavy')}${chrome(i,'EXPERIENCE')}${head('Experience',d.title)}
  <div class="quad">${[0,1,2,3].map(j=>`<div class="scr" data-k="${j}"><small>${esc(d.raw[j*3])}</small><strong>${esc(d.raw[j*3+1])}</strong><span>${esc(d.raw[j*3+2])}</span></div>`).join('')}</div>
  <div class="foot">${esc(d.raw.slice(12).join(' '))}</div>`),steps:4,dur:1700});

R.tech=(d,i)=>({el:make('tech',`${photoBg(A+d.img,'half')}<div class="shade right strong"></div>${chrome(i,'EXPERIENCE')}<div class="panel">${head('Experience','Light current technologies')}
  <div class="stackc">${d.c.map((c,j)=>`<div class="glass" data-k="${j}"><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div>`).join('')}</div></div>`),steps:4,dur:2000});

R.flow=(d,i)=>({el:make('flowS',`${photoBg(A+'photo_holo.jpg','dim heavy')}${chrome(i,'PLAZA HOLOGRAM')}${head('Experience',d.title)}
  <div class="five">${d.st.map((s,j)=>`<div class="glass" data-k="${j}"><em>0${j+1}</em>${hudBits(s)}</div>`).join('')}</div>
  <div class="glass note up" ${d0(.6)}><p>${esc(d.note.join(' ').replace('design stage Options','design stage. Options'))}</p></div><div class="glass mini up" ${d0(.8)}>${d.rows.map((r,j)=>`<div class="${j?'':'th'}"><span>${esc(r[0])}</span><span>${esc(r[1])}</span></div>`).join('')}</div>
  <div class="foot">${esc(d.foot)}</div>`),steps:5,dur:1500,hold:5000});

R.feed=(d,i)=>{  const e=make('feed',`${photoBg(ph(3),'dim heavy')}<img class="fimg up" src="${A+d.ph}" alt="">${chrome(i,'ZONE 5 · PLAZA HOLOGRAM')}${head('Live data feed',d.title)}
  ${d.feed.map((f,j)=>`<div class="glass chipf" data-k="${j}" style="top:${146+j*73}px"><i></i><small>${esc(f[0].replace('LIVE DATA FEED  |  ',''))}</small><b>${esc(f[1])}</b></div>`).join('')}
  <div class="foot">Concept visual for illustration. Final hologram design to be developed.</div>`);
  return {el:e,steps:7,dur:1200}};

R.holo3=(d,i)=>({el:make('tour holo3',`${d.shots.map((s,j)=>`<div class="shot" data-k="${j}">${photoBg(A+s[0])}<div class="caption glass"><small>${esc(s[1][0])}</small>${esc(s[1].slice(1).join(' '))}</div></div>`).join('')}${chrome(i,'PLAZA HOLOGRAM')}`),steps:3,dur:3200,hold:3200});

R.mosaic=(d,i)=>({el:make('mosaic',`${chrome(i,'EXPERIENCE')}${head('Experience',d.title)}
  <div class="mos">${d.c.map((c,j)=>`<figure data-k="${j}"><img src="${A+c[0]}" alt=""><figcaption>${c[1].map((t,x)=>x?`<small>${esc(t)}</small>`:`<b>${esc(t)}</b>`).join('')}</figcaption></figure>`).join('')}</div><div class="foot">${esc(d.foot)}</div>`),steps:5,dur:1100,hold:5000});

R.sim=(d,i)=>{const W=['SECTOR','LAUNCH','CELEBRATE','WELCOME','WELCOME'];
  const e=make('sim',`${photoBg(A+d.ph)}<div class="shade left"></div>${chrome(i,'SIMULATION')}${head('Plaza hologram',d.title)}
  <div class="steps5">${d.st.map((s,j)=>`<div class="glass" data-k="${j}"><u>${j+1}</u>${esc(s)}</div>`).join('')}</div><div class="holoword"></div><div class="modes">${d.modes.map(m=>`<span class="glass">${esc(m)}</span>`).join('')}</div><div class="foot">${esc(d.foot)}</div>`);
  const w=e.querySelector('.holoword');return {el:e,steps:5,dur:2000,show:k=>{w.textContent=W[k];w.classList.remove('pop');void w.offsetWidth;w.classList.add('pop')}}};

R.calendar=(d,i)=>({el:make('calendar',`${photoBg(ph(12),'dim heavy')}${chrome(i,'EVENT CALENDAR')}${head('Plaza hologram',d.title)}
  <div class="posters">${d.ev.map((v,j)=>hot(i+1+j,'poster','',`<img src="${A+v[0]}" alt=""><div><em>${esc(v[1])}</em><b>${esc(v[2])}</b></div>`).replace('<button',`<button data-k="${j}"`)).join('')}</div><div class="foot">${esc(d.foot)}</div>`),steps:3,dur:1300,hold:4500});
const calWire=R.calendar;R.calendar=(d,i)=>{const a=calWire(d,i);wire(a.el);return a};

R.event=(d,i)=>{const col={photo_ev_ny_bg:'120,200,255',photo_ev_val_bg:'255,100,150',photo_ev_hal_bg:'190,120,255'}[d.bg.replace('.jpg','')]||'127,233,255';
  const e=make('event',`${photoBg(A+d.bg)}<div class="shade all"></div>${chrome(i,d.kick)}<img class="eimg up" src="${A+d.img}" alt="">
  <div class="einfo"><div class="kick up">${esc(d.kick)}</div><h1 class="tt up" ${d0(.1)}>${esc(d.title)}</h1>${d.rows.map((r,j)=>`<div class="glass" data-k="${j}"><label>${esc(r[0])}</label><p>${esc(r.slice(1).join(' '))}</p></div>`).join('')}</div>
  ${d.count?'<div class="count"><b>3</b><b>2</b><b>1</b></div>':''}<div class="foot">Concept visual for illustration.</div>`);
  e.style.setProperty('--ev',col);const g=canvas(e);const c=e.querySelector('canvas');c.style.zIndex=1;
  return {el:e,steps:d.rows.length,dur:1500,hold:4000,frame:t=>dust(g,t*3,col)}};

R.ideas=(d,i)=>({el:make('ideas',`${photoBg(ph(13),'dim heavy')}${chrome(i,'BEYOND THE BRIEF')}${head('Beyond the brief',d.title)}
  <div class="grid3 nine">${d.c.map((c,j)=>`<div class="glass tile" data-k="${j}"><em>0${j+1}</em><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div>`).join('')}</div>`),steps:9,dur:800,hold:4500});

R.pillars=(d,i)=>({el:make('pillars',`${photoBg(ph(14),'dim heavy')}${chrome(i,'FOUNDATIONS')}${head('Foundations',d.title)}
  <div class="three">${d.cols.map((c,j)=>`<div class="glass" data-k="${j}"><div class="shield">0${j+1}</div><h3>${esc(c[0])}</h3><ul>${c[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>`),steps:3,dur:2300,hold:5500});

R.road=(d,i)=>({el:make('road',`${photoBg(A+'photo_z6.jpg','dim')}${chrome(i,'PLAN')}${head('Plan',d.title)}
  <div class="rline"></div>${d.c.map((c,j)=>`<div class="mile ${j%2?'low':''}" data-k="${j}" style="left:${64+j*168}px"><u>${j+1}</u><div class="glass"><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div></div>`).join('')}<div class="foot">${esc(d.foot)}</div>`),steps:7,dur:1200});

R.closing=(d,i)=>{const e=make('closing',`${photoBg(A+'photo_closing.jpg')}<div class="shade all"></div>${chrome(i,'')}<div class="kick up">${esc(d.kick)}</div><h1 class="giant">SECTOR</h1><p class="lede up" ${d0(.6)}>${esc(d.sub)}</p>${walker('left:590px;top:556px;height:130px',true)}${hot(1,'again glass','','&#8634; Start the tour again')}`);
  wire(e);const g=canvas(e);e.querySelector('canvas').style.zIndex=1;return {el:e,hold:9000,frame:t=>dust(g,t,'255,214,150')}};

function build(d,i){return R[d.k](d,i)}
