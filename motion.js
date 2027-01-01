/* Motion preferences, 3D inspection and page transitions */
(()=>{
'use strict';
const E=window.Engineering,clamp=E.clamp,html=document.documentElement;
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const media=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const pause=$('.motion'),hero=$('.hero'),header=$('.header'),nav=all('nav a'),progress=$('.progress');
let motion=!media.matches;
try{const mode=localStorage.getItem('anurag-portfolio-motion');if(mode==='off'||mode==='on')motion=mode==='on'}catch{}
const viewers=[];
function preferences(){
 html.classList.toggle('paused',!motion);html.classList.toggle('motion-ok',motion);
 if(pause){const action=motion?'Pause animations':'Play animations';pause.setAttribute('aria-label',action);pause.title=action;pause.setAttribute('aria-pressed',String(!motion))}
 for(let v of viewers)v.motion();
}
preferences();

const ease=t=>t*t*(3-2*t);
function makeView(canvas){
 let kind=canvas.dataset.shape,parts=E.models(kind),studio=canvas.closest('.studio'),card=canvas.closest('.tile');
 const button=s=>studio?.querySelector('[data-tool="'+s+'"]'),range=studio?.querySelector('input'),out=studio?.querySelector('output');
 let over=false;
 let state={kind,large:!!studio,rotor:0,rx:E.presets[kind][0],ry:E.presets[kind][1],explode:0,build:3,grow:kind==='data'&&motion?.05:1,wire:false,zoom:1};
 let draw;try{if(studio)draw=E.gpu(canvas)}catch{}
 const gpu=!!draw;
 if(!draw){
  if(!canvas.getContext('2d')){
    const fresh=canvas.cloneNode(false);canvas.replaceWith(fresh);canvas=fresh
  }
  draw=E.makeCPU(canvas);
 }
 let start=performance.now(),last=0,id=0,inFrame=true,playing=false,dirty=true,dx=0,dy=0,spin=0,target=0,buildTarget=3,active=false,geo=0,drag=null;
 const sync=()=>{
   if(!studio)return;
   let play=button('play'),sep=button('separate');
   play.setAttribute('aria-pressed',String(playing));play.textContent=playing?'Pause':'Rotate';
   button('wire').setAttribute('aria-pressed',String(state.wire));
   if(sep){
    let split=target>.48;sep.setAttribute('aria-pressed',String(split));sep.textContent=split?'Assemble':'Explode view';
    range.value=String(Math.round(target*100));out.value=range.value+'%';
   }
 };
 const request=()=>{if(inFrame&&!id&&!document.hidden)id=requestAnimationFrame(animate)};
 const dirtyView=()=>{dirty=true;request()};
 function resize(){
  let ratio=Math.min(Math.max(devicePixelRatio||1,gpu?1:1.28),gpu?2:studio?1.4:1.57);
  const w=Math.max(1,Math.round(canvas.clientWidth*ratio)),h=Math.max(1,Math.round(canvas.clientHeight*ratio));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;dirtyView()}
 }
 function animate(t){
  id=0;if(!inFrame||document.hidden)return;
  let dt=Math.min(65,t-(last||t-40)),ongoing=false;
  if(last&&dt<(gpu?15:card?38:30)){request();return}
  last=t;
  if((playing||over&&motion)&&!drag){
    if(kind==='impeller'||kind==='rotor')state.rotor=(state.rotor+dt*.00088)%(Math.PI*2);
    else spin+=dt*.00046;
    ongoing=true
  }
  const smooth=motion?1-Math.exp(-dt/130):1;
  if(Math.abs(target-state.explode)>.0006){state.explode+=(target-state.explode)*smooth;ongoing=true}
  if(kind==='ev'&&Math.abs(buildTarget-state.build)>.001){
   state.build+=(buildTarget-state.build)*smooth;
   // Snap to a stage so the completed state remains exact.
   if(Math.abs(buildTarget-state.build)<.014)state.build=buildTarget;
   ongoing=true;
  }
  if(kind==='data'&&state.grow<1){state.grow=motion?ease(clamp((t-start)/1100,0,1)):1;ongoing=true}
  if(card){
   let rx=E.presets[kind][0]+dy,ry=E.presets[kind][1]+dx+geo;
   if(Math.abs(state.rx-rx)+Math.abs(state.ry-ry)>.001){state.rx+=(rx-state.rx)*smooth;state.ry+=(ry-state.ry)*smooth;ongoing=true}
  }
  if(ongoing||dirty){
   draw({...state,ry:state.ry+spin},kind==='ev'?E.evParts(parts,state.build):parts);dirty=false;
  }
  if(ongoing)request();
 }
 function stop(){playing=false;sync()}
 function reset(){
  state.rx=E.presets[kind][0];state.ry=E.presets[kind][1];state.zoom=1;state.wire=false;target=0;state.rotor=spin=geo=0;stop();dirtyView();
 }
 function zoom(by){state.zoom=clamp(state.zoom*by,.48,2.55);dirtyView()}
 function focusModel(){state.ry+=spin;spin=0;stop()}
 function split(x){
   focusModel();target=clamp(x,0,1);state.zoom=1;
   if(!motion)state.explode=target;sync();dirtyView();
 }
 if(studio){
  studio.addEventListener('buildstage',e=>{
   if(kind!=='ev')return;
   focusModel(); target=0; state.zoom=1; buildTarget=clamp(Number(e.detail),0,3);
   if(!motion){state.build=buildTarget;state.explode=0}
   sync();dirtyView();
  });
  studio.addEventListener('click',e=>{
   let key=e.target.closest('button')?.dataset.tool;
   if(key==='play'){playing=!playing;sync();dirtyView()}
   if(key==='wire'){state.wire=!state.wire;sync();dirtyView()}
   if(key==='reset')reset();
   if(key==='separate')split(target>.48?0:1);
   if(key==='in'||key==='out')zoom(key==='in'?1.17:1/1.17);
  });
  range?.addEventListener('input',()=>split(Number(range.value)*.01));
  canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;focusModel();drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!drag||!e.isPrimary)return;
   state.ry+=(e.clientX-drag[0])*.009;state.rx+=(e.clientY-drag[1])*.009;drag=[e.clientX,e.clientY];dirtyView()
  });
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;
  canvas.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();zoom(Math.exp(-e.deltaY*.0015))}},{passive:false});
  canvas.addEventListener('keydown',e=>{
   if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','+','=','-','Home'].includes(e.key))return;
   e.preventDefault();focusModel();switch(e.key){case 'ArrowLeft':state.ry-=.13;break;case 'ArrowRight':state.ry+=.13;break;case 'ArrowUp':state.rx-=.13;break;case 'ArrowDown':state.rx+=.13;break;case 'Home':reset();break;default:zoom(e.key==='-'?1/1.17:1.17)}dirtyView();
  });
  sync();
 }else{
  card.addEventListener('pointerenter',()=>{if(kind==='impeller'&&fine.matches&&motion){over=true;dirtyView()}});
  card.addEventListener('pointermove',e=>{
   if(!motion||!fine.matches)return;
   const rect=card.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
   dx=(x-.5)*1.2;dy=(y-.5)*.71;
   card.style.setProperty('--px',x*100+'%');card.style.setProperty('--py',y*100+'%');dirtyView()
  });
  card.addEventListener('pointerleave',()=>{over=false;dx=dy=0;dirtyView()});
 }
 const ctrl={
  scroll(vh){
   if(!card||!inFrame||!motion)return;
   const r=card.getBoundingClientRect();
   const next=clamp((r.top+r.height*.5-vh*.5)/vh,-.6,.6)*.83;
   if(Math.abs(next-geo)>.001){geo=next;dirtyView()}
  },
  motion(){if(!motion){over=false;dx=dy=geo=0;stop();state.explode=target;state.build=buildTarget;state.grow=1}dirtyView()}
 };
 viewers.push(ctrl);
 if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{inFrame=e.isIntersecting;if(inFrame){if(!active){active=true;start=performance.now()}resize();dirtyView();schedule()}},{rootMargin:'100px'}).observe(canvas);
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas);else addEventListener('resize',resize);
 document.addEventListener('visibilitychange',dirtyView);resize();dirtyView();
}
for(const surface of all('canvas[data-shape]'))makeView(surface);
const wave=$('.wave'),photo=$('.photo'),title=$('.hero-copy'),road=$('.road');
let frame=0,heroH=0,heroW=0,px=0,py=0,tx=0,ty=0;
function paintWave(fraction){
 if(!wave)return;
 const d=Math.min(devicePixelRatio||1,2),w=wave.clientWidth,h=wave.clientHeight;
 if(!w||!h)return;
 if(wave.width!==Math.round(w*d)||wave.height!==Math.round(h*d)){wave.width=Math.round(w*d);wave.height=Math.round(h*d)}
 const ctx=wave.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 ctx.fillStyle='white';ctx.beginPath();ctx.moveTo(0,h*.57);ctx.bezierCurveTo(w*.27,-h*(.95-fraction*.6),w*.46,h*(1.06-fraction*.22),w*.655,h*.87);ctx.bezierCurveTo(w*.76,h*.85,w*.9,h*.24,w,h*.034);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill()
}
function sizeHero(){
 if(!hero)return;
 heroH=hero.offsetHeight;heroW=hero.offsetWidth;
 const scale=Math.max(heroW/1600,heroH/879);
 for(const [s,x,y,r] of [['.trace-left',212,575,160],['.trace-right',1303,390,158]]){
  let el=$(s);el.style.left=(heroW*.5+(x-800)*scale)+'px';el.style.top=(heroH*.5+(y-439.5)*scale)+'px';el.style.setProperty('--trace',r*2*scale+'px')
 }
 paintWave(0)
}
if(hero){
 const dust=$('.dust');for(let j=0;j<17;j++){
   let item=document.createElement('i');item.style.cssText='left:'+(j*29+4)%100+'%;top:'+(22+j*41%68)+'%;animation-duration:'+(7+j%8)+'s;animation-delay:-'+(j*.9)+'s';dust.append(item)
 }
 hero.addEventListener('pointermove',e=>{if(!motion||!fine.matches)return;const rect=hero.getBoundingClientRect();tx=(e.clientX/rect.width-.5)*17;ty=((e.clientY-rect.top)/rect.height-.5)*12;schedule()});
 hero.addEventListener('pointerleave',()=>{tx=ty=0;schedule()});
}
const sections=all('main section[id]').filter(el=>['home','about','work','experience','contact'].includes(el.id));
function scene(){
 frame=0;
 const y=Math.max(0,scrollY),vh=innerHeight,total=html.scrollHeight-vh;
 header.classList.toggle('solid',y>46);progress.style.transform='scaleX('+(total>0?clamp(y/total,0,1):0)+')';
 let active=params.get('view')==='certificates'?'certificates':'work';
 if(hero){
  active='home';for(const section of sections)if(section.getBoundingClientRect().top<vh*.41)active=section.id;
  if(total-y<4)active='contact';
  if(y<heroH+16){
   const p=motion?clamp(y/heroH,0,1):0;
   px+=(tx-px)*.12;py+=(ty-py)*.12;
   if(!motion)tx=ty=px=py=0;
   photo.style.transform='translate3d('+px+'px,'+(py+p*heroH*.205)+'px,0) scale('+(1.023+p*.09)+')';
   title.style.transform='translate3d(0,'+(p*heroH*.1)+'px,0)';title.style.opacity=1-Math.min(1,p*1.36);
   photo.style.setProperty('--angle',(px*.65+p*105)+'deg');photo.style.setProperty('--a',.57+p*.41);
   if(Math.abs(px-tx)+Math.abs(py-ty)>.15)schedule();paintWave(p)
  }
  if(motion)for(const v of viewers)v.scroll(vh);
  const roadBox=road.getBoundingClientRect();road.style.setProperty('--travel',motion?clamp((vh*.78-roadBox.top)/roadBox.height,0,1):1);
 }
 nav.forEach(link=>{
  const id=link.hash?link.hash.slice(1):'certificates';
  if(id===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')
 })
}
function schedule(){if(!frame)frame=requestAnimationFrame(scene)}
if('IntersectionObserver' in window){
 html.classList.add('moving');
 const reveal=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');reveal.unobserve(e.target)}})},{threshold:.045,rootMargin:'0px 0px -2% 0px'});
 all('[data-show]').forEach(el=>{let idx=el.classList.contains('tile')?[...el.parentElement.children].indexOf(el):0;el.style.setProperty('--delay',idx*95+'ms');el.style.setProperty('--lag',-idx*1.7+'s');reveal.observe(el)});
}
pause?.addEventListener('click',()=>{motion=!motion;try{localStorage.setItem('anurag-portfolio-motion',motion?'on':'off')}catch{}preferences();html.classList.toggle('moving',motion);schedule()});
media.addEventListener?.('change',e=>{motion=!e.matches;preferences();html.classList.toggle('moving',motion);schedule()});
if(!motion)html.classList.remove('moving');
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{sizeHero();schedule()});
addEventListener('pageshow',schedule);
sizeHero();schedule();
})();

/* Tilt the entire annotated drawing together to keep callouts on the geometry. */
for(const sheet of document.querySelectorAll('.cad-sheet')){
 const level=()=>{sheet.style.removeProperty('--yaw');sheet.style.removeProperty('--pitch')};
 sheet.addEventListener('pointermove',event=>{
  if(!document.documentElement.classList.contains('motion-ok')||event.pointerType!=='mouse'||sheet.querySelector('.reading'))return;
  const box=sheet.parentElement.getBoundingClientRect();
  const x=(event.clientX-box.left)/box.width-.5,y=(event.clientY-box.top)/box.height-.5;
  sheet.style.setProperty('--yaw',(x*7.2)+'deg');
  sheet.style.setProperty('--pitch',(-y*8)+'deg');
 });
 sheet.addEventListener('pointerleave',level);
 sheet.addEventListener('click',level);
}
