/* Perspective tilt for the project preview images. */
(()=>{
 const html=document.documentElement;
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 for(const visual of document.querySelectorAll('#expertise .skill-visual')){
  const reset=()=>{
   visual.style.removeProperty('--skill-rx');
   visual.style.removeProperty('--skill-ry');
  };
  visual.addEventListener('pointermove',e=>{
   if(!html.classList.contains('motion-ok')||!fine.matches||e.pointerType!=='mouse'){reset();return}
   const bounds=visual.getBoundingClientRect();
   const x=(e.clientX-bounds.left)/bounds.width-.5;
   const y=(e.clientY-bounds.top)/bounds.height-.5;
   visual.style.setProperty('--skill-rx',(-y*13)+'deg');
   visual.style.setProperty('--skill-ry',(x*15)+'deg');
  },{passive:true});
  visual.addEventListener('pointerleave',reset);
  new MutationObserver(()=>{if(!html.classList.contains('motion-ok'))reset()}).observe(html,{attributes:true,attributeFilter:['class']});
 }
})();

