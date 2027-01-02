/* DROPI · stabilité d’affichage et chargement progressif — 02/01/2027 */
(()=>{'use strict';
if(window.__dropiStability2027)return;
window.__dropiStability2027=true;
const seen=new WeakSet();
const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function prepareImage(img){
 if(!(img instanceof HTMLImageElement)||seen.has(img))return;
 seen.add(img);
 if(!img.hasAttribute('decoding'))img.decoding='async';
 const rect=img.getBoundingClientRect();
 const above=rect.top<Math.max(window.innerHeight||700,700);
 if(!img.hasAttribute('loading'))img.loading=above?'eager':'lazy';
 if(!above&&'fetchPriority'in img)img.fetchPriority='low';
 if(!img.hasAttribute('alt'))img.alt='';
 img.addEventListener('error',()=>{
  img.dataset.dropiImageState='unavailable';
  img.classList.add('dropi-image-unavailable');
  const parent=img.parentElement;
  if(parent&&!parent.querySelector(':scope > .dropi-image-fallback')){
   const fallback=document.createElement('span');
   fallback.className='dropi-image-fallback';
   fallback.setAttribute('role','img');
   fallback.setAttribute('aria-label',img.alt||'Photo indisponible');
   fallback.textContent='Photo momentanément indisponible';
   parent.append(fallback);
  }
 },{once:true});
}
function scan(root){
 if(root instanceof HTMLImageElement)prepareImage(root);
 if(root&&root.querySelectorAll)root.querySelectorAll('img').forEach(prepareImage);
}
function boot(){
 scan(document);
 const observer=new MutationObserver(records=>{
  for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1)scan(node);
 });
 observer.observe(document.documentElement,{childList:true,subtree:true});
 if(!reduceMotion)document.documentElement.classList.add('dropi-motion-enabled');
}
const style=document.createElement('style');
style.id='dropi-stability-2027-style';
style.textContent=`
img{max-width:100%}
img[loading="lazy"]{content-visibility:auto}
.dropi-image-unavailable{display:none!important}
.dropi-image-fallback{display:flex;min-height:100px;align-items:center;justify-content:center;padding:12px;border-radius:inherit;background:linear-gradient(135deg,#f1eee7,#e8ece8);color:#68746c;font-size:10px;text-align:center}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`;
(document.head||document.documentElement).append(style);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();