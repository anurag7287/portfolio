'use strict';
const P=window.PORTFOLIO,root=document.querySelector('#app'),params=new URLSearchParams(location.search);
const esc=v=>String(v??'').replace(/[&<>"']/g,k=>({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&#39;','"':'&quot;'}[k]));
const page=(k,v)=>'index.html?'+k+'='+encodeURIComponent(v);
const certURL=page('view','certificates');
const label=t=>`<p class="eyebrow">${esc(t)}</p>`;
const all=P.projects;
function setTitle(name){document.title=name+' | '+P.name}
const motionButton='<button class="motion" type="button" aria-label="Pause animations" title="Pause animations"><i></i></button>';
function tile(p,category=false){
 const url=page(category?'category':'project',p.id);
 return `<a class="tile" href="${url}" data-show>
    <div class="plate ${esc(p.model)}"><div class="plate-glow"></div><canvas class="mini" data-shape="${esc(p.model)}" aria-hidden="true"></canvas></div>
    <div class="tile-info"><h3>${esc(category?p.name:p.title)}</h3><p>${esc(category?p.intro:p.verb+' · '+p.field)}</p>
    <span class="tile-link">${category?'Explore projects':'View project'}</span></div></a>`
}
function stage(model,name){
 const canSplit=['assembly','ev','holder','impeller'].includes(model);
 return `<div class="studio" data-type="${esc(model)}">
   <div class="instrument" aria-hidden="true"></div><div class="ground"></div>
   <canvas data-shape="${esc(model)}" class="model" tabindex="0" aria-label="${esc(name)}. Drag or use arrow keys to rotate. Use plus and minus to zoom."></canvas>
   <div class="tools top"><button data-tool="play" aria-pressed="false">Rotate</button><button data-tool="wire" aria-pressed="false">Wireframe</button>
     ${canSplit?'<button data-tool="separate" aria-pressed="false">Explode view</button>':''}</div>
   <div class="tools bottom"><span class="hint">Drag to rotate</span><button data-tool="out" aria-label="Zoom out">−</button><button data-tool="in" aria-label="Zoom in">+</button><button data-tool="reset">Reset</button></div>
   ${canSplit?'<label class="explode-range">Separation<input aria-label="Component separation" type="range" min="0" max="100" value="0"><output>0%</output></label>':''}
   <span class="model-error" role="status"></span>
 </div>`
}
function hero(){
 return `<section id="home" class="hero">
  <div class="photo"><img src="assets/hero.jpg" fetchpriority="high" alt="" width="1600" height="879">
   <div class="trace trace-left"><i></i><b></b></div><div class="trace trace-right"><i></i><b></b></div>
  </div>
  <div class="shade"></div><div class="dust" aria-hidden="true"></div>
  <div class="hero-copy">
   <div class="kicker">Engineering <span>•</span> Design <span>•</span> Manufacturing</div>
   <h1 aria-label="Anurag Ranjan"><span><b>ANURAG</b></span><span><b>RANJAN</b></span></h1>
   <h2>Mechanical Engineer.</h2>
   <p>3D Modelling <span>•</span> Automotive Systems <span class="last-dot">•</span> <strong class="discipline">Data Visualisation</strong></p>
   <div class="actions"><a class="btn bright" href="#work">View Projects</a><a class="btn" href="#contact">Contact Me</a></div>
  </div>
  <a class="cue" href="#about" aria-label="Explore my profile"><span></span></a>
  ${motionButton}<canvas class="wave" aria-hidden="true"></canvas>
 </section>`
}
function home(){
 document.body.classList.add('home');
 root.innerHTML=hero()+`
 <section class="wrap chapter about" id="about">
   <div class="bio-heading" data-show>${label("About me")}<h2>From design to real-world engineering.</h2><div class="bio-disciplines" aria-label="Career focus"><span>Mechanical design</span><span>Manufacturing</span><span>Automotive systems</span></div></div>
   <div class="bio" data-show>
   <p>I’m Anurag Ranjan, a Mechanical Engineering graduate with a diploma in Automobile Engineering. My focus is on mechanical design, part modelling, assemblies and engineering drawings using PTC Creo and SolidWorks.</p>
   <p>I enjoy turning design ideas into practical solutions. As team leader on a college electric rickshaw project, I helped fabricate the chassis through welding, drilling and machining, and assemble the vehicle. At Aviotron Aerospace, I guided students through hands-on STEAM activities and design concepts.</p>
   <p>I also use Excel and Power BI for data analysis and reporting. I’m looking for opportunities in CAD design, manufacturing and other core mechanical engineering roles where I can apply my skills, contribute to a team and continue developing as an engineer.</p>
   <a href="#expertise" class="underline">Explore my technical skills</a></div>
 </section>
 <section class="work" id="work"><div class="wrap chapter">${label("Project portfolio")}<h2 data-show>Selected work.</h2>
 <div class="tiles">${P.categories.map(c=>tile(c,true)).join('')}</div>
 </div></section>
 <section id="experience" class="wrap chapter history">
  <div class="history-head" data-show>${label('Background')}<h2>Experience <br>& education.</h2></div>
  <div class="road">
   <article class="job" data-show><div class="date">2023 · Work experience</div><h3>STEAM Trainer</h3><strong>Aviotron Aerospace</strong>
   <p>I taught STEAM concepts through hands-on engineering activities. I guided students through basic design decisions and helped them apply what they learned to their projects.</p></article>
   <div class="education">${label('Education')}
   ${P.education.map(e=>`<article data-show><div class="date">${esc(e.date)}</div><h3>${esc(e.name)}</h3><p>${esc(e.issuer)}</p><small>${esc(e.detail)}</small></article>`).join('')}</div>
  </div>
 </section>
 <section id="expertise" class="skills"><div class="wrap chapter">
 ${label('Technical skills')}<h2 data-show>Skills & software.</h2>
 <div class="skillset">${P.skills.map((s,i)=>`<section class="skill-card skill-${esc(s.id)}" data-show style="--skill-delay:${i*100}ms">
 <div class="skill-visual">
   <div class="skill-orbit" aria-hidden="true"></div>
   <div class="skill-art">
     ${s.visuals.map((v,j)=>`<figure class="skill-shot shot-${j+1}"><img src="${esc(v.src)}" alt="${esc(v.alt)}" loading="lazy" width="${v.size[0]}" height="${v.size[1]}"></figure>`).join('')}
   </div>
   <span class="skill-caption">${esc(s.caption)}</span>
 </div>
 <div class="skill-body"><h3>${esc(s.title)}</h3><p class="skill-intro">${esc(s.description)}</p>
 <ul>${s.list.map((x,j)=>`<li><span class="skill-symbol" aria-hidden="true" style="--icon-color:${esc(x.color)}">${esc(x.symbol)}</span><span>${esc(x.name)}</span></li>`).join('')}</ul>
 <a class="skill-related" href="${s.relatedType==='section'?'index.html#'+esc(s.related):page(s.relatedType,s.related)}">${esc(s.relatedLabel)} <span aria-hidden="true">↗</span></a></div>
 </section>`).join('')}</div>
 <a class="cert-banner" href="${certURL}" data-show><div><h3>Certifications</h3><p>PTC Creo, Excel, Power BI and Digital Forensics</p></div><span class="btn dark">View certificates</span></a>
 </div></section>
 <section class="connect" id="contact"><div class="wrap chapter" data-show>
  ${label('Contact')}<h2>Let’s work together.</h2><p>I’m open to mechanical engineering roles and freelance CAD projects.</p>
  <div class="actions"><a class="email" href="mailto:${esc(P.email)}">${esc(P.email)}</a><button type="button" data-copy class="btn">Copy email</button></div>
  <div class="contact-row"><a class="underline" href="${esc(P.github)}" rel="noopener" target="_blank">GitHub profile</a><span>${esc(P.location)}</span></div>
 </div></section>`;
}
const subnav=(name='',url='')=>`<div class="crumbs"><a href="index.html#work">All projects</a>${name?'<span>/</span><a href="'+url+'">'+esc(name)+'</a>':''}</div>`;
function cadIndex(items) {
 const expand=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/></svg>`;
 const cube=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3.3 7v10l8.7 5 8.7-5V7zM3.3 7l8.7 5 8.7-5M12 12v10M7.7 4.5l8.7 5"/></svg>`;
 function row(p,i){
  const im=p.images[0], [w,h]=im.size, [x,y,cw,ch]=im.crop;
  const url=page('project',p.id), anchor='cad-'+p.id;
  const pins=p.points.map((pt,j)=>{
   const cx=50+(pt.at[0]-x-cw/2)/ch*55,cy=50+(pt.at[1]-y-ch/2)/ch*82.5;
   const to=pt.side==='left'?13:87, mid=pt.side==='left'?cx-4:cx+4;
   const top=cy>60?cy-11:cy+11;
   const panel=anchor+'-note-'+j;
   return `<div class="pin ${pt.side}${top>46?" high-note":""}" style="--pin-x:${to}%;--pin-y:${top}%;--cx:${cx}%;--cy:${cy}%">
    <svg class="leader" viewBox="0 0 150 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M${cx*1.5} ${cy} L${mid*1.5} ${top} H${to*1.5}"/></svg>
    <i class="focus-dot"></i>
    <button type="button" class="pin-control" aria-describedby="${panel}" aria-label="${esc(pt.title)}" aria-controls="${panel}" aria-expanded="false"></button>
    <span class="annotation" id="${panel}" hidden><b>${esc(pt.title)}</b><span>${esc(pt.description)}</span></span>
   </div>`
  }).join('');
  return `<article class="cad-row" id="${anchor}" aria-labelledby="${anchor}-name" data-show>
   <div class="cad-visual">
    <div class="cad-sheet" style="--art-width:${cw/ch*55}%">
     <button type="button" class="cad-enlarge" data-zoom="${esc(im.src)}" aria-label="Enlarge original Creo image of ${esc(p.title)}">
      <span class="art-window"><img src="${esc(im.src)}" alt="${esc(im.alt)}" width="${w}" height="${h}" style="width:${100*w/cw}%;left:${-100*x/cw}%;top:${-100*y/ch}%"></span>
      <span class="expand-icon">${expand}</span>
     </button>
     ${pins}
    </div>
   </div>
   <div class="cad-copy">
    ${label(p.field+' · '+p.verb)}
    <h2 id="${anchor}-name"><a href="${url}">${esc(p.title)}</a></h2>
    <p class="cad-description">${esc(p.summary)}</p>
    <a class="btn cad-view" href="${url}" aria-label="Explore ${esc(p.title)} in 3D">${cube}Explore in 3D</a>
   </div>
  </article>`;
 }
 root.innerHTML=`<section class="wrap inner cad-index">
  ${subnav()}
  <div class="cad-title"><h1>CAD Design<span>.</span></h1><p>Choose a <i aria-label="plus sign" role="img">+</i> to inspect a feature.</p></div>
  <div class="cad-list">${items.map(row).join('')}</div>
  <div class="other-links cad-more">${P.categories.filter(c=>c.id!=='cad').map(c=>`<a class="underline" href="${page('category',c.id)}">${esc(c.name)}</a>`).join('')}</div>
 </section>`;
 let opened=null;
 function toggle(pin){
  if(opened){
    opened.querySelector('button').setAttribute('aria-expanded','false');
    opened.querySelector('.annotation').hidden=true;
    opened.classList.remove('reading');
  }
  opened=pin;
  if(pin){
   pin.classList.add('reading');
   pin.querySelector('button').setAttribute('aria-expanded','true');
   pin.querySelector('.annotation').hidden=false;
  }
 }
 document.addEventListener('click',e=>{
   const pin=e.target.closest('.pin-control')?.closest('.pin');
   if(pin)toggle(pin===opened?null:pin);
   else if(!e.target.closest('.annotation'))toggle(null)
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened){let control=opened.querySelector('button');toggle(null);control.focus({preventScroll:true})}});
 document.addEventListener('focusin',e=>{if(opened&&!opened.contains(e.target))toggle(null)});
}

function category(id){
 const c=P.categories.find(x=>x.id===id);if(!c)return missing();setTitle(c.name);
 const items=P.projects.filter(p=>p.category===id);
 if(id==="cad")return cadIndex(items);
 if(id==="data")return salesGallery(items);
 if(id==="college")return collegeGallery(items[0]);
 root.innerHTML=`<section class="wrap inner">${subnav()}<h1>${esc(c.name)}</h1><p class="intro">${esc(c.intro)}</p>
 <div class="tiles ${items.length===1?'single':'duo'}">${items.map(x=>tile(x)).join('')}</div>
 <div class="other-links">${P.categories.filter(k=>k.id!==id).map(k=>'<a class="underline" href="'+page('category',k.id)+'">'+esc(k.name)+'</a>').join('')}</div></section>`
}
function project(id){
 const p=all.find(x=>x.id===id);if(!p)return missing();const c=P.categories.find(x=>x.id===p.category);setTitle(p.title);
 if(p.category==='data')return salesReport(p,c);
 if(p.category==='college')return collegeProject(p,c);
 const original=p.images[0]?.crop?p.images[0]:null;
 const related=P.projects.filter(x=>x.category===p.category&&x.id!==id);
 root.innerHTML=`<section class="wrap inner detail">${subnav(c.name,page('category',c.id))}
 <div class="detail-top">${label(p.field+' · '+p.verb)}<h1>${esc(p.title)}</h1></div>
 <div class="project-layout"><figure>${stage(p.model,p.title)}<figcaption>${esc(p.caption)}</figcaption></figure>
 <div class="notes"><p class="lead">${esc(p.summary)}</p><h3>${esc(p.focus)}</h3><p>${esc(p.detail)}</p>
 ${original?`<button class="cad-photo" type="button" data-zoom="${esc(original.src)}"><img src="${esc(original.src)}" alt="${esc(original.alt)}"><span class="underline">View original Creo image</span></button>`:''}
 ${original?'':'<p class="fine">The interactive model is an illustration created for this portfolio.</p>'}
 </div></div>
 ${p.images.length&&!original?`<section class="gallery"><h2>${p.category==='cad'?'CAD views':'Project images'}</h2><div class="duo tiles">${p.images.map(im=>`<button class="picture" data-zoom="${esc(im.src)}"><img src="${esc(im.src)}" alt="${esc(im.alt)}"><span aria-hidden="true">${esc(im.alt)}</span></button>`).join('')}</div></section>`:''}
 <div class="other-links"><a class="underline" href="${page('category',p.category)}">All ${esc(c.name)}</a>${related.map(x=>'<a href="'+page('project',x.id)+'" class="underline">'+esc(x.title)+'</a>').join('')}</div>
 </section>`;
}
function certs(){setTitle('Certifications');return certificateGallery(P.certificates)}
function missing(){root.innerHTML='<div class="wrap inner"><h1>Page unavailable</h1><a class="btn dark" href="index.html#work">Browse projects</a></div>'}
if(params.get('project')==='stepped-shaft')category('cad');else if(params.get('project')==='aluminium-lithium')category('college');else if(params.get('project'))project(params.get('project'));else if(params.get('category'))category(params.get('category'));else if(params.get('view')==='certificates')certs();else home();
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')}});
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
if(document.body.classList.contains('home')){for(let a of document.querySelectorAll('nav a[href*="#"]'))a.setAttribute('href',a.hash)}
document.querySelector('[data-copy]')?.addEventListener('click',async e=>{
 const b=e.currentTarget;
 try{await navigator.clipboard.writeText(P.email);b.textContent="Copied"}catch{const r=document.createRange();r.selectNodeContents(document.querySelector('.email'));const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Email selected'}
 setTimeout(()=>b.textContent="Copy email",2400);
});
if(document.querySelector('[data-zoom]')){
 const d=document.createElement('dialog');d.className='lightbox';d.setAttribute('aria-label','Image viewer');
 d.innerHTML='<div class="photo-tools"><button data-op="out" aria-label="Zoom out">−</button><button data-op="in" aria-label="Zoom in">+</button><button data-op="reset">Reset</button><button data-op="close">Close</button></div><img alt="" draggable="false">';
 document.body.append(d);
 let x=0,y=0,s=1,point;const img=d.querySelector('img'),paint=()=>img.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';
 function reset(){x=y=0;s=1;paint()}
 document.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{img.src=b.dataset.zoom;img.alt=b.querySelector('img')?.alt||b.closest('article')?.querySelector('h2')?.textContent||'Certificate';reset();d.showModal()}));
 d.addEventListener('click',e=>{const op=e.target.dataset.op;if(op==='close'||e.target===d)d.close();else if(op==='reset')reset();else if(op){s=Math.max(.6,Math.min(5,s*(op==='in'?1.25:.8)));paint()}});
 img.onwheel=e=>{e.preventDefault();s=Math.max(.6,Math.min(5,s*Math.exp(-e.deltaY*.002)));paint()};
 img.onpointerdown=e=>{point=[e.clientX-x,e.clientY-y];img.setPointerCapture(e.pointerId)};img.onpointermove=e=>{if(point){x=e.clientX-point[0];y=e.clientY-point[1];paint()}};img.onpointerup=img.onpointercancel=()=>point=null;
}

