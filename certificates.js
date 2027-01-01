'use strict';
function certificateGallery(entries){
 const icon=(name)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>'
 }[name]}</svg>`;
 root.innerHTML=`<section class="wrap inner credentials-page">
   <div class="crumbs"><a href="index.html#expertise">Skills and qualifications</a></div>
   <div class="credentials-heading">
    <div>${label('Professional development')}<h1>Certifications<span>.</span></h1><p class="intro">My training in mechanical design, data analysis and digital forensics.</p></div>
    <p class="credentials-instruction">${icon('expand')} Select a certificate to explore.</p>
   </div>
   <div class="credential-grid cred-list">
    ${entries.map((item,i)=>`<article class="credential-card" data-show style="--delay:${i%2*90}ms" aria-labelledby="cred-${item.id}">
     <button type="button" class="credential-visual ${esc(item.id)}" data-certificate="${i}" aria-label="View certificate for ${esc(item.title)}">
      <span class="credential-frame"><img src="${esc(item.image)}" width="${item.size[0]}" height="${item.size[1]}" alt="${esc(item.title)} certificate issued by ${esc(item.issuer)} to Anurag Ranjan" draggable="false"></span>
      <span class="credential-enlarge">${icon('expand')}</span>
     </button>
     <div class="credential-copy">
      ${label(item.topic)}
      <h2 id="cred-${item.id}">${esc(item.title)}</h2>
      <div class="credential-meta"><span>${esc(item.issuer)}</span><time datetime="${item.date}">${esc(item.issued)}</time></div>
      ${item.duration?`<p class="credential-duration">${esc(item.duration)}</p>`:''}
      <p class="credential-description">${esc(item.description)}</p>
      <ul class="credential-skills" aria-label="Related skills">${item.skills.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
      <div class="credential-actions">
       <button type="button" data-certificate="${i}" class="btn credential-open" aria-label="Open ${esc(item.title)} certificate">View certificate</button>
       ${item.related?`<a class="underline" href="${page(item.related==='cad'?'category':'project',item.related)}">${esc(item.relatedLabel)}</a>`:''}
      </div>
     </div>
    </article>`).join('')}
   </div>
   <div class="other-links"><a class="underline" href="index.html#work">Explore projects</a><a class="underline" href="index.html#contact">Contact me</a></div>
 </section>`;
 const dialog=document.createElement('dialog');
 dialog.className='credential-viewer';dialog.setAttribute('aria-labelledby','certificate-title');
 dialog.innerHTML=`<header class="credential-view-header"><div><h2 id="certificate-title"></h2><p class="credential-issued"></p></div><button type="button" data-cert-op="close" aria-label="Close certificate viewer">${icon('close')}</button></header>
  <div class="credential-canvas" aria-label="Certificate image. Scroll to pan when zoomed." role="region" tabindex="0"><div class="credential-paper"><img alt="" draggable="false"></div></div>
  <div class="credential-toolbar">
   <div class="credential-pages"><button type="button" data-cert-op="prev" aria-label="Previous certificate">Previous</button><span class="credential-counter" aria-live="polite"></span><button type="button" data-cert-op="next" aria-label="Next certificate">Next</button></div>
   <div class="credential-zoom"><button type="button" data-cert-op="out" aria-label="Zoom out">${icon('minus')}</button><span class="credential-zoom-percent" aria-live="polite">100%</span><button type="button" data-cert-op="in" aria-label="Zoom in">${icon('plus')}</button><button type="button" data-cert-op="reset" aria-label="Fit certificate to screen">Fit</button></div>
  </div>`;
 document.body.append(dialog);
 const canvas=dialog.querySelector('.credential-canvas'),paper=dialog.querySelector('.credential-paper'),img=paper.querySelector('img'),$=s=>dialog.querySelector(s);
 let index=0,zoom=1,opener=null;
 function resize(center=true){
  if(!dialog.open)return;
  const [w,h]=entries[index].size;
  const availableW=Math.max(100,canvas.clientWidth-28),availableH=Math.max(100,canvas.clientHeight-28);
  const fit=Math.min(availableW/w,availableH/h,1.65),scale=fit*zoom;
  const xp=(canvas.scrollLeft+canvas.clientWidth/2)/(Math.max(1,paper.scrollWidth)),yp=(canvas.scrollTop+canvas.clientHeight/2)/(Math.max(1,paper.scrollHeight));
  img.style.width=Math.max(1,Math.round(w*scale))+'px';img.style.height=Math.max(1,Math.round(h*scale))+'px';
  paper.style.width=Math.max(canvas.clientWidth,Math.round(w*scale)+28)+'px';
  paper.style.height=Math.max(canvas.clientHeight,Math.round(h*scale)+28)+'px';
  if(center){canvas.scrollLeft=xp*paper.scrollWidth-canvas.clientWidth/2;canvas.scrollTop=yp*paper.scrollHeight-canvas.clientHeight/2}
  else{canvas.scrollLeft=(paper.scrollWidth-canvas.clientWidth)/2;canvas.scrollTop=(paper.scrollHeight-canvas.clientHeight)/2}
  $('.credential-zoom-percent').textContent=Math.round(zoom*100)+'%';
  $('[data-cert-op="out"]').disabled=zoom<=1; $('[data-cert-op="in"]').disabled=zoom>=4;
 }
 function show(i){
  index=(i+entries.length)%entries.length;zoom=1;
  const item=entries[index];
  $('#certificate-title').textContent=item.title;$('.credential-issued').textContent=item.issuer+' · '+item.issued;
  $('.credential-counter').textContent=(index+1)+' / '+entries.length;
  img.alt=item.title+' — original certificate scan';img.src=item.image;resize(false);
 }
 root.querySelectorAll('[data-certificate]').forEach(b=>b.addEventListener('click',()=>{
  opener=b;dialog.showModal();show(+b.dataset.certificate);$('[data-cert-op="close"]').focus({preventScroll:true});
 }));
 dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
 dialog.addEventListener('click',e=>{
  const op=e.target.closest('[data-cert-op]')?.dataset.certOp;if(!op)return;
  if(op==='close'){dialog.close();return}
  if(op==='prev'||op==='next'){show(index+(op==='prev'?-1:1));return}
  zoom=op==='reset'?1:Math.max(1,Math.min(4,zoom*(op==='in'?1.3:1/1.3)));resize();
 });
 dialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   if(e.target===canvas&&zoom>1)return;
   e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1));
  }else if(['+','=','-','0'].includes(e.key)){
   e.preventDefault();zoom=e.key==='0'?1:Math.max(1,Math.min(4,zoom*(e.key==='-'?1/1.3:1.3)));resize()
  }
 });
 if('ResizeObserver'in window)new ResizeObserver(()=>resize()).observe(canvas);
 else addEventListener('resize',()=>resize());
 for(const el of root.querySelectorAll('.credential-visual')){
  const reset=()=>{el.style.removeProperty('--yaw');el.style.removeProperty('--pitch');el.style.removeProperty('--shine-x')};
  el.addEventListener('pointermove',e=>{
   if(!document.documentElement.classList.contains('motion-ok')||e.pointerType!=='mouse')return;
   const rect=el.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;
   el.style.setProperty('--yaw',x*10+'deg');el.style.setProperty('--pitch',-y*10+'deg');el.style.setProperty('--shine-x',(x+0.5)*100+'%');
  });
  el.addEventListener('pointerleave',reset);el.addEventListener('click',reset);
 }
}

