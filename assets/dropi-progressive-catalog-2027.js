/* DROPI · Catalogue progressif et navigation fluide — 02/01/2027 */
(()=>{'use strict';
if(window.__dropiProgressiveCatalog2027)return;
window.__dropiProgressiveCatalog2027=true;
const BATCH=12;
const TARGETS=new Set(['products','supermarketProducts']);
const states=new Map();
const controls=new Map();
function removeControl(id){const old=controls.get(id);if(old){old.remove();controls.delete(id)}states.delete(id)}
function syncControl(id){
 const state=states.get(id),root=document.getElementById(id);
 if(!state||!root)return;
 let wrap=controls.get(id);
 if(!wrap){wrap=document.createElement('div');wrap.className='dropi-progressive-control';wrap.style.cssText='display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;margin:16px 0 24px';
  const button=document.createElement('button');button.type='button';button.className='btn ghost';button.addEventListener('click',()=>{
   const current=states.get(id);if(!current)return;
   current.visible=Math.min(current.items.length,current.visible+BATCH);
   originalRender(id,current.items.slice(0,current.visible));
   syncControl(id);
  });
  const status=document.createElement('span');status.className='dropi-progressive-status';status.style.cssText='font-size:11px;color:#68746c';
  wrap.append(button,status);root.insertAdjacentElement('afterend',wrap);controls.set(id,wrap);
 }
 const button=wrap.querySelector('button'),status=wrap.querySelector('span');
 const shown=Math.min(state.visible,state.items.length);
 status.textContent=shown+' article(s) affiché(s) sur '+state.items.length;
 button.textContent=shown<state.items.length?'Afficher '+Math.min(BATCH,state.items.length-shown)+' articles supplémentaires':'Tout le catalogue est affiché';
 button.hidden=shown>=state.items.length;
}
let originalRender=null;
function install(){
 if(typeof window.renderProducts!=='function'||window.renderProducts.__dropiProgressive)return false;
 originalRender=window.renderProducts;
 function progressiveRender(rootId,list,...rest){
  if(!TARGETS.has(rootId)||!Array.isArray(list)){removeControl(rootId);return originalRender.call(this,rootId,list,...rest)}
  if(list.length<=BATCH){removeControl(rootId);return originalRender.call(this,rootId,list,...rest)}
  const items=list.slice();
  states.set(rootId,{items,visible:BATCH});
  const result=originalRender.call(this,rootId,items.slice(0,BATCH),...rest);
  syncControl(rootId);
  return result;
 }
 progressiveRender.__dropiProgressive=true;
 progressiveRender.original=originalRender;
 window.renderProducts=progressiveRender;
 return true;
}
function start(){
 if(install())return;
 let attempts=0;
 const timer=window.setInterval(()=>{attempts++;if(install()||attempts>=40)window.clearInterval(timer)},250);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
