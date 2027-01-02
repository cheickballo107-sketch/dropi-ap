/* DROPI · Verrou de cohérence visuelle des fiches marché — 02/01/2027 */
(()=>{'use strict';
if(window.__dropiVisualAudit2027)return;window.__dropiVisualAudit2027=true;
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const root=()=>document.getElementById('supermarketSeedGrid');
const exact={
 'citrons':'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=720&q=85',
 'lentilles':'https://www.slenderkitchen.com/sites/default/files/styles/gsd-1x1/public/articles/lentils-1_0.jpg',
 'macaroni':'https://upload.wikimedia.org/wikipedia/commons/e/ea/Macaroni_closeup.jpg'
};
const hold=new Set(['tomate concentree','mais en conserve']);
function fallback(img,message){
 img.hidden=true;img.dataset.dropiVisualStatus='blocked';
 let note=img.parentElement?.querySelector(':scope > .dropi-visual-review');
 if(!note){note=document.createElement('div');note.className='dropi-visual-review';img.insertAdjacentElement('afterend',note)}
 note.textContent=message;
}
function run(){
 const grid=root();if(!grid)return;
 const seen=new Map();
 grid.querySelectorAll('.sm-seed-card').forEach(card=>{
  const title=card.querySelector('h3')?.textContent?.trim()||'Produit';
  const key=norm(title),img=card.querySelector('img');if(!img)return;
  if(exact[key])img.src=exact[key];
  img.alt='Photo de '+title;
  img.loading='lazy';img.decoding='async';
  if(hold.has(key)){fallback(img,'Photo exacte à valider — visuel masqué pour éviter toute confusion.');return}
  const url=(img.getAttribute('src')||'').split('?')[0];
  if(seen.has(url)&&seen.get(url)!==key){fallback(img,'Photo masquée : doublon détecté avec « '+seen.get(url)+' ».');return}
  seen.set(url,key);
  if(!img.dataset.dropiVisualGuard){
   img.dataset.dropiVisualGuard='1';
   img.addEventListener('error',()=>fallback(img,'Photo indisponible — fiche à vérifier avant publication.'),{once:true});
  }
 });
 const style=document.getElementById('dropi-visual-audit-style')||document.createElement('style');
 style.id='dropi-visual-audit-style';
 style.textContent='.dropi-visual-review{display:grid;min-height:130px;place-items:center;padding:14px;background:linear-gradient(135deg,#f1eee7,#e8ece8);color:#59665e;font-size:11px;text-align:center;line-height:1.5}.sm-seed-card img[hidden]{display:none!important}';
 document.head.append(style);
 const count=document.querySelector('.sm-seed-count');if(count)count.textContent=grid.querySelectorAll('.sm-seed-card').length+' références de départ';
}
function boot(){run();const grid=root();if(grid&&!grid.dataset.dropiVisualAuditObserver){grid.dataset.dropiVisualAuditObserver='1';new MutationObserver(run).observe(grid,{childList:true,subtree:true})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();