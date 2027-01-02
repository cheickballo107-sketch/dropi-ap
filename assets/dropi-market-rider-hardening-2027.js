/* DROPI · Market stability + rider safety polish — 02/01/2027 */
(()=>{'use strict';
if(window.__dropiMarketRiderHardening2027)return;
window.__dropiMarketRiderHardening2027=true;
const $=id=>document.getElementById(id);
const normalizeRoute=name=>{
 const value=String(name||'').trim().toLocaleLowerCase('fr');
 if(['marché','marche','market','marketplace-food','food-market','supermarche','supermarché'].includes(value))return 'supermarket';
 return name;
};
// Keep legacy links and voice-search shortcuts from navigating to a non-existent "marché" view.
const originalNavigate=window.navigate;
if(typeof originalNavigate==='function'){
 window.navigate=async function(name,...args){
  return originalNavigate.call(this,normalizeRoute(name),...args);
 };
}
// If an older script invokes the legacy route directly, repair the visible page safely.
window.openDropiMarket=()=>window.navigate?.('supermarket');
// Supermarket search is intentionally bounded to food products and should not render the
// complete marketplace into four other grids when the user opens this section.
const market=$('view-supermarket');
if(market){
 const status=$('supermarketStatus');
 const retry=document.createElement('button');
 retry.type='button';retry.className='btn ghost';retry.textContent='Réessayer le chargement';
 retry.style.margin='8px 0';retry.hidden=true;
 retry.addEventListener('click',async()=>{
  retry.disabled=true;
  if(status)status.textContent='Nouvelle tentative de chargement…';
  try{
   if(typeof window.loadProducts==='function')await window.loadProducts({marketOnly:true,forceRefresh:true});
   window.searchDropiSupermarket?.();
   retry.hidden=true;
  }catch(error){
   if(status)status.textContent='Le catalogue ne répond pas. Vérifiez la connexion puis réessayez.';
   retry.hidden=false;
  }finally{retry.disabled=false;}
 });
 if(status&&!retry.isConnected)status.insertAdjacentElement('afterend',retry);
 const observer=new MutationObserver(()=>{
  const text=status?.textContent||'';
  if(/indisponible|problème|dépassé|erreur/i.test(text))retry.hidden=false;
 });
 if(status)observer.observe(status,{childList:true,characterData:true,subtree:true});
}
// Rider: clear, high-contrast safety reminder; no fabricated navigation, GPS or mission data.
const rider=$('view-deliverer-space');
if(rider&&!$('dropi-rider-safety-banner-2027')){
 const banner=document.createElement('aside');
 banner.id='dropi-rider-safety-banner-2027';
 banner.className='dropi-rider-safety-banner-2027';
 banner.setAttribute('role','note');
 banner.innerHTML='<span aria-hidden="true">🏍️</span><div><strong>Priorité à la route</strong><p>Consultez les missions, confirmez les étapes et utilisez le GPS uniquement à l’arrêt. Les commandes de livraison restent liées aux missions réelles de votre compte.</p></div>';
 const anchor=$('dropi-rider-cockpit')||rider.querySelector('.driver-head');
 if(anchor)anchor.insertAdjacentElement('afterend',banner);
 const style=document.createElement('style');
 style.id='dropi-rider-safety-banner-2027-style';
 style.textContent='#dropi-rider-safety-banner-2027{display:flex;align-items:flex-start;gap:12px;margin:14px 0;padding:14px 16px;border:1px solid #ead9c8;border-radius:15px;background:linear-gradient(120deg,#fff8f0,#fffdf9);color:#3d342b}#dropi-rider-safety-banner-2027>span{font-size:23px}#dropi-rider-safety-banner-2027 strong{font-size:12px}#dropi-rider-safety-banner-2027 p{margin:4px 0 0;color:#776b60;font-size:11px;line-height:1.6}@media(max-width:480px){#dropi-rider-safety-banner-2027{padding:12px}}';
 document.head.append(style);
}
})();