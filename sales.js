'use strict';
function salesGallery(items){
 const ico=type=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${type==='open'?'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6':'M3 4v16h18M8 15v-4m5 4V5m5 10V8'}"/></svg>`;
 root.innerHTML=`<section class="wrap inner cad-index sales-gallery">${subnav()}
  <div class="cad-title"><h1>Data Projects<span>.</span></h1><p>Excel &amp; Power BI</p></div>
  ${items.map(p=>{
   const img=p.images[0],url=page('project',p.id);
   return `<article data-show class="cad-row data-row ${p.source}">
    <div class="cad-visual">
     <button class="device-board" type="button" data-zoom="${img.src}" aria-label="Enlarge original ${esc(p.field)} dashboard">
      <span class="display-stage"><span class="display-model">
       <span class="display-panel"><img src="${img.src}" width="${img.width}" height="${img.height}" alt="${esc(img.alt)}"></span>
       <span class="display-support"></span><span class="display-base"></span>
      </span></span>
      <span class="expand-icon">${ico('open')}</span>
     </button>
    </div>
    <div class="cad-copy">
     ${label(p.field+' · '+p.verb)}
     <h2><a href="${url}">${esc(p.title)}</a></h2>
     <p class="cad-description">${esc(p.summary)}</p>
     <p class="data-finding">${esc(p.finding)}</p>
     <a class="btn cad-view" href="${url}" aria-label="Explore ${esc(p.field)} dashboard">${ico('chart')}Explore dashboard</a>
    </div>
   </article>`
  }).join('')}
  <div class="other-links cad-more">${P.categories.filter(x=>x.id!=='data').map(c=>`<a class="underline" href="${page('category',c.id)}">${esc(c.name)}</a>`).join('')}</div>
 </section>`;
 for(const board of root.querySelectorAll('.device-board')){
  const reset=()=>{board.style.removeProperty('--tilt');board.style.removeProperty('--turn')};
  board.addEventListener('pointermove',e=>{
   if(!document.documentElement.classList.contains('motion-ok')||e.pointerType!=='mouse')return;
   const b=board.getBoundingClientRect();
   board.style.setProperty('--tilt',(0.5-(e.clientY-b.top)/b.height)*10+'deg');
   board.style.setProperty('--turn',((e.clientX-b.left)/b.width-.5)*15+'deg')
  });
  board.addEventListener('pointerleave',reset);board.addEventListener('click',reset);
 }
}

