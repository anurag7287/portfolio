'use strict';
function collegeGallery(p){
 const url=page('project',p.id);
 root.innerHTML=`<section class="wrap inner cad-index college-index">
  ${subnav()}
  <div class="cad-title"><h1>College Projects<span>.</span></h1><p>Vehicle development &amp; fabrication</p></div>
  <article class="college-row" data-show>
   <a href="${url}" class="tile college-visual" aria-label="Explore the electric rickshaw project in 3D">
    <div class="plate ev"><div class="plate-glow"></div><canvas class="mini" data-shape="ev" aria-hidden="true"></canvas><span class="college-model-tag">3D concept</span><span class="college-open" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2 3.3 7v10l8.7 5 8.7-5V7zM3.3 7l8.7 5 8.7-5M12 12v10M7.7 4.5l8.7 5"/></svg></span></div>
   </a>
   <div class="cad-copy">
    ${label('Automotive engineering · Team leader')}
    <h2><a href="${url}">${esc(p.title)}</a></h2>
    <p class="cad-description">${esc(p.summary)}</p>
    <ul class="college-skills"><li>Welding</li><li>Drilling</li><li>Machining</li><li>Assembly</li></ul>
    <a class="btn cad-view" href="${url}">Explore project in 3D</a>
   </div>
  </article>
  <p class="college-disclosure">Illustrative 3D model created for this portfolio from my project description.</p>
  <div class="other-links cad-more">${P.categories.filter(c=>c.id!=='college').map(c=>`<a class="underline" href="${page('category',c.id)}">${esc(c.name)}</a>`).join('')}</div>
 </section>`;
}
function collegeProject(p,c){
 const steps=p.workflow;
 root.innerHTML=`<section class="wrap inner college-project">
  ${subnav(c.name,page('category',c.id))}
  <div class="college-detail-head">
    ${label('Automotive engineering · College project')}
    <h1>${esc(p.title)}<span>.</span></h1>
    <p class="intro">${esc(p.summary)}</p>
  </div>
  <div class="college-role" data-show>
   <div><span>My role</span><strong>Team leader</strong></div><div><span>Project focus</span><strong>Chassis fabrication &amp; assembly</strong></div>
  </div>
  <section class="college-build">
   <div class="college-build-head">
    <div><h2>From frame to vehicle.</h2><p>Explore each stage of the fabrication and assembly process.</p></div>
    <button class="college-play" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14l11-7z"/></svg><span>Play build</span></button>
   </div>
   <div class="college-controls" role="group" aria-label="Build stage">
    ${steps.map((s,i)=>`<button type="button" data-build="${i}" aria-pressed="${i===3}"><span class="build-step-name">${esc(s.short)}</span><span class="build-step-detail">${['Fabricate the frame','Prepare the parts','Fit the components','Complete the build'][i]}</span></button>`).join('')}
   </div>
   <div class="college-assembly">
    <figure class="college-figure">${stage('ev','Electric rickshaw concept')}<figcaption>${esc(p.caption)}</figcaption></figure>
    <aside class="college-stage-copy" aria-live="polite">
     ${label('Build process')}
     <h3>${esc(steps[3].title)}</h3>
     <p>${esc(steps[3].desc)}</p>
     <div class="stage-part"><span class="stage-indicator"></span><span>${esc(steps[3].note)}</span></div>
     <div class="college-step-buttons"><button type="button" class="college-prev">Previous</button><button type="button" class="college-next" disabled>Next stage</button></div>
    </aside>
   </div>
  </section>
  <section class="college-leadership" data-show>
   <div>${label('Team leadership')}<h2>Building together.</h2></div>
   <div><p>I worked as the team leader throughout the project. I coordinated our work as the team fabricated the chassis, prepared components and completed the vehicle assembly.</p><p>The project gave me hands-on experience with workshop manufacturing, mechanical assembly and collaboration on a physical engineering build.</p></div>
  </section>
  <div class="other-links"><a class="underline" href="${page('category','college')}">All college projects</a><a class="underline" href="${page('category','cad')}">CAD Design</a><a class="underline" href="${page('category','data')}">Data Projects</a></div>
 </section>`;
 const panel=root.querySelector('.college-build'),studio=panel.querySelector('.studio'),copy=panel.querySelector('.college-stage-copy'),buttons=[...panel.querySelectorAll('[data-build]')],prev=panel.querySelector('.college-prev'),next=panel.querySelector('.college-next'),play=panel.querySelector('.college-play');
 let active=3,playing=false,timer=0;
 function stop(){
  clearTimeout(timer);timer=0;playing=false;
  play.querySelector('span').textContent='Play build';
  play.querySelector('path').setAttribute('d','M9 5v14l11-7z');
  play.setAttribute('aria-pressed','false');
 }
 function select(i){
  active=Math.max(0,Math.min(3,i));
  const s=steps[active];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===active)));
  copy.querySelector('h3').textContent=s.title;
  copy.querySelector('p:not(.eyebrow)').textContent=s.desc;
  copy.querySelector('.stage-part span:last-child').textContent=s.note;
  prev.disabled=active===0;next.disabled=active===3;
  if(!document.documentElement.classList.contains('paused')&&copy.animate){copy.animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:330})}
  studio.dispatchEvent(new CustomEvent('buildstage',{detail:active}));
 }
 function schedule(){
  timer=setTimeout(()=>{if(!playing)return;if(active>=3){stop();return}select(active+1);schedule()},2600);
 }
 play.setAttribute('aria-pressed','false');
 play.addEventListener('click',()=>{
  if(playing){stop();return}
  playing=true;play.querySelector('span').textContent='Pause build';play.querySelector('path').setAttribute('d','M8 5v14M16 5v14');play.setAttribute('aria-pressed','true');select(0);schedule();
 });
 buttons.forEach(b=>b.addEventListener('click',()=>{stop();select(+b.dataset.build)}));
 prev.addEventListener('click',()=>{stop();select(active-1)});next.addEventListener('click',()=>{stop();select(active+1)});
 studio.addEventListener('click',()=>{if(playing)stop()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});
}