function salesReport(p,c){
 const isBI=p.source==='bi', db=window.SALES_VIEWS[p.source], dims=Object.keys(db.labels),img=p.images[0];
 const labels={month:'Month',region:'Region',state:'State',segment:'Segment',channel:'Channel',product:'Product',payment:'Payment'};
 const lists={month:'All months',region:'All regions',state:'All states',segment:'All segments',channel:'All channels',product:'All products',payment:'All methods'};
 const keys=isBI?['Sales','Average sale','Units sold','Transactions']:['Revenue','Cost','Profit','Profit margin'];
 const sibling=P.projects.find(q=>q.category==='data'&&q.id!==p.id);
 const controls=(kind,opts)=>`<div class="sv-switch" role="group" aria-label="${kind==='trend'?'Monthly measure':'Rank by'}">${opts.map(([value,txt],i)=>`<button type="button" data-switch="${kind}" data-pick="${value}" aria-pressed="${!i}">${txt}</button>`).join('')}</div>`;
 root.innerHTML=`<section class="wrap inner report-page ${p.source}">
 ${subnav(c.name,page('category',c.id))}
 <div class="report-heading">
  <div>${label(p.field+' · '+p.period)}<h1>${esc(p.title)}</h1></div>
  <button class="sv-source" data-zoom="${img.src}" aria-label="View original ${esc(p.field)} dashboard"><img src="${img.src}" alt="${esc(img.alt)}" width="${img.width}" height="${img.height}"><span>View original</span></button>
 </div>
 <p class="sv-lead">Interactive web version of my ${esc(p.field)} dashboard. ${isBI?'Sales are in Indian rupees. Monthly totals combine both years.':'Compare revenue and costs by region, product and customer segment.'}</p>
 <section class="sv-app" aria-label="Interactive sales dashboard">
  <div class="sv-filters">${dims.map(d=>`<label><span>${labels[d]}</span><select data-filter="${d}" aria-label="${labels[d]}"><option value="">${lists[d]}</option>${db.labels[d].map((name,i)=>`<option value="${i}">${esc(name)}</option>`).join('')}</select></label>`).join('')}
   <button class="sv-clear" type="button" aria-label="Reset filters"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v6h6M4 11a8 8 0 1 1 2 7"/></svg>Reset</button>
  </div>
  <div class="sv-summary" aria-live="polite"></div>
  <div class="sv-stats">${keys.map(name=>`<div><span>${name}</span><strong>0</strong></div>`).join('')}</div>
  <div class="sv-empty" hidden><h2>No matching ${isBI?'transactions':'orders'}</h2><p>Try a different combination or clear the filters.</p><button class="btn sv-clear-all">Show all ${isBI?'transactions':'orders'}</button></div>
  <div class="sv-panels">
   <section class="sv-card sv-months">
    <div class="sv-head"><h2>Monthly trend</h2>${controls('trend',isBI?[['units','Units'],['sales','Sales']]:[['sales','Revenue'],['cost','Cost'],['units','Units']])}</div>
    <p class="sv-chart-hint">Select a month on the chart to filter the report.</p>
    <div class="sv-plot"></div>
   </section>
   <section class="sv-card sv-rank">
    <div class="sv-head"><h2>${isBI?'Sales':'Revenue'}</h2>${controls('axis',[['product','Products'],isBI?['state','States']:['region','Regions']])}</div>
    <p class="sv-chart-hint rank-note"></p>
    <div class="rank-scroll"></div>
   </section>
   ${isBI?`<section class="sv-card sv-pay"><div class="sv-head"><h2>Payment methods</h2></div><p class="sv-chart-hint">Share of transactions</p><div class="sv-mix"></div></section>`:
    `<section class="sv-card sv-margins"><div class="sv-head"><h2>Profit margin</h2></div><p class="sv-chart-hint">Profit as a share of revenue by product</p><div class="margin-bars"></div></section>`}
   <section class="sv-card sv-matrix">
    <div class="sv-head"><h2>${isBI?'Units by sales channel':'Customer segments'}</h2></div>
    <p class="sv-chart-hint">${isBI?'Quantity sold by product and channel':'Revenue, cost and profit by segment'}</p>
    <div class="sv-table" tabindex="0" role="region" aria-label="${isBI?'Unit sales':'Segment breakdown'}"></div>
   </section>
  </div>
 </section>
 <div class="other-links"><a class="underline" href="${page('category','data')}">All data projects</a><a class="underline" href="${page('project',sibling.id)}">${esc(sibling.title)} · ${esc(sibling.field)}</a></div>
 </section>`;
 runSalesViews(db,isBI);
}

function runSalesViews(db,isBI){
 const host=root.querySelector('.sv-app'), $=q=>host.querySelector(q), $$=q=>Array.from(host.querySelectorAll(q));
 const dimensions=Object.keys(db.labels), labels=db.labels, fields=dimensions.length, filters=$$('select[data-filter]');
 const select={trend:isBI?'units':'sales',axis:'product'};
 const field=Object.fromEntries(dimensions.map((n,i)=>[n,i]));
 const fmt=(value,places=0)=>Number(value).toLocaleString('en-US',{minimumFractionDigits:places,maximumFractionDigits:places});
 const amountText=(n,places=0)=>(isBI?'₹':'')+fmt(n,places);
 const short=v=>v>=1e6?fmt(v/1e6,2)+'M':v>=1000?fmt(v/1000,1)+'K':fmt(v);
 const pct=(amount,all)=>all?fmt(amount/all*100,1)+'%':'—';
 const anim=()=>!document.documentElement.classList.contains('paused')&&!(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 function summary(rows){
  let sales=0,cost=0,units=0,n=0;
  for(const v of rows){
   sales+=v[fields];if(!isBI)cost+=v[fields+1];units+=v[v.length-2];n+=v[v.length-1]
  }
  return {sales,cost,profit:sales-cost,units,n};
 }
 function split(rows,key){
  const groups=labels[key].map(()=>[]);
  for(const r of rows)groups[r[field[key]]].push(r);
  return groups.map((list,i)=>({...summary(list),i,name:labels[key][i],rows:list}));
 }
 function current(exclude){
  return db.values.filter(row=>filters.every(el=>el.dataset.filter===exclude||el.value===''||+el.value===row[field[el.dataset.filter]]));
 }
 const sel=d=>filters[field[d]].value;
 const toggle=(d,i)=>{let k=filters[field[d]];k.value=k.value===String(i)?'':String(i);update()};
 function stats(v){
  const numbers=isBI?[v.sales,v.n?v.sales/v.n:null,v.units,v.n]:[v.sales,v.cost,v.profit,v.sales?v.profit/v.sales*100:null];
  $$('.sv-stats strong').forEach((el,i)=>{
    const n=numbers[i],format=num=>isBI?(i<2?amountText(num,i===1?2:0):fmt(num)):i===3?fmt(num,2)+'%':fmt(num);
    if(el._frame)cancelAnimationFrame(el._frame);
    const previous=el._value||0;el._value=n;
    if(n===null){el.textContent='—';return}
    el.textContent=format(n);
    if(!anim()||typeof requestAnimationFrame!=='function'||previous===n)return;
    const start=performance.now();
    const step=now=>{
     const t=Math.min(1,Math.max(0,(now-start)/510));
     el.textContent=format(previous+(n-previous)*(1-(1-t)**3));
     if(t<1)el._frame=requestAnimationFrame(step);
    };
    el._frame=requestAnimationFrame(step);
  });
  $('.sv-summary').textContent=`${fmt(v.n)} ${isBI?'transactions':'orders'} · ${fmt(v.units)} units · ${amountText(v.sales)} ${isBI?'sales':'revenue'}`;
 }
 function trend(){
  const months=split(current('month'),'month'),box=$('.sv-plot'),mode=select.trend;
  const unit=mode==='units'?' units':'', prefix=mode==='units'||!isBI?'':'₹';
  const M=months.length,max=Math.max(1,...months.map(x=>x[mode]));
  const scale=10**Math.floor(Math.log10(max)),rough=Math.ceil(max*1.08/scale*2)*scale/2;
  const ceiling=mode==='units'?4*Math.ceil(rough/4):rough;
  const w=720,h=228;
  const pts=months.map((m,i)=>[(i+.5)*w/M,h-h*m[mode]/ceiling]);
  const points=pts.map(p=>p.join(',')).join(' ');
  const chartId='sv-trend-gradient';
  box.innerHTML=`<div class="sv-y-labels">${[1,.75,.5,.25,0].map(t=>`<span>${prefix}${short(t*ceiling)}</span>`).join('')}</div>
    <div class="sv-lines">
     <svg class="sv-curve" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="${chartId}" x1="0%" x2="0%" y1="0%" y2="100%"><stop offset="0%" stop-color="currentColor" stop-opacity=".22"/><stop offset="100%" stop-color="currentColor" stop-opacity=".01"/></linearGradient></defs>
      <polygon points="${pts[0][0]},${h} ${points} ${pts[M-1][0]},${h}" fill="url(#${chartId})"/>
      <polyline fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" points="${points}"/>
     </svg>
     ${months.map((m,i)=>{
       const value=prefix+fmt(m[mode])+unit;
       return `<button type="button" aria-label="${m.name}, ${value}" aria-pressed="${sel('month')===String(i)}" data-axis="month" data-index="${i}" style="--at:${pts[i][1]/h*100}%;--wait:${i*30}ms">
        <i></i><span class="sv-month-key">${m.name.slice(0,3)}</span><span class="sv-tip">${m.name}<b>${value}</b></span>
       </button>`;
     }).join('')}
    </div>`;
  $('.sv-months .sv-chart-hint').textContent=sel('month')!==''?'All months shown for comparison. Select the highlighted month to clear it.':'Select a month on the chart to filter the report.';
 }
 function ranks(rows,margin=false){
  const d=margin?'product':select.axis,base=split(rows,d).filter(o=>o.n);
  const amount=o=>margin?o.profit/o.sales:o.sales;
  base.sort((a,b)=>amount(b)-amount(a));
  const lineMax=margin?1:Math.max(1,...base.map(amount));
  const box=$(margin?'.margin-bars':'.rank-scroll');
  if(!margin)$('.rank-note').textContent=`${base.length} ${d}${base.length===1?'':'s'} · Select a bar to ${sel(d)===''?'filter':'clear the filter'}`;
  box.innerHTML=base.map((r,i)=>{
   const val=margin?pct(r.profit,r.sales):amountText(r.sales);
   return `<button type="button" class="sv-bar" data-axis="${d}" data-index="${r.i}" aria-pressed="${sel(d)===String(r.i)}">
    <span>${esc(r.name)}</span><span class="sv-track"><i style="--length:${amount(r)/lineMax};--wait:${Math.min(i,8)*32}ms"></i></span><b>${val}</b></button>`;
  }).join('');
  box.scrollTop=0;
 }
 function payments(rows,v){
  let offset=0;
  const sectors=split(rows,'payment').filter(r=>r.n).sort((a,b)=>b.n-a.n);
  const colors=['#176abe','#704dac','#c9447d','#0e8a82','#d87b22'];
  $('.sv-mix').innerHTML=`<div class="sv-pie"><svg viewBox="0 0 130 130" aria-hidden="true">${sectors.map(o=>{
    const frac=o.n/v.n*100;
    const result=`<circle cx="65" cy="65" r="52" pathLength="100" stroke="${colors[o.i]}" stroke-width="19" stroke-dasharray="${frac===100?100:Math.max(.1,frac-.34)} 100" stroke-dashoffset="${-offset}" fill="none"></circle>`;
    offset+=frac;return result;
   }).join('')}</svg><div><b>${fmt(v.n)}</b><span>Total</span></div></div>
   <div class="sv-legend">${sectors.map(o=>`<button type="button" data-axis="payment" data-index="${o.i}" aria-pressed="${sel('payment')===String(o.i)}"><i style="background:${colors[o.i]}"></i><span>${esc(o.name)}</span><strong>${fmt(o.n)}</strong><span>${pct(o.n,v.n)}</span></button>`).join('')}</div>`;
 }
 function matrix(rows,total){
   const groups=split(rows,isBI?'product':'segment').filter(r=>r.n);
   const headings=isBI?['Product',...labels.channel,'Total']:['Segment','Revenue','Cost','Profit'];
   function cells(v,list){
     const values=isBI?[...split(list,'channel').map(x=>x.units),v.units]:[v.sales,v.cost,v.profit];
     return values.map((x,i)=>`<td><span class="sv-cell-label" aria-hidden="true">${esc(headings[i+1])}</span>${fmt(x)}</td>`).join('')
   }
   $('.sv-table').innerHTML=`<table><thead><tr>${headings.map(s=>`<th scope="col">${esc(s)}</th>`).join('')}</tr></thead>
    <tbody>${groups.map(v=>`<tr><th scope="row">${esc(v.name)}</th>${cells(v,v.rows)}</tr>`).join('')}</tbody>
    <tfoot><tr><th scope="row">Total</th>${cells(total,rows)}</tr></tfoot></table>`;
 }
 function resetState(){
   $('.sv-clear').disabled=filters.every(k=>k.value==='')&&select.axis==='product'&&select.trend===(isBI?'units':'sales');
 }
 function update(){
   const rows=current(),v=summary(rows);
   stats(v);$('.sv-empty').hidden=!!v.n;$('.sv-panels').hidden=!v.n;
   for(const filter of filters)filter.classList.toggle('picked',filter.value!=='');
   resetState();
   $$('[data-switch]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.pick===select[el.dataset.switch]?'true':'false'));
   if(v.n){
    trend();ranks(rows);matrix(rows,v);
    if(isBI)payments(rows,v);else ranks(rows,true);
   }
 }
 filters.forEach(x=>x.addEventListener('change',update));
 host.addEventListener('click',e=>{
  const el=e.target.closest('button');if(!el)return;
  if(el.matches('.sv-clear,.sv-clear-all')){
   filters.forEach(x=>x.value='');select.trend=isBI?'units':'sales';select.axis='product';update();if(el.classList.contains('sv-clear-all'))filters[0].focus({preventScroll:true});return;
  }
  if(el.dataset.switch){
    select[el.dataset.switch]=el.dataset.pick;
    $$('[data-switch]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.pick===select[btn.dataset.switch]?'true':'false'));
    resetState();
    if(el.dataset.switch==='trend')trend();else ranks(current());
  }else if(el.dataset.axis){
   const d=el.dataset.axis,i=el.dataset.index, parent=el.closest('.sv-card');
   toggle(d,i);
   if(e.detail===0)parent?.querySelector(`[data-axis="${d}"][data-index="${i}"]`)?.focus({preventScroll:true});
  }
 });
 update();
}
